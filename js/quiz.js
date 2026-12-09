// 학습 영역별 독립 퀴즈 및 미니게임 모듈 (QuizModule — 조합 필터 연동)
const QuizModule = (() => {
  let qMode = 'timeattack'; // 'timeattack' | 'tile' | 'input' | 'memory'
  let activeQuizCategory = 'hiragana';
  let currentQuestion = null;
  let mcChoices = [];
  let selectedTiles = [];
  let tilePool = [];
  let customPool = null;

  let usedTileQuestionKeys = new Set();
  let lastTilePoolSignature = '';
  let tileCycleResetNotice = '';

  const VOCAB_CATEGORIES = ['noun', 'i_adj', 'na_adj', 'verb'];
  const KANA_CATEGORIES = ['hiragana', 'katakana'];

  const DEFAULT_LEVEL_LABELS = {
    1: '1레벨',
    2: '2레벨',
    3: '3레벨',
    4: '4레벨',
    5: '5레벨'
  };

  // 퀴즈 전용 어휘 필터 상태 (상황별 · 난이도별 · 학습상태별)
  const createVocabFilter = () => ({
    situations: [],
    levels: [],
    status: 'all'
  });

  let vocabFilters = {
    noun: createVocabFilter(),
    i_adj: createVocabFilter(),
    na_adj: createVocabFilter(),
    verb: createVocabFilter()
  };

  // 퀴즈 전용 가나 필터 상태 (기본/심화 구분 · 행 · 학습상태별)
  const createKanaFilter = () => ({
    subType: 'all', // 'all' | 'basic' | 'dakuon' | 'handakuon' | 'yoon'
    row: 'all',
    status: 'all'
  });

  let kanaFilters = {
    hiragana: createKanaFilter(),
    katakana: createKanaFilter()
  };

  const DURATION_OPTIONS = [
    { sec: 20, label: '20초' },
    { sec: 30, label: '30초' },
    { sec: 60, label: '1분' }
  ];
  let selectedDuration = 60;
  let timeLeft = 60;
  let score = 0;
  let combo = 0;
  let timerId = null;
  let timerRunning = false;
  let memoryFlipTimer = null;

  const KANA_TILE_BANK = [
    'あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ',
    'さ', 'し', 'す', 'せ', 'そ', 'た', 'ち', 'つ', 'て', 'と',
    'な', 'に', 'ぬ', 'ね', 'の', 'は', 'ひ', 'ふ', 'へ', 'ほ',
    'ま', 'み', 'む', 'め', 'も', 'や', 'ゆ', 'よ',
    'ら', 'り', 'る', 'れ', 'ろ', 'わ', 'を', 'ん',
    'が', 'ぎ', 'ぐ', 'げ', 'ご', 'ざ', 'じ', 'ず', 'ぜ', 'ぞ',
    'だ', 'で', 'ど', 'ば', 'び', 'ぶ', 'べ', 'ぼ', 'ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'
  ];

  function clearMemoryTimer() {
    if (memoryFlipTimer) {
      clearTimeout(memoryFlipTimer);
      memoryFlipTimer = null;
    }
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    timerRunning = false;
  }

  function isVocabCat(cat) {
    return VOCAB_CATEGORIES.includes(cat);
  }

  function isKanaCat(cat) {
    return KANA_CATEGORIES.includes(cat);
  }

  function getVocabFilter(cat) {
    if (!vocabFilters[cat]) vocabFilters[cat] = createVocabFilter();
    return vocabFilters[cat];
  }

  function getKanaFilter(cat) {
    if (!kanaFilters[cat]) kanaFilters[cat] = createKanaFilter();
    return kanaFilters[cat];
  }

  function getAllItems() {
    if (window.ContentDB && typeof window.ContentDB.getAllItems === 'function') {
      const items = window.ContentDB.getAllItems();
      if (Array.isArray(items)) return items.filter(Boolean);
    }
    return Array.isArray(window.JP_DATA && window.JP_DATA.items)
      ? window.JP_DATA.items.filter(Boolean)
      : [];
  }

  function getBaseCategoryItems(cat) {
    if (cat === 'noun' && window.ContentDB && typeof window.ContentDB.getNouns === 'function') {
      return window.ContentDB.getNouns().filter(item => item && item.id);
    }
    return getAllItems().filter(item => item && item.id && item.category === cat);
  }

  function applyCategoryFilter(cat, baseItems) {
    if (isVocabCat(cat)) {
      const st = getVocabFilter(cat);
      return baseItems.filter(item => {
        if (st.situations.length > 0) {
          const itemSits = Array.isArray(item.situation)
            ? item.situation
            : (item.situation ? [item.situation] : []);
          if (!st.situations.some(s => itemSits.includes(s))) return false;
        }
        if (st.levels.length > 0) {
          const lvl = Number(item.level || 1);
          if (!st.levels.includes(lvl)) return false;
        }
        if (st.status !== 'all') {
          if (st.status === 'favorite') {
            if (!DB.isFavorite(item.id, cat)) return false;
          } else if (DB.getStatus(item.id, cat) !== st.status) {
            return false;
          }
        }
        return true;
      });
    }

    if (isKanaCat(cat)) {
      const st = getKanaFilter(cat);
      return baseItems.filter(item => {
        const sub = item.subType || 'basic';
        if (st.subType !== 'all') {
          if (st.subType === 'basic') {
            if (['dakuon', 'handakuon', 'yoon'].includes(sub)) return false;
          } else if (sub !== st.subType) {
            return false;
          }
        }
        if (st.row !== 'all' && item.row !== st.row) return false;
        if (st.status !== 'all') {
          if (st.status === 'favorite') {
            if (!DB.isFavorite(item.id, cat)) return false;
          } else if (DB.getStatus(item.id, cat) !== st.status) {
            return false;
          }
        }
        return true;
      });
    }

    return baseItems;
  }

  function resetTileHistory() {
    usedTileQuestionKeys = new Set();
    tileCycleResetNotice = '';
  }

  function resetQuestionBuffers() {
    currentQuestion = null;
    mcChoices = [];
    selectedTiles = [];
    tilePool = [];
    resetTileHistory();
  }

  function resetStateForCategory(cat) {
    stopTimer();
    clearMemoryTimer();
    activeQuizCategory = cat || 'hiragana';
    resetQuestionBuffers();
    score = 0;
    combo = 0;
    timeLeft = selectedDuration;
  }

  function setCustomPool(itemsList) {
    customPool = Array.isArray(itemsList) && itemsList.length ? [...itemsList] : null;
    resetQuestionBuffers();
  }

  function clearCustomPool() {
    customPool = null;
    resetQuestionBuffers();
  }

  function resolvePool(categoryOrPool) {
    if (Array.isArray(categoryOrPool) && categoryOrPool.length) {
      return categoryOrPool.filter(item => item && item.id);
    }
    if (Array.isArray(customPool) && customPool.length) {
      return customPool.filter(item => item && item.id);
    }

    const cat = typeof categoryOrPool === 'string' ? categoryOrPool : activeQuizCategory;
    activeQuizCategory = cat || 'hiragana';

    const base = getBaseCategoryItems(activeQuizCategory);
    return applyCategoryFilter(activeQuizCategory, base);
  }

  function setDuration(sec) {
    const valid = DURATION_OPTIONS.some(opt => opt.sec === Number(sec));
    selectedDuration = valid ? Number(sec) : 60;
    stopTimer();
    timeLeft = selectedDuration;
    score = 0;
    combo = 0;
  }

  function setMode(mode) {
    stopTimer();
    clearMemoryTimer();
    qMode = mode || 'timeattack';
    currentQuestion = null;
    mcChoices = [];
    selectedTiles = [];
    tilePool = [];
  }

  function cleanTarget(jp) {
    return String(jp || '')
      .replace('(な)', '')
      .replace(/[。、.\s]/g, '')
      .trim();
  }

  function formatMeaningCard(item) {
    const romaji = String(item?.romaji || '').trim();
    const meaning = String(item?.meaning || '').trim();
    if (romaji && meaning) return `${romaji} · ${meaning}`;
    return romaji || meaning || cleanTarget(item?.jp) || '학습 카드';
  }

  function buildTileQuestionCandidates(pool) {
    const uniqueCandidates = [];
    const seenKeys = new Set();

    const registerCandidate = (cand, weight) => {
      const targetJp = cleanTarget(cand.jp);
      const meaning = String(cand.meaning || '').trim();
      if (!targetJp || !meaning) return;

      const key = `${targetJp}__${meaning}`;
      if (seenKeys.has(key)) return;
      seenKeys.add(key);

      uniqueCandidates.push({
        ...cand,
        questionKey: key,
        jp: targetJp,
        meaning,
        weight: Math.max(1, weight)
      });
    };

    pool.forEach(item => {
      const words = Array.isArray(item.words) ? item.words : [];
      words.forEach((w, idx) => {
        const wJp = cleanTarget(w?.jp);
        const wMeaning = String(w?.meaning || '').trim();
        if (!wJp || !wMeaning) return;

        registerCandidate(
          {
            id: item.id,
            sourceItem: item,
            category: item.category,
            row: item.row,
            emoji: w.emoji || item.emoji || '📝',
            meaning: wMeaning,
            jp: wJp,
            romaji: w.romaji || item.romaji || '',
            isWord: true,
            wordIndex: idx
          },
          wJp.length >= 2 ? 7 : 4
        );
      });

      const iJp = cleanTarget(item.jp);
      const iMeaning = String(item.meaning || '').trim();
      if (iJp && iMeaning) {
        const isMultiChar = iJp.length >= 2;
        const isVocabCategory = isVocabCat(item.category);
        registerCandidate(
          {
            id: item.id,
            sourceItem: item,
            category: item.category,
            row: item.row,
            emoji: item.emoji || (isMultiChar ? '📝' : '🔤'),
            meaning: iMeaning,
            jp: iJp,
            romaji: item.romaji || '',
            isWord: isMultiChar || isVocabCategory,
            wordIndex: -1
          },
          isVocabCategory ? 6 : (isMultiChar ? 5 : 1)
        );
      }
    });

    return uniqueCandidates;
  }

  function pickWeightedCandidate(candidates) {
    const totalWeight = candidates.reduce((acc, c) => acc + (c.weight || 1), 0);
    let r = Math.random() * totalWeight;
    for (const cand of candidates) {
      r -= (cand.weight || 1);
      if (r <= 0) return cand;
    }
    return candidates[candidates.length - 1];
  }

  function buildTileQuestion(pool) {
    if (!pool.length) {
      currentQuestion = null;
      tilePool = [];
      selectedTiles = [];
      return;
    }

    const poolSig = `${activeQuizCategory}:${pool.map(i => i.id).join('|')}`;
    if (poolSig !== lastTilePoolSignature) {
      lastTilePoolSignature = poolSig;
      resetTileHistory();
    }

    const allCandidates = buildTileQuestionCandidates(pool);
    if (!allCandidates.length) {
      currentQuestion = null;
      tilePool = [];
      selectedTiles = [];
      return;
    }

    let unusedCandidates = allCandidates.filter(c => !usedTileQuestionKeys.has(c.questionKey));
    if (!unusedCandidates.length) {
      usedTileQuestionKeys.clear();
      unusedCandidates = allCandidates;
      tileCycleResetNotice = '선택한 범위의 문제를 모두 풀어서 새 라운드를 시작했습니다!';
    } else {
      tileCycleResetNotice = '';
    }

    const picked = pickWeightedCandidate(unusedCandidates);
    usedTileQuestionKeys.add(picked.questionKey);

    const remainingCount = allCandidates.filter(c => !usedTileQuestionKeys.has(c.questionKey)).length;
    currentQuestion = {
      ...picked,
      remainingCount,
      totalCount: allCandidates.length
    };

    DB.touchItemAsSeen(picked.id, activeQuizCategory);

    const target = cleanTarget(currentQuestion.jp) || 'あ';
    const targetChars = target.split('').filter(Boolean);

    const distractorSource = pool.length >= 4 ? pool : getBaseCategoryItems(activeQuizCategory);
    const poolChars = distractorSource
      .flatMap(item => {
        const base = cleanTarget(item.jp).split('');
        const subWords = Array.isArray(item.words)
          ? item.words.flatMap(w => cleanTarget(w?.jp).split(''))
          : [];
        return [...base, ...subWords];
      })
      .filter(ch => ch && !targetChars.includes(ch));

    const bank = Array.from(new Set([...poolChars, ...KANA_TILE_BANK])).filter(ch => !targetChars.includes(ch));

    const combined = [...targetChars];
    const desiredTotal = Math.max(8, targetChars.length + 4);
    let safety = 0;

    while (combined.length < desiredTotal && safety < 120) {
      safety += 1;
      const sourceBank = bank.length ? bank : KANA_TILE_BANK;
      const candidateChar = sourceBank[Math.floor(Math.random() * sourceBank.length)];
      if (candidateChar) combined.push(candidateChar);
    }

    tilePool = combined
      .map((ch, idx) => ({ id: idx, char: ch, used: false }))
      .sort(() => Math.random() - 0.5);
    selectedTiles = [];
  }

  function buildUniquePairSource(pool, maxPairs = 6) {
    const safePool = resolvePool(pool);
    const seenIds = new Set();
    const uniqueItems = [];

    for (const item of safePool) {
      if (!item || !item.id || seenIds.has(item.id)) continue;
      const jpText = cleanTarget(item.jp);
      const subText = formatMeaningCard(item);
      if (!jpText && !subText) continue;
      seenIds.add(item.id);
      uniqueItems.push(item);
    }

    return [...uniqueItems].sort(() => Math.random() - 0.5).slice(0, Math.min(maxPairs, uniqueItems.length));
  }

  function buildMemoryDeck(chosenItems) {
    const deck = [];
    chosenItems.forEach((item, pairIndex) => {
      const pairKey = `${item.id}_${pairIndex}`;
      const jpText = cleanTarget(item.jp) || item.romaji || item.meaning || '일본어';
      const subText = formatMeaningCard(item);

      DB.touchItemAsSeen(item.id, activeQuizCategory);

      deck.push({ uid: `${pairKey}_a`, pairId: pairKey, item, text: jpText, isJp: true });
      deck.push({ uid: `${pairKey}_b`, pairId: pairKey, item, text: subText, isJp: false });
    });

    return deck.sort(() => Math.random() - 0.5);
  }

  function buildMultipleChoice(pool) {
    if (!pool.length) {
      currentQuestion = null;
      mcChoices = [];
      return;
    }
    const targetItem = pool[Math.floor(Math.random() * pool.length)];
    currentQuestion = targetItem;
    DB.touchItemAsSeen(targetItem.id, activeQuizCategory);

    // 필터링된 풀이 4개 미만이어도 전체 카테고리 풀에서 오답 보기를 보충
    const distractorSource = pool.length >= 4 ? pool : getBaseCategoryItems(activeQuizCategory);
    const others = distractorSource
      .filter(i => i.id !== targetItem.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [targetItem, ...others].sort(() => Math.random() - 0.5);
    mcChoices = options.map(opt => ({
      id: opt.id,
      label: formatMeaningCard(opt),
      isCorrect: opt.id === targetItem.id
    }));
  }

  function buildInputQuestion(pool) {
    if (!pool.length) {
      currentQuestion = null;
      return;
    }
    const withEmoji = pool.filter(
      i => i.emoji || (Array.isArray(i.words) && i.words.some(w => w.emoji))
    );
    const candidatePool = withEmoji.length ? withEmoji : pool;
    const rawPicked = candidatePool[Math.floor(Math.random() * candidatePool.length)];
    const wordWithEmoji = Array.isArray(rawPicked.words)
      ? rawPicked.words.find(w => w.emoji && cleanTarget(w.jp))
      : null;

    currentQuestion = {
      ...rawPicked,
      emoji: rawPicked.emoji || (wordWithEmoji ? wordWithEmoji.emoji : '🖼️'),
      meaning: rawPicked.emoji ? (rawPicked.meaning || '') : (wordWithEmoji?.meaning || rawPicked.meaning || ''),
      jp: rawPicked.emoji ? (rawPicked.jp || '') : (wordWithEmoji?.jp || rawPicked.jp || ''),
      romaji: rawPicked.emoji ? (rawPicked.romaji || '') : (wordWithEmoji?.romaji || rawPicked.romaji || '')
    };
    DB.touchItemAsSeen(rawPicked.id, activeQuizCategory);
  }

  // 상단 퀴즈 출제 범위 조합 필터 UI 생성
  function buildQuizFilterBarHtml(cat, baseItems, filteredItems) {
    if (Array.isArray(customPool) && customPool.length) {
      return `
        <div class="card" style="margin-bottom:14px; padding:12px 14px;">
          <div class="card-title-row" style="margin:0;">
            <div>
              <strong>🎯 목록 필터 연동 출제 중 (${customPool.length}개)</strong>
              <span class="hint-text"> · 외부 필터에서 선택한 항목만 출제됩니다.</span>
            </div>
            <button type="button" class="btn" id="quizClearCustomPoolBtn" style="padding:5px 10px; font-size:0.78rem;">전체 범위로 복귀</button>
          </div>
        </div>
      `;
    }

    const statusOptions = [
      { key: 'all', label: '전체' },
      { key: DB.STATUS.UNLEARNED, label: '❌ 미학습' },
      { key: DB.STATUS.LEARNING, label: '❗️ 학습중' },
      { key: DB.STATUS.HARD, label: '🔥 어려움' },
      { key: DB.STATUS.MASTERED, label: '✅ 학습완료' },
      { key: 'favorite', label: '⭐ 즐겨찾기' }
    ];

    if (isVocabCat(cat)) {
      const st = getVocabFilter(cat);
      const situations = [];
      baseItems.forEach(item => {
        const sits = Array.isArray(item.situation)
          ? item.situation
          : (item.situation ? [item.situation] : []);
        sits.forEach(s => {
          if (s && !situations.includes(s)) situations.push(s);
        });
      });

      const hasActive = st.situations.length > 0 || st.levels.length > 0 || st.status !== 'all';
      const catLabelMap = { noun: '명사', i_adj: 'い형용사', na_adj: 'な형용사', verb: '동사' };
      const catLabel = catLabelMap[cat] || '어휘';

      return `
        <div class="card" style="margin-bottom:14px; padding:12px 14px;">
          <div class="card-title-row" style="margin-bottom:8px;">
            <div>
              <strong style="font-size:0.95rem;">🎯 ${catLabel} 퀴즈 출제 범위 필터</strong>
              <span class="hint-text"> · 선택됨 <strong>${filteredItems.length}</strong> / ${baseItems.length}개</span>
            </div>
            ${hasActive ? `<button type="button" class="btn" id="quizResetFilterBtn" style="padding:4px 9px; font-size:0.76rem;">필터 초기화</button>` : ''}
          </div>

          ${situations.length ? `
            <div style="margin-bottom:8px;">
              <div style="font-size:0.76rem; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">📍 상황별 (복수 선택)</div>
              <div class="btn-row" style="justify-content:flex-start; gap:5px;">
                <button type="button" class="btn q-vocab-sit ${st.situations.length === 0 ? 'primary' : ''}" data-sit="ALL" style="padding:4px 8px; font-size:0.76rem;">전체</button>
                ${situations.map(sit => `
                  <button type="button" class="btn q-vocab-sit ${st.situations.includes(sit) ? 'primary' : ''}" data-sit="${sit}" style="padding:4px 8px; font-size:0.76rem;">${sit}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div style="margin-bottom:8px;">
            <div style="font-size:0.76rem; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">📶 난이도별 (복수 선택)</div>
            <div class="btn-row" style="justify-content:flex-start; gap:5px;">
              <button type="button" class="btn q-vocab-lvl ${st.levels.length === 0 ? 'primary' : ''}" data-lvl="ALL" style="padding:4px 8px; font-size:0.76rem;">전체 레벨</button>
              ${[1, 2, 3, 4, 5].map(lvl => {
                const meta = window.StudyVocabView?.getVocabLevelMeta
                  ? window.StudyVocabView.getVocabLevelMeta(lvl)
                  : { short: DEFAULT_LEVEL_LABELS[lvl], desc: '' };
                return `
                  <button type="button" class="btn q-vocab-lvl ${st.levels.includes(lvl) ? 'primary' : ''}" data-lvl="${lvl}" title="${meta.desc || ''}" style="padding:4px 8px; font-size:0.76rem;">${meta.short}</button>
                `;
              }).join('')}
            </div>
          </div>

          <div style="padding-top:6px; border-top:1px solid var(--border);">
            <div class="btn-row" style="justify-content:flex-start; gap:5px;">
              ${statusOptions.map(opt => `
                <button type="button" class="btn q-status-btn ${st.status === opt.key ? 'primary' : ''}" data-st="${opt.key}" style="padding:4px 8px; font-size:0.75rem;">${opt.label}</button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (isKanaCat(cat)) {
      const st = getKanaFilter(cat);
      const isKata = cat === 'katakana';
      const subTypes = [
        { key: 'all', label: '전체 문자' },
        { key: 'basic', label: '기본 46자' },
        { key: 'dakuon', label: '탁음 ゛' },
        { key: 'handakuon', label: '반탁음 ゜' },
        { key: 'yoon', label: isKata ? '요음 ャュョ' : '요음 ゃゅょ' }
      ];

      const rowList = Array.from(new Set(
        baseItems
          .filter(item => {
            const sub = item.subType || 'basic';
            if (st.subType === 'all') return true;
            if (st.subType === 'basic') return !['dakuon', 'handakuon', 'yoon'].includes(sub);
            return sub === st.subType;
          })
          .map(item => item.row)
          .filter(Boolean)
      ));

      const hasActive = st.subType !== 'all' || st.row !== 'all' || st.status !== 'all';

      return `
        <div class="card" style="margin-bottom:14px; padding:12px 14px;">
          <div class="card-title-row" style="margin-bottom:8px;">
            <div>
              <strong style="font-size:0.95rem;">🎯 ${isKata ? '가타카나' : '히라가나'} 퀴즈 출제 범위 필터</strong>
              <span class="hint-text"> · 선택됨 <strong>${filteredItems.length}</strong> / ${baseItems.length}자</span>
            </div>
            ${hasActive ? `<button type="button" class="btn" id="quizResetFilterBtn" style="padding:4px 9px; font-size:0.76rem;">필터 초기화</button>` : ''}
          </div>

          <div style="margin-bottom:8px;">
            <div class="btn-row" style="justify-content:flex-start; gap:5px;">
              ${subTypes.map(t => `
                <button type="button" class="btn q-kana-sub ${st.subType === t.key ? 'primary' : ''}" data-sub="${t.key}" style="padding:4px 8px; font-size:0.76rem;">${t.label}</button>
              `).join('')}
            </div>
          </div>

          ${rowList.length ? `
            <div style="margin-bottom:8px;">
              <div class="btn-row" style="justify-content:flex-start; gap:4px;">
                <button type="button" class="btn q-kana-row ${st.row === 'all' ? 'primary' : ''}" data-row="all" style="padding:3px 8px; font-size:0.75rem;">전체 행</button>
                ${rowList.map(r => `
                  <button type="button" class="btn q-kana-row ${st.row === r ? 'primary' : ''}" data-row="${r}" style="padding:3px 8px; font-size:0.75rem;">${r}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div style="padding-top:6px; border-top:1px solid var(--border);">
            <div class="btn-row" style="justify-content:flex-start; gap:5px;">
              ${statusOptions.map(opt => `
                <button type="button" class="btn q-status-btn ${st.status === opt.key ? 'primary' : ''}" data-st="${opt.key}" style="padding:4px 8px; font-size:0.75rem;">${opt.label}</button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function bindQuizFilterEvents(container, cat, onProgressChange) {
    const refreshAfterFilterChange = () => {
      stopTimer();
      clearMemoryTimer();
      resetQuestionBuffers();
      render(cat, onProgressChange);
    };

    document.getElementById('quizClearCustomPoolBtn')?.addEventListener('click', () => {
      clearCustomPool();
      refreshAfterFilterChange();
    });

    document.getElementById('quizResetFilterBtn')?.addEventListener('click', () => {
      if (isVocabCat(cat)) vocabFilters[cat] = createVocabFilter();
      if (isKanaCat(cat)) kanaFilters[cat] = createKanaFilter();
      refreshAfterFilterChange();
    });

    document.getElementById('quizEmptyResetBtn')?.addEventListener('click', () => {
      if (isVocabCat(cat)) vocabFilters[cat] = createVocabFilter();
      if (isKanaCat(cat)) kanaFilters[cat] = createKanaFilter();
      refreshAfterFilterChange();
    });

    if (isVocabCat(cat)) {
      const st = getVocabFilter(cat);
      container.querySelectorAll('.q-vocab-sit').forEach(btn => {
        btn.addEventListener('click', () => {
          const sit = btn.dataset.sit;
          if (sit === 'ALL') {
            st.situations = [];
          } else {
            st.situations = st.situations.includes(sit)
              ? st.situations.filter(s => s !== sit)
              : [...st.situations, sit];
          }
          refreshAfterFilterChange();
        });
      });

      container.querySelectorAll('.q-vocab-lvl').forEach(btn => {
        btn.addEventListener('click', () => {
          const raw = btn.dataset.lvl;
          if (raw === 'ALL') {
            st.levels = [];
          } else {
            const lvl = Number(raw);
            st.levels = st.levels.includes(lvl)
              ? st.levels.filter(l => l !== lvl)
              : [...st.levels, lvl];
          }
          refreshAfterFilterChange();
        });
      });

      container.querySelectorAll('.q-status-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          st.status = btn.dataset.st;
          refreshAfterFilterChange();
        });
      });
    } else if (isKanaCat(cat)) {
      const st = getKanaFilter(cat);
      container.querySelectorAll('.q-kana-sub').forEach(btn => {
        btn.addEventListener('click', () => {
          st.subType = btn.dataset.sub;
          st.row = 'all';
          refreshAfterFilterChange();
        });
      });

      container.querySelectorAll('.q-kana-row').forEach(btn => {
        btn.addEventListener('click', () => {
          st.row = btn.dataset.row;
          refreshAfterFilterChange();
        });
      });

      container.querySelectorAll('.q-status-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          st.status = btn.dataset.st;
          refreshAfterFilterChange();
        });
      });
    }
  }

  function render(category, onProgressChange) {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    if (typeof category === 'string' && category !== activeQuizCategory) {
      resetStateForCategory(category);
    }

    const baseItems = getBaseCategoryItems(activeQuizCategory);
    const pool = resolvePool(category);
    const filterHtml = buildQuizFilterBarHtml(activeQuizCategory, baseItems, pool);

    if (!pool.length) {
      stopTimer();
      clearMemoryTimer();
      container.innerHTML = `
        ${filterHtml}
        <div class="card" style="text-align:center; padding:24px 14px;">
          <p style="font-weight:700; margin-bottom:6px;">선택한 필터 조건에 해당하는 출제 문제가 없습니다.</p>
          <p class="hint-text" style="margin-bottom:12px;">상단 상황·난이도·상태 필터 조건을 조정하거나 초기화해 주세요.</p>
          <button type="button" class="btn primary" id="quizEmptyResetBtn">필터 전체 초기화</button>
        </div>
      `;
      bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);
      return;
    }

    if (qMode === 'timeattack') {
      clearMemoryTimer();
      if (!currentQuestion || !mcChoices.length) buildMultipleChoice(pool);
      renderTimeAttack(container, pool, filterHtml, onProgressChange);
    } else if (qMode === 'tile') {
      stopTimer();
      clearMemoryTimer();
      if (!currentQuestion || !tilePool.length || !currentQuestion.questionKey) {
        buildTileQuestion(pool);
      }
      renderTileQuiz(container, pool, filterHtml, onProgressChange);
    } else if (qMode === 'input') {
      stopTimer();
      clearMemoryTimer();
      if (!currentQuestion) buildInputQuestion(pool);
      renderInputQuiz(container, pool, filterHtml, onProgressChange);
    } else if (qMode === 'memory') {
      stopTimer();
      renderMemoryGame(container, pool, filterHtml, onProgressChange);
    }
  }

  function renderDurationSelectorHtml() {
    return `
      <div class="btn-row" style="justify-content:flex-start; margin-bottom:10px; gap:6px;" role="group" aria-label="타임어택 제한시간 선택">
        <span class="hint-text" style="font-weight:700;">⏱️ 제한시간:</span>
        ${DURATION_OPTIONS.map(opt => `
          <button
            type="button"
            class="btn ta-dur-btn ${selectedDuration === opt.sec ? 'primary' : ''}"
            data-sec="${opt.sec}"
            style="padding:5px 10px; font-size:0.76rem;"
          >${opt.label}</button>
        `).join('')}
      </div>
    `;
  }

  function renderTimeAttack(container, pool, filterHtml, onProgressChange) {
    if (!currentQuestion) return;
    const totalSec = selectedDuration || 60;
    const shownTime = timerRunning ? Math.max(0, timeLeft) : totalSec;
    const pct = Math.max(0, Math.min(100, Math.round((shownTime / totalSec) * 100)));

    container.innerHTML = `
      ${filterHtml}
      <div class="card quiz-box">
        ${renderDurationSelectorHtml()}

        <div style="display:flex; justify-content:space-between; align-items:center; font-weight:700; margin-bottom:6px; flex-wrap:wrap; gap:6px;">
          <span>⏱️ 남은 시간: <span id="taTimeText">${shownTime}</span>초 (${totalSec}초 모드)</span>
          <span>점수: <span id="taScoreText">${score}</span>점 · 콤보: <span id="taComboText">${combo}</span></span>
        </div>

        <div class="progress-track" style="margin-bottom:12px;">
          <div class="progress-fill" id="taTimerBar" style="width:${pct}%;"></div>
        </div>

        <div class="jp-font" style="font-size:3.2rem; font-weight:900; margin:12px 0;">
          ${currentQuestion.jp || 'あ'}
        </div>
        <p class="hint-text">알맞은 발음과 뜻을 4지선다에서 고르세요 (출제 범위: ${pool.length}개)</p>

        <div class="choice-grid">
          ${mcChoices.map((c, idx) => `
            <button type="button" class="choice-btn ta-choice-btn" data-idx="${idx}">${c.label}</button>
          `).join('')}
        </div>

        <div id="taFeedback" style="min-height:24px; font-weight:700; margin-top:12px;"></div>

        <div class="btn-row" style="margin-top:12px;">
          <button type="button" class="primary-btn" id="taStartBtn">
            ${timerRunning ? '↺ 재시작' : `▶ ${totalSec}초 타임어택 시작`}
          </button>
          <button type="button" class="secondary-btn" id="taSpeakBtn">🔊 듣기</button>
        </div>
      </div>
    `;

    bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);

    container.querySelectorAll('.ta-dur-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setDuration(Number(btn.dataset.sec));
        buildMultipleChoice(pool);
        renderTimeAttack(container, pool, filterHtml, onProgressChange);
      });
    });

    const startCountdown = () => {
      stopTimer();
      timeLeft = selectedDuration;
      score = 0;
      combo = 0;
      timerRunning = true;
      buildMultipleChoice(pool);
      renderTimeAttack(container, pool, filterHtml, onProgressChange);

      timerId = setInterval(() => {
        timeLeft -= 1;
        const safeLeft = Math.max(0, timeLeft);
        const tEl = document.getElementById('taTimeText');
        const bEl = document.getElementById('taTimerBar');
        if (tEl) tEl.textContent = String(safeLeft);
        if (bEl) {
          bEl.style.width = `${Math.max(0, Math.round((safeLeft / selectedDuration) * 100))}%`;
        }

        if (timeLeft <= 0) {
          stopTimer();
          DB.recordGameClear(score, true, activeQuizCategory);
          if (typeof onProgressChange === 'function') onProgressChange();
          const fb = document.getElementById('taFeedback');
          if (fb) {
            fb.style.color = 'var(--accent)';
            fb.textContent = `⏰ ${selectedDuration}초 종료! 최종 점수: ${score}점`;
          }
          const startBtn = document.getElementById('taStartBtn');
          if (startBtn) startBtn.textContent = `▶ ${selectedDuration}초 타임어택 시작`;
        }
      }, 1000);
    };

    document.getElementById('taStartBtn')?.addEventListener('click', startCountdown);
    document.getElementById('taSpeakBtn')?.addEventListener('click', () => {
      if (window.StudyModule?.speakText) window.StudyModule.speakText(currentQuestion.jp);
    });

    container.querySelectorAll('.ta-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!timerRunning && timeLeft <= 0) return;
        const idx = Number(btn.dataset.idx);
        const choice = mcChoices[idx];
        const fb = document.getElementById('taFeedback');

        if (choice && choice.isCorrect) {
          combo += 1;
          score += 10 + Math.min(20, combo * 2);
          DB.recordQuiz(true, currentQuestion, `타임어택(${selectedDuration}초)`, activeQuizCategory);
          if (fb) {
            fb.style.color = 'var(--st-mastered)';
            fb.textContent = `⭕ 정답! (${currentQuestion.jp} = ${formatMeaningCard(currentQuestion)})`;
          }
        } else {
          combo = 0;
          DB.recordQuiz(false, currentQuestion, `타임어택(${selectedDuration}초) 오답`, activeQuizCategory);
          if (fb) {
            fb.style.color = 'var(--danger)';
            fb.textContent = `❌ 오답! '${currentQuestion.jp}'는 ${formatMeaningCard(currentQuestion)}입니다.`;
          }
        }

        if (typeof onProgressChange === 'function') onProgressChange();
        setTimeout(() => {
          if (qMode !== 'timeattack') return;
          const nextPool = resolvePool(activeQuizCategory);
          buildMultipleChoice(nextPool.length ? nextPool : pool);
          const nextFilterHtml = buildQuizFilterBarHtml(activeQuizCategory, getBaseCategoryItems(activeQuizCategory), nextPool);
          renderTimeAttack(container, nextPool.length ? nextPool : pool, nextFilterHtml, onProgressChange);
        }, 420);
      });
    });
  }

  function renderTileQuiz(container, pool, filterHtml, onProgressChange) {
    if (!currentQuestion) return;
    const target = cleanTarget(currentQuestion.jp);
    const total = currentQuestion.totalCount || 1;
    const remaining = currentQuestion.remainingCount ?? 0;
    const solved = Math.max(0, total - remaining);

    container.innerHTML = `
      ${filterHtml}
      <div class="card quiz-box">
        <div class="card-title-row" style="margin-bottom:4px;">
          <span class="metric-pill">${currentQuestion.isWord ? '📖 단어 중심 출제' : '🔤 문자 출제'}</span>
          <span class="hint-text">미출제 ${remaining}문제 남음 (${solved}/${total} 완료)</span>
        </div>

        ${tileCycleResetNotice ? `
          <div style="margin-bottom:8px; padding:6px 10px; border-radius:8px; background:var(--accent-soft); color:var(--accent); font-size:0.76rem; font-weight:700;">
            ${tileCycleResetNotice}
          </div>
        ` : ''}

        <div class="quiz-emoji">${currentQuestion.emoji || '🖼️'}</div>
        <h3>뜻: <span class="meaning-mask">${currentQuestion.meaning || ''}</span></h3>
        <p class="hint-text" style="margin-top:4px;">
          그림과 한글 뜻을 보고 글자 타일을 순서대로 눌러 완성하세요 (${target.length}글자 · <span class="hint-mask">${currentQuestion.romaji || ''}</span>)
        </p>

        <div class="answer-slots">
          ${Array.from({ length: Math.max(1, target.length) }).map((_, idx) => `
            <div class="slot-box jp-font">${selectedTiles[idx] ? selectedTiles[idx].char : ''}</div>
          `).join('')}
        </div>

        <div class="tile-pool">
          ${tilePool.map(t => `
            <button type="button" class="tile-btn jp-font" data-tid="${t.id}" ${t.used ? 'disabled' : ''}>${t.char}</button>
          `).join('')}
        </div>

        <div id="tileFeedback" style="min-height:24px; font-weight:700; margin-bottom:12px;"></div>

        <div class="btn-row">
          <button type="button" class="secondary-btn" id="clearTilesBtn">다시 선택</button>
          <button type="button" class="primary-btn" id="checkTileBtn">정답 확인</button>
          <button type="button" class="secondary-btn" id="nextTileBtn">다음 문제 ▶</button>
          <button type="button" class="btn" id="resetTileHistoryBtn" style="font-size:0.74rem;">출제 이력 초기화</button>
        </div>
      </div>
    `;

    bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);

    container.querySelectorAll('.tile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (selectedTiles.length >= target.length) return;
        const tid = Number(btn.dataset.tid);
        const tile = tilePool.find(t => t.id === tid);
        if (tile && !tile.used) {
          tile.used = true;
          selectedTiles.push(tile);
          renderTileQuiz(container, pool, filterHtml, onProgressChange);
        }
      });
    });

    document.getElementById('clearTilesBtn')?.addEventListener('click', () => {
      tilePool.forEach(t => (t.used = false));
      selectedTiles = [];
      renderTileQuiz(container, pool, filterHtml, onProgressChange);
    });

    document.getElementById('checkTileBtn')?.addEventListener('click', () => {
      const answer = selectedTiles.map(t => t.char).join('');
      const fb = document.getElementById('tileFeedback');
      const recordTarget = currentQuestion.sourceItem || currentQuestion;
      if (answer === target) {
        DB.recordQuiz(true, recordTarget, '글자타일 퀴즈', activeQuizCategory);
        if (fb) {
          fb.style.color = 'var(--st-mastered)';
          fb.textContent = `🎉 정답입니다! (${target} · ${currentQuestion.romaji || ''})`;
        }
      } else {
        DB.recordQuiz(false, recordTarget, '글자타일 퀴즈 오답', activeQuizCategory);
        if (fb) {
          fb.style.color = 'var(--danger)';
          fb.textContent = `❌ 아쉬워요! 정답은 '${target}' (${currentQuestion.romaji || ''}) 입니다.`;
        }
      }
      if (typeof onProgressChange === 'function') onProgressChange();
    });

    document.getElementById('nextTileBtn')?.addEventListener('click', () => {
      const nextPool = resolvePool(activeQuizCategory);
      const activeList = nextPool.length ? nextPool : pool;
      buildTileQuestion(activeList);
      const nextFilterHtml = buildQuizFilterBarHtml(activeQuizCategory, getBaseCategoryItems(activeQuizCategory), activeList);
      renderTileQuiz(container, activeList, nextFilterHtml, onProgressChange);
    });

    document.getElementById('resetTileHistoryBtn')?.addEventListener('click', () => {
      resetTileHistory();
      buildTileQuestion(pool);
      renderTileQuiz(container, pool, filterHtml, onProgressChange);
    });
  }

  function renderInputQuiz(container, pool, filterHtml, onProgressChange) {
    if (!currentQuestion) return;
    const target = cleanTarget(currentQuestion.jp);

    container.innerHTML = `
      ${filterHtml}
      <div class="card quiz-box">
        <div class="quiz-emoji">${currentQuestion.emoji || '⌨️'}</div>
        <h3>뜻: <span class="meaning-mask">${currentQuestion.meaning || ''}</span></h3>
        <p class="hint-text" style="margin-top:4px;">일본어 또는 로마자(<span class="hint-mask">${currentQuestion.romaji || ''}</span>)를 직접 입력하세요</p>

        <input type="text" id="directInput" class="quiz-input jp-font" placeholder="예: あさ 또는 asa" autocomplete="off" />
        <div id="inputFeedback" style="min-height:24px; font-weight:700; margin-bottom:12px;"></div>

        <div class="btn-row">
          <button type="button" class="primary-btn" id="submitInputBtn">제출하기</button>
          <button type="button" class="secondary-btn" id="nextInputBtn">다음 문제 ▶</button>
        </div>
      </div>
    `;

    bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);

    const inputEl = document.getElementById('directInput');
    const checkAnswer = () => {
      const val = (inputEl?.value || '').trim().toLowerCase();
      const fb = document.getElementById('inputFeedback');
      if (!val) return;

      if (val === target || val === String(currentQuestion.romaji || '').toLowerCase()) {
        DB.recordQuiz(true, currentQuestion, '직접 입력 퀴즈', activeQuizCategory);
        if (fb) {
          fb.style.color = 'var(--st-mastered)';
          fb.textContent = `🎉 정답입니다! (${target} / ${currentQuestion.romaji || ''})`;
        }
      } else {
        DB.recordQuiz(false, currentQuestion, '직접 입력 퀴즈 오답', activeQuizCategory);
        if (fb) {
          fb.style.color = 'var(--danger)';
          fb.textContent = `❌ 오답입니다! 정답은 '${target}' (${currentQuestion.romaji || ''}) 입니다.`;
        }
      }
      if (typeof onProgressChange === 'function') onProgressChange();
    };

    document.getElementById('submitInputBtn')?.addEventListener('click', checkAnswer);
    inputEl?.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkAnswer();
    });

    document.getElementById('nextInputBtn')?.addEventListener('click', () => {
      const nextPool = resolvePool(activeQuizCategory);
      const activeList = nextPool.length ? nextPool : pool;
      buildInputQuestion(activeList);
      const nextFilterHtml = buildQuizFilterBarHtml(activeQuizCategory, getBaseCategoryItems(activeQuizCategory), activeList);
      renderInputQuiz(container, activeList, nextFilterHtml, onProgressChange);
    });
  }

  function renderMemoryGame(container, pool, filterHtml, onProgressChange) {
    clearMemoryTimer();
    const chosen = buildUniquePairSource(pool, 6);

    if (!chosen.length) {
      container.innerHTML = `
        ${filterHtml}
        <div class="card" style="text-align:center;">
          <h3 style="margin-bottom:6px;">🃏 카드 짝 맞추기 미니게임</h3>
          <p class="hint-text" style="margin-bottom:14px;">짝 맞추기 카드를 구성할 학습 데이터가 없습니다.</p>
          <div class="btn-row">
            <button type="button" class="secondary-btn" id="restartMemBtn">다시 시도</button>
          </div>
        </div>
      `;
      bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);
      document.getElementById('restartMemBtn')?.addEventListener('click', () => {
        renderMemoryGame(container, pool, filterHtml, onProgressChange);
      });
      return;
    }

    const deck = buildMemoryDeck(chosen);
    let flipped = [];
    let matchedCount = 0;

    container.innerHTML = `
      ${filterHtml}
      <div class="card" style="text-align:center;">
        <h3 style="margin-bottom:6px;">🃏 카드 짝 맞추기 미니게임</h3>
        <p class="hint-text" style="margin-bottom:14px;">
          일본어 카드와 발음/뜻 카드를 뒤집어 짝을 맞춰 보세요. (<span id="memProgressText">0 / ${chosen.length}</span>)
        </p>
        <div class="memory-grid" id="memGrid">
          ${deck.map((card, idx) => `
            <button type="button" class="mem-card ${card.isJp ? 'jp-font' : ''}" data-idx="${idx}" aria-label="카드 ${idx + 1}">?</button>
          `).join('')}
        </div>
        <div id="gameStatus" style="margin-top:14px; font-weight:700;"></div>
        <div class="btn-row" style="margin-top:12px;">
          <button type="button" class="secondary-btn" id="restartMemBtn">새 판 시작</button>
        </div>
      </div>
    `;

    bindQuizFilterEvents(container, activeQuizCategory, onProgressChange);

    const buttons = Array.from(container.querySelectorAll('.mem-card'));
    const progressEl = document.getElementById('memProgressText');
    const statusEl = document.getElementById('gameStatus');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (memoryFlipTimer) return;
        const idx = Number(btn.dataset.idx);
        const cardData = deck[idx];
        if (!cardData) return;
        if (btn.classList.contains('matched') || btn.classList.contains('flipped') || flipped.length >= 2) return;

        btn.classList.add('flipped');
        btn.innerHTML = cardData.isJp
          ? `<span>${cardData.text}</span>`
          : `<span class="meaning-mask">${cardData.text}</span>`;

        if (cardData.isJp && window.StudyModule?.speakText) {
          window.StudyModule.speakText(cardData.text);
        }

        flipped.push({ idx, btn, card: cardData });

        if (flipped.length === 2) {
          const [first, second] = flipped;
          if (first.card.pairId === second.card.pairId) {
            first.btn.classList.add('matched');
            second.btn.classList.add('matched');
            matchedCount += 1;
            flipped = [];

            if (progressEl) progressEl.textContent = `${matchedCount} / ${chosen.length}`;

            if (matchedCount === chosen.length) {
              DB.recordGameClear(0, false, activeQuizCategory);
              if (statusEl) statusEl.textContent = '🎊 모든 짝을 맞혔습니다! 미니게임 클리어!';
              if (typeof onProgressChange === 'function') onProgressChange();
            }
          } else {
            DB.recordQuiz(false, first.card.item, '카드 짝 맞추기 오답', activeQuizCategory);
            if (typeof onProgressChange === 'function') onProgressChange();
            memoryFlipTimer = setTimeout(() => {
              first.btn.classList.remove('flipped');
              second.btn.classList.remove('flipped');
              first.btn.textContent = '?';
              second.btn.textContent = '?';
              flipped = [];
              memoryFlipTimer = null;
            }, 650);
          }
        }
      });
    });

    document.getElementById('restartMemBtn')?.addEventListener('click', () => {
      const nextPool = resolvePool(activeQuizCategory);
      const activeList = nextPool.length ? nextPool : pool;
      const nextFilterHtml = buildQuizFilterBarHtml(activeQuizCategory, getBaseCategoryItems(activeQuizCategory), activeList);
      renderMemoryGame(container, activeList, nextFilterHtml, onProgressChange);
    });
  }

  function getActiveSpeakingText() {
    return currentQuestion && currentQuestion.jp ? currentQuestion.jp : 'あ';
  }

  return {
    setMode,
    setDuration,
    setCustomPool,
    clearCustomPool,
    resetTileHistory,
    resetStateForCategory,
    render,
    stopTimer,
    getActiveSpeakingText
  };
})();

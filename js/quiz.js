// 학습 영역별 독립 퀴즈 및 미니게임 모듈 (QuizModule) — 영역별 맞춤 필터 + 4지선다 힌트 토글 연동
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

  // 영역별 퀴즈 필터 상태
  let filterCollapsed = false;
  let quizFilter = {
    subType: 'all',   // kana: 'all' | 'basic' | 'dakuon' | 'handakuon' | 'yoon'
    row: 'all',       // kana: 'all' | 'あ행'...
    situations: [],   // vocab: 다중 선택
    levels: [],       // vocab: [1..5] 다중 선택
    status: 'all',    // 'all' | 'unlearned' | 'learning' | 'hard' | 'mastered' | 'favorite'
    query: ''
  };

  const DEFAULT_SITUATIONS = [
    '새로운 만남·자기소개',
    '일상대화',
    '이자카야',
    '식당·카페',
    '지하철에서',
    '공항',
    '쇼핑·편의점'
  ];

  const DEFAULT_LEVELS = {
    1: { short: '1레벨', label: '1레벨 (초급)' },
    2: { short: '2레벨', label: '2레벨 (기초)' },
    3: { short: '3레벨 (실용)' },
    4: { short: '4레벨 (빈출)' },
    5: { short: '5레벨 (심화)' }
  };

  const KANA_TILE_BANK = [
    'あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ',
    'さ', 'し', 'す', 'せ', 'そ', 'た', 'ち', 'つ', 'て', 'と',
    'な', 'に', 'ぬ', 'ね', 'の', 'は', 'ひ', 'ふ', 'へ', 'ほ',
    'ま', 'み', 'む', 'め', 'も', 'や', 'ゆ', 'よ',
    'ら', 'り', 'る', 'れ', 'ろ', 'わ', 'を', 'ん',
    'が', 'ぎ', 'ぐ', 'げ', 'ご', 'ざ', 'じ', 'ず', 'ぜ', 'ぞ',
    'だ', 'で', 'ど', 'ば', 'び', 'ぶ', 'べ', 'ぼ', 'ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'
  ];

  function isVocabCategory(cat) {
    return ['noun', 'i_adj', 'na_adj', 'verb'].includes(cat);
  }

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

  function getAllItems() {
    if (window.ContentDB && typeof window.ContentDB.getAllItems === 'function') {
      const items = window.ContentDB.getAllItems();
      if (Array.isArray(items)) return items.filter(Boolean);
    }
    return Array.isArray(window.JP_DATA && window.JP_DATA.items)
      ? window.JP_DATA.items.filter(Boolean)
      : [];
  }

  function getCategoryBaseItems(cat) {
    const targetCat = cat || activeQuizCategory || 'hiragana';
    if (window.ContentDB && typeof window.ContentDB.getByCategory === 'function') {
      const list = window.ContentDB.getByCategory(targetCat);
      if (Array.isArray(list)) return list.filter(item => item && item.id);
    }
    return getAllItems().filter(item => item && item.id && item.category === targetCat);
  }

  function getItemStatus(id) {
    if (window.DB && typeof window.DB.getStatus === 'function') {
      return window.DB.getStatus(id) || 'unlearned';
    }
    return 'unlearned';
  }

  function isItemFavorite(id) {
    if (window.DB && typeof window.DB.isFavorite === 'function') {
      return Boolean(window.DB.isFavorite(id));
    }
    return false;
  }

  function resetQuizFilterState() {
    quizFilter = {
      subType: 'all',
      row: 'all',
      situations: [],
      levels: [],
      status: 'all',
      query: ''
    };
  }

  function hasActiveFilter() {
    if (Array.isArray(customPool) && customPool.length > 0) return true;
    return (
      quizFilter.subType !== 'all' ||
      quizFilter.row !== 'all' ||
      quizFilter.situations.length > 0 ||
      quizFilter.levels.length > 0 ||
      quizFilter.status !== 'all' ||
      String(quizFilter.query || '').trim() !== ''
    );
  }

  function resetTileHistory() {
    usedTileQuestionKeys = new Set();
    tileCycleResetNotice = '';
  }

  function resetStateForCategory(cat) {
    stopTimer();
    clearMemoryTimer();
    activeQuizCategory = cat || 'hiragana';
    customPool = null;
    currentQuestion = null;
    mcChoices = [];
    selectedTiles = [];
    tilePool = [];
    score = 0;
    combo = 0;
    timeLeft = selectedDuration;
    resetQuizFilterState();
    resetTileHistory();
  }

  function setCustomPool(itemsList) {
    customPool = Array.isArray(itemsList) && itemsList.length ? [...itemsList] : null;
    currentQuestion = null;
    mcChoices = [];
    selectedTiles = [];
    tilePool = [];
    resetTileHistory();
  }

  function clearCustomPool() {
    customPool = null;
    currentQuestion = null;
    mcChoices = [];
    selectedTiles = [];
    tilePool = [];
    resetTileHistory();
  }

  function applyQuizFilters(baseItems) {
    const q = String(quizFilter.query || '').trim().toLowerCase();
    const sitSet = new Set(quizFilter.situations);
    const lvlSet = new Set(quizFilter.levels.map(Number));

    return (baseItems || []).filter(item => {
      if (!item || !item.id) return false;

      // 가나 구분 필터
      if (!isVocabCategory(activeQuizCategory) && quizFilter.subType !== 'all') {
        const st = item.subType || 'basic';
        if (st !== quizFilter.subType) return false;
      }

      // 가나 행 필터
      if (!isVocabCategory(activeQuizCategory) && quizFilter.row !== 'all') {
        if (item.row !== quizFilter.row) return false;
      }

      // 품사 상황별 필터 (OR 조합)
      if (isVocabCategory(activeQuizCategory) && sitSet.size > 0) {
        const itemSits = Array.isArray(item.situation)
          ? item.situation
          : (item.situation ? [item.situation] : []);
        if (!itemSits.some(s => sitSet.has(s))) return false;
      }

      // 품사 난이도 필터 (OR 조합)
      if (isVocabCategory(activeQuizCategory) && lvlSet.size > 0) {
        if (!lvlSet.has(Number(item.level))) return false;
      }

      // 학습상태 필터
      if (quizFilter.status !== 'all') {
        if (quizFilter.status === 'favorite') {
          if (!isItemFavorite(item.id)) return false;
        } else if (getItemStatus(item.id) !== quizFilter.status) {
          return false;
        }
      }

      // 키워드 검색
      if (q) {
        const jp = String(item.jp || '').toLowerCase();
        const kanji = String(item.kanji || '').toLowerCase();
        const romaji = String(item.romaji || '').toLowerCase();
        const meaning = String(item.meaning || '').toLowerCase();
        if (!jp.includes(q) && !kanji.includes(q) && !romaji.includes(q) && !meaning.includes(q)) {
          return false;
        }
      }

      return true;
    });
  }

  function resolvePool(categoryOrPool) {
    if (Array.isArray(categoryOrPool) && categoryOrPool.length) {
      return categoryOrPool.filter(item => item && item.id);
    }
    if (Array.isArray(customPool) && customPool.length) {
      return applyQuizFilters(customPool.filter(item => item && item.id));
    }

    const cat = typeof categoryOrPool === 'string' ? categoryOrPool : activeQuizCategory;
    activeQuizCategory = cat || 'hiragana';

    const base = getCategoryBaseItems(activeQuizCategory);
    return applyQuizFilters(base);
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

  function formatChoiceMeaningOnly(item) {
    const meaning = String(item?.meaning || '').trim();
    if (meaning) return meaning;
    const romaji = String(item?.romaji || '').trim();
    return romaji || cleanTarget(item?.jp) || '학습 카드';
  }

  function getAvailableSituations(baseItems) {
    const list = [];
    (baseItems || []).forEach(item => {
      const sits = Array.isArray(item.situation)
        ? item.situation
        : (item.situation ? [item.situation] : []);
      sits.forEach(s => {
        if (s && !list.includes(s)) list.push(s);
      });
    });
    if (list.length > 0) return list;
    if (window.ContentDB && typeof window.ContentDB.getNounSituations === 'function') {
      const dbSits = window.ContentDB.getNounSituations();
      if (Array.isArray(dbSits) && dbSits.length) return dbSits;
    }
    return DEFAULT_SITUATIONS;
  }

  function getAvailableRows(baseItems) {
    if (window.ContentDB && typeof window.ContentDB.getRows === 'function') {
      const rows = window.ContentDB.getRows(activeQuizCategory);
      if (Array.isArray(rows) && rows.length) return rows;
    }
    return Array.from(new Set((baseItems || []).map(i => i.row).filter(Boolean)));
  }

  function renderFilterPanelHtml(baseItems, filteredCount) {
    const totalCount = baseItems.length;
    const active = hasActiveFilter();

    let bodyHtml = '';
    if (!filterCollapsed) {
      if (isVocabCategory(activeQuizCategory)) {
        const situations = getAvailableSituations(baseItems);
        const levelMetaMap = (window.ContentDB && window.ContentDB.nounLevels) || DEFAULT_LEVELS;

        bodyHtml = `
          <div style="margin-top:10px; display:flex; flex-direction:column; gap:10px;">
            <div>
              <div class="hint-text" style="font-weight:700; margin-bottom:5px;">📍 상황별 선택 (복수 선택 가능)</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <button type="button" class="btn qf-sit-all ${quizFilter.situations.length === 0 ? 'primary' : ''}" style="padding:4px 10px; font-size:0.76rem;">전체</button>
                ${situations.map(sit => {
                  const isOn = quizFilter.situations.includes(sit);
                  return `<button type="button" class="btn qf-sit-btn ${isOn ? 'primary' : ''}" data-sit="${escapeAttr(sit)}" style="padding:4px 10px; font-size:0.76rem;">${escapeHtml(sit)}</button>`;
                }).join('')}
              </div>
            </div>

            <div>
              <div class="hint-text" style="font-weight:700; margin-bottom:5px;">📶 난이도별 선택 (1~5레벨 복수 선택)</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <button type="button" class="btn qf-lvl-all ${quizFilter.levels.length === 0 ? 'primary' : ''}" style="padding:4px 10px; font-size:0.76rem;">전체 레벨</button>
                ${[1, 2, 3, 4, 5].map(lvl => {
                  const isOn = quizFilter.levels.includes(lvl);
                  const meta = levelMetaMap[lvl] || DEFAULT_LEVELS[lvl];
                  return `<button type="button" class="btn qf-lvl-btn ${isOn ? 'primary' : ''}" data-lvl="${lvl}" title="${escapeAttr(meta.label || '')}" style="padding:4px 10px; font-size:0.76rem;">${escapeHtml(meta.short || `${lvl}레벨`)}</button>`;
                }).join('')}
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <select id="qfStatusSelect" class="filter-select" style="padding:6px 10px; font-size:0.8rem;">
                <option value="all" ${quizFilter.status === 'all' ? 'selected' : ''}>전체 상태</option>
                <option value="unlearned" ${quizFilter.status === 'unlearned' ? 'selected' : ''}>❌ 미학습</option>
                <option value="learning" ${quizFilter.status === 'learning' ? 'selected' : ''}>❗️ 학습중</option>
                <option value="hard" ${quizFilter.status === 'hard' ? 'selected' : ''}>🔥 어려움</option>
                <option value="mastered" ${quizFilter.status === 'mastered' ? 'selected' : ''}>✅ 학습완료</option>
                <option value="favorite" ${quizFilter.status === 'favorite' ? 'selected' : ''}>⭐ 즐겨찾기</option>
              </select>
              <input
                type="search"
                id="qfSearchInput"
                class="filter-input"
                value="${escapeAttr(quizFilter.query)}"
                placeholder="단어·발음·뜻 검색..."
                style="flex:1; min-width:150px; padding:6px 10px; font-size:0.8rem;"
              />
            </div>
          </div>
        `;
      } else {
        const rows = getAvailableRows(baseItems);
        const subTypes = [
          { val: 'all', label: '전체 구분' },
          { val: 'basic', label: '기본 46자' },
          { val: 'dakuon', label: '탁음' },
          { val: 'handakuon', label: '반탁음' },
          { val: 'yoon', label: '요음' }
        ];

        bodyHtml = `
          <div style="margin-top:10px; display:flex; flex-direction:column; gap:10px;">
            <div>
              <div class="hint-text" style="font-weight:700; margin-bottom:5px;">🔤 문자 구분</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                ${subTypes.map(st => `
                  <button type="button" class="btn qf-sub-btn ${quizFilter.subType === st.val ? 'primary' : ''}" data-sub="${st.val}" style="padding:4px 10px; font-size:0.76rem;">${st.label}</button>
                `).join('')}
              </div>
            </div>

            <div>
              <div class="hint-text" style="font-weight:700; margin-bottom:5px;">📋 행 선택</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <button type="button" class="btn qf-row-btn ${quizFilter.row === 'all' ? 'primary' : ''}" data-row="all" style="padding:4px 9px; font-size:0.75rem;">전체 행</button>
                ${rows.map(r => `
                  <button type="button" class="btn qf-row-btn ${quizFilter.row === r ? 'primary' : ''}" data-row="${escapeAttr(r)}" style="padding:4px 9px; font-size:0.75rem;">${escapeHtml(r)}</button>
                `).join('')}
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <select id="qfStatusSelect" class="filter-select" style="padding:6px 10px; font-size:0.8rem;">
                <option value="all" ${quizFilter.status === 'all' ? 'selected' : ''}>전체 상태</option>
                <option value="unlearned" ${quizFilter.status === 'unlearned' ? 'selected' : ''}>❌ 미학습</option>
                <option value="learning" ${quizFilter.status === 'learning' ? 'selected' : ''}>❗️ 학습중</option>
                <option value="hard" ${quizFilter.status === 'hard' ? 'selected' : ''}>🔥 어려움</option>
                <option value="mastered" ${quizFilter.status === 'mastered' ? 'selected' : ''}>✅ 학습완료</option>
                <option value="favorite" ${quizFilter.status === 'favorite' ? 'selected' : ''}>⭐ 즐겨찾기</option>
              </select>
              <input
                type="search"
                id="qfSearchInput"
                class="filter-input"
                value="${escapeAttr(quizFilter.query)}"
                placeholder="문자·발음·뜻 검색..."
                style="flex:1; min-width:150px; padding:6px 10px; font-size:0.8rem;"
              />
            </div>
          </div>
        `;
      }
    }

    return `
      <div class="card" style="margin-bottom:12px; padding:12px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-weight:800; font-size:0.9rem;">🎯 출제 범위 필터</span>
            <span class="metric-pill">선택됨: <strong>${filteredCount}</strong> / ${totalCount}개</span>
            ${Array.isArray(customPool) && customPool.length ? `<span class="metric-pill" style="background:var(--accent-soft); color:var(--accent);">단어장 연동 중</span>` : ''}
          </div>
          <div style="display:flex; gap:6px;">
            ${active ? `<button type="button" class="btn" id="qfResetBtn" style="padding:4px 10px; font-size:0.76rem;">필터 초기화</button>` : ''}
            <button type="button" class="btn" id="qfToggleCollapseBtn" style="padding:4px 10px; font-size:0.76rem;">
              ${filterCollapsed ? '필터 펼치기 ▼' : '필터 접기 ▲'}
            </button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function bindFilterPanelEvents(container, onFilterApplied) {
    document.getElementById('qfToggleCollapseBtn')?.addEventListener('click', () => {
      filterCollapsed = !filterCollapsed;
      onFilterApplied(false);
    });

    document.getElementById('qfResetBtn')?.addEventListener('click', () => {
      customPool = null;
      resetQuizFilterState();
      onFilterApplied(true);
    });

    // 품사: 상황별
    document.querySelector('.qf-sit-all')?.addEventListener('click', () => {
      quizFilter.situations = [];
      onFilterApplied(true);
    });
    container.querySelectorAll('.qf-sit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sit = btn.dataset.sit;
        if (!sit) return;
        if (quizFilter.situations.includes(sit)) {
          quizFilter.situations = quizFilter.situations.filter(s => s !== sit);
        } else {
          quizFilter.situations = [...quizFilter.situations, sit];
        }
        onFilterApplied(true);
      });
    });

    // 품사: 난이도
    document.querySelector('.qf-lvl-all')?.addEventListener('click', () => {
      quizFilter.levels = [];
      onFilterApplied(true);
    });
    container.querySelectorAll('.qf-lvl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.lvl);
        if (!lvl) return;
        if (quizFilter.levels.includes(lvl)) {
          quizFilter.levels = quizFilter.levels.filter(l => l !== lvl);
        } else {
          quizFilter.levels = [...quizFilter.levels, lvl];
        }
        onFilterApplied(true);
      });
    });

    // 가나: 구분 & 행
    container.querySelectorAll('.qf-sub-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        quizFilter.subType = btn.dataset.sub || 'all';
        onFilterApplied(true);
      });
    });
    container.querySelectorAll('.qf-row-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        quizFilter.row = btn.dataset.row || 'all';
        onFilterApplied(true);
      });
    });

    // 공통: 상태 & 검색
    document.getElementById('qfStatusSelect')?.addEventListener('change', e => {
      quizFilter.status = e.target.value || 'all';
      onFilterApplied(true);
    });

    document.getElementById('qfSearchInput')?.addEventListener('input', e => {
      quizFilter.query = e.target.value || '';
      onFilterApplied(true);
    });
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
        const isVocabCat = isVocabCategory(item.category);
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
            isWord: isMultiChar || isVocabCat,
            wordIndex: -1
          },
          isVocabCat ? 6 : (isMultiChar ? 5 : 1)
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
      tileCycleResetNotice = '현재 영역의 문제를 모두 풀어서 새 라운드를 시작했습니다!';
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

    const poolChars = pool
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
    const safePool = Array.isArray(pool) ? pool : resolvePool(pool);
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

    // 필터된 풀이 4개 미만이어도 오답 보기를 채울 수 있도록 같은 카테고리 전체 풀에서 보충
    const fallbackPool = getCategoryBaseItems(activeQuizCategory);
    const distractorSource = pool.length >= 4 ? pool : (fallbackPool.length >= 4 ? fallbackPool : getAllItems());

    const usedMeanings = new Set([formatChoiceMeaningOnly(targetItem)]);
    const others = [];
    const shuffled = distractorSource
      .filter(i => i && i.id !== targetItem.id)
      .sort(() => Math.random() - 0.5);

    for (const cand of shuffled) {
      const label = formatChoiceMeaningOnly(cand);
      if (!label || usedMeanings.has(label)) continue;
      usedMeanings.add(label);
      others.push(cand);
      if (others.length >= 3) break;
    }

    const options = [targetItem, ...others].sort(() => Math.random() - 0.5);
    mcChoices = options.map(opt => ({
      id: opt.id,
      label: formatChoiceMeaningOnly(opt),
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

  function render(category, onProgressChange) {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    if (typeof category === 'string' && category !== activeQuizCategory) {
      resetStateForCategory(category);
    }

    const baseItems = getCategoryBaseItems(activeQuizCategory);
    const pool = resolvePool(category);
    const catLabel = window.ContentDB?.getCategoryLabel
      ? window.ContentDB.getCategoryLabel(activeQuizCategory)
      : activeQuizCategory;

    const filterHtml = renderFilterPanelHtml(baseItems, pool.length);
    const onFilterApplied = (resetQuestion = true) => {
      if (resetQuestion) {
        currentQuestion = null;
        mcChoices = [];
        selectedTiles = [];
        tilePool = [];
        resetTileHistory();
      }
      render(activeQuizCategory, onProgressChange);
    };

    if (!baseItems.length) {
      clearMemoryTimer();
      container.innerHTML = `<div class="card"><p class="hint-text">현재 선택된 [${catLabel}] 영역에 출제할 데이터가 없습니다.</p></div>`;
      return;
    }

    if (!pool.length) {
      stopTimer();
      clearMemoryTimer();
      container.innerHTML = `
        ${filterHtml}
        <div class="card" style="text-align:center;">
          <p class="hint-text" style="margin-bottom:10px;">선택한 필터 조건에 맞는 항목이 없습니다.</p>
          <button type="button" class="primary-btn" id="qfEmptyResetBtn">필터 초기화</button>
        </div>
      `;
      bindFilterPanelEvents(container, onFilterApplied);
      document.getElementById('qfEmptyResetBtn')?.addEventListener('click', () => {
        customPool = null;
        resetQuizFilterState();
        onFilterApplied(true);
      });
      return;
    }

    if (qMode === 'timeattack') {
      clearMemoryTimer();
      if (!currentQuestion || !mcChoices.length) buildMultipleChoice(pool);
      renderTimeAttack(container, pool, filterHtml, onFilterApplied, onProgressChange);
    } else if (qMode === 'tile') {
      stopTimer();
      clearMemoryTimer();
      if (!currentQuestion || !tilePool.length || !currentQuestion.questionKey) {
        buildTileQuestion(pool);
      }
      renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
    } else if (qMode === 'input') {
      stopTimer();
      clearMemoryTimer();
      if (!currentQuestion) buildInputQuestion(pool);
      renderInputQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
    } else if (qMode === 'memory') {
      stopTimer();
      renderMemoryGame(container, pool, filterHtml, onFilterApplied, onProgressChange);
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

  function renderTimeAttack(container, pool, filterHtml, onFilterApplied, onProgressChange) {
    if (!currentQuestion) return;
    const totalSec = selectedDuration || 60;
    const shownTime = timerRunning ? Math.max(0, timeLeft) : totalSec;
    const pct = Math.max(0, Math.min(100, Math.round((shownTime / totalSec) * 100)));
    const hintText = String(currentQuestion.romaji || '').trim() || '발음 힌트 없음';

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

        <div class="jp-font" style="font-size:3.6rem; font-weight:900; margin:12px 0;">
          ${currentQuestion.jp || 'あ'}
        </div>
        <p class="hint-text">알맞은 뜻을 4지선다에서 고르세요 (출제 풀: ${pool.length}개)</p>
        <p class="hint-text" style="margin-top:4px; font-weight:700;">
          💡 힌트: <span class="hint-mask">${escapeHtml(hintText)}</span>
        </p>

        <div class="choice-grid">
          ${mcChoices.map((c, idx) => `
            <button type="button" class="choice-btn ta-choice-btn" data-idx="${idx}">${escapeHtml(c.label)}</button>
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

    bindFilterPanelEvents(container, onFilterApplied);

    container.querySelectorAll('.ta-dur-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setDuration(Number(btn.dataset.sec));
        buildMultipleChoice(pool);
        renderTimeAttack(container, pool, filterHtml, onFilterApplied, onProgressChange);
      });
    });

    const startCountdown = () => {
      stopTimer();
      timeLeft = selectedDuration;
      score = 0;
      combo = 0;
      timerRunning = true;
      buildMultipleChoice(pool);
      renderTimeAttack(container, pool, filterHtml, onFilterApplied, onProgressChange);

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
          buildMultipleChoice(pool);
          renderTimeAttack(container, pool, filterHtml, onFilterApplied, onProgressChange);
        }, 420);
      });
    });
  }

  function renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange) {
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
        <h3>뜻: <span class="meaning-mask">${escapeHtml(currentQuestion.meaning || '')}</span></h3>
        <p class="hint-text" style="margin-top:4px;">
          그림과 한글 뜻을 보고 글자 타일을 순서대로 눌러 완성하세요 (${target.length}글자 · <span class="hint-mask">${escapeHtml(currentQuestion.romaji || '')}</span>)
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

    bindFilterPanelEvents(container, onFilterApplied);

    container.querySelectorAll('.tile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (selectedTiles.length >= target.length) return;
        const tid = Number(btn.dataset.tid);
        const tile = tilePool.find(t => t.id === tid);
        if (tile && !tile.used) {
          tile.used = true;
          selectedTiles.push(tile);
          renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
        }
      });
    });

    document.getElementById('clearTilesBtn')?.addEventListener('click', () => {
      tilePool.forEach(t => (t.used = false));
      selectedTiles = [];
      renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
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
      buildTileQuestion(pool);
      renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
    });

    document.getElementById('resetTileHistoryBtn')?.addEventListener('click', () => {
      resetTileHistory();
      buildTileQuestion(pool);
      renderTileQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
    });
  }

  function renderInputQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange) {
    if (!currentQuestion) return;
    const target = cleanTarget(currentQuestion.jp);

    container.innerHTML = `
      ${filterHtml}
      <div class="card quiz-box">
        <div class="quiz-emoji">${currentQuestion.emoji || '⌨️'}</div>
        <h3>뜻: <span class="meaning-mask">${escapeHtml(currentQuestion.meaning || '')}</span></h3>
        <p class="hint-text" style="margin-top:4px;">일본어 또는 로마자(<span class="hint-mask">${escapeHtml(currentQuestion.romaji || '')}</span>)를 직접 입력하세요</p>

        <input type="text" id="directInput" class="quiz-input jp-font" placeholder="예: あさ 또는 asa" autocomplete="off" />
        <div id="inputFeedback" style="min-height:24px; font-weight:700; margin-bottom:12px;"></div>

        <div class="btn-row">
          <button type="button" class="primary-btn" id="submitInputBtn">제출하기</button>
          <button type="button" class="secondary-btn" id="nextInputBtn">다음 문제 ▶</button>
        </div>
      </div>
    `;

    bindFilterPanelEvents(container, onFilterApplied);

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
      buildInputQuestion(pool);
      renderInputQuiz(container, pool, filterHtml, onFilterApplied, onProgressChange);
    });
  }

  function renderMemoryGame(container, pool, filterHtml, onFilterApplied, onProgressChange) {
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
      bindFilterPanelEvents(container, onFilterApplied);
      document.getElementById('restartMemBtn')?.addEventListener('click', () => {
        renderMemoryGame(container, pool, filterHtml, onFilterApplied, onProgressChange);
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

    bindFilterPanelEvents(container, onFilterApplied);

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
          ? `<span>${escapeHtml(cardData.text)}</span>`
          : `<span class="meaning-mask">${escapeHtml(cardData.text)}</span>`;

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
      renderMemoryGame(container, pool, filterHtml, onFilterApplied, onProgressChange);
    });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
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

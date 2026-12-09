// 학습 메인 허브 모듈 (StudyModule) — StrokeDB, StudyKanaView, StudyVocabView 연동
const StudyModule = (() => {
  let currentCategory = 'hiragana';
  let currentMode = 'chart';
  let activeCharId = 'h_a';
  let fcIndex = 0;
  let fcFlipped = false;
  let fcShuffled = false;
  let fcShuffledIds = [];
  let selectedRow = 'all';
  let advSubFilter = 'all';
  let customPool = null;

  let strokeAnimTimer = null;
  let strokeAnimRafId = null;
  let strokeAnimSession = 0;
  let strokePaused = false;
  let strokeCurrentStep = 0;

  function isKanaCategory(cat = currentCategory) {
    return cat === 'hiragana' || cat === 'katakana';
  }

  function isVocabCategory(cat = currentCategory) {
    return window.StudyVocabView
      ? window.StudyVocabView.isVocabCategory(cat)
      : ['noun', 'i_adj', 'na_adj', 'verb'].includes(cat);
  }

  function getStatusDisplay(statusKey, { chartOnly = false } = {}) {
    const st = statusKey || DB.STATUS.UNLEARNED;
    const map = {
      [DB.STATUS.UNLEARNED]: { chartIcon: '❌️', icon: '❌', label: '미학습' },
      [DB.STATUS.LEARNING]:  { chartIcon: '❗️', icon: '❗️', label: '학습중' },
      [DB.STATUS.MASTERED]:  { chartIcon: '✅️', icon: '✅', label: '학습완료' },
      [DB.STATUS.HARD]:      { chartIcon: '🔥', icon: '🔥', label: '어려움' }
    };
    const info = map[st] || map[DB.STATUS.UNLEARNED];
    return chartOnly ? info.chartIcon : `${info.icon} ${info.label}`;
  }

  function getAllItems() {
    if (window.ContentDB && typeof window.ContentDB.getAllItems === 'function') {
      return window.ContentDB.getAllItems();
    }
    return (window.JP_DATA && window.JP_DATA.items) || [];
  }

  function getHiraganaBasicList() {
    if (window.ContentDB && typeof window.ContentDB.getHiraganaBasic === 'function') {
      return window.ContentDB.getHiraganaBasic();
    }
    return getAllItems().filter(
      item => item.category === 'hiragana' && !['dakuon', 'handakuon', 'yoon'].includes(item.subType)
    );
  }

  function getHiraganaAdvancedList(subType = 'all') {
    if (window.ContentDB && typeof window.ContentDB.getHiraganaAdvanced === 'function') {
      return window.ContentDB.getHiraganaAdvanced(subType);
    }
    const adv = getAllItems().filter(
      item => item.category === 'hiragana' && ['dakuon', 'handakuon', 'yoon'].includes(item.subType)
    );
    if (!subType || subType === 'all') return adv;
    return adv.filter(item => item.subType === subType);
  }

  function getHiraganaAllList() {
    return [...getHiraganaBasicList(), ...getHiraganaAdvancedList('all')];
  }

  function getKatakanaBasicList() {
    if (window.ContentDB && typeof window.ContentDB.getKatakanaBasic === 'function') {
      return window.ContentDB.getKatakanaBasic();
    }
    return getAllItems().filter(
      item => item.category === 'katakana' && !['dakuon', 'handakuon', 'yoon'].includes(item.subType)
    );
  }

  function getKatakanaAdvancedList(subType = 'all') {
    if (window.ContentDB && typeof window.ContentDB.getKatakanaAdvanced === 'function') {
      return window.ContentDB.getKatakanaAdvanced(subType);
    }
    const adv = getAllItems().filter(
      item => item.category === 'katakana' && ['dakuon', 'handakuon', 'yoon'].includes(item.subType)
    );
    if (!subType || subType === 'all') return adv;
    return adv.filter(item => item.subType === subType);
  }

  function getKatakanaAllList() {
    return [...getKatakanaBasicList(), ...getKatakanaAdvancedList('all')];
  }

  function getItemsByCategory(category) {
    if (Array.isArray(customPool) && customPool.length) return customPool;
    if (category === 'hiragana') return getHiraganaAllList();
    if (category === 'katakana') return getKatakanaAllList();
    if (category === 'noun' && window.ContentDB && typeof window.ContentDB.getNouns === 'function') {
      return window.ContentDB.getNouns();
    }
    const all = getAllItems();
    if (!category || category === 'all') return all;
    return all.filter(item => item.category === category);
  }

  function getItemById(id) {
    if (!id) return null;
    if (window.ContentDB && typeof window.ContentDB.getById === 'function') {
      return window.ContentDB.getById(id) || getAllItems().find(item => item.id === id) || null;
    }
    return getAllItems().find(item => item.id === id) || null;
  }

  function getVocabLevelMeta(lvl) {
    if (window.StudyVocabView) return window.StudyVocabView.getVocabLevelMeta(lvl);
    return { level: Number(lvl) || 1, short: `${lvl}레벨`, label: `${lvl}레벨`, desc: '' };
  }

  function buildCharacterStrokeList(item) {
    if (window.StrokeDB) return window.StrokeDB.buildCharacterStrokeList(item);
    return {
      chars: [item?.jp || 'あ'],
      strokes: [{ charIndex: 0, char: item?.jp || 'あ', d: 'M 20 50 L 80 50', tip: '1획' }]
    };
  }

  function getStrokeStartCoord(pathStr) {
    if (window.StrokeDB) return window.StrokeDB.getStrokeStartCoord(pathStr);
    return { x: 20, y: 20 };
  }

  function resetFlashcardShuffle() {
    fcShuffled = false;
    fcShuffledIds = [];
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function setFilteredPool(itemsList, targetId = null) {
    customPool = Array.isArray(itemsList) && itemsList.length ? [...itemsList] : null;
    resetFlashcardShuffle();
    if (customPool && targetId) {
      activeCharId = targetId;
      const foundIdx = customPool.findIndex(i => i.id === targetId);
      if (foundIdx >= 0) fcIndex = foundIdx;
    } else if (customPool && customPool.length) {
      activeCharId = customPool[0].id;
      fcIndex = 0;
    }
  }

  function clearFilteredPool() {
    customPool = null;
    resetFlashcardShuffle();
  }

  function stopStrokeAnimation() {
    strokeAnimSession += 1;
    if (strokeAnimTimer) {
      clearTimeout(strokeAnimTimer);
      strokeAnimTimer = null;
    }
    if (strokeAnimRafId) {
      cancelAnimationFrame(strokeAnimRafId);
      strokeAnimRafId = null;
    }
    strokePaused = false;
    strokeCurrentStep = 0;
  }

  function speakText(text) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      alert(`발음 안내: ${text} (현재 브라우저는 음성 합성을 지원하지 않습니다.)`);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const jaVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ja'));
      if (jaVoice) utter.voice = jaVoice;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn('TTS 재생 실패:', e);
    }
  }

  function syncSubTabVisibility() {
    const hiraBar = document.getElementById('hiraganaSubTabs');
    const genBar = document.getElementById('generalSubTabs');
    const isKana = isKanaCategory(currentCategory) && !customPool;

    hiraBar?.classList.toggle('hidden', !isKana);
    genBar?.classList.toggle('hidden', isKana);

    if (isKana && hiraBar) {
      const hasAdv = currentCategory === 'hiragana'
        ? getHiraganaAdvancedList('all').length > 0
        : getKatakanaAdvancedList('all').length > 0;
      const advBtn = hiraBar.querySelector('[data-mode="advanced_chart"]');
      if (advBtn) {
        advBtn.classList.toggle('hidden', !hasAdv);
        if (!hasAdv && currentMode === 'advanced_chart') {
          currentMode = 'chart';
        }
      }
    }

    const visibleBar = isKana ? hiraBar : genBar;
    const buttons = Array.from(visibleBar?.querySelectorAll('.sub-btn:not(.hidden)') || []);
    const hasCurrent = buttons.some(b => b.dataset.mode === currentMode);
    if (!hasCurrent && buttons.length) {
      currentMode = buttons[0].dataset.mode;
    }
    buttons.forEach(b => b.classList.toggle('active', b.dataset.mode === currentMode));
  }

  function setCategory(category, resetCustom = true) {
    stopStrokeAnimation();
    if (resetCustom) customPool = null;
    resetFlashcardShuffle();
    currentCategory = category || 'hiragana';
    currentMode = 'chart';
    fcIndex = 0;
    fcFlipped = false;
    selectedRow = 'all';
    advSubFilter = 'all';

    let list = [];
    if (!customPool && currentCategory === 'hiragana') list = getHiraganaBasicList();
    else if (!customPool && currentCategory === 'katakana') list = getKatakanaBasicList();
    else if (!customPool && isVocabCategory(currentCategory) && window.StudyVocabView) {
      list = window.StudyVocabView.getFilteredVocabList(currentCategory, getItemsByCategory(currentCategory));
    } else {
      list = getItemsByCategory(currentCategory);
    }

    if (list.length) {
      activeCharId = list[0].id;
    }
    syncSubTabVisibility();
  }

  function setMode(mode, charId = null) {
    stopStrokeAnimation();
    currentMode = mode || 'chart';
    fcFlipped = false;
    if (currentMode !== 'flashcard') {
      resetFlashcardShuffle();
    }

    const list = getActiveStudyList();
    if (charId && list.length) {
      activeCharId = charId;
      const idx = list.findIndex(item => item.id === charId);
      if (idx >= 0) fcIndex = idx;
    } else if (list.length && !list.some(i => i.id === activeCharId)) {
      activeCharId = list[0].id;
      fcIndex = 0;
    }

    syncSubTabVisibility();
  }

  function getActiveStudyList() {
    if (customPool && customPool.length) return customPool;
    if (currentCategory === 'hiragana') {
      if (currentMode === 'advanced_chart') return getHiraganaAdvancedList(advSubFilter);
      if (currentMode === 'examples' || currentMode === 'stroke') return getHiraganaAllList();
      return getHiraganaBasicList();
    }
    if (currentCategory === 'katakana') {
      if (currentMode === 'advanced_chart') return getKatakanaAdvancedList(advSubFilter);
      if (currentMode === 'examples' || currentMode === 'stroke') return getKatakanaAllList();
      return getKatakanaBasicList();
    }
    if (isVocabCategory(currentCategory) && window.StudyVocabView) {
      const base = getItemsByCategory(currentCategory);
      const filtered = window.StudyVocabView.getFilteredVocabList(currentCategory, base);
      return currentMode === 'flashcard' ? filtered : (filtered.length ? filtered : base);
    }
    return getItemsByCategory(currentCategory);
  }

  function getFlashcardDeck(baseItems) {
    if (!Array.isArray(baseItems) || !baseItems.length) return [];
    if (!fcShuffled || !fcShuffledIds.length) return baseItems;

    const mapById = new Map(baseItems.map(item => [item.id, item]));
    const ordered = [];
    fcShuffledIds.forEach(id => {
      if (mapById.has(id)) {
        ordered.push(mapById.get(id));
        mapById.delete(id);
      }
    });
    mapById.forEach(item => ordered.push(item));
    return ordered;
  }

  function getActiveSpeakingText() {
    const baseList = getActiveStudyList();
    const list = currentMode === 'flashcard' ? getFlashcardDeck(baseList) : baseList;
    const item = getItemById(activeCharId) || list[fcIndex] || list[0];
    if (!item) return currentCategory === 'katakana' ? 'ア' : 'あ';
    if (currentMode === 'examples' && Array.isArray(item.words) && item.words[0]) {
      return item.words[0].jp;
    }
    return item.jp;
  }

  function stepItem(delta) {
    const baseList = getActiveStudyList();
    const list = currentMode === 'flashcard' ? getFlashcardDeck(baseList) : baseList;
    if (!list.length) return;

    const curIdx = Math.max(0, list.findIndex(i => i.id === activeCharId));
    const nextIdx = (curIdx + delta + list.length) % list.length;
    activeCharId = list[nextIdx].id;
    fcIndex = nextIdx;
    fcFlipped = false;
    DB.touchItemAsSeen(activeCharId, currentCategory);
    stopStrokeAnimation();
    render(currentCategory, window.AppController?.refreshDashboard);
  }

  function toggleCurrentFavorite() {
    const item = getItemById(activeCharId);
    if (!item) return;
    DB.toggleFavorite(item.id, item.category || currentCategory);
    render(currentCategory, window.AppController?.refreshDashboard);
  }

  function toggleFlashcardOrStrokeAction() {
    if (currentMode === 'flashcard') {
      fcFlipped = !fcFlipped;
      render(currentCategory, window.AppController?.refreshDashboard);
    } else if (currentMode === 'stroke') {
      if (strokePaused) resumeStrokeAnimation();
      else pauseStrokeAnimation();
    }
  }

  function renderSummaryBanner(category) {
    const banner = document.getElementById('studySummaryBanner');
    if (!banner) return;

    const targetItems = customPool && customPool.length ? customPool : getItemsByCategory(category);
    const prog = DB.getCategoryProgress(targetItems, category);
    const reviewCount = DB.getReviewNeededItems(targetItems, category).length;

    const hiraAdvCount = getHiraganaAdvancedList('all').length;
    const kataAdvCount = getKatakanaAdvancedList('all').length;
    const catTotalCount = getItemsByCategory(category).length;

    const catTitleMap = {
      all: '필터 선택 항목',
      hiragana: hiraAdvCount > 0 ? `히라가나 (기본 46자 + 심화 ${hiraAdvCount}자)` : '히라가나 (50음도 46자)',
      katakana: kataAdvCount > 0 ? `가타카나 (기본 46자 + 심화 ${kataAdvCount}자)` : '가타카나 (50음도 46자)',
      noun: `명사 (${catTotalCount}개 · 상황별·난이도별)`,
      i_adj: `い형용사 (${catTotalCount}개 · 상황별·난이도별)`,
      na_adj: `な형용사 (${catTotalCount}개 · 상황별·난이도별)`,
      verb: `동사 (${catTotalCount}개 · 상황별·난이도별)`
    };

    const titleText = customPool && customPool.length
      ? `필터 선택 항목 (${prog.total}개)`
      : (catTitleMap[category] || '학습 영역');

    banner.innerHTML = `
      <div style="width:100%;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
          <div>
            <strong>${titleText} 진도표</strong>
            <span class="hint-text"> · 학습완료 ${prog.mastered}/${prog.total} (${prog.percent}%)</span>
            ${customPool && customPool.length ? `<button type="button" class="btn" id="clearCustomPoolBtn" style="margin-left:8px; padding:3px 8px; font-size:0.72rem;">전체 보기 복귀</button>` : ''}
          </div>
          <div class="summary-metrics">
            <span class="metric-pill">🎯 완료율 ${prog.percent}%</span>
            <span class="metric-pill">⭐ 즐겨찾기 ${prog.favoritesCount}</span>
            <span class="metric-pill">🔁 복습필요 ${reviewCount}</span>
            <span class="metric-pill">❗️ 학습중 ${prog.learning}</span>
          </div>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width:${prog.percent}%"></div>
        </div>
      </div>
    `;

    document.getElementById('clearCustomPoolBtn')?.addEventListener('click', () => {
      clearFilteredPool();
      render(currentCategory, window.AppController?.refreshDashboard);
    });
  }

  function getViewContext() {
    return {
      getCurrentCategory: () => currentCategory,
      getActiveCharId: () => activeCharId,
      setActiveCharId: id => { activeCharId = id; },
      getAdvSubFilter: () => advSubFilter,
      setAdvSubFilter: val => { advSubFilter = val; },
      setSelectedRow: val => { selectedRow = val; },
      getStatusDisplay,
      getItemById,
      getItemsByCategory,
      getHiraganaBasicList,
      getHiraganaAdvancedList,
      getKatakanaBasicList,
      getKatakanaAdvancedList,
      setFilteredPool,
      setMode,
      render,
      renderSummaryBanner,
      openCharDetailModal,
      speakText,
      stepItem
    };
  }

  function render(category = currentCategory, onProgressChange = null) {
    currentCategory = category || 'hiragana';
    syncSubTabVisibility();
    stopStrokeAnimation();

    const container = document.getElementById('studyContainer');
    if (!container) return;

    renderSummaryBanner(currentCategory);
    const ctx = getViewContext();

    if (isVocabCategory(currentCategory) && !customPool && currentMode === 'chart' && window.StudyVocabView) {
      window.StudyVocabView.renderVocabWorkspace(container, ctx, onProgressChange);
      return;
    }

    if (isVocabCategory(currentCategory) && !customPool && currentMode === 'flashcard' && window.StudyVocabView) {
      const filteredVocab = getActiveStudyList();
      renderFlashcard(container, filteredVocab, onProgressChange);
      return;
    }

    const items = getActiveStudyList();
    if (!items.length) {
      container.innerHTML = `
        <div class="card">
          <h3>아직 등록된 학습 항목이 없습니다</h3>
          <p class="hint-text" style="margin-top:6px;">
            다른 학습 영역을 선택하거나 필터 조건을 초기화해 보세요.
          </p>
        </div>
      `;
      return;
    }

    if (isKanaCategory(currentCategory) && !customPool && window.StudyKanaView) {
      if (currentMode === 'chart') window.StudyKanaView.renderKanaChart(container, ctx, onProgressChange);
      else if (currentMode === 'advanced_chart') window.StudyKanaView.renderAdvancedKanaChart(container, ctx, onProgressChange);
      else if (currentMode === 'flashcard') renderFlashcard(container, items, onProgressChange);
      else if (currentMode === 'stroke') renderStrokeAndTrace(container, items, onProgressChange);
      else if (currentMode === 'mnemonic') window.StudyKanaView.renderMnemonicTab(container, items, ctx, onProgressChange);
      else if (currentMode === 'examples') window.StudyKanaView.renderWordsAndExamplesTab(container, items, ctx, onProgressChange);
    } else {
      if (currentMode === 'flashcard') renderFlashcard(container, items, onProgressChange);
      else if (currentMode === 'stroke') renderStrokeAndTrace(container, items, onProgressChange);
      else if (window.StudyVocabView) window.StudyVocabView.renderGeneralList(container, items, ctx, onProgressChange);
    }
  }

  function openCharDetailById(id, onProgressChange) {
    openCharDetailModal(id, onProgressChange);
  }

  function openCharDetailModal(id, onProgressChange) {
    const item = getItemById(id);
    const modal = document.getElementById('charDetailModal');
    const body = document.getElementById('charModalBody');
    if (!item || !modal || !body) return;

    const targetCat = item.category || currentCategory;
    const isKana = isKanaCategory(targetCat);
    const currentStatus = DB.getStatus(item.id, targetCat);
    const isFav = DB.isFavorite(item.id, targetCat);
    const { strokes } = buildCharacterStrokeList(item);
    const sampleWords = (item.words || []).slice(0, 4);
    const sampleExamples = (item.examples || []).slice(0, 3);

    const subMetaHtml = isKana
      ? `${item.row || ''} · 총 <strong>${strokes.length}획</strong> · <span class="status-badge status-${currentStatus}">${getStatusDisplay(currentStatus, { chartOnly: false })}</span>`
      : `
        ${item.kanji ? `<strong class="jp-font" style="font-size:0.95rem; color:var(--text-primary);">한자: ${item.kanji}</strong> · ` : ''}
        ${item.level ? `<span style="padding:1px 7px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-weight:700; font-size:0.75rem;">${getVocabLevelMeta(item.level).label}</span> · ` : ''}
        <span class="status-badge status-${currentStatus}">${getStatusDisplay(currentStatus, { chartOnly: false })}</span>
        ${Array.isArray(item.situation) && item.situation.length ? `<div style="margin-top:5px; display:flex; flex-wrap:wrap; gap:4px;">${item.situation.map(s => `<span style="font-size:0.74rem; padding:2px 8px; border-radius:999px; background:var(--bg-elevated); border:1px solid var(--border);">📍 ${s}</span>`).join('')}</div>` : ''}
      `;

    const infoBlocksHtml = isKana
      ? `
        <div style="margin-bottom:10px;">
          <strong>🗣️ 발음 및 쓰는 법</strong>
          <p class="hint-mask" style="font-size:0.88rem; color:var(--text-secondary); margin-top:3px;">${item.pronTip || '자연스럽고 명확하게 발음하세요.'}</p>
        </div>
        <div style="margin-bottom:12px;">
          <strong>💡 암기·구성 팁</strong>
          <p class="hint-mask" style="font-size:0.88rem; color:var(--text-secondary); margin-top:3px;">${item.mnemonic || ''}</p>
        </div>
      `
      : `
        <div style="margin-bottom:10px; padding:9px 11px; border-radius:10px; background:var(--bg-elevated);">
          <strong>🈳 한자 뜻풀이 & 표기</strong>
          <p class="hint-mask" style="font-size:0.86rem; color:var(--text-secondary); margin-top:3px;">
            ${item.kanjiNote || (item.kanji ? `한자 표기: ${item.kanji}` : '한자 없이 히라가나 또는 가타카나로 표기하는 단어입니다.')}
          </p>
        </div>
        ${Array.isArray(item.collocations) && item.collocations.length ? `
          <div style="margin-bottom:12px;">
            <strong style="font-size:0.86rem; display:block; margin-bottom:5px;">🔗 자주 쓰는 짝꿍 표현</strong>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              ${item.collocations.map(c => `
                <button type="button" class="btn sample-tts-btn" data-tts="${c.jp}" style="padding:5px 10px; font-size:0.82rem; text-align:left;">
                  🔊 <strong class="jp-font">${c.jp}</strong> <span class="meaning-mask" style="color:var(--text-secondary);">(${c.meaning})</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;

    body.innerHTML = `
      <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px; flex-wrap:wrap;">
        <div class="jp-font" style="font-size:${isKana ? '3.2rem' : '2.2rem'}; font-weight:900; line-height:1.15; color:var(--accent);">
          ${!isKana && item.emoji ? item.emoji + ' ' : ''}${item.jp}
        </div>
        <div style="flex:1; min-width:0;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 id="modalCharTitle" style="font-size:1.18rem;">
              <span class="jp-font">${item.jp}</span> (<span class="hint-mask">${item.romaji}</span>) · <span class="meaning-mask">${item.meaning}</span>
            </h3>
            <button type="button" class="btn" id="modalSpeakBtn">🔊 발음 듣기</button>
            <button type="button" class="btn" id="modalFavBtn">${isFav ? '★ 즐겨찾기됨' : '☆ 즐겨찾기'}</button>
          </div>
          <div class="hint-text" style="margin-top:4px;">${subMetaHtml}</div>
        </div>
      </div>

      ${infoBlocksHtml}

      <div style="margin-bottom:14px;">
        <strong style="font-size:0.85rem; display:block; margin-bottom:6px;">학습 상태 설정</strong>
        <div class="btn-row" style="justify-content:flex-start;">
          ${Object.keys(DB.STATUS_LABEL).map(stKey => `
            <button type="button" class="btn status-opt-btn ${currentStatus === stKey ? 'primary' : ''}" data-st="${stKey}">
              ${getStatusDisplay(stKey, { chartOnly: false })}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="btn-row" style="justify-content:flex-start; margin-bottom:14px;">
        <button type="button" class="btn primary" id="jumpToStrokeBtn">✍️ 획순 & 따라쓰기 탭에서 연습</button>
        ${isKana ? `<button type="button" class="btn" id="jumpToExamplesBtn">📖 단어·예문 더보기</button>` : ''}
      </div>

      <div style="border-top:1px solid var(--border); padding-top:12px;">
        ${sampleWords.length ? `
          <strong style="font-size:0.88rem; display:block; margin-bottom:8px;">예시 단어</strong>
          <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
            ${sampleWords.map(w => `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; border-radius:10px; background:var(--bg-elevated);">
                <div style="min-width:0;">
                  <strong class="jp-font" style="font-size:1.02rem;">${w.emoji ? w.emoji + ' ' : ''}${w.jp}</strong>
                  <span class="hint-text hint-mask" style="margin-left:6px;">${w.romaji}</span>
                  <span class="meaning-mask" style="margin-left:6px; font-weight:600;">/ ${w.meaning}</span>
                </div>
                <button type="button" class="btn sample-tts-btn" data-tts="${w.jp}" style="padding:4px 9px;">🔊</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${sampleExamples.length ? `
          <strong style="font-size:0.88rem; display:block; margin-bottom:6px;">실전 예문 (${sampleExamples.length}줄)</strong>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${sampleExamples.map(ex => `
              <div style="padding:8px 10px; border-radius:10px; background:var(--bg-elevated); border-left:3px solid var(--accent);">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <strong class="jp-font">${ex.jp}</strong>
                  <button type="button" class="btn sample-tts-btn" data-tts="${ex.jp}" style="padding:3px 8px;">🔊</button>
                </div>
                <div class="hint-text hint-mask">${ex.romaji}</div>
                <div class="meaning-mask" style="font-size:0.84rem;">→ ${ex.meaning}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    modal.classList.remove('hidden');

    document.getElementById('modalSpeakBtn')?.addEventListener('click', () => speakText(item.jp));
    document.getElementById('modalFavBtn')?.addEventListener('click', () => {
      DB.toggleFavorite(item.id, targetCat);
      openCharDetailModal(item.id, onProgressChange);
      if (currentMode === 'chart' || currentMode === 'advanced_chart') render(currentCategory, onProgressChange);
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
    });

    body.querySelectorAll('.status-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        DB.setStatus(item.id, btn.dataset.st, targetCat);
        openCharDetailModal(item.id, onProgressChange);
        renderSummaryBanner(currentCategory);
        if (currentMode === 'chart' || currentMode === 'advanced_chart') render(currentCategory, onProgressChange);
        if (onProgressChange) onProgressChange();
      });
    });

    body.querySelectorAll('.sample-tts-btn').forEach(btn => {
      btn.addEventListener('click', () => speakText(btn.dataset.tts));
    });

    document.getElementById('jumpToStrokeBtn')?.addEventListener('click', () => {
      modal.classList.add('hidden');
      setMode('stroke', item.id);
      render(currentCategory, onProgressChange);
    });

    document.getElementById('jumpToExamplesBtn')?.addEventListener('click', () => {
      modal.classList.add('hidden');
      setMode('examples', item.id);
      render(currentCategory, onProgressChange);
    });
  }

  // 모든 영역 공통 플래시카드 (어휘 조합 필터 · 셔플 · 즐겨찾기 · 앞/뒷면 TTS)
  function renderFlashcard(container, rawItems, onProgressChange) {
    const showVocabFilter = isVocabCategory(currentCategory) && !customPool && window.StudyVocabView;
    const allVocabItems = showVocabFilter ? getItemsByCategory(currentCategory) : rawItems;
    const filterBarHtml = showVocabFilter
      ? window.StudyVocabView.buildFilterPanelHtml(currentCategory, allVocabItems, rawItems, { compactForFlashcard: true })
      : '';

    const bindFcFilterEvents = () => {
      if (!showVocabFilter) return;
      window.StudyVocabView.bindFilterPanelEvents(container, currentCategory, () => {
        resetFlashcardShuffle();
        fcIndex = 0;
        fcFlipped = false;
        const nextFiltered = window.StudyVocabView.getFilteredVocabList(currentCategory, allVocabItems);
        if (nextFiltered.length) activeCharId = nextFiltered[0].id;
        renderFlashcard(container, nextFiltered, onProgressChange);
      });
    };

    const items = getFlashcardDeck(rawItems);
    if (!items.length) {
      container.innerHTML = `
        ${filterBarHtml}
        <div class="card" style="text-align:center; padding:24px 14px;">
          <p style="font-weight:700; margin-bottom:6px;">선택한 필터 조건에 맞는 플래시카드가 없습니다.</p>
          <p class="hint-text" style="margin-bottom:12px;">상단 상황이나 난이도 필터를 조정하거나 초기화해 보세요.</p>
          ${showVocabFilter ? `<button type="button" class="btn primary" id="emptyResetVocabFilterBtn">필터 전체 초기화</button>` : ''}
        </div>
      `;
      bindFcFilterEvents();
      return;
    }

    if (fcIndex >= items.length) fcIndex = 0;
    const item = items[fcIndex];
    if (!item) return;

    const targetCat = item.category || currentCategory;
    const isKana = isKanaCategory(targetCat);
    activeCharId = item.id;
    DB.touchItemAsSeen(item.id, targetCat);

    const st = DB.getStatus(item.id, targetCat);
    const isFav = DB.isFavorite(item.id, targetCat);
    const sampleWords = (item.words || []).slice(0, 3);
    const sampleExamples = (item.examples || []).slice(0, 3);
    const lvlMeta = item.level ? getVocabLevelMeta(item.level) : null;

    const backContentHtml = isKana
      ? `
        <div class="jp-font" style="font-size:2.4rem; font-weight:900; color:var(--accent);">${item.jp}</div>
        <div style="font-size:1.1rem; font-weight:700; margin:6px 0;">
          <span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span>
        </div>
        <button type="button" class="btn fc-tts-trigger" style="margin-bottom:10px;">🔊 발음 듣기</button>
        <p class="hint-text hint-mask" style="margin-bottom:8px;">${item.pronTip || ''}</p>
        <div class="hint-mask" style="font-size:0.9rem; margin-bottom:10px;">💡 ${item.mnemonic || ''}</div>
        <div style="width:100%; text-align:left; font-size:0.84rem;">
          ${sampleWords.map(w => `
            <div style="padding:3px 0;">
              ${w.emoji ? w.emoji + ' ' : ''}<strong class="jp-font">${w.jp}</strong> (<span class="hint-mask">${w.romaji}</span>) - <span class="meaning-mask">${w.meaning}</span>
            </div>
          `).join('')}
        </div>
      `
      : `
        <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin-bottom:6px;">
          ${lvlMeta ? `<span style="font-size:0.74rem; padding:2px 8px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-weight:800;">${lvlMeta.short}</span>` : ''}
          ${Array.isArray(item.situation) ? item.situation.map(s => `<span style="font-size:0.74rem; padding:2px 8px; border-radius:999px; background:var(--bg-elevated); border:1px solid var(--border);">${s}</span>`).join('') : ''}
        </div>
        <div class="jp-font" style="font-size:1.85rem; font-weight:900; color:var(--accent);">
          ${item.emoji ? item.emoji + ' ' : ''}${item.jp}
        </div>
        ${item.kanji ? `<div class="jp-font hint-mask" style="font-size:1.05rem; font-weight:700; color:var(--text-secondary);">[${item.kanji}]</div>` : ''}
        <div style="font-size:1.1rem; font-weight:800; margin:6px 0;">
          <span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span>
        </div>
        <button type="button" class="btn fc-tts-trigger" style="margin-bottom:10px;">🔊 단어 발음 듣기</button>
        ${item.kanjiNote ? `<p class="hint-text hint-mask" style="margin-bottom:8px; text-align:left; width:100%;">🈳 ${item.kanjiNote}</p>` : ''}
        ${Array.isArray(item.collocations) && item.collocations.length ? `
          <div style="width:100%; text-align:left; font-size:0.83rem; margin-bottom:8px; padding:6px 10px; border-radius:8px; background:var(--bg-elevated);">
            <strong>🔗 짝꿍 표현:</strong>
            ${item.collocations.map(c => `<span style="margin-left:6px;"><strong class="jp-font">${c.jp}</strong>(<span class="meaning-mask">${c.meaning}</span>)</span>`).join(' · ')}
          </div>
        ` : ''}
        <div style="width:100%; text-align:left; font-size:0.83rem; display:flex; flex-direction:column; gap:5px;">
          ${sampleExamples.map(ex => `
            <div style="padding:5px 8px; border-left:3px solid var(--accent); background:var(--bg-elevated); border-radius:6px;">
              <div class="jp-font" style="font-weight:700;">${ex.jp}</div>
              <div class="meaning-mask" style="color:var(--text-secondary);">→ ${ex.meaning}</div>
            </div>
          `).join('')}
        </div>
      `;

    container.innerHTML = `
      ${filterBarHtml}
      <div class="flashcard-wrap">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <p class="hint-text" style="margin:0;">
            카드 <strong>${fcIndex + 1}</strong> / ${items.length}
            ${fcShuffled ? '<span style="margin-left:6px; padding:2px 7px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-weight:700; font-size:0.74rem;">🔀 셔플중</span>' : ''}
            · <span class="status-badge status-${st}">${getStatusDisplay(st, { chartOnly: false })}</span>
          </p>
          <div class="btn-row" style="gap:6px;">
            <button type="button" class="btn ${fcShuffled ? 'primary' : ''}" id="fcShuffleBtn" style="padding:5px 10px; font-size:0.8rem;" title="카드 순서 무작위 섞기">
              🔀 ${fcShuffled ? '다시 섞기' : '셔플'}
            </button>
            ${fcShuffled ? `
              <button type="button" class="btn" id="fcUnshuffleBtn" style="padding:5px 10px; font-size:0.8rem;" title="원래 순서로 돌아가기">
                🔁 순서대로
              </button>
            ` : ''}
            <button type="button" class="btn ${isFav ? 'primary' : ''}" id="fcFavBtn" style="padding:5px 10px; font-size:0.8rem;" aria-label="즐겨찾기">
              ${isFav ? '★ 즐겨찾기됨' : '☆ 즐겨찾기'}
            </button>
          </div>
        </div>

        <div class="flashcard-box" id="fcCard" style="${!isKana && fcFlipped ? 'align-items:center;' : ''}">
          ${!fcFlipped ? `
            ${!isKana && lvlMeta ? `<span style="font-size:0.75rem; padding:2px 9px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-weight:800; margin-bottom:8px;">${lvlMeta.short} · ${(item.situation || [])[0] || ''}</span>` : ''}
            <div class="fc-front-char jp-font" style="${!isKana ? 'font-size:2.3rem;' : ''}">${!isKana && item.emoji ? item.emoji + ' ' : ''}${item.jp}</div>
            <button type="button" class="btn fc-tts-trigger" style="margin-top:12px;">🔊 발음 듣기</button>
            <span class="hint-text" style="margin-top:10px;">카드를 터치하거나 Space 키로 뒤집기</span>
          ` : backContentHtml}
        </div>

        <div class="btn-row">
          <button type="button" class="btn" id="fcHardBtn">${getStatusDisplay(DB.STATUS.HARD, { chartOnly: false })}</button>
          <button type="button" class="btn" id="fcLearningBtn">${getStatusDisplay(DB.STATUS.LEARNING, { chartOnly: false })}</button>
          <button type="button" class="btn primary" id="fcMasteredBtn">${getStatusDisplay(DB.STATUS.MASTERED, { chartOnly: false })}</button>
        </div>

        <div class="btn-row">
          <button type="button" class="btn" id="fcPrevBtn">◀ 이전</button>
          <button type="button" class="btn" id="fcNextBtn">다음 ▶</button>
        </div>
      </div>
    `;

    bindFcFilterEvents();

    document.getElementById('fcShuffleBtn')?.addEventListener('click', () => {
      const shuffled = shuffleArray(rawItems);
      fcShuffled = true;
      fcShuffledIds = shuffled.map(i => i.id);
      fcIndex = 0;
      fcFlipped = false;
      activeCharId = shuffled[0].id;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    document.getElementById('fcUnshuffleBtn')?.addEventListener('click', () => {
      resetFlashcardShuffle();
      const restoredIdx = rawItems.findIndex(i => i.id === item.id);
      fcIndex = restoredIdx >= 0 ? restoredIdx : 0;
      fcFlipped = false;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    document.getElementById('fcFavBtn')?.addEventListener('click', () => {
      DB.toggleFavorite(item.id, targetCat);
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
      renderFlashcard(container, rawItems, onProgressChange);
    });

    document.getElementById('fcCard')?.addEventListener('click', e => {
      if (e.target.closest('.fc-tts-trigger')) return;
      fcFlipped = !fcFlipped;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    container.querySelectorAll('.fc-tts-trigger').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        speakText(item.jp);
      });
    });

    const markAndNext = nextStatus => {
      DB.setStatus(item.id, nextStatus, targetCat);
      fcIndex = (fcIndex + 1) % items.length;
      fcFlipped = false;
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
      const nextRaw = showVocabFilter
        ? window.StudyVocabView.getFilteredVocabList(currentCategory, allVocabItems)
        : rawItems;
      renderFlashcard(container, nextRaw, onProgressChange);
    };

    document.getElementById('fcHardBtn')?.addEventListener('click', () => markAndNext(DB.STATUS.HARD));
    document.getElementById('fcLearningBtn')?.addEventListener('click', () => markAndNext(DB.STATUS.LEARNING));
    document.getElementById('fcMasteredBtn')?.addEventListener('click', () => markAndNext(DB.STATUS.MASTERED));

    document.getElementById('fcPrevBtn')?.addEventListener('click', () => {
      fcIndex = (fcIndex - 1 + items.length) % items.length;
      fcFlipped = false;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    document.getElementById('fcNextBtn')?.addEventListener('click', () => {
      fcIndex = (fcIndex + 1) % items.length;
      fcFlipped = false;
      renderFlashcard(container, rawItems, onProgressChange);
    });
  }

  function attachSwipeableKanaTabs(tabBarEl, items, onSelectItem) {
    if (!tabBarEl) return;

    const activeTab = tabBarEl.querySelector('.kana-swipe-tab.active');
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    tabBarEl.querySelectorAll('.kana-swipe-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        if (tabBarEl.dataset.wasDragging === 'true') {
          tabBarEl.dataset.wasDragging = 'false';
          return;
        }
        const targetId = tab.dataset.charId;
        if (!targetId || targetId === activeCharId) return;
        onSelectItem(targetId);
      });
    });

    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let movedDistance = 0;

    tabBarEl.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      isPointerDown = true;
      movedDistance = 0;
      startX = e.pageX - tabBarEl.offsetLeft;
      startScrollLeft = tabBarEl.scrollLeft;
      tabBarEl.classList.add('dragging');
    });

    window.addEventListener('mousemove', e => {
      if (!isPointerDown) return;
      const x = e.pageX - tabBarEl.offsetLeft;
      const walk = (x - startX) * 1.15;
      movedDistance = Math.max(movedDistance, Math.abs(walk));
      if (movedDistance > 5) {
        tabBarEl.dataset.wasDragging = 'true';
      }
      tabBarEl.scrollLeft = startScrollLeft - walk;
    });

    window.addEventListener('mouseup', () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      tabBarEl.classList.remove('dragging');
      setTimeout(() => {
        tabBarEl.dataset.wasDragging = 'false';
      }, 0);
    });
  }

  function renderStrokeAndTrace(container, items, onProgressChange) {
    if (!items.length) return;
    const item = getItemById(activeCharId) || items[0];
    if (!item) return;

    const targetCat = item.category || currentCategory;
    const isKana = isKanaCategory(targetCat);
    activeCharId = item.id;
    fcIndex = Math.max(0, items.findIndex(i => i.id === item.id));
    DB.touchItemAsSeen(item.id, currentCategory);

    const { chars, strokes } = buildCharacterStrokeList(item);
    const isFav = DB.isFavorite(item.id, currentCategory);
    const st = DB.getStatus(item.id, currentCategory);
    const viewBoxWidth = Math.max(100, chars.length * 100);
    const colors = ['#4f46e5', '#ec4899', '#10b981', '#f59e0b', '#0284c7'];

    const strokeSubtitleHtml = isKana
      ? `<p class="hint-text hint-mask" style="margin-top:4px;">${item.pronTip || ''} ${item.mnemonic || ''}</p>`
      : `<p class="hint-text" style="margin-top:4px;">
          ${item.kanji ? `한자: <strong class="jp-font">${item.kanji}</strong> · ` : ''}
          ${item.level ? `${getVocabLevelMeta(item.level).label} · ` : ''}
          ${Array.isArray(item.situation) ? item.situation.join(', ') : ''}
        </p>`;

    const bgLayerHtml = chars.map((ch, cIdx) => {
      const charStrokes = strokes.filter(s => s.charIndex === cIdx);
      return `
        <g transform="translate(${cIdx * 100}, 0)">
          <rect x="3" y="3" width="94" height="94" rx="10" fill="none" stroke="var(--border)" stroke-width="1.2" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3,3" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="var(--border)" stroke-width="0.9" stroke-dasharray="3,3" />
          ${charStrokes.map(s => `<path d="${s.d}" fill="none" stroke="var(--border)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />`).join('')}
        </g>
      `;
    }).join('');

    const animLayerHtml = strokes.map((s, globalIdx) => {
      const pt = getStrokeStartCoord(s.d);
      const col = colors[globalIdx % colors.length];
      return `
        <g transform="translate(${s.charIndex * 100}, 0)">
          <path id="animStroke_${globalIdx}" d="${s.d}" fill="none" stroke="${col}" stroke-width="7.5"
                stroke-linecap="round" stroke-linejoin="round" />
          <g id="animMarker_${globalIdx}" style="opacity:0.28;">
            <circle cx="${pt.x}" cy="${pt.y}" r="6.8" fill="${col}" />
            <text x="${pt.x}" y="${pt.y + 3}" font-size="8.5" fill="#ffffff" text-anchor="middle" font-weight="bold">${globalIdx + 1}</text>
          </g>
        </g>
      `;
    }).join('');

    container.innerHTML = `
      <div class="card">
        <div class="stroke-kana-tabs-wrap">
          <div class="stroke-kana-tabs-header">
            <span class="hint-text">↔ 좌우 스와이프/스크롤로 문자·단어 선택 (${items.length}개)</span>
            <span class="status-badge status-${st}">${getStatusDisplay(st, { chartOnly: false })}</span>
          </div>
          <div class="kana-swipe-tabs" id="strokeKanaTabs" role="tablist" aria-label="문자 목록 탭">
            ${items.map(ch => {
              const isActive = ch.id === item.id;
              const chStatus = DB.getStatus(ch.id, currentCategory);
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isActive}"
                  class="kana-swipe-tab ${isActive ? 'active' : ''}"
                  data-char-id="${ch.id}"
                >
                  <span class="kana-tab-jp jp-font">${ch.jp}</span>
                  <span class="kana-tab-romaji hint-mask">${ch.romaji}</span>
                  <span class="kana-tab-dot" aria-hidden="true">${getStatusDisplay(chStatus, { chartOnly: true })}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card-title-row">
          <div>
            <h3>획순 & 따라쓰기: <span class="jp-font" style="color:var(--accent); font-size:1.5rem;">${item.jp}</span> (<span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span>)</h3>
            ${strokeSubtitleHtml}
          </div>
          <div class="btn-row">
            <button type="button" class="btn" id="strokeSpeakBtn">🔊 TTS 듣기</button>
            <button type="button" class="btn" id="strokeFavBtn">${isFav ? '★ 즐겨찾기' : '☆ 즐겨찾기'}</button>
            <button type="button" class="btn" id="strokePrevBtn">◀ 이전</button>
            <button type="button" class="btn primary" id="strokeNextBtn">다음 ▶</button>
          </div>
        </div>

        <div class="stroke-stage-grid">
          <div class="stroke-box">
            <strong style="font-size:0.88rem;">정밀 SVG 획순 애니메이션 (${strokes.length}획)</strong>
            <svg id="strokeSvg" class="${chars.length > 1 ? 'stroke-svg-wide' : 'stroke-svg'}" viewBox="0 0 ${viewBoxWidth} 100" preserveAspectRatio="xMidYMid meet" aria-label="${item.jp} 획순 가이드">
              ${bgLayerHtml}
              ${animLayerHtml}
            </svg>
            <div class="btn-row">
              <button type="button" class="btn primary" id="playStrokeBtn">재생</button>
              <button type="button" class="btn" id="pauseStrokeBtn">일시정지</button>
              <button type="button" class="btn" id="restartStrokeBtn">처음부터 다시보기</button>
            </div>
          </div>

          <div class="stroke-box">
            <strong style="font-size:0.88rem;">손글씨 따라쓰기 캔버스</strong>
            <canvas id="traceCanvas" class="draw-canvas" width="220" height="220"></canvas>
            <div class="btn-row">
              <button type="button" class="btn" id="clearTraceBtn">내가 쓴 획 지우기</button>
            </div>
          </div>
        </div>

        <div style="margin-top:16px;">
          <strong style="font-size:0.9rem;">각 획당 쓰는 방법</strong>
          <div class="stroke-step-cards">
            ${strokes.map((s, idx) => `
              <div class="stroke-step-card">
                <svg viewBox="0 0 ${viewBoxWidth} 100" width="${chars.length > 1 ? 84 : 56}" height="56" style="display:block; margin:0 auto 6px;">
                  ${strokes.map((prevS, pIdx) => `
                    <g transform="translate(${prevS.charIndex * 100}, 0)">
                      <path d="${prevS.d}" fill="none" stroke="${pIdx === idx ? colors[idx % colors.length] : 'var(--border)'}" stroke-width="${pIdx === idx ? '9' : '6'}" stroke-linecap="round" stroke-linejoin="round"></path>
                    </g>
                  `).join('')}
                </svg>
                <div>${s.tip}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    attachSwipeableKanaTabs(document.getElementById('strokeKanaTabs'), items, targetCharId => {
      stopStrokeAnimation();
      activeCharId = targetCharId;
      fcIndex = Math.max(0, items.findIndex(i => i.id === targetCharId));
      DB.touchItemAsSeen(targetCharId, currentCategory);
      renderStrokeAndTrace(container, items, onProgressChange);
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
    });

    document.getElementById('strokeSpeakBtn')?.addEventListener('click', () => speakText(item.jp));
    document.getElementById('strokeFavBtn')?.addEventListener('click', () => {
      DB.toggleFavorite(item.id, currentCategory);
      renderStrokeAndTrace(container, items, onProgressChange);
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
    });
    document.getElementById('strokePrevBtn')?.addEventListener('click', () => stepItem(-1));
    document.getElementById('strokeNextBtn')?.addEventListener('click', () => stepItem(1));

    setupStrokeAnimation(strokes.length);

    document.getElementById('playStrokeBtn')?.addEventListener('click', () => {
      if (strokePaused) {
        resumeStrokeAnimation();
      } else {
        stopStrokeAnimation();
        playStrokeAnimation(strokes.length, 0);
      }
    });
    document.getElementById('pauseStrokeBtn')?.addEventListener('click', pauseStrokeAnimation);
    document.getElementById('restartStrokeBtn')?.addEventListener('click', () => {
      stopStrokeAnimation();
      playStrokeAnimation(strokes.length, 0);
    });

    const canvas = document.getElementById('traceCanvas');
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#3b6ef6';

    let drawing = false;
    const getXY = e => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((cx - rect.left) / rect.width) * canvas.width,
        y: ((cy - rect.top) / rect.height) * canvas.height
      };
    };

    const onStart = e => {
      e.preventDefault();
      drawing = true;
      const pt = getXY(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
    };
    const onMove = e => {
      if (!drawing) return;
      e.preventDefault();
      const pt = getXY(e);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    };
    const onEnd = () => { drawing = false; };

    canvas.addEventListener('mousedown', onStart);
    canvas.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onEnd);

    document.getElementById('clearTraceBtn')?.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    playStrokeAnimation(strokes.length, 0);
  }

  function getSafePathLength(pathEl) {
    if (!pathEl || typeof pathEl.getTotalLength !== 'function') return 240;
    try {
      const len = pathEl.getTotalLength();
      return Number.isFinite(len) && len > 0 ? Math.ceil(len) + 4 : 240;
    } catch (e) {
      return 240;
    }
  }

  function setupStrokeAnimation(count) {
    for (let i = 0; i < count; i += 1) {
      const el = document.getElementById(`animStroke_${i}`);
      const marker = document.getElementById(`animMarker_${i}`);
      if (marker) marker.style.opacity = '0.28';
      if (!el) continue;
      const len = getSafePathLength(el);
      el.dataset.pathLen = String(len);
      el.style.transition = 'none';
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.getBoundingClientRect();
    }
  }

  function pauseStrokeAnimation() {
    strokeAnimSession += 1;
    if (strokeAnimTimer) {
      clearTimeout(strokeAnimTimer);
      strokeAnimTimer = null;
    }
    if (strokeAnimRafId) {
      cancelAnimationFrame(strokeAnimRafId);
      strokeAnimRafId = null;
    }
    strokePaused = true;
  }

  function resumeStrokeAnimation() {
    const item = getItemById(activeCharId);
    const total = buildCharacterStrokeList(item).strokes.length;
    strokePaused = false;
    playStrokeAnimation(total, strokeCurrentStep);
  }

  function playStrokeAnimation(total, startIdx) {
    if (startIdx === 0) setupStrokeAnimation(total);
    strokePaused = false;
    const sessionToken = ++strokeAnimSession;

    const runStep = idx => {
      if (sessionToken !== strokeAnimSession || strokePaused) return;
      strokeCurrentStep = idx;
      if (idx >= total) {
        strokeAnimTimer = null;
        return;
      }

      const el = document.getElementById(`animStroke_${idx}`);
      const marker = document.getElementById(`animMarker_${idx}`);
      if (marker) marker.style.opacity = '1';

      if (!el) {
        strokeAnimTimer = setTimeout(() => runStep(idx + 1), 120);
        return;
      }

      const len = Number(el.dataset.pathLen) || getSafePathLength(el);
      const durationMs = Math.min(750, Math.max(420, Math.round(len * 3.8)));

      el.style.transition = 'none';
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.getBoundingClientRect();

      strokeAnimRafId = requestAnimationFrame(() => {
        if (sessionToken !== strokeAnimSession || strokePaused) return;
        el.style.transition = `stroke-dashoffset ${durationMs}ms ease-in-out`;
        el.style.strokeDashoffset = '0';

        strokeAnimTimer = setTimeout(() => {
          if (sessionToken !== strokeAnimSession || strokePaused) return;
          runStep(idx + 1);
        }, durationMs + 120);
      });
    };

    strokeAnimRafId = requestAnimationFrame(() => runStep(startIdx));
  }

  return {
    setCategory,
    setMode,
    setFilteredPool,
    clearFilteredPool,
    openCharDetailById,
    render,
    speakText,
    stepItem,
    toggleCurrentFavorite,
    toggleFlashcardOrStrokeAction,
    getActiveSpeakingText
  };
})();

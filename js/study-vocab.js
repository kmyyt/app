// 명사 · い형용사 · な형용사 · 동사 상황별 × 난이도별 조합 필터 & 가로형(1열) 목록 뷰 (StudyVocabView)
const StudyVocabView = (() => {
  const VOCAB_CATEGORIES = ['noun', 'i_adj', 'na_adj', 'verb'];

  const DEFAULT_NOUN_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 인사·사물 등 필수 입문 명사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상에서 바로 쓰는 기본 명사' },
    3: { level: 3, short: '3레벨', label: '3레벨 (유용한)', desc: '상황별 의사소통의 폭을 넓히는 실용 명사' },
    4: { level: 4, short: '4레벨', label: '4레벨 (어렵지만 자주 쓰는)', desc: '한자어·복합어지만 현지에서 빈도가 높은 명사' },
    5: { level: 5, short: '5레벨', label: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '실전 회화·안내문에서 알면 큰 도움이 되는 심화 명사' }
  };

  const createEmptyFilterState = () => ({
    situations: [],
    levels: [],
    status: 'all',
    query: ''
  });

  let vocabFilterStates = {
    noun: createEmptyFilterState(),
    i_adj: createEmptyFilterState(),
    na_adj: createEmptyFilterState(),
    verb: createEmptyFilterState()
  };

  function isVocabCategory(cat) {
    return VOCAB_CATEGORIES.includes(cat);
  }

  function getVocabFilterState(cat) {
    if (!vocabFilterStates[cat]) {
      vocabFilterStates[cat] = createEmptyFilterState();
    }
    return vocabFilterStates[cat];
  }

  function getVocabLevelMeta(lvl) {
    const levelMap = (window.ContentDB && window.ContentDB.getNounLevels && window.ContentDB.getNounLevels())
      || window.NOUN_LEVELS
      || DEFAULT_VOCAB_LEVELS;
    const num = Number(lvl) || 1;
    const raw = levelMap[num] || {};
    const def = DEFAULT_VOCAB_LEVELS[num] || DEFAULT_VOCAB_LEVELS[1];
    return {
      level: num,
      short: raw.short || def.short,
      label: raw.label || def.label,
      desc: raw.desc || def.desc
    };
  }

  function formatSituationLabel(situation) {
    if (Array.isArray(situation)) {
      if (!situation.length) return '일상대화';
      return situation.length > 1 ? `${situation[0]} +${situation.length - 1}` : situation[0];
    }
    return situation || '일상대화';
  }

  function getCategorySituations(cat, baseItems) {
    const extracted = [];
    (baseItems || []).forEach(item => {
      const sits = Array.isArray(item.situation)
        ? item.situation
        : (item.situation ? [item.situation] : []);
      sits.forEach(s => {
        if (s && !extracted.includes(s)) extracted.push(s);
      });
    });

    if (extracted.length > 0) return extracted;
    if (window.ContentDB && typeof window.ContentDB.getNounSituations === 'function') {
      return window.ContentDB.getNounSituations();
    }
    return window.NOUN_SITUATIONS || [];
  }

  function getFilteredVocabList(cat, baseItems) {
    const state = getVocabFilterState(cat);
    const q = String(state.query || '').trim().toLowerCase();

    return (baseItems || []).filter(item => {
      if (state.situations.length > 0) {
        const itemSits = Array.isArray(item.situation)
          ? item.situation
          : (item.situation ? [item.situation] : []);
        if (!state.situations.some(s => itemSits.includes(s))) return false;
      }

      if (state.levels.length > 0) {
        const itemLvl = Number(item.level || 1);
        if (!state.levels.includes(itemLvl)) return false;
      }

      if (state.status !== 'all') {
        if (state.status === 'favorite') {
          if (!DB.isFavorite(item.id, cat)) return false;
        } else if (DB.getStatus(item.id, cat) !== state.status) {
          return false;
        }
      }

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

  function renderVocabCardHtml(item, itemCat, ctx) {
    const st = DB.getStatus(item.id, itemCat);
    const fav = DB.isFavorite(item.id, itemCat);
    const levelNum = item.level || 1;
    const situationText = formatSituationLabel(item.situation);

    return `
      <div class="vocab-row-card st-${st}" data-id="${item.id}" data-cat="${itemCat}">
        <div class="vocab-card-top">
          <div class="vocab-card-meta-left">
            <span class="vocab-level-badge">${levelNum} 레벨</span>
            <span class="vocab-situation-text">${situationText}</span>
          </div>
          <div class="vocab-card-meta-right">
            <button
              type="button"
              class="tile-fav-btn ${fav ? 'active' : ''}"
              data-fav-id="${item.id}"
              data-fav-cat="${itemCat}"
              style="position:static; font-size:1.05rem;"
              title="즐겨찾기"
              aria-label="즐겨찾기"
            >${fav ? '★' : '☆'}</button>
            <span class="status-badge status-${st}">${ctx.getStatusDisplay(st, { chartOnly: false })}</span>
          </div>
        </div>

        <div class="vocab-card-main">
          <div class="vocab-word-group">
            ${item.emoji ? `<span class="vocab-emoji">${item.emoji}</span>` : ''}
            <span class="vocab-jp-main jp-font">${item.jp}</span>
            ${item.kanji ? `<span class="vocab-kanji-sub jp-font hint-mask">[${item.kanji}]</span>` : ''}
          </div>
          <button
            type="button"
            class="vocab-tts-btn"
            data-tts="${item.jp}"
            aria-label="${item.jp} 발음 듣기"
          >🔊</button>
        </div>

        <div class="vocab-card-bottom">
          <span class="hint-mask">${item.romaji}</span>
          <span>·</span>
          <span class="meaning-mask"><strong>${item.meaning}</strong></span>
        </div>
      </div>
    `;
  }

  function bindVocabRowInteractions(container, ctx, rerenderFn, onProgressChange) {
    const currentCat = ctx.getCurrentCategory();

    container.querySelectorAll('.vocab-tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        ctx.speakText(btn.dataset.tts);
      });
    });

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const targetCat = btn.dataset.favCat || currentCat;
        DB.toggleFavorite(btn.dataset.favId, targetCat);
        rerenderFn();
        ctx.renderSummaryBanner(currentCat);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.vocab-row-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const targetCat = card.dataset.cat || currentCat;
        DB.touchItemAsSeen(id, targetCat);
        ctx.setActiveCharId(id);
        ctx.openCharDetailModal(id, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        rerenderFn();
        if (onProgressChange) onProgressChange();
      });
    });
  }

  function renderVocabWorkspace(container, ctx, onProgressChange) {
    const cat = ctx.getCurrentCategory();
    const filterState = getVocabFilterState(cat);
    const allItems = ctx.getItemsByCategory(cat);
    const situations = getCategorySituations(cat, allItems);
    const filteredItems = getFilteredVocabList(cat, allItems);

    const catLabelMap = {
      noun: '명사',
      i_adj: 'い형용사',
      na_adj: 'な형용사',
      verb: '동사'
    };
    const catLabel = catLabelMap[cat] || '어휘';

    const hasActiveFilters =
      filterState.situations.length > 0 ||
      filterState.levels.length > 0 ||
      filterState.status !== 'all' ||
      Boolean(filterState.query.trim());

    const statusOptions = [
      { key: 'all', label: '전체 상태' },
      { key: DB.STATUS.UNLEARNED, label: '❌ 미학습' },
      { key: DB.STATUS.LEARNING, label: '❗️ 학습중' },
      { key: DB.STATUS.HARD, label: '🔥 어려움' },
      { key: DB.STATUS.MASTERED, label: '✅ 학습완료' },
      { key: 'favorite', label: '⭐ 즐겨찾기' }
    ];

    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div class="card-title-row" style="margin-bottom:10px;">
          <div>
            <h3>📚 ${catLabel} 조합 단어장 (상황별 × 난이도별)</h3>
            <span class="hint-text">원하는 상황과 난이도를 복수 선택해 조합하고, 골라낸 단어로 바로 플래시카드를 만들 수 있습니다.</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn primary" id="startFilteredVocabFcBtn" ${filteredItems.length === 0 ? 'disabled' : ''}>
              🃏 선택 단어 플래시카드 (${filteredItems.length}개)
            </button>
            ${hasActiveFilters ? `<button type="button" class="btn" id="resetVocabFilterBtn">필터 초기화</button>` : ''}
          </div>
        </div>

        ${situations.length ? `
          <div style="margin-bottom:10px;">
            <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-bottom:5px;">
              📍 상황별 선택 <span class="hint-text">(복수 선택 가능 · 미선택 시 전체)</span>
            </div>
            <div class="btn-row" style="justify-content:flex-start; gap:6px;">
              <button type="button" class="btn vocab-sit-btn ${filterState.situations.length === 0 ? 'primary' : ''}" data-sit="ALL" style="padding:5px 10px; font-size:0.8rem;">
                전체 상황
              </button>
              ${situations.map(sit => {
                const active = filterState.situations.includes(sit);
                return `
                  <button type="button" class="btn vocab-sit-btn ${active ? 'primary' : ''}" data-sit="${sit}" style="padding:5px 10px; font-size:0.8rem;">
                    ${sit}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div style="margin-bottom:10px;">
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-bottom:5px;">
            📶 난이도별 선택 <span class="hint-text">(복수 선택 가능 · 미선택 시 전체)</span>
          </div>
          <div class="btn-row" style="justify-content:flex-start; gap:6px;">
            <button type="button" class="btn vocab-lvl-btn ${filterState.levels.length === 0 ? 'primary' : ''}" data-lvl="ALL" style="padding:5px 10px; font-size:0.8rem;">
              전체 레벨
            </button>
            ${[1, 2, 3, 4, 5].map(lvl => {
              const meta = getVocabLevelMeta(lvl);
              const active = filterState.levels.includes(lvl);
              return `
                <button type="button" class="btn vocab-lvl-btn ${active ? 'primary' : ''}" data-lvl="${lvl}" title="${meta.desc}" style="padding:5px 10px; font-size:0.8rem;">
                  ${meta.label}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-top:8px; border-top:1px solid var(--border);">
          <div class="btn-row" style="justify-content:flex-start; gap:6px;">
            ${statusOptions.map(opt => `
              <button type="button" class="btn vocab-st-btn ${filterState.status === opt.key ? 'primary' : ''}" data-st="${opt.key}" style="padding:4px 9px; font-size:0.78rem;">
                ${opt.label}
              </button>
            `).join('')}
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex:1; min-width:210px; max-width:340px;">
            <input
              type="search"
              id="vocabSearchInput"
              value="${filterState.query.replace(/"/g, '&quot;')}"
              placeholder="일본어·한자·로마자·뜻 검색..."
              style="width:100%; padding:6px 10px; border-radius:8px; border:1px solid var(--border); background:var(--bg-elevated); color:var(--text-primary); font-size:0.84rem;"
            />
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row" style="margin-bottom:10px;">
          <strong>검색 결과: ${filteredItems.length}개 <span class="hint-text">/ 전체 ${allItems.length}개</span></strong>
          <span class="hint-text">카드를 클릭하면 한자 풀이 · 짝꿍 표현 · 예문을 확인할 수 있습니다.</span>
        </div>

        ${filteredItems.length === 0 ? `
          <div style="padding:24px 12px; text-align:center;">
            <p style="font-weight:700; margin-bottom:6px;">선택한 조건과 일치하는 ${catLabel}가 없습니다.</p>
            <p class="hint-text" style="margin-bottom:12px;">상황이나 난이도 필터 일부를 해제해 보세요.</p>
            <button type="button" class="btn primary" id="emptyResetVocabFilterBtn">필터 전체 초기화</button>
          </div>
        ` : `
          <div class="vocab-list-grid">
            ${filteredItems.map(item => renderVocabCardHtml(item, cat, ctx)).join('')}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('.vocab-sit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sit = btn.dataset.sit;
        if (sit === 'ALL') {
          filterState.situations = [];
        } else {
          const exists = filterState.situations.includes(sit);
          filterState.situations = exists
            ? filterState.situations.filter(s => s !== sit)
            : [...filterState.situations, sit];
        }
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    container.querySelectorAll('.vocab-lvl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.lvl;
        if (raw === 'ALL') {
          filterState.levels = [];
        } else {
          const lvl = Number(raw);
          const exists = filterState.levels.includes(lvl);
          filterState.levels = exists
            ? filterState.levels.filter(l => l !== lvl)
            : [...filterState.levels, lvl];
        }
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    container.querySelectorAll('.vocab-st-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterState.status = btn.dataset.st;
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    const searchInput = document.getElementById('vocabSearchInput');
    searchInput?.addEventListener('input', e => {
      const caret = e.target.selectionStart;
      filterState.query = e.target.value;
      renderVocabWorkspace(container, ctx, onProgressChange);
      const nextInput = document.getElementById('vocabSearchInput');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(caret, caret);
      }
    });

    const resetFilters = () => {
      vocabFilterStates[cat] = createEmptyFilterState();
      renderVocabWorkspace(container, ctx, onProgressChange);
    };
    document.getElementById('resetVocabFilterBtn')?.addEventListener('click', resetFilters);
    document.getElementById('emptyResetVocabFilterBtn')?.addEventListener('click', resetFilters);

    document.getElementById('startFilteredVocabFcBtn')?.addEventListener('click', () => {
      if (!filteredItems.length) return;
      ctx.setFilteredPool(filteredItems, filteredItems[0].id);
      ctx.setMode('flashcard', filteredItems[0].id);
      ctx.render(cat, onProgressChange);
    });

    bindVocabRowInteractions(container, ctx, () => renderVocabWorkspace(container, ctx, onProgressChange), onProgressChange);
  }

  function renderGeneralList(container, items, ctx, onProgressChange) {
    const currentCat = ctx.getCurrentCategory();
    const useLongCard = isVocabCategory(currentCat) || items.some(i => isVocabCategory(i.category));

    if (useLongCard) {
      container.innerHTML = `
        <div class="card">
          <div class="vocab-list-grid">
            ${items.map(item => renderVocabCardHtml(item, item.category || currentCat, ctx)).join('')}
          </div>
        </div>
      `;
      bindVocabRowInteractions(container, ctx, () => renderGeneralList(container, items, ctx, onProgressChange), onProgressChange);
      return;
    }

    container.innerHTML = `
      <div class="card">
        <div class="gojuon-grid">
          ${items.map(item => {
            const st = DB.getStatus(item.id, currentCat);
            const fav = DB.isFavorite(item.id, currentCat);
            return `
              <div class="char-tile st-${st}" data-id="${item.id}">
                <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}">${fav ? '★' : '☆'}</button>
                <div class="tile-jp jp-font" style="font-size:1.35rem;">${item.emoji ? item.emoji + ' ' : ''}${item.jp}</div>
                <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask"><strong>${item.meaning}</strong></span></div>
                <span class="status-badge status-${st}">${ctx.getStatusDisplay(st, { chartOnly: false })}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        DB.toggleFavorite(btn.dataset.favId, currentCat);
        renderGeneralList(container, items, ctx, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.char-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.id;
        DB.touchItemAsSeen(id, currentCat);
        ctx.setActiveCharId(id);
        ctx.openCharDetailModal(id, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        renderGeneralList(container, items, ctx, onProgressChange);
        if (onProgressChange) onProgressChange();
      });
    });
  }

  return {
    isVocabCategory,
    getVocabLevelMeta,
    getFilteredVocabList,
    renderVocabWorkspace,
    renderGeneralList
  };
})();

window.StudyVocabView = StudyVocabView;
      if (window.ContentDB && typeof window.ContentDB.getNounSituations === 'function') {
        return window.ContentDB.getNounSituations();
      }
      return window.NOUN_SITUATIONS || [];
    }
    return [];
  }

  function getFilteredVocabList(cat, baseItems) {
    const state = getVocabFilterState(cat);
    const q = String(state.query || '').trim().toLowerCase();

    return (baseItems || []).filter(item => {
      if (state.situations.length > 0) {
        const itemSits = Array.isArray(item.situation)
          ? item.situation
          : (item.situation ? [item.situation] : []);
        if (!state.situations.some(s => itemSits.includes(s))) return false;
      }

      if (state.levels.length > 0) {
        const itemLvl = Number(item.level || 1);
        if (!state.levels.includes(itemLvl)) return false;
      }

      if (state.status !== 'all') {
        if (state.status === 'favorite') {
          if (!DB.isFavorite(item.id, cat)) return false;
        } else if (DB.getStatus(item.id, cat) !== state.status) {
          return false;
        }
      }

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

  function renderVocabCardHtml(item, itemCat, ctx) {
    const st = DB.getStatus(item.id, itemCat);
    const fav = DB.isFavorite(item.id, itemCat);
    const levelNum = item.level || 1;
    const situationText = formatSituationLabel(item.situation);

    return `
      <div class="vocab-row-card st-${st}" data-id="${item.id}" data-cat="${itemCat}">
        <div class="vocab-card-top">
          <div class="vocab-card-meta-left">
            <span class="vocab-level-badge">${levelNum} 레벨</span>
            <span class="vocab-situation-text">${situationText}</span>
          </div>
          <div class="vocab-card-meta-right">
            <button
              type="button"
              class="tile-fav-btn ${fav ? 'active' : ''}"
              data-fav-id="${item.id}"
              data-fav-cat="${itemCat}"
              style="position:static; font-size:1.05rem;"
              title="즐겨찾기"
              aria-label="즐겨찾기"
            >${fav ? '★' : '☆'}</button>
            <span class="status-badge status-${st}">${ctx.getStatusDisplay(st, { chartOnly: false })}</span>
          </div>
        </div>

        <div class="vocab-card-main">
          <div class="vocab-word-group">
            ${item.emoji ? `<span class="vocab-emoji">${item.emoji}</span>` : ''}
            <span class="vocab-jp-main jp-font">${item.jp}</span>
            ${item.kanji ? `<span class="vocab-kanji-sub jp-font hint-mask">[${item.kanji}]</span>` : ''}
          </div>
          <button
            type="button"
            class="vocab-tts-btn"
            data-tts="${item.jp}"
            aria-label="${item.jp} 발음 듣기"
          >🔊</button>
        </div>

        <div class="vocab-card-bottom">
          <span class="hint-mask">${item.romaji}</span>
          <span>·</span>
          <span class="meaning-mask"><strong>${item.meaning}</strong></span>
        </div>
      </div>
    `;
  }

  function bindVocabRowInteractions(container, ctx, rerenderFn, onProgressChange) {
    const currentCat = ctx.getCurrentCategory();

    container.querySelectorAll('.vocab-tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        ctx.speakText(btn.dataset.tts);
      });
    });

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const targetCat = btn.dataset.favCat || currentCat;
        DB.toggleFavorite(btn.dataset.favId, targetCat);
        rerenderFn();
        ctx.renderSummaryBanner(currentCat);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.vocab-row-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const targetCat = card.dataset.cat || currentCat;
        DB.touchItemAsSeen(id, targetCat);
        ctx.setActiveCharId(id);
        ctx.openCharDetailModal(id, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        rerenderFn();
        if (onProgressChange) onProgressChange();
      });
    });
  }

  function renderVocabWorkspace(container, ctx, onProgressChange) {
    const cat = ctx.getCurrentCategory();
    const filterState = getVocabFilterState(cat);
    const allItems = ctx.getItemsByCategory(cat);
    const situations = getCategorySituations(cat, allItems);
    const filteredItems = getFilteredVocabList(cat, allItems);

    const catLabelMap = {
      noun: '명사',
      i_adj: 'い형용사',
      na_adj: 'な형용사',
      verb: '동사'
    };
    const catLabel = catLabelMap[cat] || '어휘';

    const hasActiveFilters =
      filterState.situations.length > 0 ||
      filterState.levels.length > 0 ||
      filterState.status !== 'all' ||
      Boolean(filterState.query.trim());

    const statusOptions = [
      { key: 'all', label: '전체 상태' },
      { key: DB.STATUS.UNLEARNED, label: '❌ 미학습' },
      { key: DB.STATUS.LEARNING, label: '❗️ 학습중' },
      { key: DB.STATUS.HARD, label: '🔥 어려움' },
      { key: DB.STATUS.MASTERED, label: '✅ 학습완료' },
      { key: 'favorite', label: '⭐ 즐겨찾기' }
    ];

    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;">
        <div class="card-title-row" style="margin-bottom:10px;">
          <div>
            <h3>📚 ${catLabel} 조합 단어장 (상황별 × 난이도별)</h3>
            <span class="hint-text">원하는 상황과 난이도를 복수 선택해 조합하고, 골라낸 단어로 바로 플래시카드를 만들 수 있습니다.</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn primary" id="startFilteredVocabFcBtn" ${filteredItems.length === 0 ? 'disabled' : ''}>
              🃏 선택 단어 플래시카드 (${filteredItems.length}개)
            </button>
            ${hasActiveFilters ? `<button type="button" class="btn" id="resetVocabFilterBtn">필터 초기화</button>` : ''}
          </div>
        </div>

        ${situations.length ? `
          <div style="margin-bottom:10px;">
            <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-bottom:5px;">
              📍 상황별 선택 <span class="hint-text">(복수 선택 가능 · 미선택 시 전체)</span>
            </div>
            <div class="btn-row" style="justify-content:flex-start; gap:6px;">
              <button type="button" class="btn vocab-sit-btn ${filterState.situations.length === 0 ? 'primary' : ''}" data-sit="ALL" style="padding:5px 10px; font-size:0.8rem;">
                전체 상황
              </button>
              ${situations.map(sit => {
                const active = filterState.situations.includes(sit);
                return `
                  <button type="button" class="btn vocab-sit-btn ${active ? 'primary' : ''}" data-sit="${sit}" style="padding:5px 10px; font-size:0.8rem;">
                    ${sit}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div style="margin-bottom:10px;">
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-secondary); margin-bottom:5px;">
            📶 난이도별 선택 <span class="hint-text">(복수 선택 가능 · 미선택 시 전체)</span>
          </div>
          <div class="btn-row" style="justify-content:flex-start; gap:6px;">
            <button type="button" class="btn vocab-lvl-btn ${filterState.levels.length === 0 ? 'primary' : ''}" data-lvl="ALL" style="padding:5px 10px; font-size:0.8rem;">
              전체 레벨
            </button>
            ${[1, 2, 3, 4, 5].map(lvl => {
              const meta = getVocabLevelMeta(lvl);
              const active = filterState.levels.includes(lvl);
              return `
                <button type="button" class="btn vocab-lvl-btn ${active ? 'primary' : ''}" data-lvl="${lvl}" title="${meta.desc}" style="padding:5px 10px; font-size:0.8rem;">
                  ${meta.label}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-top:8px; border-top:1px solid var(--border);">
          <div class="btn-row" style="justify-content:flex-start; gap:6px;">
            ${statusOptions.map(opt => `
              <button type="button" class="btn vocab-st-btn ${filterState.status === opt.key ? 'primary' : ''}" data-st="${opt.key}" style="padding:4px 9px; font-size:0.78rem;">
                ${opt.label}
              </button>
            `).join('')}
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex:1; min-width:210px; max-width:340px;">
            <input
              type="search"
              id="vocabSearchInput"
              value="${filterState.query.replace(/"/g, '&quot;')}"
              placeholder="일본어·한자·로마자·뜻 검색..."
              style="width:100%; padding:6px 10px; border-radius:8px; border:1px solid var(--border); background:var(--bg-elevated); color:var(--text-primary); font-size:0.84rem;"
            />
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title-row" style="margin-bottom:10px;">
          <strong>검색 결과: ${filteredItems.length}개 <span class="hint-text">/ 전체 ${allItems.length}개</span></strong>
          <span class="hint-text">카드를 클릭하면 한자 풀이 · 짝꿍 표현 · 예문을 확인할 수 있습니다.</span>
        </div>

        ${filteredItems.length === 0 ? `
          <div style="padding:24px 12px; text-align:center;">
            <p style="font-weight:700; margin-bottom:6px;">선택한 조건과 일치하는 ${catLabel}가 없습니다.</p>
            <p class="hint-text" style="margin-bottom:12px;">상황이나 난이도 필터 일부를 해제해 보세요.</p>
            <button type="button" class="btn primary" id="emptyResetVocabFilterBtn">필터 전체 초기화</button>
          </div>
        ` : `
          <div class="vocab-list-grid">
            ${filteredItems.map(item => renderVocabCardHtml(item, cat, ctx)).join('')}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('.vocab-sit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sit = btn.dataset.sit;
        if (sit === 'ALL') {
          filterState.situations = [];
        } else {
          const exists = filterState.situations.includes(sit);
          filterState.situations = exists
            ? filterState.situations.filter(s => s !== sit)
            : [...filterState.situations, sit];
        }
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    container.querySelectorAll('.vocab-lvl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.lvl;
        if (raw === 'ALL') {
          filterState.levels = [];
        } else {
          const lvl = Number(raw);
          const exists = filterState.levels.includes(lvl);
          filterState.levels = exists
            ? filterState.levels.filter(l => l !== lvl)
            : [...filterState.levels, lvl];
        }
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    container.querySelectorAll('.vocab-st-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterState.status = btn.dataset.st;
        renderVocabWorkspace(container, ctx, onProgressChange);
      });
    });

    const searchInput = document.getElementById('vocabSearchInput');
    searchInput?.addEventListener('input', e => {
      const caret = e.target.selectionStart;
      filterState.query = e.target.value;
      renderVocabWorkspace(container, ctx, onProgressChange);
      const nextInput = document.getElementById('vocabSearchInput');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(caret, caret);
      }
    });

    const resetFilters = () => {
      vocabFilterStates[cat] = createEmptyFilterState();
      renderVocabWorkspace(container, ctx, onProgressChange);
    };
    document.getElementById('resetVocabFilterBtn')?.addEventListener('click', resetFilters);
    document.getElementById('emptyResetVocabFilterBtn')?.addEventListener('click', resetFilters);

    document.getElementById('startFilteredVocabFcBtn')?.addEventListener('click', () => {
      if (!filteredItems.length) return;
      ctx.setFilteredPool(filteredItems, filteredItems[0].id);
      ctx.setMode('flashcard', filteredItems[0].id);
      ctx.render(cat, onProgressChange);
    });

    bindVocabRowInteractions(container, ctx, () => renderVocabWorkspace(container, ctx, onProgressChange), onProgressChange);
  }

  function renderGeneralList(container, items, ctx, onProgressChange) {
    const currentCat = ctx.getCurrentCategory();
    const useLongCard = isVocabCategory(currentCat) || items.some(i => isVocabCategory(i.category));

    if (useLongCard) {
      container.innerHTML = `
        <div class="card">
          <div class="vocab-list-grid">
            ${items.map(item => renderVocabCardHtml(item, item.category || currentCat, ctx)).join('')}
          </div>
        </div>
      `;
      bindVocabRowInteractions(container, ctx, () => renderGeneralList(container, items, ctx, onProgressChange), onProgressChange);
      return;
    }

    container.innerHTML = `
      <div class="card">
        <div class="gojuon-grid">
          ${items.map(item => {
            const st = DB.getStatus(item.id, currentCat);
            const fav = DB.isFavorite(item.id, currentCat);
            return `
              <div class="char-tile st-${st}" data-id="${item.id}">
                <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}">${fav ? '★' : '☆'}</button>
                <div class="tile-jp jp-font" style="font-size:1.35rem;">${item.emoji ? item.emoji + ' ' : ''}${item.jp}</div>
                <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask"><strong>${item.meaning}</strong></span></div>
                <span class="status-badge status-${st}">${ctx.getStatusDisplay(st, { chartOnly: false })}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        DB.toggleFavorite(btn.dataset.favId, currentCat);
        renderGeneralList(container, items, ctx, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.char-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.id;
        DB.touchItemAsSeen(id, currentCat);
        ctx.setActiveCharId(id);
        ctx.openCharDetailModal(id, onProgressChange);
        ctx.renderSummaryBanner(currentCat);
        renderGeneralList(container, items, ctx, onProgressChange);
        if (onProgressChange) onProgressChange();
      });
    });
  }

  return {
    isVocabCategory,
    getVocabLevelMeta,
    getFilteredVocabList,
    renderVocabWorkspace,
    renderGeneralList
  };
})();

window.StudyVocabView = StudyVocabView;

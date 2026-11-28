// 7단계: 전체 목록 및 다중 필터 모듈 (ListFilterModule)
const ListFilterModule = (() => {
  const CATEGORY_OPTIONS = [
    { value: 'all', label: '전체' },
    { value: 'hiragana', label: '히라가나' },
    { value: 'katakana', label: '가타카나' },
    { value: 'noun', label: '명사' },
    { value: 'i_adj', label: 'い형용사' },
    { value: 'na_adj', label: 'な형용사' },
    { value: 'verb', label: '동사' }
  ];

  const STATUS_FILTER_OPTIONS = [
    { value: 'all', label: '전체 상태' },
    { value: 'unlearned', label: '❌ 미학습' },
    { value: 'learning', label: '❗️ 학습중' },
    { value: 'mastered', label: '✅ 학습완료' },
    { value: 'hard', label: '🔥 어려움' }
  ];

  let filterState = {
    category: 'all',
    row: 'all',
    status: 'all',
    query: '',
    onlyFavorites: false
  };

  let lastFilteredItems = [];

  function getAllItems() {
    if (window.ContentDB && typeof window.ContentDB.getAllItems === 'function') {
      const list = window.ContentDB.getAllItems();
      if (Array.isArray(list)) return list.filter(Boolean);
    }
    return Array.isArray(window.JP_DATA?.items) ? window.JP_DATA.items.filter(Boolean) : [];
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

  function getStatusLabelWithIcon(statusKey) {
    const map = {
      unlearned: '❌ 미학습',
      learning: '❗️ 학습중',
      mastered: '✅ 학습완료',
      hard: '🔥 어려움'
    };
    return map[statusKey] || map.unlearned;
  }

  function getAvailableRows(items, category) {
    const base = category && category !== 'all'
      ? items.filter(i => i.category === category)
      : items;
    const rows = Array.from(new Set(base.map(i => i.row).filter(Boolean)));
    return rows;
  }

  function setFilter(patch = {}) {
    const prevCat = filterState.category;
    filterState = { ...filterState, ...patch };
    if (patch.category && patch.category !== prevCat && !patch.row) {
      filterState.row = 'all';
    }
  }

  function resetFilters(defaultCategory = null) {
    filterState = {
      category: defaultCategory || 'all',
      row: 'all',
      status: 'all',
      query: '',
      onlyFavorites: false
    };
  }

  function getFilteredItems() {
    const all = getAllItems();
    const q = String(filterState.query || '').trim().toLowerCase();

    const filtered = all.filter(item => {
      if (!item || !item.id) return false;

      if (filterState.category && filterState.category !== 'all') {
        if (item.category !== filterState.category) return false;
      }

      if (filterState.row && filterState.row !== 'all') {
        if (item.row !== filterState.row) return false;
      }

      if (filterState.status && filterState.status !== 'all') {
        if (getItemStatus(item.id) !== filterState.status) return false;
      }

      if (filterState.onlyFavorites && !isItemFavorite(item.id)) {
        return false;
      }

      if (q) {
        const jp = String(item.jp || '').toLowerCase();
        const romaji = String(item.romaji || '').toLowerCase();
        const meaning = String(item.meaning || '').toLowerCase();
        const row = String(item.row || '').toLowerCase();
        const matched = jp.includes(q) || romaji.includes(q) || meaning.includes(q) || row.includes(q);
        if (!matched) return false;
      }

      return true;
    });

    lastFilteredItems = filtered;
    return filtered;
  }

  function getActivePool() {
    return lastFilteredItems.length ? lastFilteredItems : getFilteredItems();
  }

  function render(containerId = 'catalogFilterContainer', onProgressChange = null) {
    const container = typeof containerId === 'string'
      ? document.getElementById(containerId)
      : containerId;
    if (!container) return;

    const allItems = getAllItems();
    const availableRows = getAvailableRows(allItems, filterState.category);
    if (filterState.row !== 'all' && !availableRows.includes(filterState.row)) {
      filterState.row = 'all';
    }

    const results = getFilteredItems();

    container.innerHTML = `
      <div class="card filter-panel-card">
        <div class="card-title-row">
          <div>
            <h3>🔎 전체 목록 및 다중 필터</h3>
            <span class="hint-text">카테고리·행·학습상태·검색어를 조합해 원하는 항목만 골라 학습·퀴즈에 연동하세요.</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn" id="lfResetBtn">필터 초기화</button>
            <button type="button" class="btn primary" id="lfSendToQuizBtn" ${results.length ? '' : 'disabled'}>
              🎮 필터 결과로 퀴즈(${results.length})
            </button>
          </div>
        </div>

        <div class="filter-controls-grid">
          <div class="filter-field">
            <label for="lfCategorySelect" class="filter-label">카테고리</label>
            <select id="lfCategorySelect" class="filter-select">
              ${CATEGORY_OPTIONS.map(opt => `
                <option value="${opt.value}" ${filterState.category === opt.value ? 'selected' : ''}>${opt.label}</option>
              `).join('')}
            </select>
          </div>

          <div class="filter-field">
            <label for="lfRowSelect" class="filter-label">행 / 그룹</label>
            <select id="lfRowSelect" class="filter-select">
              <option value="all" ${filterState.row === 'all' ? 'selected' : ''}>전체 행/그룹</option>
              ${availableRows.map(r => `
                <option value="${r}" ${filterState.row === r ? 'selected' : ''}>${r}</option>
              `).join('')}
            </select>
          </div>

          <div class="filter-field">
            <label for="lfStatusSelect" class="filter-label">학습 상태</label>
            <select id="lfStatusSelect" class="filter-select">
              ${STATUS_FILTER_OPTIONS.map(opt => `
                <option value="${opt.value}" ${filterState.status === opt.value ? 'selected' : ''}>${opt.label}</option>
              `).join('')}
            </select>
          </div>

          <div class="filter-field filter-search-field">
            <label for="lfSearchInput" class="filter-label">검색 (일본어 · 로마자 · 뜻)</label>
            <input
              type="search"
              id="lfSearchInput"
              class="filter-input"
              value="${escapeAttr(filterState.query)}"
              placeholder="예: あ, a, 아침, りんご"
              autocomplete="off"
            />
          </div>
        </div>

        <div class="filter-meta-row">
          <div class="filter-meta-left">
            <span class="metric-pill">검색 결과: <strong>${results.length}</strong> / ${allItems.length}개</span>
            <label class="filter-fav-check">
              <input type="checkbox" id="lfFavOnlyCheck" ${filterState.onlyFavorites ? 'checked' : ''} />
              <span>⭐ 즐겨찾기만 보기</span>
            </label>
          </div>
          <div class="btn-row">
            <button type="button" class="btn" id="lfOpenFlashcardBtn" ${results.length ? '' : 'disabled'}>🗂️ 플래시카드 학습</button>
            <button type="button" class="btn" id="lfOpenStrokeBtn" ${results.length ? '' : 'disabled'}>✍️ 획순 따라쓰기</button>
          </div>
        </div>

        ${results.length ? `
          <div class="filtered-items-grid" id="lfResultsGrid">
            ${results.map(item => {
              const st = getItemStatus(item.id);
              const fav = isItemFavorite(item.id);
              return `
                <div class="filtered-item-card st-${st}" data-id="${escapeAttr(item.id)}">
                  <div class="filtered-item-top">
                    <span class="filtered-item-row">${escapeHtml(item.row || item.category || '')}</span>
                    <button
                      type="button"
                      class="tile-fav-btn ${fav ? 'active' : ''}"
                      data-fav-id="${escapeAttr(item.id)}"
                      title="즐겨찾기"
                      aria-label="${escapeAttr(item.jp)} 즐겨찾기"
                    >${fav ? '★' : '☆'}</button>
                  </div>
                  <div class="filtered-item-jp jp-font">
                    ${item.emoji ? `<span class="filtered-item-emoji">${escapeHtml(item.emoji)}</span>` : ''}
                    <span>${escapeHtml(item.jp || '')}</span>
                  </div>
                  <div class="filtered-item-sub">
                    <span class="filtered-item-romaji">${escapeHtml(item.romaji || '')}</span>
                    <span class="meaning-mask filtered-item-meaning">${escapeHtml(item.meaning || '')}</span>
                  </div>
                  <div class="filtered-item-footer">
                    <span class="status-badge status-${st}">${getStatusLabelWithIcon(st)}</span>
                    <div class="filtered-item-actions">
                      <button type="button" class="mini-action-btn lf-tts-btn" data-tts="${escapeAttr(item.jp || '')}" title="발음 듣기">🔊</button>
                      <button type="button" class="mini-action-btn lf-stroke-btn" data-id="${escapeAttr(item.id)}" title="획순 보기">획순</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="filter-empty-box">
            <p class="hint-text">조건에 맞는 문자나 단어가 없습니다. 필터를 초기화하거나 검색어를 바꿔 보세요.</p>
          </div>
        `}
      </div>
    `;

    bindEvents(container, results, onProgressChange);
  }

  function bindEvents(container, results, onProgressChange) {
    document.getElementById('lfCategorySelect')?.addEventListener('change', e => {
      setFilter({ category: e.target.value });
      render(container, onProgressChange);
    });

    document.getElementById('lfRowSelect')?.addEventListener('change', e => {
      setFilter({ row: e.target.value });
      render(container, onProgressChange);
    });

    document.getElementById('lfStatusSelect')?.addEventListener('change', e => {
      setFilter({ status: e.target.value });
      render(container, onProgressChange);
    });

    document.getElementById('lfSearchInput')?.addEventListener('input', e => {
      setFilter({ query: e.target.value });
      render(container, onProgressChange);
    });

    document.getElementById('lfFavOnlyCheck')?.addEventListener('change', e => {
      setFilter({ onlyFavorites: Boolean(e.target.checked) });
      render(container, onProgressChange);
    });

    document.getElementById('lfResetBtn')?.addEventListener('click', () => {
      resetFilters('all');
      render(container, onProgressChange);
    });

    document.getElementById('lfOpenFlashcardBtn')?.addEventListener('click', () => {
      if (!results.length) return;
      const first = results[0];
      if (window.StudyModule) {
        if (typeof window.StudyModule.setFilteredPool === 'function') {
          window.StudyModule.setFilteredPool(results, first.id);
        }
        window.StudyModule.setCategory(first.category || 'hiragana');
        window.StudyModule.setMode('flashcard', first.id);
        window.StudyModule.render(first.category || 'hiragana', onProgressChange);
      }
      document.querySelector('.top-tab-btn[data-tab="study"]')?.click();
    });

    document.getElementById('lfOpenStrokeBtn')?.addEventListener('click', () => {
      if (!results.length) return;
      const first = results[0];
      if (window.StudyModule) {
        if (typeof window.StudyModule.setFilteredPool === 'function') {
          window.StudyModule.setFilteredPool(results, first.id);
        }
        window.StudyModule.setCategory(first.category || 'hiragana');
        window.StudyModule.setMode('stroke', first.id);
        window.StudyModule.render(first.category || 'hiragana', onProgressChange);
      }
      document.querySelector('.top-tab-btn[data-tab="study"]')?.click();
    });

    document.getElementById('lfSendToQuizBtn')?.addEventListener('click', () => {
      if (!results.length) return;
      if (window.QuizModule && typeof window.QuizModule.setCustomPool === 'function') {
        window.QuizModule.setCustomPool(results);
      }
      document.querySelector('.top-tab-btn[data-tab="quiz"]')?.click();
      if (window.QuizModule && typeof window.QuizModule.render === 'function') {
        window.QuizModule.render(results, onProgressChange);
      }
    });

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (window.DB && typeof window.DB.toggleFavorite === 'function') {
          window.DB.toggleFavorite(btn.dataset.favId);
        }
        render(container, onProgressChange);
        if (typeof onProgressChange === 'function') onProgressChange();
      });
    });

    container.querySelectorAll('.lf-tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (window.StudyModule && typeof window.StudyModule.speakText === 'function') {
          window.StudyModule.speakText(btn.dataset.tts);
        }
      });
    });

    container.querySelectorAll('.lf-stroke-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const targetId = btn.dataset.id;
        const found = results.find(i => i.id === targetId);
        if (found && window.StudyModule) {
          if (typeof window.StudyModule.setFilteredPool === 'function') {
            window.StudyModule.setFilteredPool(results, found.id);
          }
          window.StudyModule.setCategory(found.category || 'hiragana');
          window.StudyModule.setMode('stroke', found.id);
          window.StudyModule.render(found.category || 'hiragana', onProgressChange);
        }
        document.querySelector('.top-tab-btn[data-tab="study"]')?.click();
      });
    });

    container.querySelectorAll('.filtered-item-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const found = results.find(i => i.id === id);
        if (!found) return;
        if (window.DB && typeof window.DB.touchItemAsSeen === 'function') {
          window.DB.touchItemAsSeen(id);
        }
        if (window.StudyModule && typeof window.StudyModule.openCharDetailById === 'function') {
          window.StudyModule.openCharDetailById(id, onProgressChange);
        } else if (window.StudyModule) {
          if (typeof window.StudyModule.setFilteredPool === 'function') {
            window.StudyModule.setFilteredPool(results, found.id);
          }
          window.StudyModule.setCategory(found.category || 'hiragana');
          window.StudyModule.setMode('flashcard', found.id);
          window.StudyModule.render(found.category || 'hiragana', onProgressChange);
          document.querySelector('.top-tab-btn[data-tab="study"]')?.click();
        }
        if (typeof onProgressChange === 'function') onProgressChange();
      });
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

  return {
    setFilter,
    resetFilters,
    getFilteredItems,
    getActivePool,
    render
  };
})();
// 문법 탭 전용 렌더링 및 인터랙션 모듈 (window.GrammarModule)
(function (global) {
  let currentGroup = 'all';
  let currentArea = 'hiragana';
  let onlyRelated = false;
  let searchQuery = '';
  let containerId = 'grammarContainer';

  const AREA_LABELS = {
    hiragana: '히라가나',
    katakana: '가타카나',
    noun: '명사',
    i_adj: 'い형용사',
    na_adj: 'な형용사',
    verb: '동사'
  };

  const STATUS_MAP = {
    unlearned: { icon: '❌', label: '미학습' },
    learning:  { icon: '❗️', label: '학습중' },
    mastered:  { icon: '✅', label: '학습완료' },
    hard:      { icon: '🔥', label: '어려움' }
  };

  function getStatus(id) {
    if (global.DB && typeof global.DB.getStatus === 'function') {
      return global.DB.getStatus(id, 'grammar') || 'unlearned';
    }
    return 'unlearned';
  }

  function setStatus(id, status) {
    if (global.DB && typeof global.DB.setStatus === 'function') {
      global.DB.setStatus(id, status, 'grammar');
    }
  }

  function isFavorite(id) {
    if (global.DB && typeof global.DB.isFavorite === 'function') {
      return global.DB.isFavorite(id, 'grammar');
    }
    return false;
  }

  function toggleFavorite(id) {
    if (global.DB && typeof global.DB.toggleFavorite === 'function') {
      global.DB.toggleFavorite(id, 'grammar');
    }
  }

  function speak(text) {
    if (!text) return;
    if (global.StudyModule && typeof global.StudyModule.speakText === 'function') {
      global.StudyModule.speakText(text);
      return;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getStatusLabel(st) {
    const info = STATUS_MAP[st] || STATUS_MAP.unlearned;
    return `${info.icon} ${info.label}`;
  }

  function render(targetId = containerId, area = currentArea) {
    containerId = targetId;
    currentArea = area || 'hiragana';

    const container = document.getElementById(containerId);
    if (!container) return;

    if (!global.GrammarDB) {
      container.innerHTML = `
        <div class="card">
          <p class="hint-text">문법 DB(js/grammar-data.js)가 아직 로드되지 않았습니다.</p>
        </div>
      `;
      return;
    }

    const counts = global.GrammarDB.getCounts();
    const groups = global.GrammarDB.getGroups();
    const areaLabel = AREA_LABELS[currentArea] || currentArea;
    const filtered = global.GrammarDB.filter({
      group: currentGroup,
      area: currentArea,
      onlyRelated,
      query: searchQuery
    });

    container.innerHTML = `
      <div class="card" style="margin-bottom:12px;">
        <div class="sub-tabs" style="margin-bottom:10px;">
          ${groups.map(g => `
            <button
              type="button"
              class="sub-btn grammar-group-btn ${currentGroup === g.key ? 'active' : ''}"
              data-group="${g.key}"
            >
              ${g.label} <span style="opacity:0.78; font-weight:600;">(${counts[g.key] || 0})</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
          <input
            type="search"
            id="grammarSearchInput"
            class="filter-input"
            placeholder="문법명, 공식, 예문 검색..."
            value="${escapeHtml(searchQuery)}"
            style="flex:1; min-width:200px;"
          />
          <label class="filter-fav-check" style="white-space:nowrap;">
            <input type="checkbox" id="grammarOnlyRelatedToggle" ${onlyRelated ? 'checked' : ''} />
            <span>현재 영역(${areaLabel}) 관련만 보기</span>
          </label>
        </div>
      </div>

      ${!filtered.length ? `
        <div class="card filter-empty-box">
          <p style="font-weight:700; margin-bottom:4px;">표시할 문법 항목이 없습니다.</p>
          <p class="hint-text">검색어나 필터를 초기화하거나, 문법 데이터 파일(data/grammar-*.js)에 항목을 추가해 보세요.</p>
        </div>
      ` : `
        <div class="vocab-list-grid">
          ${filtered.map(item => {
            const st = getStatus(item.id);
            const fav = isFavorite(item.id);
            const badge = global.GrammarDB.getGroupBadge(item.group);
            const firstEx = item.examples[0] || null;

            return `
              <div class="vocab-row-card st-${st}" data-grammar-id="${escapeHtml(item.id)}">
                <div class="vocab-card-top">
                  <div class="vocab-card-meta-left">
                    <span class="vocab-level-badge">${escapeHtml(badge)}</span>
                    <span class="vocab-situation-text">${escapeHtml(item.title)}</span>
                  </div>
                  <div class="vocab-card-meta-right">
                    <button
                      type="button"
                      class="tile-fav-btn grammar-fav-btn ${fav ? 'active' : ''}"
                      data-fav-id="${escapeHtml(item.id)}"
                      style="position:static; font-size:1.05rem;"
                      aria-label="즐겨찾기"
                    >${fav ? '★' : '☆'}</button>
                    <span class="status-badge status-${st}">${getStatusLabel(st)}</span>
                  </div>
                </div>

                ${item.formula ? `
                  <div class="jp-font hint-mask" style="padding:7px 10px; border-radius:8px; background:var(--accent-soft); font-size:0.9rem; font-weight:700;">
                    ${escapeHtml(item.formula)}
                  </div>
                ` : ''}

                ${item.summary ? `
                  <div class="hint-mask" style="font-size:0.86rem; color:var(--text-secondary);">
                    ${escapeHtml(item.summary)}
                  </div>
                ` : ''}

                ${firstEx ? `
                  <div class="vocab-card-main" style="padding-top:4px; border-top:1px dashed var(--border);">
                    <div style="min-width:0;">
                      <div class="jp-font" style="font-size:0.98rem; font-weight:700;">${escapeHtml(firstEx.jp)}</div>
                      <div class="meaning-mask" style="font-size:0.82rem; color:var(--text-secondary);">${escapeHtml(firstEx.meaning)}</div>
                    </div>
                    <button
                      type="button"
                      class="vocab-tts-btn grammar-tts-btn"
                      data-tts="${escapeHtml(firstEx.jp)}"
                      aria-label="예문 발음 듣기"
                    >🔊</button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('.grammar-group-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentGroup = btn.dataset.group || 'all';
        render(containerId, currentArea);
      });
    });

    const searchInput = document.getElementById('grammarSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        searchQuery = e.target.value;
        render(containerId, currentArea);
        const refocused = document.getElementById('grammarSearchInput');
        if (refocused) {
          refocused.focus();
          const len = refocused.value.length;
          refocused.setSelectionRange(len, len);
        }
      });
    }

    const relatedToggle = document.getElementById('grammarOnlyRelatedToggle');
    if (relatedToggle) {
      relatedToggle.addEventListener('change', e => {
        onlyRelated = e.target.checked;
        render(containerId, currentArea);
      });
    }

    container.querySelectorAll('.grammar-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId);
        render(containerId, currentArea);
      });
    });

    container.querySelectorAll('.grammar-tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        speak(btn.dataset.tts);
      });
    });

    container.querySelectorAll('[data-grammar-id]').forEach(card => {
      card.addEventListener('click', () => {
        openDetailModal(card.dataset.grammarId);
      });
    });
  }

  function openDetailModal(id) {
    const item = global.GrammarDB?.getById(id);
    const modal = document.getElementById('charDetailModal');
    const body = document.getElementById('charModalBody');
    if (!item || !modal || !body) return;

    const st = getStatus(item.id);
    const fav = isFavorite(item.id);
    const groupLabel = global.GrammarDB.getGroupLabel(item.group);

    body.innerHTML = `
      <div style="margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
          <span class="vocab-level-badge">${escapeHtml(groupLabel)}</span>
          <span class="status-badge status-${st}">${getStatusLabel(st)}</span>
          <button type="button" class="btn" id="gModalFavBtn">${fav ? '★ 즐겨찾기됨' : '☆ 즐겨찾기'}</button>
        </div>
        <h3 id="modalCharTitle" style="font-size:1.18rem;">${escapeHtml(item.title)}</h3>
      </div>

      ${item.formula ? `
        <div style="padding:10px 12px; border-radius:10px; background:var(--accent-soft); font-weight:700; margin-bottom:12px;" class="jp-font">
          ${escapeHtml(item.formula)}
        </div>
      ` : ''}

      ${item.summary ? `
        <div style="margin-bottom:12px;">
          <strong>핵심 설명</strong>
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:4px;">${escapeHtml(item.summary)}</p>
        </div>
      ` : ''}

      ${item.compare.length ? `
        <div style="margin-bottom:12px;">
          <strong style="display:block; margin-bottom:6px;">비교 / 포인트</strong>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${item.compare.map(c => `
              <div style="padding:8px 10px; border-radius:10px; background:var(--bg-elevated); font-size:0.84rem;">
                <strong>${escapeHtml(c.label)}</strong>: ${escapeHtml(c.desc)}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${item.tip ? `
        <div style="margin-bottom:12px; font-size:0.85rem; color:var(--text-secondary);">
          <strong>팁:</strong> ${escapeHtml(item.tip)}
        </div>
      ` : ''}

      <div style="margin-bottom:14px;">
        <strong style="font-size:0.85rem; display:block; margin-bottom:6px;">학습 상태 설정</strong>
        <div class="btn-row" style="justify-content:flex-start;">
          ${Object.keys(STATUS_MAP).map(stKey => `
            <button type="button" class="btn g-status-btn ${st === stKey ? 'primary' : ''}" data-st="${stKey}">
              ${getStatusLabel(stKey)}
            </button>
          `).join('')}
        </div>
      </div>

      ${item.examples.length ? `
        <div style="border-top:1px solid var(--border); padding-top:12px;">
          <strong style="display:block; margin-bottom:8px;">예문 (${item.examples.length}개)</strong>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${item.examples.map(ex => `
              <div style="padding:9px 11px; border-radius:10px; background:var(--bg-elevated); border-left:3px solid var(--accent);">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <strong class="jp-font">${escapeHtml(ex.jp)}</strong>
                  <button type="button" class="btn g-modal-tts-btn" data-tts="${escapeHtml(ex.jp)}" style="padding:3px 8px;">🔊</button>
                </div>
                ${ex.romaji ? `<div class="hint-text hint-mask">${escapeHtml(ex.romaji)}</div>` : ''}
                <div class="meaning-mask" style="font-size:0.84rem;">→ ${escapeHtml(ex.meaning)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    modal.classList.remove('hidden');

    document.getElementById('gModalFavBtn')?.addEventListener('click', () => {
      toggleFavorite(item.id);
      openDetailModal(item.id);
      render(containerId, currentArea);
    });

    body.querySelectorAll('.g-status-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setStatus(item.id, btn.dataset.st);
        openDetailModal(item.id);
        render(containerId, currentArea);
      });
    });

    body.querySelectorAll('.g-modal-tts-btn').forEach(btn => {
      btn.addEventListener('click', () => speak(btn.dataset.tts));
    });
  }

  function setGroup(groupKey) {
    currentGroup = groupKey || 'all';
    render(containerId, currentArea);
  }

  global.GrammarModule = {
    render,
    setGroup,
    openDetailModal
  };
})(window);
// 히라가나·가타카나 기본·심화 50음도 표, 연상 암기법, 문자별 단어·예문 뷰 (StudyKanaView)
const StudyKanaView = (() => {
  const HIRAGANA_ROWS = ['あ행', 'か행', 'さ행', 'た행', 'な행', 'は행', 'ま행', 'や행', 'ら행', 'わ행'];
  const KATAKANA_ROWS = ['ア행', 'カ행', 'サ행', 'タ행', 'ナ행', 'ハ행', 'マ행', 'ヤ행', 'ラ행', 'ワ행'];

  const HIRAGANA_ROWS_SLOTS = [
    { row: 'あ행', slots: ['h_a', 'h_i', 'h_u', 'h_e', 'h_o'] },
    { row: 'か행', slots: ['h_ka', 'h_ki', 'h_ku', 'h_ke', 'h_ko'] },
    { row: 'さ행', slots: ['h_sa', 'h_shi', 'h_su', 'h_se', 'h_so'] },
    { row: 'た행', slots: ['h_ta', 'h_chi', 'h_tsu', 'h_te', 'h_to'] },
    { row: 'な행', slots: ['h_na', 'h_ni', 'h_nu', 'h_ne', 'h_no'] },
    { row: 'は행', slots: ['h_ha', 'h_hi', 'h_fu', 'h_he', 'h_ho'] },
    { row: 'ま행', slots: ['h_ma', 'h_mi', 'h_mu', 'h_me', 'h_mo'] },
    { row: 'や행', slots: ['h_ya', null, 'h_yu', null, 'h_yo'] },
    { row: 'ら행', slots: ['h_ra', 'h_ri', 'h_ru', 'h_re', 'h_ro'] },
    { row: 'わ행', slots: ['h_wa', null, 'h_n', null, 'h_wo'] }
  ];

  const KATAKANA_ROWS_SLOTS = [
    { row: 'ア행', slots: ['k_a', 'k_i', 'k_u', 'k_e', 'k_o'] },
    { row: 'カ행', slots: ['k_ka', 'k_ki', 'k_ku', 'k_ke', 'k_ko'] },
    { row: 'サ행', slots: ['k_sa', 'k_si', 'k_su', 'k_se', 'k_so'] },
    { row: 'タ행', slots: ['k_ta', 'k_ti', 'k_tu', 'k_te', 'k_to'] },
    { row: 'ナ행', slots: ['k_na', 'k_ni', 'k_nu', 'k_ne', 'k_no'] },
    { row: 'ハ행', slots: ['k_ha', 'k_hi', 'k_hu', 'k_he', 'k_ho'] },
    { row: 'マ행', slots: ['k_ma', 'k_mi', 'k_mu', 'k_me', 'k_mo'] },
    { row: 'ヤ행', slots: ['k_ya', null, 'k_yu', null, 'k_yo'] },
    { row: 'ラ행', slots: ['k_ra', 'k_ri', 'k_ru', 'k_re', 'k_ro'] },
    { row: 'ワ행', slots: ['k_wa', null, 'k_n', null, 'k_wo'] }
  ];

  let mnemonicQuizSelection = {};

  function bindTileInteractions(container, ctx, rerenderFn, onProgressChange) {
    const category = ctx.getCurrentCategory();

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        DB.toggleFavorite(btn.dataset.favId, category);
        rerenderFn();
        ctx.renderSummaryBanner(category);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.char-tile:not(.empty-slot)').forEach(tile => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.id;
        DB.touchItemAsSeen(id, category);
        ctx.setActiveCharId(id);
        ctx.openCharDetailModal(id, onProgressChange);
        ctx.renderSummaryBanner(category);

        const st = DB.getStatus(id, category);
        tile.className = `char-tile st-${st}`;
        const iconEl = tile.querySelector('.chart-status-icon');
        if (iconEl) {
          iconEl.textContent = ctx.getStatusDisplay(st, { chartOnly: true });
        }
        if (onProgressChange) onProgressChange();
      });
    });
  }

  function renderKanaChart(container, ctx, onProgressChange) {
    const category = ctx.getCurrentCategory();
    const isKata = category === 'katakana';
    const kanaList = isKata ? ctx.getKatakanaBasicList() : ctx.getHiraganaBasicList();
    const rowSlots = isKata ? KATAKANA_ROWS_SLOTS : HIRAGANA_ROWS_SLOTS;
    const titleLabel = isKata ? '가타카나 기본 50음도 표 (46자)' : '히라가나 기본 50음도 표 (46자)';
    const mapById = new Map(kanaList.map(item => [item.id, item]));

    const tilesHtml = rowSlots.map(rowObj => {
      return rowObj.slots.map(slotId => {
        if (!slotId || !mapById.has(slotId)) {
          return `<div class="char-tile empty-slot" aria-hidden="true"></div>`;
        }
        const item = mapById.get(slotId);
        const st = DB.getStatus(item.id, category);
        const fav = DB.isFavorite(item.id, category);
        return `
          <div class="char-tile st-${st}" data-id="${item.id}">
            <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}" title="즐겨찾기" aria-label="${item.jp} 즐겨찾기">
              ${fav ? '★' : '☆'}
            </button>
            <div class="tile-jp jp-font">${item.jp}</div>
            <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span></div>
            <span class="chart-status-icon" aria-label="${ctx.getStatusDisplay(st, { chartOnly: false })}">${ctx.getStatusDisplay(st, { chartOnly: true })}</span>
          </div>
        `;
      }).join('');
    }).join('');

    container.innerHTML = `
      <div class="card gojuon-card">
        <div class="card-title-row">
          <h3>${titleLabel}</h3>
          <span class="hint-text">❌️ 미학습 · ❗️ 학습중 · ✅️ 학습완료 · 🔥 어려움</span>
        </div>
        <div class="gojuon-grid">${tilesHtml}</div>
      </div>
    `;

    bindTileInteractions(container, ctx, () => renderKanaChart(container, ctx, onProgressChange), onProgressChange);
  }

  function renderAdvancedKanaChart(container, ctx, onProgressChange) {
    const category = ctx.getCurrentCategory();
    const isKata = category === 'katakana';
    const advSubFilter = ctx.getAdvSubFilter();
    const advList = isKata ? ctx.getKatakanaAdvancedList(advSubFilter) : ctx.getHiraganaAdvancedList(advSubFilter);
    const totalAdvCount = isKata ? ctx.getKatakanaAdvancedList('all').length : ctx.getHiraganaAdvancedList('all').length;
    const gridClass = advSubFilter === 'yoon' ? 'adv-grid-3' : 'gojuon-grid';

    const filterBtns = [
      { key: 'all', label: `전체 심화 (${totalAdvCount}자)` },
      { key: 'dakuon', label: '탁음 ゛ (20자)' },
      { key: 'handakuon', label: '반탁음 ゜ (5자)' },
      { key: 'yoon', label: isKata ? '요음 ャュョ (33자)' : '요음 ゃゅょ (33자)' }
    ];

    container.innerHTML = `
      <div class="card gojuon-card">
        <div class="card-title-row">
          <div>
            <h3>✨ 심화 50음도 표 (탁음 · 반탁음 · 요음)</h3>
            <span class="hint-text">타일을 누르면 단어·예문과 정밀 획순 쓰는 법을 바로 확인할 수 있습니다. (규칙 설명은 📐 문법 탭에 정리되어 있습니다)</span>
          </div>
        </div>

        <div class="adv-filter-row">
          ${filterBtns.map(b => `
            <button type="button" class="btn adv-sub-btn ${advSubFilter === b.key ? 'primary' : ''}" data-adv="${b.key}">${b.label}</button>
          `).join('')}
        </div>

        <div class="${gridClass}">
          ${advList.map(item => {
            const st = DB.getStatus(item.id, category);
            const fav = DB.isFavorite(item.id, category);
            return `
              <div class="char-tile st-${st}" data-id="${item.id}">
                <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}" title="즐겨찾기">
                  ${fav ? '★' : '☆'}
                </button>
                <div style="font-size:0.66rem; color:var(--text-muted); font-weight:700;">${item.row || ''}</div>
                <div class="tile-jp jp-font">${item.jp}</div>
                <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span></div>
                <span class="chart-status-icon">${ctx.getStatusDisplay(st, { chartOnly: true })}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.adv-sub-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        ctx.setAdvSubFilter(btn.dataset.adv);
        renderAdvancedKanaChart(container, ctx, onProgressChange);
      });
    });

    bindTileInteractions(container, ctx, () => renderAdvancedKanaChart(container, ctx, onProgressChange), onProgressChange);
  }

  function renderMnemonicTab(container, items, ctx, onProgressChange) {
    if (!items.length) return;
    const category = ctx.getCurrentCategory();
    const item = ctx.getItemById(ctx.getActiveCharId()) || items[0];
    if (!item) return;

    ctx.setActiveCharId(item.id);
    DB.touchItemAsSeen(item.id, category);

    const mq = item.mnemonicQuiz || {
      q: `「${item.jp}」의 발음으로 알맞은 것은?`,
      choices: [`${item.romaji} (${item.meaning})`, 'ka (카)', 'so (소)'],
      answer: 0
    };
    const picked = mnemonicQuizSelection[item.id];

    container.innerHTML = `
      <div class="card" style="max-width:680px; margin:0 auto;">
        <div class="card-title-row">
          <h3>💡 연상 암기법: <span class="jp-font" style="color:var(--accent); font-size:1.5rem;">${item.jp}</span> (<span class="hint-mask">${item.romaji}</span>)</h3>
          <div class="btn-row">
            <button type="button" class="btn" id="mnPrevBtn">◀ 이전</button>
            <button type="button" class="btn" id="mnNextBtn">다음 ▶</button>
          </div>
        </div>

        <p style="margin-bottom:8px;"><strong>🗣️ 발음 가이드:</strong> <span class="hint-mask">${item.pronTip || ''}</span></p>
        <div style="padding:12px 14px; border-radius:12px; background:var(--accent-soft); margin-bottom:16px;">
          <strong>🎨 모양·발음 연상 스토리:</strong> <span class="hint-mask">${item.mnemonic || ''}</span>
        </div>

        <div style="border-top:1px solid var(--border); padding-top:14px;">
          <strong style="display:block; margin-bottom:8px;">이해도 확인 (3지선다)</strong>
          <p style="margin-bottom:10px;">${mq.q}</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${mq.choices.map((ch, idx) => `
              <button type="button" class="btn mn-choice-btn" data-idx="${idx}" style="text-align:left; ${picked === idx ? 'border-color:var(--accent); background:var(--accent-soft);' : ''}">
                ${idx + 1}. ${ch}
              </button>
            `).join('')}
          </div>
          <div id="mnQuizResult" style="margin-top:10px; font-weight:700;">
            ${typeof picked === 'number'
              ? (picked === mq.answer
                ? '<span style="color:var(--st-mastered-fg);">🎉 정답입니다!</span>'
                : `<span style="color:#dc2626;">❌ 정답은 "${mq.choices[mq.answer]}" 입니다.</span>`)
              : ''}
          </div>
        </div>
      </div>
    `;

    document.getElementById('mnPrevBtn')?.addEventListener('click', () => ctx.stepItem(-1));
    document.getElementById('mnNextBtn')?.addEventListener('click', () => ctx.stepItem(1));

    container.querySelectorAll('.mn-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cIdx = Number(btn.dataset.idx);
        mnemonicQuizSelection[item.id] = cIdx;
        if (cIdx === mq.answer) {
          DB.recordQuiz(true, item, '연상 퀴즈', category);
        } else {
          DB.recordQuiz(false, item, '연상 퀴즈 오답', category);
        }
        renderMnemonicTab(container, items, ctx, onProgressChange);
        ctx.renderSummaryBanner(category);
        if (onProgressChange) onProgressChange();
      });
    });
  }

  function renderWordsAndExamplesTab(container, items, ctx, onProgressChange) {
    if (!items.length) return;
    const category = ctx.getCurrentCategory();
    const item = ctx.getItemById(ctx.getActiveCharId()) || items[0];
    if (!item) return;

    const isKata = category === 'katakana';
    ctx.setActiveCharId(item.id);
    if (item.row) ctx.setSelectedRow(item.row);
    DB.touchItemAsSeen(item.id, category);

    const rows = isKata ? KATAKANA_ROWS : (window.ContentDB?.getRows ? window.ContentDB.getRows() : HIRAGANA_ROWS);
    const hasAdv = isKata ? ctx.getKatakanaAdvancedList('all').length > 0 : ctx.getHiraganaAdvancedList('all').length > 0;
    const advGroups = isKata
      ? [
          { key: 'dakuon', label: '탁음(ガ~ボ)' },
          { key: 'handakuon', label: '반탁음(パ~ポ)' },
          { key: 'yoon', label: '요음(キャ~ピョ)' }
        ]
      : [
          { key: 'dakuon', label: '탁음(が~ぼ)' },
          { key: 'handakuon', label: '반탁음(ぱ~ぽ)' },
          { key: 'yoon', label: '요음(きゃ~ぴょ)' }
        ];
    const words = item.words || [];
    const examples = item.examples || [];

    container.innerHTML = `
      <div class="card">
        <div class="btn-row" style="justify-content:flex-start; margin-bottom:8px;">
          ${rows.map(r => `
            <button type="button" class="btn row-chip ${item.row === r ? 'primary' : ''}" data-row="${r}">${r}</button>
          `).join('')}
        </div>

        ${hasAdv ? `
          <div class="btn-row" style="justify-content:flex-start; margin-bottom:14px;">
            <span class="hint-text" style="font-weight:700;">✨ 심화 50음도 바로가기:</span>
            ${advGroups.map(g => `
              <button type="button" class="btn adv-group-chip ${item.subType === g.key ? 'primary' : ''}" data-subtype="${g.key}">${g.label}</button>
            `).join('')}
          </div>
        ` : ''}

        <div class="card-title-row">
          <div>
            <h3 style="font-size:1.35rem;">
              <span class="jp-font" style="color:var(--accent);">${item.jp}</span> (<span class="hint-mask">${item.romaji}</span>) · <span class="meaning-mask">${item.meaning}</span>
            </h3>
            <span class="hint-text">${item.row || ''}</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn" id="exSpeakCharBtn">🔊 문자 듣기</button>
            <button type="button" class="btn" id="exToStrokeBtn">✍️ 획순 보기</button>
            <button type="button" class="btn" id="exPrevBtn">◀ 이전 문자</button>
            <button type="button" class="btn primary" id="exNextBtn">다음 문자 ▶</button>
          </div>
        </div>

        <h4 style="margin:12px 0 8px;">📝 관련 단어 (${words.length}개)</h4>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${words.map(w => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; border-radius:10px; background:var(--bg-elevated);">
              <div>
                <strong class="jp-font" style="font-size:1.08rem;">${w.emoji ? w.emoji + ' ' : ''}${w.jp}</strong>
                <span class="hint-text hint-mask" style="margin-left:6px;">[${w.romaji}]</span>
                <span class="meaning-mask" style="margin-left:6px;">- ${w.meaning}</span>
              </div>
              <button type="button" class="btn tts-item-btn" data-tts="${w.jp}">🔊 듣기</button>
            </div>
          `).join('')}
        </div>

        <h4 style="margin:16px 0 8px;">💬 관련 예문 (${examples.length}개)</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${examples.map(ex => `
            <div style="padding:12px 14px; border-left:4px solid var(--accent); background:var(--bg-elevated); border-radius:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong class="jp-font" style="font-size:1.05rem;">${ex.jp}</strong>
                <button type="button" class="btn tts-item-btn" data-tts="${ex.jp}">🔊 예문 듣기</button>
              </div>
              <div class="hint-text hint-mask" style="margin-top:2px;">${ex.romaji}</div>
              <div class="meaning-mask" style="font-size:0.9rem; margin-top:3px;">→ ${ex.meaning}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.row-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const targetRow = chip.dataset.row;
        const firstInRow = items.find(i => i.row === targetRow);
        if (firstInRow) {
          ctx.setActiveCharId(firstInRow.id);
          renderWordsAndExamplesTab(container, items, ctx, onProgressChange);
          ctx.renderSummaryBanner(category);
          if (onProgressChange) onProgressChange();
        }
      });
    });

    container.querySelectorAll('.adv-group-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const targetSub = chip.dataset.subtype;
        const firstAdv = items.find(i => i.subType === targetSub);
        if (firstAdv) {
          ctx.setActiveCharId(firstAdv.id);
          renderWordsAndExamplesTab(container, items, ctx, onProgressChange);
          ctx.renderSummaryBanner(category);
          if (onProgressChange) onProgressChange();
        }
      });
    });

    document.getElementById('exSpeakCharBtn')?.addEventListener('click', () => ctx.speakText(item.jp));
    document.getElementById('exToStrokeBtn')?.addEventListener('click', () => {
      ctx.setMode('stroke', item.id);
      ctx.render(category, onProgressChange);
    });
    document.getElementById('exPrevBtn')?.addEventListener('click', () => ctx.stepItem(-1));
    document.getElementById('exNextBtn')?.addEventListener('click', () => ctx.stepItem(1));

    container.querySelectorAll('.tts-item-btn').forEach(btn => {
      btn.addEventListener('click', () => ctx.speakText(btn.dataset.tts));
    });
  }

  return {
    renderKanaChart,
    renderAdvancedKanaChart,
    renderMnemonicTab,
    renderWordsAndExamplesTab
  };
})();

window.StudyKanaView = StudyKanaView;
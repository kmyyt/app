// 통합 콘텐츠 DB 허브: 히라가나·가타카나(기본+심화)·명사·い형용사·な형용사·동사·어휘·문법·작문 및 한글 라벨 통합 제공
(function (global) {
  const HIRAGANA_ROWS = ['あ행', 'か행', 'さ행', 'た행', 'な행', 'は행', 'ま행', 'や행', 'ら행', 'わ행'];
  const KATAKANA_ROWS = ['ア행', 'カ행', 'サ행', 'タ행', 'ナ행', 'ハ행', 'マ행', 'ヤ행', 'ラ행', 'ワ행'];

  const CATEGORY_LABELS = {
    all: '전체',
    hiragana: '히라가나',
    katakana: '가타카나',
    noun: '명사',
    i_adj: 'い형용사',
    na_adj: 'な형용사',
    verb: '동사'
  };

  const DEFAULT_NOUN_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 인사·사물 등 필수 입문 명사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상에서 바로 쓰는 기본 명사' },
    3: { level: 3, short: '3레벨', label: '3레벨 (유용한)', desc: '상황별 의사소통의 폭을 넓히는 실용 명사' },
    4: { level: 4, short: '4레벨', label: '4레벨 (어렵지만 자주 쓰는)', desc: '한자어·복합어지만 현지에서 빈도가 높은 명사' },
    5: { level: 5, short: '5레벨', label: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '실전 회화·안내문에서 알면 큰 도움이 되는 심화 명사' }
  };

  // 1. 히라가나 기본 + 확장 단어·예문 병합
  const rawHiraganaBasic =
    global.HIRAGANA_DATA || (typeof HIRAGANA_DATA !== 'undefined' ? HIRAGANA_DATA : []);
  const extraPack =
    global.HIRAGANA_EXTRA_PACK || (typeof HIRAGANA_EXTRA_PACK !== 'undefined' ? HIRAGANA_EXTRA_PACK : {});

  const hiraganaBasicItems = rawHiraganaBasic.map(item => {
    const extra = extraPack[item.id];
    if (!extra) return { ...item, subType: item.subType || 'basic' };
    return {
      ...item,
      subType: item.subType || 'basic',
      words: [...(item.words || []), ...(extra.words || [])],
      examples: [...(item.examples || []), ...(extra.examples || [])]
    };
  });

  // 2. 히라가나 심화 58자
  const hiraganaAdvItems =
    (global.HIRAGANA_ADVANCED_DATA || (typeof HIRAGANA_ADVANCED_DATA !== 'undefined' ? HIRAGANA_ADVANCED_DATA : []))
      .map(i => ({ ...i, category: 'hiragana' }));

  // 3. 가타카나 기본 46자 + 심화 58자 병합
  const katakanaBasicItems =
    (global.KATAKANA_DATA || (typeof KATAKANA_DATA !== 'undefined' ? KATAKANA_DATA : []))
      .map(i => ({ ...i, subType: i.subType || 'basic' }));
  const katakanaAdvItems =
    (global.KATAKANA_ADVANCED_DATA || (typeof KATAKANA_ADVANCED_DATA !== 'undefined' ? KATAKANA_ADVANCED_DATA : []))
      .map(i => ({ ...i, category: 'katakana' }));

  const katakanaItems = [
    ...katakanaBasicItems,
    ...katakanaAdvItems
  ];

  // 4. 명사 전용 DB + 기존 VOCAB_DATA 내 명사 병합
  const nounLevels =
    global.NOUN_LEVELS || (typeof NOUN_LEVELS !== 'undefined' ? NOUN_LEVELS : DEFAULT_NOUN_LEVELS);

  function normalizeNounItems(rawList) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter(Boolean)
      .map(item => {
        const lvl = Number(item.level) >= 1 && Number(item.level) <= 5 ? Number(item.level) : 1;
        const levelMeta = nounLevels[lvl] || DEFAULT_NOUN_LEVELS[lvl];
        const situations = Array.isArray(item.situation)
          ? item.situation.filter(Boolean)
          : (item.situation ? [String(item.situation)] : ['일상대화']);

        return {
          ...item,
          category: 'noun',
          situation: situations,
          row: item.row || situations[0] || '일상대화',
          level: lvl,
          levelLabel: item.levelLabel || levelMeta.label,
          levelShort: levelMeta.short,
          examples: Array.isArray(item.examples) ? item.examples : []
        };
      });
  }

  const rawNounData =
    global.NOUN_DATA || (typeof NOUN_DATA !== 'undefined' ? NOUN_DATA : []);
  const dedicatedNouns = normalizeNounItems(rawNounData);
  const dedicatedNounIds = new Set(dedicatedNouns.map(n => n.id));

  const rawVocabItems =
    global.VOCAB_DATA || (typeof VOCAB_DATA !== 'undefined' ? VOCAB_DATA : []);
  const extraVocabNouns = normalizeNounItems(
    rawVocabItems.filter(v => v && v.category === 'noun' && !dedicatedNounIds.has(v.id))
  );

  const nounItems = [
    ...dedicatedNouns,
    ...extraVocabNouns
  ];

  // 5. い형용사 전용 DB (window.I_ADJ_DATA) + VOCAB_DATA 내 i_adj 병합
  function normalizeIAdjItems(rawList) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter(Boolean)
      .map(item => {
        const lvl = Number(item.level) >= 1 && Number(item.level) <= 5 ? Number(item.level) : 1;
        const situations = Array.isArray(item.situation)
          ? item.situation.filter(Boolean)
          : (item.situation ? [String(item.situation)] : ['일상대화']);

        return {
          ...item,
          category: 'i_adj',
          situation: situations,
          row: item.row || situations[0] || '일상대화',
          level: lvl,
          examples: Array.isArray(item.examples) ? item.examples : []
        };
      });
  }

  const rawIAdjData =
    global.I_ADJ_DATA || (typeof I_ADJ_DATA !== 'undefined' ? I_ADJ_DATA : []);
  const dedicatedIAdj = normalizeIAdjItems(rawIAdjData);
  const dedicatedIAdjIds = new Set(dedicatedIAdj.map(a => a.id));

  const extraVocabIAdj = normalizeIAdjItems(
    rawVocabItems.filter(v => v && v.category === 'i_adj' && !dedicatedIAdjIds.has(v.id))
  );

  const iAdjItems = [
    ...dedicatedIAdj,
    ...extraVocabIAdj
  ];

  // 6. な형용사 전용 DB (window.NA_ADJ_DATA) + VOCAB_DATA 내 na_adj 병합
  function normalizeNaAdjItems(rawList) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter(Boolean)
      .map(item => {
        const lvl = Number(item.level) >= 1 && Number(item.level) <= 5 ? Number(item.level) : 1;
        const situations = Array.isArray(item.situation)
          ? item.situation.filter(Boolean)
          : (item.situation ? [String(item.situation)] : ['일상대화']);

        return {
          ...item,
          category: 'na_adj',
          situation: situations,
          row: item.row || situations[0] || '일상대화',
          level: lvl,
          examples: Array.isArray(item.examples) ? item.examples : []
        };
      });
  }

  const rawNaAdjData =
    global.NA_ADJ_DATA || (typeof NA_ADJ_DATA !== 'undefined' ? NA_ADJ_DATA : []);
  const dedicatedNaAdj = normalizeNaAdjItems(rawNaAdjData);
  const dedicatedNaAdjIds = new Set(dedicatedNaAdj.map(a => a.id));

  const extraVocabNaAdj = normalizeNaAdjItems(
    rawVocabItems.filter(v => v && v.category === 'na_adj' && !dedicatedNaAdjIds.has(v.id))
  );

  const naAdjItems = [
    ...dedicatedNaAdj,
    ...extraVocabNaAdj
  ];

  // 7. 동사 전용 DB (window.VERB_DATA) + VOCAB_DATA 내 verb 병합
  function normalizeVerbItems(rawList) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter(Boolean)
      .map(item => {
        const lvl = Number(item.level) >= 1 && Number(item.level) <= 5 ? Number(item.level) : 1;
        const situations = Array.isArray(item.situation)
          ? item.situation.filter(Boolean)
          : (item.situation ? [String(item.situation)] : ['일상대화']);

        return {
          ...item,
          category: 'verb',
          situation: situations,
          row: item.row || situations[0] || '일상대화',
          level: lvl,
          examples: Array.isArray(item.examples) ? item.examples : []
        };
      });
  }

  const rawVerbData =
    global.VERB_DATA || (typeof VERB_DATA !== 'undefined' ? VERB_DATA : []);
  const dedicatedVerbs = normalizeVerbItems(rawVerbData);
  const dedicatedVerbIds = new Set(dedicatedVerbs.map(v => v.id));

  const extraVocabVerbs = normalizeVerbItems(
    rawVocabItems.filter(v => v && v.category === 'verb' && !dedicatedVerbIds.has(v.id))
  );

  const verbItems = [
    ...dedicatedVerbs,
    ...extraVocabVerbs
  ];

  // 8. 그 외 품사
  const otherVocabItems = rawVocabItems.filter(
    v => v && v.category !== 'noun' && v.category !== 'i_adj' && v.category !== 'na_adj' && v.category !== 'verb'
  );

  // 명사 상황 목록 복구
  const baseNounSituations =
    global.NOUN_SITUATIONS || (typeof NOUN_SITUATIONS !== 'undefined' ? NOUN_SITUATIONS : []);
  const nounSituations = Array.from(
    new Set([
      ...baseNounSituations,
      ...nounItems.flatMap(n => n.situation)
    ])
  );

  // 전체 통합 배열
  const items = [
    ...hiraganaBasicItems,
    ...hiraganaAdvItems,
    ...katakanaItems,
    ...nounItems,
    ...iAdjItems,
    ...naAdjItems,
    ...verbItems,
    ...otherVocabItems
  ];

  const byId = new Map(items.filter(item => item && item.id).map(item => [item.id, item]));

  // 문법 및 작문 데이터 연결
  const grammarByCategory =
    global.GRAMMAR_BY_CATEGORY || (typeof GRAMMAR_BY_CATEGORY !== 'undefined' ? GRAMMAR_BY_CATEGORY : {});
  const writingByCategory =
    global.WRITING_BY_CATEGORY || (typeof WRITING_BY_CATEGORY !== 'undefined' ? WRITING_BY_CATEGORY : {});

  const grammarLessons =
    global.GRAMMAR_LESSONS || grammarByCategory.hiragana || [];
  const writingExercises =
    global.WRITING_EXERCISES || writingByCategory.hiragana || [];

  const ContentDB = {
    items,
    hiraganaBasicItems,
    hiraganaAdvItems,
    katakanaBasicItems,
    katakanaAdvItems,
    nounItems,
    iAdjItems,
    naAdjItems,
    verbItems,
    nounSituations,
    nounLevels,
    grammarLessons,
    writingExercises,
    grammarByCategory,
    writingByCategory,

    getAllItems() {
      return items;
    },
    getById(id) {
      return byId.get(id) || null;
    },
    getByCategory(category) {
      if (!category || category === 'all') return items;
      return items.filter(item => item.category === category);
    },

    // 히라가나 기본 / 심화 조회
    getHiraganaBasic() {
      return hiraganaBasicItems;
    },
    getHiraganaAdvanced(subType = 'all') {
      if (!subType || subType === 'all') return hiraganaAdvItems;
      return hiraganaAdvItems.filter(item => item.subType === subType);
    },
    getHiraganaByRow(row) {
      if (!row || row === 'all') return hiraganaBasicItems;
      return hiraganaBasicItems.filter(item => item.row === row);
    },

    // 가타카나 기본 / 심화 조회
    getKatakanaBasic() {
      return katakanaBasicItems;
    },
    getKatakanaAdvanced(subType = 'all') {
      if (!subType || subType === 'all') return katakanaAdvItems;
      return katakanaAdvItems.filter(item => item.subType === subType);
    },
    getKatakanaByRow(row) {
      if (!row || row === 'all') return katakanaBasicItems;
      return katakanaBasicItems.filter(item => item.row === row);
    },

    // 명사 / 형용사 / 동사 전용 조회 및 상황 × 난이도 조합 필터
    getNouns() {
      return nounItems;
    },
    getIAdjectives() {
      return iAdjItems;
    },
    getNaAdjectives() {
      return naAdjItems;
    },
    getVerbs() {
      return verbItems;
    },
    getNounSituations() {
      return nounSituations;
    },
    getNounLevels() {
      return nounLevels;
    },
    filterNouns({ situations = [], levels = [], query = '' } = {}) {
      const sitSet = new Set(Array.isArray(situations) ? situations.filter(Boolean) : []);
      const lvlSet = new Set(Array.isArray(levels) ? levels.map(Number).filter(n => n >= 1 && n <= 5) : []);
      const q = String(query || '').trim().toLowerCase();

      return nounItems.filter(item => {
        if (sitSet.size > 0) {
          const itemSits = Array.isArray(item.situation) ? item.situation : [item.situation];
          if (!itemSits.some(s => sitSet.has(s))) return false;
        }
        if (lvlSet.size > 0 && !lvlSet.has(Number(item.level))) {
          return false;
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
    },

    // 문법 / 작문 / 행 / 한글 라벨 조회
    getGrammarByCategory(category) {
      return grammarByCategory[category] || [];
    },
    getWritingByCategory(category) {
      return writingByCategory[category] || [];
    },
    getRows(category = 'hiragana') {
      return category === 'katakana' ? KATAKANA_ROWS : HIRAGANA_ROWS;
    },
    getCategoryLabel(category) {
      return CATEGORY_LABELS[category] || category;
    }
  };

  const JP_DATA = {
    items: ContentDB.items,
    grammarLessons: ContentDB.grammarLessons,
    writingExercises: ContentDB.writingExercises
  };

  global.ContentDB = ContentDB;
  global.JP_DATA = JP_DATA;
})(window);

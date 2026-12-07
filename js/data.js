// 통합 콘텐츠 DB 허브: 히라가나·가타카나(기본+심화)·어휘·문법·작문 및 한글 라벨 통합 제공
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

  // 4. 기타 품사 어휘
  const vocabItems =
    global.VOCAB_DATA || (typeof VOCAB_DATA !== 'undefined' ? VOCAB_DATA : []);

  // 전체 통합 배열
  const items = [
    ...hiraganaBasicItems,
    ...hiraganaAdvItems,
    ...katakanaItems,
    ...vocabItems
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

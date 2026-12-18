// 문법 전용 통합 DB 허브 (window.GrammarDB)
// 연동 파일:
//   - data/grammar-particles.js     (window.GRAMMAR_PARTICLES)
//   - data/grammar-basic.js         (window.GRAMMAR_BASIC)
//   - data/grammar-beginner.js      (window.GRAMMAR_BEGINNER)
//   - data/grammar-intermediate.js  (window.GRAMMAR_INTERMEDIATE)
(function (global) {
  const GROUPS = [
    { key: 'all',          label: '전체',      badge: '전체' },
    { key: 'particle',     label: '조사',      badge: '조사' },
    { key: 'basic',        label: '간단 문법', badge: '간단' },
    { key: 'beginner',     label: '초급 문법', badge: '초급' },
    { key: 'intermediate', label: '중급 문법', badge: '중급' }
  ];

  const GROUP_META = GROUPS.reduce((acc, g) => {
    acc[g.key] = g;
    return acc;
  }, {});

  function normalizeList(rawList, defaultGroup) {
    return (Array.isArray(rawList) ? rawList : [])
      .filter(Boolean)
      .map((item, idx) => ({
        id: item.id || `g_${defaultGroup}_${idx + 1}`,
        category: 'grammar',
        group: item.group || defaultGroup,
        related: Array.isArray(item.related) ? item.related : [],
        title: item.title || '',
        formula: item.formula || '',
        summary: item.summary || '',
        compare: Array.isArray(item.compare) ? item.compare : [],
        examples: Array.isArray(item.examples) ? item.examples : [],
        tip: item.tip || ''
      }));
  }

  const particles = normalizeList(global.GRAMMAR_PARTICLES, 'particle');
  const basic = normalizeList(global.GRAMMAR_BASIC, 'basic');
  const beginner = normalizeList(global.GRAMMAR_BEGINNER, 'beginner');
  const intermediate = normalizeList(global.GRAMMAR_INTERMEDIATE, 'intermediate');

  const items = [
    ...particles,
    ...basic,
    ...beginner,
    ...intermediate
  ];

  const byId = new Map(items.map(item => [item.id, item]));

  const GrammarDB = {
    GROUPS,
    items,
    particles,
    basic,
    beginner,
    intermediate,

    getGroups() {
      return GROUPS;
    },

    getGroupLabel(groupKey) {
      return GROUP_META[groupKey]?.label || groupKey;
    },

    getGroupBadge(groupKey) {
      return GROUP_META[groupKey]?.badge || groupKey;
    },

    getAll() {
      return items;
    },

    getById(id) {
      return byId.get(id) || null;
    },

    getByGroup(groupKey = 'all') {
      if (!groupKey || groupKey === 'all') return items;
      return items.filter(item => item.group === groupKey);
    },

    filter({ group = 'all', area = 'all', onlyRelated = false, query = '' } = {}) {
      const q = String(query || '').trim().toLowerCase();

      return items.filter(item => {
        if (group && group !== 'all' && item.group !== group) return false;
        if (onlyRelated && area && area !== 'all') {
          if (!item.related.length || !item.related.includes(area)) return false;
        }
        if (q) {
          const hay = [
            item.title,
            item.formula,
            item.summary,
            item.tip,
            ...(item.examples || []).map(ex => `${ex.jp} ${ex.romaji} ${ex.meaning}`)
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    },

    getCounts() {
      return {
        all: items.length,
        particle: particles.length,
        basic: basic.length,
        beginner: beginner.length,
        intermediate: intermediate.length
      };
    }
  };

  global.GrammarDB = GrammarDB;
})(window);
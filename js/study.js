// 히라가나·가타카나 기본·심화 학습, 품사별(명사·형용사·동사) 조합 필터·셔플 플래시카드, 정밀 SVG 획순 애니메이션 모듈 (StudyModule)
const StudyModule = (() => {
  let currentCategory = 'hiragana';
  let currentMode = 'chart'; // 'chart' | 'advanced_chart' | 'flashcard' | 'stroke' | 'mnemonic' | 'examples'
  let activeCharId = 'h_a';
  let fcIndex = 0;
  let fcFlipped = false;
  let fcShuffled = false;
  let fcShuffledIds = [];
  let selectedRow = 'all';
  let advSubFilter = 'all'; // 'all' | 'dakuon' | 'handakuon' | 'yoon'
  let customPool = null;

  const VOCAB_CATEGORIES = ['noun', 'i_adj', 'na_adj', 'verb'];

  const createEmptyFilterState = () => ({
    situations: [], // string[]
    levels: [],     // number[] (1~5)
    status: 'all',  // 'all' | 'unlearned' | 'learning' | 'hard' | 'mastered' | 'favorite'
    query: ''
  });

  // 품사별(명사·い형용사·な형용사·동사) 다중 조합 필터 상태 (AND 조건)
  let vocabFilterStates = {
    noun: createEmptyFilterState(),
    i_adj: createEmptyFilterState(),
    na_adj: createEmptyFilterState(),
    verb: createEmptyFilterState()
  };

  let strokeAnimTimer = null;
  let strokeAnimRafId = null;
  let strokeAnimSession = 0;
  let strokePaused = false;
  let strokeCurrentStep = 0;
  let mnemonicQuizSelection = {};

  const HIRAGANA_ROWS = ['あ행', 'か행', 'さ행', 'た행', 'な행', 'は행', 'ま행', 'や행', 'ら행', 'わ행'];
  const KATAKANA_ROWS = ['ア행', 'カ행', 'サ행', 'タ행', 'ナ행', 'ハ행', 'マ행', 'ヤ행', 'ラ행', 'ワ행'];

  const DEFAULT_NOUN_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 인사·사물 등 필수 입문 명사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상에서 바로 쓰는 기본 명사' },
    3: { level: 3, short: '3레벨', label: '3레벨 (유용한)', desc: '상황별 의사소통의 폭을 넓히는 실용 명사' },
    4: { level: 4, short: '4레벨', label: '4레벨 (어렵지만 자주 쓰는)', desc: '한자어·복합어지만 현지에서 빈도가 높은 명사' },
    5: { level: 5, short: '5레벨', label: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '실전 회화·안내문에서 알면 큰 도움이 되는 심화 명사' }
  };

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

  // 히라가나 & 가타카나 기본 46자 + 장음 기호 표준 SVG 획순 데이터
  const BASE_STROKE_MAP = {
    'あ': ['M 24 32 Q 50 30 76 28', 'M 48 14 Q 45 50 47 84', 'M 64 42 C 54 68 30 82 24 68 C 18 54 44 38 66 48 C 82 55 80 78 60 86'],
    'い': ['M 30 24 C 28 50 30 72 36 80 L 44 68', 'M 68 28 C 74 44 76 62 72 76'],
    'う': ['M 38 16 Q 52 20 62 24', 'M 28 42 C 56 32 76 46 68 68 C 62 82 44 88 30 88'],
    'え': ['M 40 16 Q 52 20 62 24', 'M 26 42 L 68 38 L 30 78 C 44 62 56 62 58 76 C 60 84 68 86 82 84'],
    'お': ['M 24 34 Q 44 32 62 30', 'M 44 16 L 44 78 C 44 86 24 80 24 68 C 24 54 52 46 68 56 C 80 64 76 84 58 88', 'M 74 24 Q 82 30 86 38'],
    'か': ['M 20 40 L 56 36 C 58 58 54 78 44 84 L 34 74', 'M 40 16 C 36 46 28 70 18 86', 'M 72 32 C 80 44 86 58 88 70'],
    'き': ['M 26 28 Q 50 26 72 22', 'M 24 44 Q 52 42 76 38', 'M 46 14 L 58 58', 'M 30 68 C 36 84 56 88 74 84'],
    'く': ['M 64 16 L 30 50 L 66 86'],
    'け': ['M 26 20 C 22 46 22 68 28 84 L 34 72', 'M 46 40 Q 64 38 82 36', 'M 66 16 C 68 48 64 72 46 88'],
    'こ': ['M 28 28 Q 52 26 72 28 L 62 38', 'M 26 68 C 36 80 56 80 76 76'],
    'さ': ['M 24 34 Q 52 32 76 28', 'M 46 14 L 58 56', 'M 28 66 C 36 82 56 86 74 82'],
    'し': ['M 38 16 L 38 66 C 38 84 62 86 78 68'],
    'す': ['M 20 32 Q 52 30 80 28', 'M 56 14 L 56 62 C 56 76 36 74 36 58 C 36 44 58 44 58 64 C 58 76 52 86 42 92'],
    'せ': ['M 18 42 Q 52 40 84 36', 'M 66 18 L 66 56 L 56 50', 'M 34 22 L 34 72 C 34 84 48 84 76 82'],
    'そ': ['M 30 20 L 68 18 L 24 52 L 76 48 C 46 58 38 84 72 86'],
    'た': ['M 20 32 Q 40 30 58 28', 'M 40 14 C 36 44 26 70 18 86', 'M 54 50 Q 70 48 84 48', 'M 52 74 C 62 82 74 84 86 80'],
    'ち': ['M 24 30 Q 50 28 74 26', 'M 46 14 L 36 54 C 54 44 78 52 74 72 C 70 86 52 88 34 86'],
    'つ': ['M 20 42 C 48 28 82 36 78 62 C 74 80 54 86 38 86'],
    'て': ['M 20 26 L 78 22 C 46 38 38 78 72 86'],
    'と': ['M 38 16 L 46 50', 'M 76 34 C 32 46 24 84 74 84'],
    'な': ['M 18 30 Q 38 28 54 26', 'M 38 14 C 34 40 26 62 18 78', 'M 68 24 Q 78 32 84 40', 'M 62 44 L 62 76 C 62 86 42 84 42 72 C 42 60 64 62 82 78'],
    'に': ['M 26 20 C 22 46 22 70 28 84 L 34 72', 'M 50 34 Q 66 32 82 34', 'M 48 68 C 58 76 70 78 84 74'],
    'ぬ': ['M 28 24 C 34 50 40 70 48 82', 'M 62 18 C 56 54 34 80 24 70 C 16 60 38 38 64 46 C 80 52 78 78 62 78 C 52 78 56 64 70 68 C 78 70 84 76 88 82'],
    'ね': ['M 32 16 L 32 86', 'M 18 36 L 46 30 L 22 68 L 54 44 C 76 34 82 68 68 78 C 58 84 58 68 72 70 C 80 72 86 78 90 84'],
    'の': ['M 54 22 C 48 54 34 76 24 68 C 14 58 26 26 56 26 C 80 26 84 68 58 84'],
    'は': ['M 26 20 C 22 46 22 70 28 84 L 34 72', 'M 46 38 Q 66 36 84 34', 'M 66 16 L 66 74 C 66 84 46 82 46 70 C 46 58 68 60 86 78'],
    'ひ': ['M 22 30 L 46 26 C 28 54 32 84 56 84 C 76 84 78 52 72 26 C 78 44 84 58 90 68'],
    'ふ': ['M 46 16 Q 56 22 62 28', 'M 44 42 C 62 52 66 72 52 82 C 42 88 36 80 34 74', 'M 20 56 C 16 66 16 76 22 82', 'M 76 54 C 82 64 86 74 84 82'],
    'へ': ['M 16 62 L 42 32 L 86 72'],
    'ほ': ['M 24 20 C 20 46 20 70 26 84 L 32 72', 'M 46 26 Q 66 24 84 22', 'M 46 46 Q 66 44 84 42', 'M 66 26 L 66 76 C 66 86 46 84 46 72 C 46 60 68 62 86 78'],
    'ま': ['M 22 28 Q 50 26 78 24', 'M 24 48 Q 50 46 76 44', 'M 52 14 L 52 76 C 52 86 30 84 30 72 C 30 60 56 62 80 78'],
    'み': ['M 28 24 L 62 20 L 34 74 C 22 80 18 64 32 56 C 52 46 78 58 86 72', 'M 76 42 C 74 62 66 78 52 88'],
    'む': ['M 22 30 Q 40 28 56 26', 'M 42 14 L 42 60 C 42 72 24 70 24 56 C 24 44 44 46 44 64 C 44 82 68 84 78 72 L 76 58', 'M 74 28 Q 82 36 86 44'],
    'め': ['M 28 24 C 34 50 40 70 48 82', 'M 62 18 C 56 54 34 80 24 70 C 16 60 40 36 68 46 C 84 52 80 78 58 86'],
    'も': ['M 44 16 C 40 50 40 84 62 84 C 78 84 82 68 76 54', 'M 22 36 Q 46 36 68 34', 'M 22 56 Q 46 56 68 54'],
    'や': ['M 18 46 C 46 32 78 32 76 52 C 74 64 58 66 48 60', 'M 52 16 Q 58 22 64 28', 'M 34 20 L 54 88'],
    'ゆ': ['M 24 24 L 28 74 C 36 42 78 34 78 58 C 78 76 62 82 48 76', 'M 56 14 C 58 48 56 74 44 90'],
    'よ': ['M 54 34 L 78 32', 'M 52 16 L 52 76 C 52 86 30 84 30 72 C 30 60 56 62 82 78'],
    'ら': ['M 38 16 Q 52 20 64 26', 'M 32 36 L 28 60 C 46 46 76 52 72 72 C 68 86 50 88 34 86'],
    'り': ['M 32 22 C 28 46 28 64 34 72 L 42 60', 'M 66 20 C 70 48 68 74 48 88'],
    'る': ['M 28 22 L 66 20 L 28 56 C 54 44 80 52 76 74 C 72 88 46 88 44 76 C 42 66 56 66 66 78'],
    'れ': ['M 32 16 L 32 86', 'M 18 36 L 46 30 L 22 68 L 56 42 C 74 32 76 68 72 78 C 70 84 80 86 90 80'],
    'ろ': ['M 28 22 L 66 20 L 28 56 C 54 44 80 54 74 74 C 68 86 50 88 36 86'],
    'わ': ['M 32 16 L 32 86', 'M 18 36 L 46 30 L 22 68 L 54 42 C 78 32 84 68 62 84'],
    'を': ['M 22 26 Q 48 24 72 22', 'M 44 12 L 32 48 L 54 42 C 60 40 62 54 60 72', 'M 76 46 C 32 56 26 84 78 84'],
    'ん': ['M 48 16 L 24 74 C 34 54 54 52 56 68 C 58 84 76 84 86 64'],

    // 가타카나 기본 46자 + 장음 기호
    'ー': ['M 16 50 L 84 50'],
    'ア': ['M 22 26 L 78 26 L 54 50', 'M 48 44 C 46 62, 38 76, 26 84'],
    'イ': ['M 68 20 C 54 36, 36 48, 20 56', 'M 52 40 L 52 84'],
    'ウ': ['M 50 16 L 50 32', 'M 26 32 L 26 52', 'M 26 32 L 74 32 C 72 56, 58 74, 34 84'],
    'エ': ['M 28 28 L 72 28', 'M 50 28 L 50 74', 'M 20 74 L 80 74'],
    'オ': ['M 22 36 L 78 36', 'M 54 18 L 54 82 L 42 72', 'M 52 40 C 42 54, 30 66, 20 74'],
    'カ': ['M 24 38 L 72 36 C 72 58, 68 74, 58 82 L 48 74', 'M 48 18 C 46 46, 36 68, 22 82'],
    'キ': ['M 26 34 L 70 28', 'M 20 54 L 78 46', 'M 46 16 L 56 84'],
    'ク': ['M 44 20 C 38 34, 30 46, 20 54', 'M 42 28 L 72 28 C 66 54, 48 74, 26 84'],
    'ケ': ['M 40 18 C 36 34, 28 48, 20 56', 'M 34 38 L 78 38', 'M 58 38 C 56 58, 46 74, 32 84'],
    'コ': ['M 26 30 L 72 30 L 72 72', 'M 24 72 L 72 72'],
    'サ': ['M 20 40 L 80 40', 'M 38 22 L 38 56', 'M 62 18 L 62 46 C 62 66, 52 78, 36 84'],
    'シ': ['M 28 24 L 40 32', 'M 22 44 L 34 52', 'M 30 78 C 50 68, 66 52, 78 30'],
    'ス': ['M 26 28 L 70 28 C 62 50, 44 68, 22 82', 'M 52 54 L 78 80'],
    'セ': ['M 20 44 L 78 36 L 62 56', 'M 38 20 L 38 68 C 38 78, 50 80, 74 78'],
    'ソ': ['M 28 26 L 38 44', 'M 72 24 C 66 50, 50 70, 30 82'],
    'タ': ['M 46 18 C 40 34, 30 48, 20 56', 'M 44 26 L 72 26 C 66 54, 48 74, 24 84', 'M 36 44 L 54 56'],
    'チ': ['M 64 20 C 52 24, 38 28, 26 30', 'M 20 48 L 80 48', 'M 50 26 L 50 52 C 50 68, 42 78, 30 84'],
    'ツ': ['M 24 26 L 32 42', 'M 44 22 L 52 38', 'M 74 24 C 66 52, 50 72, 30 82'],
    'テ': ['M 28 26 L 72 26', 'M 20 46 L 80 46', 'M 50 46 C 50 64, 42 76, 30 84'],
    'ト': ['M 42 18 L 42 84', 'M 42 44 L 74 58'],
    'ナ': ['M 20 42 L 80 42', 'M 52 18 L 52 46 C 52 64, 42 76, 28 84'],
    'ニ': ['M 28 36 L 72 36', 'M 20 68 L 80 68'],
    'ヌ': ['M 26 28 L 72 28 C 64 52, 46 70, 22 82', 'M 38 48 L 74 76'],
    'ネ': ['M 48 16 L 52 28', 'M 24 34 L 74 34 C 60 48, 42 60, 20 70', 'M 50 52 L 50 86', 'M 56 56 L 78 72'],
    'ノ': ['M 68 22 C 58 48, 42 68, 24 82'],
    'ハ': ['M 38 30 C 34 50, 26 66, 18 78', 'M 60 30 C 66 50, 74 66, 82 78'],
    'ヒ': ['M 34 46 L 74 34', 'M 34 22 L 34 68 C 34 78, 44 80, 76 78'],
    'フ': ['M 24 28 L 74 28 C 68 54, 52 72, 28 84'],
    'ヘ': ['M 18 66 L 44 34 L 82 68'],
    'ホ': ['M 22 36 L 78 36', 'M 50 16 L 50 84 L 40 74', 'M 34 50 C 30 62, 24 70, 18 76', 'M 66 50 C 70 62, 76 70, 82 76'],
    'マ': ['M 22 30 L 78 30 C 68 44, 56 54, 46 62', 'M 36 52 L 62 78'],
    'ミ': ['M 32 24 C 46 26, 60 30, 70 34', 'M 30 46 C 46 48, 60 52, 70 56', 'M 26 68 C 46 72, 62 76, 76 82'],
    'ム': ['M 48 22 C 40 44, 30 62, 22 76 L 74 70', 'M 62 54 L 80 80'],
    'メ': ['M 64 22 C 54 46, 38 66, 22 82', 'M 34 38 L 70 68'],
    'モ': ['M 28 30 L 72 30', 'M 20 50 L 80 50', 'M 46 30 L 46 70 C 46 78, 54 80, 76 78'],
    'ヤ': ['M 20 44 L 78 34 L 58 58', 'M 38 20 L 54 84'],
    'ユ': ['M 28 32 L 66 32 L 58 72', 'M 20 72 L 80 72'],
    'ヨ': ['M 26 28 L 72 28 L 72 74', 'M 28 50 L 72 50', 'M 24 74 L 72 74'],
    'ラ': ['M 28 24 L 68 24', 'M 22 44 L 76 44 C 70 64, 54 78, 32 84'],
    'リ': ['M 34 24 L 34 56', 'M 64 20 L 64 52 C 64 68, 54 78, 38 84'],
    'ル': ['M 36 26 L 36 50 C 36 66, 28 76, 18 82', 'M 56 22 L 56 78 C 66 72, 76 62, 84 52'],
    'レ': ['M 34 22 L 34 78 C 50 72, 66 60, 78 46'],
    'ロ': ['M 26 28 L 26 76', 'M 26 28 L 74 28 L 74 76', 'M 26 74 L 74 74'],
    'ワ': ['M 26 28 L 26 50', 'M 26 28 L 74 28 C 70 54, 56 72, 32 84'],
    'ヲ': ['M 24 28 L 74 28 C 68 54, 52 72, 28 84', 'M 22 48 L 66 48'],
    'ン': ['M 26 28 L 38 40', 'M 28 78 C 48 68, 64 52, 78 30']
  };

  const DAKUTEN_MAP = {
    'が': 'か', 'ぎ': 'き', 'ぐ': 'く', 'げ': 'け', 'ご': 'こ',
    'ざ': 'さ', 'じ': 'し', 'ず': 'す', 'ぜ': 'せ', 'ぞ': 'そ',
    'だ': 'た', 'ぢ': 'ち', 'づ': 'つ', 'で': 'て', 'ど': 'と',
    'ば': 'は', 'び': 'ひ', 'ぶ': 'ふ', 'べ': 'へ', 'ぼ': 'ほ',
    'ガ': 'カ', 'ギ': 'キ', 'グ': 'ク', 'ゲ': 'ケ', 'ゴ': 'コ',
    'ザ': 'サ', 'ジ': 'シ', 'ズ': 'ス', 'ゼ': 'セ', 'ゾ': 'ソ',
    'ダ': 'タ', 'ヂ': 'チ', 'ヅ': 'ツ', 'デ': 'テ', 'ド': 'ト',
    'バ': 'ハ', 'ビ': 'ヒ', 'ブ': 'フ', 'ベ': 'ヘ', 'ボ': 'ホ'
  };

  const HANDAKUTEN_MAP = {
    'ぱ': 'は', 'ぴ': 'ひ', 'ぷ': 'ふ', 'ぺ': 'へ', 'ぽ': 'ほ',
    'パ': 'ハ', 'ピ': 'ヒ', 'プ': 'フ', 'ペ': 'ヘ', 'ポ': 'ホ'
  };

  const SMALL_KANA_MAP = {
    'ゃ': 'や', 'ゅ': 'ゆ', 'ょ': 'よ', 'っ': 'つ', 'ぁ': 'あ', 'ぃ': 'い', 'ぅ': 'う', 'ぇ': 'え', 'ぉ': 'お',
    'ャ': 'ヤ', 'ュ': 'ユ', 'ョ': 'ヨ', 'ッ': 'ツ', 'ァ': 'ア', 'ィ': 'イ', 'ゥ': 'ウ', 'ェ': 'エ', 'ォ': 'オ'
  };

  function isKanaCategory(cat = currentCategory) {
    return cat === 'hiragana' || cat === 'katakana';
  }

  function isVocabCategory(cat = currentCategory) {
    return VOCAB_CATEGORIES.includes(cat);
  }

  function getVocabFilterState(cat = currentCategory) {
    if (!vocabFilterStates[cat]) {
      vocabFilterStates[cat] = createEmptyFilterState();
    }
    return vocabFilterStates[cat];
  }

  function formatSituationLabel(situation) {
    if (Array.isArray(situation)) {
      if (!situation.length) return '일상대화';
      return situation.length > 1 ? `${situation[0]} +${situation.length - 1}` : situation[0];
    }
    return situation || '일상대화';
  }

  function scaleSvgPath(pathStr, scale = 0.66, offsetX = 16, offsetY = 26) {
    return pathStr.replace(/(-?\d+(\.\d+)?)\s+(-?\d+(\.\d+)?)/g, (match, x, _, y) => {
      const nx = (parseFloat(x) * scale + offsetX).toFixed(1);
      const ny = (parseFloat(y) * scale + offsetY).toFixed(1);
      return `${nx} ${ny}`;
    });
  }

  function hasMappedKanaStrokes(ch) {
    return Boolean(
      BASE_STROKE_MAP[ch] ||
      DAKUTEN_MAP[ch] ||
      HANDAKUTEN_MAP[ch] ||
      SMALL_KANA_MAP[ch]
    );
  }

  function getSingleCharStrokes(ch) {
    if (BASE_STROKE_MAP[ch]) return [...BASE_STROKE_MAP[ch]];
    if (DAKUTEN_MAP[ch]) {
      return [...(BASE_STROKE_MAP[DAKUTEN_MAP[ch]] || []), 'M 76 14 L 83 24', 'M 86 10 L 93 20'];
    }
    if (HANDAKUTEN_MAP[ch]) {
      return [...(BASE_STROKE_MAP[HANDAKUTEN_MAP[ch]] || []), 'M 80 16 C 80 10 92 10 92 16 C 92 22 80 22 80 16'];
    }
    if (SMALL_KANA_MAP[ch]) {
      return (BASE_STROKE_MAP[SMALL_KANA_MAP[ch]] || []).map(p => scaleSvgPath(p, 0.66, 16, 26));
    }
    return ['M 20 50 L 80 50'];
  }

  function getStrokeStartCoord(pathStr) {
    const m = String(pathStr || '').match(/M\s*([\d.-]+)\s+([\d.-]+)/);
    return m ? { x: parseFloat(m[1]), y: parseFloat(m[2]) } : { x: 20, y: 20 };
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

  function getVocabLevelMeta(lvl) {
    const levelMap = (window.ContentDB && window.ContentDB.getNounLevels && window.ContentDB.getNounLevels())
      || window.NOUN_LEVELS
      || DEFAULT_VOCAB_LEVELS;
    const raw = levelMap[Number(lvl)] || {};
    const def = DEFAULT_VOCAB_LEVELS[Number(lvl)] || DEFAULT_VOCAB_LEVELS[1];
    return {
      level: Number(lvl) || 1,
      short: raw.short || def.short,
      label: raw.label || def.label,
      desc: raw.desc || def.desc
    };
  }

  function getCategorySituations(cat = currentCategory) {
    const items = getItemsByCategory(cat);
    const extracted = [];
    items.forEach(item => {
      const sits = Array.isArray(item.situation)
        ? item.situation
        : (item.situation ? [item.situation] : []);
      sits.forEach(s => {
        if (s && !extracted.includes(s)) extracted.push(s);
      });
    });

    if (extracted.length > 0) return extracted;
    if (cat === 'noun') {
      if (window.ContentDB && typeof window.ContentDB.getNounSituations === 'function') {
        return window.ContentDB.getNounSituations();
      }
      return window.NOUN_SITUATIONS || [];
    }
    return [];
  }

  function getFilteredVocabList(cat = currentCategory) {
    const state = getVocabFilterState(cat);
    const base = getItemsByCategory(cat);
    const q = String(state.query || '').trim().toLowerCase();

    return base.filter(item => {
      // 1) 상황별 필터 (선택된 상황 중 하나라도 포함하면 통과)
      if (state.situations.length > 0) {
        const itemSits = Array.isArray(item.situation)
          ? item.situation
          : (item.situation ? [item.situation] : []);
        const hasSit = state.situations.some(s => itemSits.includes(s));
        if (!hasSit) return false;
      }

      // 2) 난이도(레벨) 필터
      if (state.levels.length > 0) {
        const itemLvl = Number(item.level || 1);
        if (!state.levels.includes(itemLvl)) return false;
      }

      // 3) 학습상태 / 즐겨찾기 필터
      if (state.status !== 'all') {
        if (state.status === 'favorite') {
          if (!DB.isFavorite(item.id, cat)) return false;
        } else if (DB.getStatus(item.id, cat) !== state.status) {
          return false;
        }
      }

      // 4) 검색어 필터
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

  function getItemsByCategory(category) {
    if (Array.isArray(customPool) && customPool.length) {
      return customPool;
    }
    if (category === 'hiragana') {
      return getHiraganaAllList();
    }
    if (category === 'katakana') {
      return getKatakanaAllList();
    }
    if (category === 'noun') {
      if (window.ContentDB && typeof window.ContentDB.getNouns === 'function') {
        return window.ContentDB.getNouns();
      }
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

  // 글자/단어의 획순 목록 생성
  function buildCharacterStrokeList(item) {
    const fallbackCh = item?.category === 'katakana' ? 'ア' : 'あ';
    const cleanText = String(item?.jp || fallbackCh)
      .split('/')[0]
      .replace('(な)', '')
      .replace(/\s+/g, '')
      .trim();
    const chars = Array.from(cleanText || fallbackCh);

    if (chars.some(ch => hasMappedKanaStrokes(ch))) {
      const result = [];
      const itemStrokes = Array.isArray(item?.strokes) ? item.strokes : [];

      chars.forEach((ch, charIdx) => {
        const paths = getSingleCharStrokes(ch);
        const isDakuten = Boolean(DAKUTEN_MAP[ch]);
        const isHandakuten = Boolean(HANDAKUTEN_MAP[ch]);
        const isSmall = Boolean(SMALL_KANA_MAP[ch]);

        paths.forEach((d, pIdx) => {
          const strokeNum = result.length + 1;
          const customTip =
            chars.length === 1 &&
            itemStrokes.length === paths.length &&
            typeof itemStrokes[pIdx] === 'object' &&
            itemStrokes[pIdx]?.tip
              ? itemStrokes[pIdx].tip
              : null;

          let tip = customTip || `${strokeNum}획: 「${ch}」의 ${pIdx + 1}번째 획을 방향에 맞게 긋습니다.`;
          if (!customTip) {
            if (isDakuten && pIdx >= paths.length - 2) {
              tip = `${strokeNum}획: 오른쪽 상단에 탁점(゛)을 찍습니다.`;
            } else if (isHandakuten && pIdx === paths.length - 1) {
              tip = `${strokeNum}획: 오른쪽 상단에 반탁점(゜) 동그라미를 그립니다.`;
            } else if (isSmall) {
              tip = `${strokeNum}획: 작은 글자 「${ch}」의 ${pIdx + 1}번째 획을 오른쪽 아래 크기로 씁니다.`;
            }
          }

          result.push({
            charIndex: charIdx,
            char: ch,
            d,
            tip
          });
        });
      });

      return { chars, strokes: result };
    }

    if (chars.length === 1 && Array.isArray(item?.strokes) && item.strokes.length > 0) {
      const strokes = item.strokes.map((s, idx) => ({
        charIndex: 0,
        char: chars[0],
        d: typeof s === 'string' ? s : s.d,
        tip: (typeof s === 'object' && s.tip) ? s.tip : `${idx + 1}획: 「${chars[0]}」의 ${idx + 1}번째 획을 방향에 맞게 긋습니다.`
      }));
      return { chars, strokes };
    }

    return {
      chars,
      strokes: [{
        charIndex: 0,
        char: chars[0],
        d: 'M 20 50 L 80 50',
        tip: `1획: 「${chars[0]}」의 획을 방향에 맞게 긋습니다.`
      }]
    };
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
    fcIndex = 0;
    fcFlipped = false;
    selectedRow = 'all';
    advSubFilter = 'all';

    let list = [];
    if (!customPool && currentCategory === 'hiragana') list = getHiraganaBasicList();
    else if (!customPool && currentCategory === 'katakana') list = getKatakanaBasicList();
    else if (!customPool && isVocabCategory(currentCategory)) list = getFilteredVocabList(currentCategory);
    else list = getItemsByCategory(currentCategory);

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
    if (isVocabCategory(currentCategory)) {
      const filtered = getFilteredVocabList(currentCategory);
      return filtered.length ? filtered : getItemsByCategory(currentCategory);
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

    const targetItems = customPool && customPool.length
      ? customPool
      : getItemsByCategory(category);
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

  function render(category = currentCategory, onProgressChange = null) {
    currentCategory = category || 'hiragana';
    syncSubTabVisibility();
    stopStrokeAnimation();

    const container = document.getElementById('studyContainer');
    if (!container) return;

    renderSummaryBanner(currentCategory);

    // 명사 · い형용사 · な형용사 · 동사 목록은 모두 상황별 × 난이도별 조합 필터 워크스페이스로 렌더링
    if (isVocabCategory(currentCategory) && !customPool && currentMode === 'chart') {
      renderVocabWorkspace(container, onProgressChange);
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

    if (isKanaCategory(currentCategory) && !customPool) {
      if (currentMode === 'chart') renderKanaChart(container, onProgressChange);
      else if (currentMode === 'advanced_chart') renderAdvancedKanaChart(container, onProgressChange);
      else if (currentMode === 'flashcard') renderFlashcard(container, items, onProgressChange);
      else if (currentMode === 'stroke') renderStrokeAndTrace(container, items, onProgressChange);
      else if (currentMode === 'mnemonic') renderMnemonicTab(container, items, onProgressChange);
      else if (currentMode === 'examples') renderWordsAndExamplesTab(container, items, onProgressChange);
    } else {
      if (currentMode === 'chart') renderGeneralList(container, items, onProgressChange);
      else if (currentMode === 'flashcard') renderFlashcard(container, items, onProgressChange);
      else if (currentMode === 'stroke') renderStrokeAndTrace(container, items, onProgressChange);
      else renderGeneralList(container, items, onProgressChange);
    }
  }

  // ==================== 품사 공통 워크스페이스 (명사·い형용사·な형용사·동사 상황별 × 난이도별 조합 필터) ====================
  function renderVocabWorkspace(container, onProgressChange) {
    const cat = currentCategory;
    const filterState = getVocabFilterState(cat);
    const allItems = getItemsByCategory(cat);
    const situations = getCategorySituations(cat);
    const filteredItems = getFilteredVocabList(cat);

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

        <!-- 1. 상황별 다중 선택 필터 -->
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

        <!-- 2. 난이도별 (1~5레벨) 다중 선택 필터 -->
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

        <!-- 3. 학습상태 필터 + 키워드 검색 -->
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

      <!-- 4. 필터링된 어휘 1열 가로형 카드 목록 -->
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
            ${filteredItems.map(item => {
              const st = DB.getStatus(item.id, cat);
              const fav = DB.isFavorite(item.id, cat);
              const levelNum = item.level || 1;
              const situationText = formatSituationLabel(item.situation);
              return `
                <div class="vocab-row-card st-${st}" data-id="${item.id}" data-cat="${cat}">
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
                        data-fav-cat="${cat}"
                        style="position:static; font-size:1.05rem;"
                        title="즐겨찾기"
                        aria-label="즐겨찾기"
                      >${fav ? '★' : '☆'}</button>
                      <span class="status-badge status-${st}">${getStatusDisplay(st, { chartOnly: false })}</span>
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
            }).join('')}
          </div>
        `}
      </div>
    `;

    // 상황 필터 버튼 바인딩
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
        renderVocabWorkspace(container, onProgressChange);
      });
    });

    // 난이도 필터 버튼 바인딩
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
        renderVocabWorkspace(container, onProgressChange);
      });
    });

    // 학습상태 필터 바인딩
    container.querySelectorAll('.vocab-st-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterState.status = btn.dataset.st;
        renderVocabWorkspace(container, onProgressChange);
      });
    });

    // 검색 입력 바인딩
    const searchInput = document.getElementById('vocabSearchInput');
    searchInput?.addEventListener('input', e => {
      const caret = e.target.selectionStart;
      filterState.query = e.target.value;
      renderVocabWorkspace(container, onProgressChange);
      const nextInput = document.getElementById('vocabSearchInput');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(caret, caret);
      }
    });

    // 필터 초기화 버튼
    const resetFilters = () => {
      vocabFilterStates[cat] = createEmptyFilterState();
      renderVocabWorkspace(container, onProgressChange);
    };
    document.getElementById('resetVocabFilterBtn')?.addEventListener('click', resetFilters);
    document.getElementById('emptyResetVocabFilterBtn')?.addEventListener('click', resetFilters);

    // 현재 필터링된 단어로 커스텀 플래시카드 시작
    document.getElementById('startFilteredVocabFcBtn')?.addEventListener('click', () => {
      if (!filteredItems.length) return;
      setFilteredPool(filteredItems, filteredItems[0].id);
      setMode('flashcard', filteredItems[0].id);
      render(cat, onProgressChange);
    });

    // 가로형 카드 이벤트 바인딩 (TTS · 즐겨찾기 · 상세 팝업)
    bindVocabRowInteractions(container, () => renderVocabWorkspace(container, onProgressChange), onProgressChange);
  }

  // 1. 기본 50음도 표 (히라가나 & 가타카나 공용)
  function renderKanaChart(container, onProgressChange) {
    const isKata = currentCategory === 'katakana';
    const kanaList = isKata ? getKatakanaBasicList() : getHiraganaBasicList();
    const rowSlots = isKata ? KATAKANA_ROWS_SLOTS : HIRAGANA_ROWS_SLOTS;
    const titleLabel = isKata ? '가타카나 기본 50음도 표 (46자)' : '히라가나 기본 50음도 표 (46자)';
    const mapById = new Map(kanaList.map(item => [item.id, item]));

    const tilesHtml = rowSlots.map(rowObj => {
      return rowObj.slots.map(slotId => {
        if (!slotId || !mapById.has(slotId)) {
          return `<div class="char-tile empty-slot" aria-hidden="true"></div>`;
        }
        const item = mapById.get(slotId);
        const st = DB.getStatus(item.id, currentCategory);
        const fav = DB.isFavorite(item.id, currentCategory);
        return `
          <div class="char-tile st-${st}" data-id="${item.id}">
            <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}" title="즐겨찾기" aria-label="${item.jp} 즐겨찾기">
              ${fav ? '★' : '☆'}
            </button>
            <div class="tile-jp jp-font">${item.jp}</div>
            <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span></div>
            <span class="chart-status-icon" aria-label="${getStatusDisplay(st, { chartOnly: false })}">${getStatusDisplay(st, { chartOnly: true })}</span>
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

    bindTileInteractions(container, () => renderKanaChart(container, onProgressChange), onProgressChange);
  }

  // 1-2. 심화 50음도 표 (탁음 · 반탁음 · 요음)
  function renderAdvancedKanaChart(container, onProgressChange) {
    const isKata = currentCategory === 'katakana';
    const advList = isKata ? getKatakanaAdvancedList(advSubFilter) : getHiraganaAdvancedList(advSubFilter);
    const totalAdvCount = isKata ? getKatakanaAdvancedList('all').length : getHiraganaAdvancedList('all').length;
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
            const st = DB.getStatus(item.id, currentCategory);
            const fav = DB.isFavorite(item.id, currentCategory);
            return `
              <div class="char-tile st-${st}" data-id="${item.id}">
                <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}" title="즐겨찾기">
                  ${fav ? '★' : '☆'}
                </button>
                <div style="font-size:0.66rem; color:var(--text-muted); font-weight:700;">${item.row || ''}</div>
                <div class="tile-jp jp-font">${item.jp}</div>
                <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask">${item.meaning}</span></div>
                <span class="chart-status-icon">${getStatusDisplay(st, { chartOnly: true })}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.adv-sub-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        advSubFilter = btn.dataset.adv;
        renderAdvancedKanaChart(container, onProgressChange);
      });
    });

    bindTileInteractions(container, () => renderAdvancedKanaChart(container, onProgressChange), onProgressChange);
  }

  function bindTileInteractions(container, rerenderFn, onProgressChange) {
    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        DB.toggleFavorite(btn.dataset.favId, currentCategory);
        rerenderFn();
        renderSummaryBanner(currentCategory);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.char-tile:not(.empty-slot)').forEach(tile => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.id;
        DB.touchItemAsSeen(id, currentCategory);
        activeCharId = id;
        openCharDetailModal(id, onProgressChange);
        renderSummaryBanner(currentCategory);

        if (isKanaCategory(currentCategory)) {
          const st = DB.getStatus(id, currentCategory);
          tile.className = `char-tile st-${st}`;
          const iconEl = tile.querySelector('.chart-status-icon');
          if (iconEl) {
            iconEl.textContent = getStatusDisplay(st, { chartOnly: true });
          }
        } else {
          rerenderFn();
        }
        if (onProgressChange) onProgressChange();
      });
    });
  }

  function bindVocabRowInteractions(container, rerenderFn, onProgressChange) {
    container.querySelectorAll('.vocab-tts-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        speakText(btn.dataset.tts);
      });
    });

    container.querySelectorAll('.tile-fav-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const targetCat = btn.dataset.favCat || currentCategory;
        DB.toggleFavorite(btn.dataset.favId, targetCat);
        rerenderFn();
        renderSummaryBanner(currentCategory);
        if (onProgressChange) onProgressChange();
      });
    });

    container.querySelectorAll('.vocab-row-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const targetCat = card.dataset.cat || currentCategory;
        DB.touchItemAsSeen(id, targetCat);
        activeCharId = id;
        openCharDetailModal(id, onProgressChange);
        renderSummaryBanner(currentCategory);
        rerenderFn();
        if (onProgressChange) onProgressChange();
      });
    });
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

  // 2. 문자·단어별 플래시카드 (모든 영역 공통: 셔플 · 즐겨찾기 · 앞/뒷면 TTS)
  function renderFlashcard(container, rawItems, onProgressChange) {
    const items = getFlashcardDeck(rawItems);
    if (!items.length) return;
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

    // 셔플 버튼
    document.getElementById('fcShuffleBtn')?.addEventListener('click', () => {
      const shuffled = shuffleArray(rawItems);
      fcShuffled = true;
      fcShuffledIds = shuffled.map(i => i.id);
      fcIndex = 0;
      fcFlipped = false;
      activeCharId = shuffled[0].id;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    // 순서대로 복귀 버튼
    document.getElementById('fcUnshuffleBtn')?.addEventListener('click', () => {
      resetFlashcardShuffle();
      const restoredIdx = rawItems.findIndex(i => i.id === item.id);
      fcIndex = restoredIdx >= 0 ? restoredIdx : 0;
      fcFlipped = false;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    // 즐겨찾기 버튼
    document.getElementById('fcFavBtn')?.addEventListener('click', () => {
      DB.toggleFavorite(item.id, targetCat);
      renderSummaryBanner(currentCategory);
      if (onProgressChange) onProgressChange();
      renderFlashcard(container, rawItems, onProgressChange);
    });

    // 카드 뒤집기 (TTS 버튼 클릭 시에는 뒤집히지 않음)
    document.getElementById('fcCard')?.addEventListener('click', e => {
      if (e.target.closest('.fc-tts-trigger')) return;
      fcFlipped = !fcFlipped;
      renderFlashcard(container, rawItems, onProgressChange);
    });

    // 앞·뒷면 TTS 버튼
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
      renderFlashcard(container, rawItems, onProgressChange);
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

  // 3. 정밀 SVG 획순 & 손글씨 따라쓰기 (히라가나·가타카나·명사·형용사·동사 공용)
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
    if (startIdx === 0) {
      setupStrokeAnimation(total);
    }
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

  // 4. 연상 암기법 탭 (히라가나 & 가타카나 공용)
  function renderMnemonicTab(container, items, onProgressChange) {
    if (!items.length) return;
    const item = getItemById(activeCharId) || items[0];
    if (!item) return;

    activeCharId = item.id;
    DB.touchItemAsSeen(item.id, currentCategory);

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

    document.getElementById('mnPrevBtn')?.addEventListener('click', () => stepItem(-1));
    document.getElementById('mnNextBtn')?.addEventListener('click', () => stepItem(1));

    container.querySelectorAll('.mn-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cIdx = Number(btn.dataset.idx);
        mnemonicQuizSelection[item.id] = cIdx;
        if (cIdx === mq.answer) {
          DB.recordQuiz(true, item, '연상 퀴즈', currentCategory);
        } else {
          DB.recordQuiz(false, item, '연상 퀴즈 오답', currentCategory);
        }
        renderMnemonicTab(container, items, onProgressChange);
        renderSummaryBanner(currentCategory);
        if (onProgressChange) onProgressChange();
      });
    });
  }

  // 5. 문자별 단어·예문 탭 (히라가나 & 가타카나 공용)
  function renderWordsAndExamplesTab(container, items, onProgressChange) {
    if (!items.length) return;
    const item = getItemById(activeCharId) || items[0];
    if (!item) return;

    const isKata = currentCategory === 'katakana';
    activeCharId = item.id;
    selectedRow = item.row || selectedRow;
    DB.touchItemAsSeen(item.id, currentCategory);

    const rows = isKata ? KATAKANA_ROWS : (window.ContentDB?.getRows ? window.ContentDB.getRows() : HIRAGANA_ROWS);
    const hasAdv = isKata ? getKatakanaAdvancedList('all').length > 0 : getHiraganaAdvancedList('all').length > 0;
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
          activeCharId = firstInRow.id;
          renderWordsAndExamplesTab(container, items, onProgressChange);
          renderSummaryBanner(currentCategory);
          if (onProgressChange) onProgressChange();
        }
      });
    });

    container.querySelectorAll('.adv-group-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const targetSub = chip.dataset.subtype;
        const firstAdv = items.find(i => i.subType === targetSub);
        if (firstAdv) {
          activeCharId = firstAdv.id;
          renderWordsAndExamplesTab(container, items, onProgressChange);
          renderSummaryBanner(currentCategory);
          if (onProgressChange) onProgressChange();
        }
      });
    });

    document.getElementById('exSpeakCharBtn')?.addEventListener('click', () => speakText(item.jp));
    document.getElementById('exToStrokeBtn')?.addEventListener('click', () => {
      setMode('stroke', item.id);
      render(currentCategory, onProgressChange);
    });
    document.getElementById('exPrevBtn')?.addEventListener('click', () => stepItem(-1));
    document.getElementById('exNextBtn')?.addEventListener('click', () => stepItem(1));

    container.querySelectorAll('.tts-item-btn').forEach(btn => {
      btn.addEventListener('click', () => speakText(btn.dataset.tts));
    });
  }

  // 6. 필터 풀이 지정된 목록(customPool) 및 기타 일반 목록 (가로형 1열 카드)
  function renderGeneralList(container, items, onProgressChange) {
    const useLongCard = isVocabCategory(currentCategory) || items.some(i => isVocabCategory(i.category));

    if (useLongCard) {
      container.innerHTML = `
        <div class="card">
          <div class="vocab-list-grid">
            ${items.map(item => {
              const itemCat = item.category || currentCategory;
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
                      <span class="status-badge status-${st}">${getStatusDisplay(st, { chartOnly: false })}</span>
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
            }).join('')}
          </div>
        </div>
      `;

      bindVocabRowInteractions(container, () => renderGeneralList(container, items, onProgressChange), onProgressChange);
      return;
    }

    container.innerHTML = `
      <div class="card">
        <div class="gojuon-grid">
          ${items.map(item => {
            const st = DB.getStatus(item.id, currentCategory);
            const fav = DB.isFavorite(item.id, currentCategory);
            return `
              <div class="char-tile st-${st}" data-id="${item.id}">
                <button type="button" class="tile-fav-btn ${fav ? 'active' : ''}" data-fav-id="${item.id}">${fav ? '★' : '☆'}</button>
                <div class="tile-jp jp-font" style="font-size:1.35rem;">${item.emoji ? item.emoji + ' ' : ''}${item.jp}</div>
                <div class="tile-romaji"><span class="hint-mask">${item.romaji}</span> · <span class="meaning-mask"><strong>${item.meaning}</strong></span></div>
                <span class="status-badge status-${st}">${getStatusDisplay(st, { chartOnly: false })}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindTileInteractions(container, () => renderGeneralList(container, items, onProgressChange), onProgressChange);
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

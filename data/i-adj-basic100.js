(function (global) {
  const I_ADJ_SITUATIONS = [
    '맛·식감·음식',
    '온도·날씨·빛',
    '색깔',
    '크기·길이·두께·무게·형태',
    '시간·거리·속도·양·가격',
    '감정·기분',
    '성격·외모·평가',
    '신체·감각·성질'
  ];

  const I_ADJ_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 묘사·감각 등 필수 입문 い형용사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상 회화에서 바로 쓰는 기본 い형용사' },
    3: { level: 3, short: '3레벨', label: '3레벨 (유용한)', desc: '상황별 감정·상태 표현을 넓히는 실용 い형용사' },
    4: { level: 4, short: '4레벨', label: '4레벨 (어렵지만 자주 쓰는)', desc: '뉘앙스·정도 표현에 현지 빈도가 높은 い형용사' },
    5: { level: 5, short: '5레벨', label: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '섬세한 감정·묘사를 살려주는 고급 い형용사' }
  };

  const BASIC_100 = [
    // ==================== 맛·식감·음식 ====================
    {
      id: 'ia_b001', category: 'i_adj', jp: 'おいしい', kanji: '美味しい', romaji: 'oishii', meaning: '맛있다', emoji: '😋',
      situation: ['맛·식감·음식'], level: 1,
      kanjiNote: '美(아름다울 미) + 味(맛 미) — 보통 히라가나로 표기',
      collocations: [{ jp: 'おいしい りょうり', meaning: '맛있는 요리' }, { jp: 'とても おいしい', meaning: '매우 맛있다' }],
      examples: [
        { jp: 'この ラーメンは とても おいしいです。', romaji: 'kono raamen wa totemo oishii desu.', meaning: '이 라멘은 매우 맛있습니다.' },
        { jp: 'おいしい おみせを しょうかいして ください。', romaji: 'oishii omise o shoukai shite kudasai.', meaning: '맛있는 가게를 소개해 주세요.' },
        { jp: 'にほんの おかしは どれも おいしいですね。', romaji: 'nihon no okashi wa dore mo oishii desu ne.', meaning: '일본 과자는 어느 것이나 맛있네요.' }
      ]
    },
    {
      id: 'ia_b002', category: 'i_adj', jp: 'うまい', kanji: '旨い', romaji: 'umai', meaning: '맛있다 (구어체) / 능숙하다', emoji: '👌',
      situation: ['맛·식감·음식', '성격·외모·평가'], level: 2,
      kanjiNote: '旨(맛있을 지) — 구어체로 끝내주게 맛있다는 뉘앙스',
      collocations: [{ jp: 'ビールが うまい', meaning: '맥주가 끝내준다' }, { jp: 'うまい りょうり', meaning: '맛있는 요리' }],
      examples: [
        { jp: 'しごとの あとの ビールは うまい！', romaji: 'shigoto no ato no biiru wa umai!', meaning: '퇴근 후 맥주는 정말 끝내준다!' },
        { jp: 'この やきとりは ほんとうに うまいですね。', romaji: 'kono yakitori wa hontou ni umai desu ne.', meaning: '이 야키토리는 정말 맛있네요.' },
        { jp: 'かれは おりょうりが うまいです。', romaji: 'kare wa oryouri ga umai desu.', meaning: '그는 요리를 잘합니다.' }
      ]
    },
    {
      id: 'ia_b003', category: 'i_adj', jp: 'まずい', kanji: '不味い', romaji: 'mazui', meaning: '맛없다', emoji: '🤢',
      situation: ['맛·식감·음식'], level: 2,
      kanjiNote: '不(아닐 부) + 味(맛 미) — 상황이 곤란할 때도 사용',
      collocations: [{ jp: 'あじが まずい', meaning: '맛이 없다' }, { jp: 'まずい コーヒー', meaning: '맛없는 커피' }],
      examples: [
        { jp: 'この くすりは とても まずいです。', romaji: 'kono kusuri wa totemo mazui desu.', meaning: '이 약은 매우 맛없습니다.' },
        { jp: 'あまり まずくて のこして しまいました。', romaji: 'amari mazukute nokoshite shimaimashita.', meaning: '너무 맛없어서 남겨 버렸습니다.' },
        { jp: 'おくれて しまって まずいですね。', romaji: 'okurete shimatte mazui desu ne.', meaning: '늦어 버려서 큰일이네요.' }
      ]
    },
    {
      id: 'ia_b004', category: 'i_adj', jp: 'あまい', kanji: '甘い', romaji: 'amai', meaning: '달다', emoji: '🍰',
      situation: ['맛·식감·음식'], level: 1,
      kanjiNote: '甘(달 감)',
      collocations: [{ jp: 'あまい ケーキ', meaning: '단 케이크' }, { jp: 'あまい おかし', meaning: '단 과자' }],
      examples: [
        { jp: 'わたしは あまい ものが すきです。', romaji: 'watashi wa amai mono ga suki desu.', meaning: '저는 단 음식을 좋아합니다.' },
        { jp: 'この コーヒーは すこし あまいです。', romaji: 'kono koohii wa sukoshi amai desu.', meaning: '이 커피는 조금 답니다.' },
        { jp: 'あまい ジュースを のみます。', romaji: 'amai juusu o nomimasu.', meaning: '달콤한 주스를 마십니다.' }
      ]
    },
    {
      id: 'ia_b005', category: 'i_adj', jp: 'からい', kanji: '辛い', romaji: 'karai', meaning: '맵다', emoji: '🌶️',
      situation: ['맛·식감·음식'], level: 1,
      kanjiNote: '辛(매울 신) — 괴롭다는 뜻일 때는 つらい로 읽음',
      collocations: [{ jp: 'からい カレー', meaning: '매운 카레' }, { jp: 'からい りょうり', meaning: '매운 요리' }],
      examples: [
        { jp: 'この キムチは とても からいです。', romaji: 'kono kimuchi wa totemo karai desu.', meaning: '이 김치는 매우 맵습니다.' },
        { jp: 'からい ものは だいじょうぶですか。', romaji: 'karai mono wa daijoubu desu ka.', meaning: '매운 음식은 괜찮으신가요?' },
        { jp: 'あまり からくない ラーメンを ください。', romaji: 'amari karakunai raamen o kudasai.', meaning: '별로 맵지 않은 라멘을 주세요.' }
      ]
    },
    {
      id: 'ia_b006', category: 'i_adj', jp: 'しょっぱい', kanji: '塩っぱい', romaji: 'shoppai', meaning: '짜다', emoji: '🧂',
      situation: ['맛·식감·음식'], level: 2,
      kanjiNote: '塩(소금 염) — 관서 지방에서는 からい라고도 함',
      collocations: [{ jp: 'あじが しょっぱい', meaning: '간이 짜다' }, { jp: 'しょっぱい スープ', meaning: '짠 국물' }],
      examples: [
        { jp: 'この スープは すこし しょっぱいです。', romaji: 'kono suupu wa sukoshi shoppai desu.', meaning: '이 수프는 조금 짭니다.' },
        { jp: 'おつまみは しょっぱい ほうが いいです。', romaji: 'otsumami wa shoppai hou ga ii desu.', meaning: '안주는 짭짤한 편이 좋습니다.' },
        { jp: 'しょっぱすぎて のめません。', romaji: 'shoppasugite nomemasen.', meaning: '너무 짜서 마실 수 없습니다.' }
      ]
    },
    {
      id: 'ia_b007', category: 'i_adj', jp: 'すっぱい', kanji: '酸っぱい', romaji: 'suppai', meaning: '시다', emoji: '🍋',
      situation: ['맛·식감·음식'], level: 2,
      kanjiNote: '酸(실 산)',
      collocations: [{ jp: 'すっぱい レモン', meaning: '신 레몬' }, { jp: 'すっぱい みかん', meaning: '신 귤' }],
      examples: [
        { jp: 'この レモンは とても すっぱいです。', romaji: 'kono remon wa totemo suppai desu.', meaning: '이 레몬은 매우 십니다.' },
        { jp: 'うめぼしは すっぱくて しょっぱいです。', romaji: 'umeboshi wa suppakute shoppai desu.', meaning: '우메보시는 시고 짭니다.' },
        { jp: 'すっぱい フルーツが すきです。', romaji: 'suppai furuutsu ga suki desu.', meaning: '신맛 나는 과일을 좋아합니다.' }
      ]
    },
    {
      id: 'ia_b008', category: 'i_adj', jp: 'にがい', kanji: '苦い', romaji: 'nigai', meaning: '쓰다', emoji: '☕',
      situation: ['맛·식감·음식'], level: 2,
      kanjiNote: '苦(쓸 고) — 경험이 쓰다는 뜻으로도 사용',
      collocations: [{ jp: 'にがい コーヒー', meaning: '쓴 커피' }, { jp: 'にがい くすり', meaning: '쓴 약' }],
      examples: [
        { jp: 'ブラックコーヒーは すこし にがいです。', romaji: 'burakku koohii wa sukoshi nigai desu.', meaning: '블랙커피는 조금 씁니다.' },
        { jp: 'この くすりは とても にがいです。', romaji: 'kono kusuri wa totemo nigai desu.', meaning: '이 약은 매우 씁니다.' },
        { jp: 'にがい けいけんが あります。', romaji: 'nigai keiken ga arimasu.', meaning: '쓴 경험이 있습니다.' }
      ]
    },
    {
      id: 'ia_b009', category: 'i_adj', jp: 'うすい', kanji: '薄い', romaji: 'usui', meaning: '싱겁다 / 얇다', emoji: '📄',
      situation: ['맛·식감·음식', '크기·길이·두께·무게·형태'], level: 3,
      kanjiNote: '薄(엷을 박) — 맛·색이 연하거나 두께가 얇을 때',
      collocations: [{ jp: 'あじが うすい', meaning: '간이 싱겁다' }, { jp: 'うすい コーヒー', meaning: '연한 커피' }],
      examples: [
        { jp: 'この みそしるは あじが うすいです。', romaji: 'kono misoshiru wa aji ga usui desu.', meaning: '이 된장국은 간이 싱겁습니다.' },
        { jp: 'うすい ほんを よんでいます。', romaji: 'usui hon o yonde imasu.', meaning: '얇은 책을 읽고 있습니다.' },
        { jp: 'うすい いろの シャツを かいました。', romaji: 'usui iro no shatsu o kaimashita.', meaning: '연한 색 셔츠를 샀습니다.' }
      ]
    },
    {
      id: 'ia_b010', category: 'i_adj', jp: 'こい', kanji: '濃い', romaji: 'koi', meaning: '(맛·색이) 진하다 / 짜다', emoji: '🫘',
      situation: ['맛·식감·음식', '색깔'], level: 3,
      kanjiNote: '濃(짙을 농) — 맛·색깔·커피 농도 등에 사용',
      collocations: [{ jp: 'こい コーヒー', meaning: '진한 커피' }, { jp: 'こい あじ', meaning: '진한 맛' }],
      examples: [
        { jp: 'あさは こい コーヒーを のみます。', romaji: 'asa wa koi koohii o nomimasu.', meaning: '아침에는 진한 커피를 마십니다.' },
        { jp: 'この ラーメンは スープが こいです。', romaji: 'kono raamen wa suupu ga koi desu.', meaning: '이 라멘은 국물이 진합니다.' },
        { jp: 'こい あおいろの ふくが すきです。', romaji: 'koi aoiro no fuku ga suki desu.', meaning: '진한 파란색 옷을 좋아합니다.' }
      ]
    },
    {
      id: 'ia_b011', category: 'i_adj', jp: 'しつこい', kanji: '執拗い', romaji: 'shitsukoi', meaning: '느끼하다 / 물리다 (집요하다)', emoji: '🧈',
      situation: ['맛·식감·음식', '성격·외모·평가'], level: 4,
      kanjiNote: '執(잡을 집) + 拗(비틀 요)',
      collocations: [{ jp: 'あじが しつこい', meaning: '맛이 느끼하다' }, { jp: 'しつこい ひと', meaning: '집요한 사람' }],
      examples: [
        { jp: 'この あぶらものは すこし しつこいです。', romaji: 'kono aburamono wa sukoshi shitsukoi desu.', meaning: '이 튀김은 조금 느끼합니다.' },
        { jp: 'あまさか しつこくなくて たべやすいです。', romaji: 'amasa ga shitsukokunakute tabeyasui desu.', meaning: '단맛이 물리지 않아서 먹기 편합니다.' },
        { jp: 'しつこい せつめいは もう いいです。', romaji: 'shitsukoi setsumei wa mou ii desu.', meaning: '끈질긴 설명은 이제 됐습니다.' }
      ]
    },
    {
      id: 'ia_b012', category: 'i_adj', jp: 'あぶらっこい', kanji: '脂っこい', romaji: 'aburakkoi', meaning: '기름지다', emoji: '🍟',
      situation: ['맛·식감·음식'], level: 4,
      kanjiNote: '脂(기름 지) — 음식에 기름기가 많을 때 사용',
      collocations: [{ jp: 'あぶらっこい りょうり', meaning: '기름진 요리' }, { jp: 'あぶらっこい にく', meaning: '기름진 고기' }],
      examples: [
        { jp: 'よる おそくに あぶらっこい ものは たべません。', romaji: 'yoru osoku ni aburakkoi mono wa tabemasen.', meaning: '밤늦게 기름진 음식은 먹지 않습니다.' },
        { jp: 'この てんぷらは すこし あぶらっこいです。', romaji: 'kono tenpura wa sukoshi aburakkoi desu.', meaning: '이 튀김은 조금 기름집니다.' },
        { jp: 'あぶらっこい ものの あとは おちゃが いいです。', romaji: 'aburakkoi mono no ato wa ocha ga ii desu.', meaning: '기름진 음식 뒤에는 차가 좋습니다.' }
      ]
    },
    {
      id: 'ia_b013', category: 'i_adj', jp: 'やわらかい', kanji: '柔らかい', romaji: 'yawarakai', meaning: '부드럽다', emoji: '☁️',
      situation: ['맛·식감·음식', '신체·감각·성질'], level: 2,
      kanjiNote: '柔(부드러울 유) — 고기 육질·빵·촉감 등에 사용',
      collocations: [{ jp: 'やわらかい おにく', meaning: '부드러운 고기' }, { jp: 'やわらかい パン', meaning: '부드러운 빵' }],
      examples: [
        { jp: 'この おにくは とても やわらかいです。', romaji: 'kono oniku wa totemo yawarakai desu.', meaning: '이 고기는 매우 부드럽습니다.' },
        { jp: 'やわらかい タオルを かいました。', romaji: 'yawarakai taoru o kaimashita.', meaning: '부드러운 수건을 샀습니다.' },
        { jp: 'ごはんが やわらかくて たべやすいです。', romaji: 'gohan ga yawarakakute tabeyasui desu.', meaning: '밥이 부드러워서 먹기 편합니다.' }
      ]
    },
    {
      id: 'ia_b014', category: 'i_adj', jp: 'かたい', kanji: '硬い / 固い', romaji: 'katai', meaning: '딱딱하다 / 질기다', emoji: '🪨',
      situation: ['맛·식감·음식', '신체·감각·성질'], level: 2,
      kanjiNote: '硬(굳을 경) / 固(굳을 고) — 식감이나 물체가 단단할 때',
      collocations: [{ jp: 'かたい パン', meaning: '딱딱한 빵' }, { jp: 'めんが かたい', meaning: '면이 꼬들꼬들하다' }],
      examples: [
        { jp: 'この パンは すこし かたいです。', romaji: 'kono pan wa sukoshi katai desu.', meaning: '이 빵은 조금 딱딱합니다.' },
        { jp: 'ラーメンの めんは かたい ほうが すきです。', romaji: 'raamen no men wa katai hou ga suki desu.', meaning: '라멘 면은 단단한 편을 좋아합니다.' },
        { jp: 'いすが かたくて いたいですね。', romaji: 'isu ga katakute itai desu ne.', meaning: '의자가 딱딱해서 아프네요.' }
      ]
    },
    // ==================== 온도·날씨·빛 ====================
    {
      id: 'ia_b015', category: 'i_adj', jp: 'あつい', kanji: '暑い', romaji: 'atsui', meaning: '(날씨가) 덥다', emoji: '🥵',
      situation: ['온도·날씨·빛'], level: 1,
      kanjiNote: '暑(더울 서) — 날씨·기온이 더울 때 사용',
      collocations: [{ jp: 'あつい ひ', meaning: '더운 날' }, { jp: 'きょうは あつい', meaning: '오늘은 덥다' }],
      examples: [
        { jp: 'きょうは ほんとうに あついですね。', romaji: 'kyou wa hontou ni atsui desu ne.', meaning: '오늘은 정말 덥네요.' },
        { jp: 'にほんの なつは あついです。', romaji: 'nihon no natsu wa atsui desu.', meaning: '일본의 여름은 덥습니다.' },
        { jp: 'あついので まどを あけましょう。', romaji: 'atsui node mado o akemashou.', meaning: '더우니까 창문을 엽시다.' }
      ]
    },
    {
      id: 'ia_b016', category: 'i_adj', jp: 'あつい', kanji: '熱い', romaji: 'atsui', meaning: '(물체·음식이) 뜨겁다', emoji: '🔥',
      situation: ['온도·날씨·빛', '맛·식감·음식'], level: 1,
      kanjiNote: '熱(더울 열) — 음식·음료·물건이 뜨거울 때 사용',
      collocations: [{ jp: 'あつい コーヒー', meaning: '뜨거운 커피' }, { jp: 'あつい おゆ', meaning: '뜨거운 물' }],
      examples: [
        { jp: 'スープが あついので きを つけて ください。', romaji: 'suupu ga atsui node ki o tsukete kudasai.', meaning: '수프가 뜨거우니 조심하세요.' },
        { jp: 'あつい おちゃを のみたいです。', romaji: 'atsui ocha o nomitai desu.', meaning: '뜨거운 차를 마시고 싶습니다.' },
        { jp: 'まだ あついから さわらないで ください。', romaji: 'mada atsui kara sawaranaide kudasai.', meaning: '아직 뜨거우니까 만지지 마세요.' }
      ]
    },
    {
      id: 'ia_b017', category: 'i_adj', jp: 'さむい', kanji: '寒い', romaji: 'samui', meaning: '(날씨가) 춥다', emoji: '🥶',
      situation: ['온도·날씨·빛'], level: 1,
      kanjiNote: '寒(찰 한) — 날씨·기온이 추울 때 사용',
      collocations: [{ jp: 'さむい ふゆ', meaning: '추운 겨울' }, { jp: 'さむく なる', meaning: '추워지다' }],
      examples: [
        { jp: 'きょうは きのうより さむいです。', romaji: 'kyou wa kinou yori samui desu.', meaning: '오늘은 어제보다 춥습니다.' },
        { jp: 'よるは さむく なりますよ。', romaji: 'yoru wa samuku narimasu yo.', meaning: '밤에는 추워져요.' },
        { jp: 'さむい ので コートを きます。', romaji: 'samui node kooto o kimasu.', meaning: '추우니까 코트를 입습니다.' }
      ]
    },
    {
      id: 'ia_b018', category: 'i_adj', jp: 'つめたい', kanji: '冷たい', romaji: 'tsumetai', meaning: '(물체·태도가) 차갑다', emoji: '🧊',
      situation: ['온도·날씨·빛', '맛·식감·음식'], level: 1,
      kanjiNote: '冷(찰 랭) — 음료·물건 온도 및 냉담한 태도에도 사용',
      collocations: [{ jp: 'つめたい みず', meaning: '차가운 물' }, { jp: 'つめたい たいど', meaning: '차가운 태도' }],
      examples: [
        { jp: 'つめたい おみずを ください。', romaji: 'tsumetai omizu o kudasai.', meaning: '차가운 물을 주세요.' },
        { jp: 'きょうは かぜが つめたいですね。', romaji: 'kyou wa kaze ga tsumetai desu ne.', meaning: '오늘은 바람이 차갑네요.' },
        { jp: 'てが つめたく なりました。', romaji: 'te ga tsumetaku narimashita.', meaning: '손이 차가워졌습니다.' }
      ]
    },
    {
      id: 'ia_b019', category: 'i_adj', jp: 'あたたかい', kanji: '暖かい / 温かい', romaji: 'atatakai', meaning: '따뜻하다', emoji: '☀️',
      situation: ['온도·날씨·빛', '맛·식감·음식'], level: 2,
      kanjiNote: '暖(날씨 따뜻함) / 温(음식·마음 따뜻함)',
      collocations: [{ jp: 'あたたかい てんき', meaning: '따뜻한 날씨' }, { jp: 'あたたかい 飲み物', meaning: '따뜻한 음료' }],
      examples: [
        { jp: 'きょうは はるの ように あたたかいです。', romaji: 'kyou wa haru no you ni atatakai desu.', meaning: '오늘은 봄처럼 따뜻합니다.' },
        { jp: 'あたたかい コーヒーを おねがいします。', romaji: 'atatakai koohii o onegaishimasu.', meaning: '따뜻한 커피로 부탁합니다.' },
        { jp: 'だんだん あたたかく なりました。', romaji: 'dandan atatakaku narimashita.', meaning: '점점 따뜻해졌습니다.' }
      ]
    },
    {
      id: 'ia_b020', category: 'i_adj', jp: 'すずしい', kanji: '涼しい', romaji: 'suzushii', meaning: '시원하다 / 선선하다', emoji: '🍃',
      situation: ['온도·날씨·빛'], level: 2,
      kanjiNote: '涼(서늘할 량)',
      collocations: [{ jp: 'すずしい かぜ', meaning: '시원한 바람' }, { jp: 'すずしい あき', meaning: '선선한 가을' }],
      examples: [
        { jp: 'よるは すずしく て きもちが いいです。', romaji: 'yoru wa suzushikute kimochi ga ii desu.', meaning: '밤에는 선선해서 기분이 좋습니다.' },
        { jp: 'へやの なかは すずしいです。', romaji: 'heya no naka wa suzushii desu.', meaning: '방 안은 시원합니다.' },
        { jp: 'すずしい かぜが ふいて います。', romaji: 'suzushii kaze ga fuite imasu.', meaning: '시원한 바람이 불고 있습니다.' }
      ]
    },
    {
      id: 'ia_b021', category: 'i_adj', jp: 'ぬるい', kanji: '温い', romaji: 'nurui', meaning: '미지근하다', emoji: '🌡️',
      situation: ['온도·날씨·빛', '맛·식감·음식'], level: 3,
      kanjiNote: '温(따뜻할 온) — 뜨거워야 할 것이 식었거나 물 온도가 미지근할 때',
      collocations: [{ jp: 'ぬるい おゆ', meaning: '미지근한 물' }, { jp: 'ぬるい ビール', meaning: '미지근한 맥주' }],
      examples: [
        { jp: 'この おちゃは ぬるく なりました。', romaji: 'kono ocha wa nuruku narimashita.', meaning: '이 차는 미지근해졌습니다.' },
        { jp: 'ぬるい ビールは おいしくないです。', romaji: 'nurui biiru wa oishikunai desu.', meaning: '미지근한 맥주는 맛없습니다.' },
        { jp: 'おふろが すこし ぬるいですね。', romaji: 'ofuro ga sukoshi nurui desu ne.', meaning: '목욕물이 조금 미지근하네요.' }
      ]
    },
    {
      id: 'ia_b022', category: 'i_adj', jp: 'むしあつい', kanji: '蒸し暑い', romaji: 'mushiatsui', meaning: '무덥다 / 후덥지근하다', emoji: '💦',
      situation: ['온도·날씨·빛'], level: 3,
      kanjiNote: '蒸(찔 증) + 暑(더울 서) — 습도가 높고 더울 때',
      collocations: [{ jp: 'むしあつい なつ', meaning: '무더운 여름' }, { jp: 'むしあつい よる', meaning: '후덥지근한 밤' }],
      examples: [
        { jp: 'つゆの きせつは むしあついです。', romaji: 'tsuyu no kisetsu wa mushiatsui desu.', meaning: '장마철은 무덥습니다.' },
        { jp: 'きょうは とても むしあついですね。', romaji: 'kyou wa totemo mushiatsui desu ne.', meaning: '오늘은 정말 후덥지근하네요.' },
        { jp: 'むしあついので エアコンを つけます。', romaji: 'mushiatsui node eakon o tsukemasu.', meaning: '무더우니까 에어컨을 켭니다.' }
      ]
    },
    {
      id: 'ia_b023', category: 'i_adj', jp: 'すがすがしい', kanji: '清々しい', romaji: 'sugasugashii', meaning: '상쾌하다', emoji: '🌿',
      situation: ['온도·날씨·빛', '감정·기분'], level: 5,
      kanjiNote: '清(맑을 청) — 공기나 기분이 맑고 상쾌할 때',
      collocations: [{ jp: 'すがすがしい あさ', meaning: '상쾌한 아침' }, { jp: 'すがすがしい きぶん', meaning: '상쾌한 기분' }],
      examples: [
        { jp: 'あめあがりの あさは すがすがしいです。', romaji: 'ameagari no asa wa sugasugashii desu.', meaning: '비 온 뒤 아침은 상쾌합니다.' },
        { jp: 'さんぽして すがすがしい きぶんに なりました。', romaji: 'sanpo shite sugasugashii kibun ni narimashita.', meaning: '산책하고 상쾌한 기분이 되었습니다.' },
        { jp: 'すがすがしい そらが ひろがっています。', romaji: 'sugasugashii sora ga hirogatte imasu.', meaning: '상쾌한 하늘이 펼쳐져 있습니다.' }
      ]
    },
    {
      id: 'ia_b024', category: 'i_adj', jp: 'あかるい', kanji: '明るい', romaji: 'akarui', meaning: '밝다 / 환하다', emoji: '💡',
      situation: ['온도·날씨·빛', '성격·외모·평가'], level: 1,
      kanjiNote: '明(밝을 명) — 빛과 성격 모두에 사용',
      collocations: [{ jp: 'あかるい へや', meaning: '밝은 방' }, { jp: 'あかるい せいかく', meaning: '밝은 성격' }],
      examples: [
        { jp: 'この へやは とても あかるいです。', romaji: 'kono heya wa totemo akarui desu.', meaning: '이 방은 매우 밝습니다.' },
        { jp: 'なつは よる おそくまで あかるいです。', romaji: 'natsu wa yoru osoku made akarui desu.', meaning: '여름은 밤늦게까지 환합니다.' },
        { jp: 'かのじょは あかるい ひとです。', romaji: 'kanojo wa akarui hito desu.', meaning: '그녀는 밝은 사람입니다.' }
      ]
    },
    {
      id: 'ia_b025', category: 'i_adj', jp: 'くらい', kanji: '暗い', romaji: 'kurai', meaning: '어둡다', emoji: '🌑',
      situation: ['온도·날씨·빛'], level: 1,
      kanjiNote: '暗(어두울 암)',
      collocations: [{ jp: 'くらい みち', meaning: '어두운 길' }, { jp: 'くらく なる', meaning: '어두워지다' }],
      examples: [
        { jp: 'もう そとが くらく なりました。', romaji: 'mou soto ga kuraku narimashita.', meaning: '벌써 밖이 어두워졌습니다.' },
        { jp: 'くらいので でんきを つけましょう。', romaji: 'kurai node denki o tsukemashou.', meaning: '어두우니 불을 켭시다.' },
        { jp: 'ふゆは ごじでも うすぐらいです。', romaji: 'fuyu wa goji demo usugurai desu.', meaning: '겨울은 5시에도 어둑어둑합니다.' }
      ]
    },
    {
      id: 'ia_b026', category: 'i_adj', jp: 'まぶしい', kanji: '眩しい', romaji: 'mabushii', meaning: '눈부시다', emoji: '🕶️',
      situation: ['온도·날씨·빛', '신체·감각·성질'], level: 4,
      kanjiNote: '眩(아찔할 현)',
      collocations: [{ jp: 'ひざしが まぶしい', meaning: '햇살이 눈부시다' }, { jp: 'まぶしい ひかり', meaning: '눈부신 빛' }],
      examples: [
        { jp: 'あさひが まぶしくて おきました。', romaji: 'asahi ga mabushikute okimashita.', meaning: '아침 햇살이 눈부셔서 일어났습니다.' },
        { jp: 'まぶしいので サングラスを かけます。', romaji: 'mabushii node sangurasu o kakemasu.', meaning: '눈부셔서 선글라스를 씁니다.' },
        { jp: 'ライトが とても まぶしいです。', romaji: 'raito ga totemo mabushii desu.', meaning: '조명이 매우 눈부십니다.' }
      ]
    },
    // ==================== 색깔 ====================
    {
      id: 'ia_b027', category: 'i_adj', jp: 'あかい', kanji: '赤い', romaji: 'akai', meaning: '빨갛다', emoji: '🔴',
      situation: ['색깔'], level: 1,
      kanjiNote: '赤(붉을 적)',
      collocations: [{ jp: 'あかい りんご', meaning: '빨간 사과' }, { jp: 'あかい はな', meaning: '빨간 꽃' }],
      examples: [
        { jp: 'あかい りんごを たべます。', romaji: 'akai ringo o tabemasu.', meaning: '빨간 사과를 먹습니다.' },
        { jp: 'あかい カバンを さがしています。', romaji: 'akai kaban o sagashite imasu.', meaning: '빨간 가방을 찾고 있습니다.' },
        { jp: 'かおが あかいですよ。', romaji: 'kao ga akai desu yo.', meaning: '얼굴이 빨개요.' }
      ]
    },
    {
      id: 'ia_b028', category: 'i_adj', jp: 'あおい', kanji: '青い', romaji: 'aoi', meaning: '파랗다 / 푸르다', emoji: '🔵',
      situation: ['색깔'], level: 1,
      kanjiNote: '青(푸를 청) — 신호등의 초록불도 あお라고 함',
      collocations: [{ jp: 'あおい そら', meaning: '파란 하늘' }, { jp: 'あおい うみ', meaning: '푸른 바다' }],
      examples: [
        { jp: 'きょうは そらが とても あおいです。', romaji: 'kyou wa sora ga totemo aoi desu.', meaning: '오늘은 하늘이 매우 파랗습니다.' },
        { jp: 'あおい シャツを きて います。', romaji: 'aoi shatsu o kite imasu.', meaning: '파란 셔츠를 입고 있습니다.' },
        { jp: 'しんごうが あおに なりました。', romaji: 'shingou ga ao ni narimashita.', meaning: '신호등이 파란불로 바뀌었습니다.' }
      ]
    },
    {
      id: 'ia_b029', category: 'i_adj', jp: 'しろい', kanji: '白い', romaji: 'shiroi', meaning: '하얗다', emoji: '⚪',
      situation: ['색깔'], level: 1,
      kanjiNote: '白(흰 백)',
      collocations: [{ jp: 'しろい ゆき', meaning: '하얀 눈' }, { jp: 'しろい シャツ', meaning: '흰 셔츠' }],
      examples: [
        { jp: 'しろい くつを かいました。', romaji: 'shiroi kutsu o kaimashita.', meaning: '하얀 신발을 샀습니다.' },
        { jp: 'しろい ねこが とても かわいいです。', romaji: 'shiroi neko ga totemo kawaii desu.', meaning: '하얀 고양이가 매우 귀엽습니다.' },
        { jp: 'ふゆは やまが しろく なります。', romaji: 'fuyu wa yama ga shiroku narimasu.', meaning: '겨울에는 산이 하얘집니다.' }
      ]
    },
    {
      id: 'ia_b030', category: 'i_adj', jp: 'くろい', kanji: '黒い', romaji: 'kuroi', meaning: '까맣다', emoji: '⚫',
      situation: ['색깔'], level: 1,
      kanjiNote: '黒(검을 흑)',
      collocations: [{ jp: 'くろい かばん', meaning: '검은 가방' }, { jp: 'くろい かみ', meaning: '검은 머리' }],
      examples: [
        { jp: 'くろい コートを きて いきます。', romaji: 'kuroi kooto o kite ikimasu.', meaning: '검은 코트를 입고 갑니다.' },
        { jp: 'わたしは くろい ペンを つかいます。', romaji: 'watashi wa kuroi pen o tsukaimasu.', meaning: '저는 검은 펜을 씁니다.' },
        { jp: 'くろい くもが でて きました。', romaji: 'kuroi kumo ga dete kimashita.', meaning: '먹구름이 몰려왔습니다.' }
      ]
    },
    {
      id: 'ia_b031', category: 'i_adj', jp: 'きいろい', kanji: '黄色い', romaji: 'kiiroi', meaning: '노랗다', emoji: '🟡',
      situation: ['색깔'], level: 1,
      kanjiNote: '黄(누를 황) + 色(빛 색)',
      collocations: [{ jp: 'きいろい はな', meaning: '노란 꽃' }, { jp: 'きいろい せん', meaning: '노란 선' }],
      examples: [
        { jp: 'きいろい せんの うちがわに さがって ください。', romaji: 'kiiroi sen no uchigawa ni sagatte kudasai.', meaning: '노란 선 안쪽으로 물러나 주세요.' },
        { jp: 'きいろい バナナが すきです。', romaji: 'kiiroi banana ga suki desu.', meaning: '노란 바나나를 좋아합니다.' },
        { jp: 'きいろい 傘を もって います。', romaji: 'kiiroi kasa o motte imasu.', meaning: '노란 우산을 가지고 있습니다.' }
      ]
    },
    {
      id: 'ia_b032', category: 'i_adj', jp: 'ちゃいろい', kanji: '茶色い', romaji: 'chairoi', meaning: '갈색이다', emoji: '🟤',
      situation: ['색깔'], level: 2,
      kanjiNote: '茶(차 다) + 色(빛 색)',
      collocations: [{ jp: 'ちゃいろい いぬ', meaning: '갈색 강아지' }, { jp: 'ちゃいろい くつ', meaning: '갈색 구두' }],
      examples: [
        { jp: 'ちゃいろい バッグを かいました。', romaji: 'chairoi baggu o kaimashita.', meaning: '갈색 가방을 샀습니다.' },
        { jp: 'かれの めは ちゃいろいです。', romaji: 'kare no me wa chairoi desu.', meaning: '그의 눈은 갈색입니다.' },
        { jp: 'あきは はっぱが ちゃいろく なります。', romaji: 'aki wa happa ga chairoku narimasu.', meaning: '가을에는 잎이 갈색이 됩니다.' }
      ]
    },
    {
      id: 'ia_b033', category: 'i_adj', jp: 'あわい', kanji: '淡い', romaji: 'awai', meaning: '(색이) 연하다 / 옅다', emoji: '🌸',
      situation: ['색깔', '감정·기분'], level: 4,
      kanjiNote: '淡(맑을 담/엷을 담) — 색깔이나 기억·기대가 옅을 때',
      collocations: [{ jp: 'あわい ピンク', meaning: '연한 분홍색' }, { jp: 'あわい きたい', meaning: '희미한 기대' }],
      examples: [
        { jp: 'あわい ピンクの はなが きれいです。', romaji: 'awai pinku no hana ga kirei desu.', meaning: '연한 분홍색 꽃이 예쁩니다.' },
        { jp: 'あわい いろの ふくが にあいますね。', romaji: 'awai iro no fuku ga niaimasu ne.', meaning: '연한 색 옷이 잘 어울리네요.' },
        { jp: 'あわい おもいでが のこって います。', romaji: 'awai omoide ga nokotte imasu.', meaning: '아련한 추억이 남아 있습니다.' }
      ]
    },
    // ==================== 크기·길이·두께·무게·형태 ====================
    {
      id: 'ia_b034', category: 'i_adj', jp: 'おおきい', kanji: '大きい', romaji: 'ookii', meaning: '크다', emoji: '🐘',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '大(큰 대) — 명사를 꾸밀 때는 おおきな도 사용',
      collocations: [{ jp: 'おおきい サイズ', meaning: '큰 사이즈' }, { jp: 'おおきい こえ', meaning: '큰 목소리' }],
      examples: [
        { jp: 'おおきい かばんを もって います。', romaji: 'ookii kaban o motte imasu.', meaning: '큰 가방을 가지고 있습니다.' },
        { jp: 'もう少し おおきい サイズは ありますか。', romaji: 'mou sukoshi ookii saizu wa arimasu ka.', meaning: '조금 더 큰 사이즈가 있나요?' },
        { jp: 'とうきょうは とても おおきい まちです。', romaji: 'toukyou wa totemo ookii machi desu.', meaning: '도쿄는 매우 큰 도시입니다.' }
      ]
    },
    {
      id: 'ia_b035', category: 'i_adj', jp: 'ちいさい', kanji: '小さい', romaji: 'chiisai', meaning: '작다', emoji: '🐣',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '小(작을 소) — 명사를 꾸밀 때는 ちいさな도 사용',
      collocations: [{ jp: 'ちいさい ふくろ', meaning: '작은 봉투' }, { jp: 'ちいさい へや', meaning: '작은 방' }],
      examples: [
        { jp: 'ちいさい ふくろを ひとつ ください。', romaji: 'chiisai fukuro o hitotsu kudasai.', meaning: '작은 봉투 하나 주세요.' },
        { jp: 'えきの まえに ちいさい カフェが あります。', romaji: 'eki no mae ni chiisai kafe ga arimasu.', meaning: '역 앞에 작은 카페가 있습니다.' },
        { jp: 'この くつは わたしには ちいさいです。', romaji: 'kono kutsu wa watashi ni wa chiisai desu.', meaning: '이 신발은 저에게는 작습니다.' }
      ]
    },
    {
      id: 'ia_b036', category: 'i_adj', jp: 'ながい', kanji: '長い', romaji: 'nagai', meaning: '길다', emoji: '📏',
      situation: ['크기·길이·두께·무게·형태', '시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '長(길 장) — 거리·길이·시간 모두 사용',
      collocations: [{ jp: 'ながい れつ', meaning: '긴 줄' }, { jp: 'かみが ながい', meaning: '머리가 길다' }],
      examples: [
        { jp: 'きょうは れつが とても ながいです。', romaji: 'kyou wa retsu ga totemo nagai desu.', meaning: '오늘은 줄이 매우 깁니다.' },
        { jp: 'かのじょは かみが ながいです。', romaji: 'kanojo wa kami ga nagai desu.', meaning: '그녀는 머리가 깁니다.' },
        { jp: 'なつは ひるが ながいです。', romaji: 'natsu wa hiru ga nagai desu.', meaning: '여름에는 낮이 깁니다.' }
      ]
    },
    {
      id: 'ia_b037', category: 'i_adj', jp: 'みじかい', kanji: '短い', romaji: 'mijikai', meaning: '짧다', emoji: '✂️',
      situation: ['크기·길이·두께·무게·형태', '시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '短(짧을 단)',
      collocations: [{ jp: 'みじかい じかん', meaning: '짧은 시간' }, { jp: 'みじかい えんぴつ', meaning: '짧은 연필' }],
      examples: [
        { jp: 'みじかい じかんでしたが たのしかったです。', romaji: 'mijikai jikan deshita ga tanoshikatta desu.', meaning: '짧은 시간이었지만 즐거웠습니다.' },
        { jp: 'ふゆは ひるが みじかいです。', romaji: 'fuyu wa hiru ga mijikai desu.', meaning: '겨울에는 낮이 짧습니다.' },
        { jp: 'みじかい ズボンを 買いました。', romaji: 'mijikai zubon o kaimashita.', meaning: '짧은 바지를 샀습니다.' }
      ]
    },
    {
      id: 'ia_b038', category: 'i_adj', jp: 'たかい', kanji: '高い', romaji: 'takai', meaning: '높다 / 비싸다', emoji: '🗼',
      situation: ['크기·길이·두께·무게·형태', '시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '高(높을 고) — 가격에는 비싸다, 위치·키에는 높다',
      collocations: [{ jp: 'ねだんが たかい', meaning: '가격이 비싸다' }, { jp: 'たかい やま', meaning: '높은 산' }],
      examples: [
        { jp: 'この バッグは ちょっと たかいです。', romaji: 'kono baggu wa chotto takai desu.', meaning: '이 가방은 조금 비쌉니다.' },
        { jp: 'かれは せが とても たかいです。', romaji: 'kare wa se ga totemo takai desu.', meaning: '그는 키가 매우 큽니다.' },
        { jp: 'ふじさんは たかい やまです。', romaji: 'fujisan wa takai yama desu.', meaning: '후지산은 높은 산입니다.' }
      ]
    },
    {
      id: 'ia_b039', category: 'i_adj', jp: 'ひくい', kanji: '低い', romaji: 'hikui', meaning: '낮다', emoji: '📉',
      situation: ['크기·길이·두께·무게·형태'], level: 2,
      kanjiNote: '低(낮을 저) — 높이·기온·목소리 등에 사용',
      collocations: [{ jp: 'きおんが ひくい', meaning: '기온이 낮다' }, { jp: 'ひくい こえ', meaning: '낮은 목소리' }],
      examples: [
        { jp: 'きょうは きおんが ひくいです。', romaji: 'kyou wa kion ga hikui desu.', meaning: '오늘은 기온이 낮습니다.' },
        { jp: 'かれは ひくい こえで はなします。', romaji: 'kare wa hikui koe de hanashimasu.', meaning: '그는 낮은 목소리로 말합니다.' },
        { jp: 'ひくい いすに すわります。', romaji: 'hikui isu ni suwarimasu.', meaning: '낮은 의자에 앉습니다.' }
      ]
    },
    {
      id: 'ia_b040', category: 'i_adj', jp: 'ひろい', kanji: '広い', romaji: 'hiroi', meaning: '넓다', emoji: '🏟️',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '広(넓을 광)',
      collocations: [{ jp: 'ひろい へや', meaning: '넓은 방' }, { jp: 'ひろい こうえん', meaning: '넓은 공원' }],
      examples: [
        { jp: 'この へやは とても ひろいです。', romaji: 'kono heya wa totemo hiroi desu.', meaning: '이 방은 매우 넓습니다.' },
        { jp: 'くうこうは ほんとうに ひろいですね。', romaji: 'kuukou wa hontou ni hiroi desu ne.', meaning: '공항은 정말 넓네요.' },
        { jp: 'ひろい こうえんで さんぽします。', romaji: 'hiroi kouen de sanpo shimasu.', meaning: '넓은 공원에서 산책합니다.' }
      ]
    },
    {
      id: 'ia_b041', category: 'i_adj', jp: 'せまい', kanji: '狭い', romaji: 'semai', meaning: '좁다', emoji: '🚪',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '狭(좁을 협)',
      collocations: [{ jp: 'せまい みち', meaning: '좁은 길' }, { jp: 'せまい へや', meaning: '좁은 방' }],
      examples: [
        { jp: 'この みちは すこし せまいです。', romaji: 'kono michi wa sukoshi semai desu.', meaning: '이 길은 조금 좁습니다.' },
        { jp: 'せまい へやですが ゆっくり して ください。', romaji: 'semai heya desu ga yukkuri shite kudasai.', meaning: '좁은 방이지만 편히 쉬세요.' },
        { jp: 'おみせは せまいですが おいしいです。', romaji: 'omise wa semai desu ga oishii desu.', meaning: '가게는 좁지만 맛있습니다.' }
      ]
    },
    {
      id: 'ia_b042', category: 'i_adj', jp: 'おもい', kanji: '重い', romaji: 'omoi', meaning: '무겁다', emoji: '🏋️',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '重(무거울 중)',
      collocations: [{ jp: 'おもい にもつ', meaning: '무거운 짐' }, { jp: 'おもい かばん', meaning: '무거운 가방' }],
      examples: [
        { jp: 'スーツケースが とても おもいです。', romaji: 'suutsukeesu ga totemo omoi desu.', meaning: '캐리어가 매우 무겁습니다.' },
        { jp: 'おもい にもつを もって くれて ありがとう。', romaji: 'omoi nimotsu o motte kurete arigatou.', meaning: '무거운 짐을 들어 주어서 고마워요.' },
        { jp: 'あたまが すこし おもいです。', romaji: 'atama ga sukoshi omoi desu.', meaning: '머리가 조금 무겁습니다.' }
      ]
    },
    {
      id: 'ia_b043', category: 'i_adj', jp: 'かるい', kanji: '軽い', romaji: 'karui', meaning: '가볍다', emoji: '🪶',
      situation: ['크기·길이·두께·무게·형태'], level: 1,
      kanjiNote: '軽(가벼울 경)',
      collocations: [{ jp: 'かるい かばん', meaning: '가벼운 가방' }, { jp: 'かるい しょくじ', meaning: '가벼운 식사' }],
      examples: [
        { jp: 'この かばんは かるくて いいです。', romaji: 'kono kaban wa karukute ii desu.', meaning: '이 가방은 가벼워서 좋습니다.' },
        { jp: 'かるい しょくじを とります。', romaji: 'karui shokuji o torimasu.', meaning: '가벼운 식사를 합니다.' },
        { jp: 'からだが かるく なりました。', romaji: 'karada ga karuku narimashita.', meaning: '몸이 가벼워졌습니다.' }
      ]
    },
    {
      id: 'ia_b044', category: 'i_adj', jp: 'あつい', kanji: '厚い', romaji: 'atsui', meaning: '두껍다', emoji: '📚',
      situation: ['크기·길이·두께·무게·형태'], level: 2,
      kanjiNote: '厚(두터울 후) — 책·옷·고기 두께 등에 사용',
      collocations: [{ jp: 'あつい ほん', meaning: '두꺼운 책' }, { jp: 'あつい コート', meaning: '두꺼운 코트' }],
      examples: [
        { jp: 'さむいので あつい コートを きます。', romaji: 'samui node atsui kooto o kimasu.', meaning: '추우니까 두꺼운 코트를 입습니다.' },
        { jp: 'この ほんは とても あついです。', romaji: 'kono hon wa totemo atsui desu.', meaning: '이 책은 매우 두껍습니다.' },
        { jp: 'あつい おにくが すきです。', romaji: 'atsui oniku ga suki desu.', meaning: '두툼한 고기를 좋아합니다.' }
      ]
    },
    {
      id: 'ia_b045', category: 'i_adj', jp: 'ふとい', kanji: '太い', romaji: 'futoi', meaning: '굵다 / 뚱뚱하다', emoji: '🪵',
      situation: ['크기·길이·두께·무게·형태'], level: 2,
      kanjiNote: '太(클 태/굵을 태)',
      collocations: [{ jp: 'ふとい めん', meaning: '굵은 면' }, { jp: 'ふとい ペン', meaning: '굵은 펜' }],
      examples: [
        { jp: 'うどんの めんは ふといです。', romaji: 'udon no men wa futoi desu.', meaning: '우동 면은 굵습니다.' },
        { jp: 'ふとい ペンで かいて ください。', romaji: 'futoi pen de kaite kudasai.', meaning: '굵은 펜으로 써 주세요.' },
        { jp: 'あしが すこし ふとく なりました。', romaji: 'ashi ga sukoshi futoku narimashita.', meaning: '다리가 조금 굵어졌습니다.' }
      ]
    },
    {
      id: 'ia_b046', category: 'i_adj', jp: 'ほそい', kanji: '細い', romaji: 'hosoi', meaning: '가늘다 / 날씬하다', emoji: '🧵',
      situation: ['크기·길이·두께·무게·형태'], level: 2,
      kanjiNote: '細(가늘 세)',
      collocations: [{ jp: 'ほそい みち', meaning: '가는 골목길' }, { jp: 'ほそい めん', meaning: '가는 면발' }],
      examples: [
        { jp: 'この ほそい みちを まっすぐ いきます。', romaji: 'kono hosoi michi o massugu ikimasu.', meaning: '이 좁은 골목길을 똑바로 갑니다.' },
        { jp: 'かのじょは とても ほそいですね。', romaji: 'kanojo wa totemo hosoi desu ne.', meaning: '그녀는 매우 날씬하네요.' },
        { jp: 'ほそい ペンが すきです。', romaji: 'hosoi pen ga suki desu.', meaning: '가는 펜을 좋아합니다.' }
      ]
    },
    {
      id: 'ia_b047', category: 'i_adj', jp: 'まるい', kanji: '丸い', romaji: 'marui', meaning: '둥글다', emoji: '⭕',
      situation: ['크기·길이·두께·무게·형태'], level: 2,
      kanjiNote: '丸(둥글 환)',
      collocations: [{ jp: 'まるい テーブル', meaning: '둥근 테이블' }, { jp: 'まるい かお', meaning: '둥근 얼굴' }],
      examples: [
        { jp: 'まるい テーブルに すわりましょう。', romaji: 'marui teeburu ni suwarimashou.', meaning: '둥근 테이블에 앉읍시다.' },
        { jp: 'きょうは つきが まるいですね。', romaji: 'kyou wa tsuki ga marui desu ne.', meaning: '오늘은 달이 둥그네요.' },
        { jp: 'まるい おさらを かいました。', romaji: 'marui osara o kaimashita.', meaning: '둥근 접시를 샀습니다.' }
      ]
    },
    {
      id: 'ia_b048', category: 'i_adj', jp: 'ふかい', kanji: '深い', romaji: 'fukai', meaning: '깊다', emoji: '🌊',
      situation: ['크기·길이·두께·무게·형태'], level: 3,
      kanjiNote: '深(깊을 심)',
      collocations: [{ jp: 'ふかい うみ', meaning: '깊은 바다' }, { jp: 'あじが ふかい', meaning: '맛이 깊다' }],
      examples: [
        { jp: 'この うみは とても ふかいです。', romaji: 'kono umi wa totemo fukai desu.', meaning: '이 바다는 매우 깊습니다.' },
        { jp: 'この スープは ふかい あじが します。', romaji: 'kono suupu wa fukai aji ga shimasu.', meaning: '이 수프는 깊은 맛이 납니다.' },
        { jp: 'いみが ふかい はなしでした。', romaji: 'imi ga fukai hanashi deshita.', meaning: '의미가 깊은 이야기였습니다.' }
      ]
    },
    {
      id: 'ia_b049', category: 'i_adj', jp: 'あさい', kanji: '浅い', romaji: 'asai', meaning: '얕다', emoji: '🏖️',
      situation: ['크기·길이·두께·무게·형태'], level: 3,
      kanjiNote: '浅(얕을 천)',
      collocations: [{ jp: 'あさい かわ', meaning: '얕은 강' }, { jp: 'ねむりが あさい', meaning: '잠이 얕다' }],
      examples: [
        { jp: 'この かわは あさいので あんぜんです。', romaji: 'kono kawa wa asai node anzen desu.', meaning: '이 강은 얕아서 안전합니다.' },
        { jp: 'きのうは ねむりが あさかったです。', romaji: 'kinou wa nemuri ga asakatta desu.', meaning: '어제는 잠이 얕았습니다.' },
        { jp: 'まだ けいけんが あさいです。', romaji: 'mada keiken ga asai desu.', meaning: '아직 경험이 짧습니다.' }
      ]
    },
    // ==================== 시간·거리·속도·양·가격 ====================
    {
      id: 'ia_b050', category: 'i_adj', jp: 'はやい', kanji: '早い / 速い', romaji: 'hayai', meaning: '이르다 / 빠르다', emoji: '🚄',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '早(이를 조: 시간) / 速(빠를 속: 속도)',
      collocations: [{ jp: 'あさ はやい', meaning: '아침 일찍이다' }, { jp: 'しんかんせんは はやい', meaning: '신칸센은 빠르다' }],
      examples: [
        { jp: 'あしたは ひこうきが はやいです。', romaji: 'ashita wa hikouki ga hayai desu.', meaning: '내일은 비행기가 이릅니다.' },
        { jp: 'しんかんせんは ほんとうに 速いですね。', romaji: 'shinkansen wa hontou ni hayai desu ne.', meaning: '신칸센은 정말 빠르네요.' },
        { jp: 'でんしゃの ほうが バスより はやいです。', romaji: 'densha no hou ga basu yori hayai desu.', meaning: '전철이 버스보다 빠릅니다.' }
      ]
    },
    {
      id: 'ia_b051', category: 'i_adj', jp: 'おそい', kanji: '遅い', romaji: 'osoi', meaning: '늦다 / 느리다', emoji: '🐢',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '遅(늦을 지)',
      collocations: [{ jp: 'よる おそい', meaning: '밤늦다' }, { jp: 'おそく なる', meaning: '늦어지다' }],
      examples: [
        { jp: 'おそく なって すみません。', romaji: 'osoku natte sumimasen.', meaning: '늦어져서 죄송합니다.' },
        { jp: 'きょうは でんしゃが すこし おそいです。', romaji: 'kyou wa densha ga sukoshi osoi desu.', meaning: '오늘은 전철이 조금 느립니다.' },
        { jp: 'よる おそくまで あいて います。', romaji: 'yoru osoku made aite imasu.', meaning: '밤늦게까지 열려 있습니다.' }
      ]
    },
    {
      id: 'ia_b052', category: 'i_adj', jp: 'とおい', kanji: '遠い', romaji: 'tooi', meaning: '멀다', emoji: '🔭',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '遠(멀 원)',
      collocations: [{ jp: 'えきから とおい', meaning: '역에서 멀다' }, { jp: 'とおい くに', meaning: '먼 나라' }],
      examples: [
        { jp: 'ホテルは えきから すこし とおいです。', romaji: 'hoteru wa eki kara sukoshi tooi desu.', meaning: '호텔은 역에서 조금 멉니다.' },
        { jp: 'くうこうまで とおいですか。', romaji: 'kuukou made tooi desu ka.', meaning: '공항까지 먼가요?' },
        { jp: 'あるくには とおいので バスに のります。', romaji: 'aruku ni wa tooi node basu ni norimasu.', meaning: '걸어가기에는 멀어서 버스를 탑니다.' }
      ]
    },
    {
      id: 'ia_b053', category: 'i_adj', jp: 'ちかい', kanji: '近い', romaji: 'chikai', meaning: '가깝다', emoji: '📍',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '近(가까울 근)',
      collocations: [{ jp: 'えきから ちかい', meaning: '역에서 가깝다' }, { jp: 'ちかい みち', meaning: '가까운 길' }],
      examples: [
        { jp: 'この ホテルは えきから ちかいです。', romaji: 'kono hoteru wa eki kara chikai desu.', meaning: '이 호텔은 역에서 가깝습니다.' },
        { jp: 'ここから ちかい コンビニは どこですか。', romaji: 'koko kara chikai konbini wa doko desu ka.', meaning: '여기서 가까운 편의점은 어디인가요?' },
        { jp: 'かんこくと にほんは ちかいです。', romaji: 'kankoku to nihon wa chikai desu.', meaning: '한국과 일본은 가깝습니다.' }
      ]
    },
    {
      id: 'ia_b054', category: 'i_adj', jp: 'おおい', kanji: '多い', romaji: 'ooi', meaning: '많다', emoji: '👨‍👩‍👧‍👦',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '多(많을 다) — 명사 앞에서는 おおくの 형태로 씀',
      collocations: [{ jp: 'ひとが おおい', meaning: '사람이 많다' }, { jp: 'にもつが おおい', meaning: '짐이 많다' }],
      examples: [
        { jp: 'あさの えきは ひとが おおいです。', romaji: 'asa no eki wa hito ga ooi desu.', meaning: '아침 역은 사람이 많습니다.' },
        { jp: 'しゅくたいが おおくて たいへんです。', romaji: 'shukudai ga ookute taihen desu.', meaning: '숙제가 많아서 힘듭니다.' },
        { jp: 'にもつが おおいので タクシーで いきます。', romaji: 'nimotsu ga ooi node takushii de ikimasu.', meaning: '짐이 많아서 택시로 갑니다.' }
      ]
    },
    {
      id: 'ia_b055', category: 'i_adj', jp: 'すくない', kanji: '少ない', romaji: 'sukunai', meaning: '적다', emoji: '🤏',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '少(적을 소)',
      collocations: [{ jp: 'ひとが すくない', meaning: '사람이 적다' }, { jp: 'じかんが すくない', meaning: '시간이 적다' }],
      examples: [
        { jp: 'この じかんは ひとが すくないです。', romaji: 'kono jikan wa hito ga sukunai desu.', meaning: '이 시간에는 사람이 적습니다.' },
        { jp: 'やすみの ひが すくないです。', romaji: 'yasumi no hi ga sukunai desu.', meaning: '쉬는 날이 적습니다.' },
        { jp: 'りょうが すこし すくないですね。', romaji: 'ryou ga sukoshi sukunai desu ne.', meaning: '양이 조금 적네요.' }
      ]
    },
    {
      id: 'ia_b056', category: 'i_adj', jp: 'やすい', kanji: '安い', romaji: 'yasui', meaning: '싸다 / 저렴하다', emoji: '🏷️',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '安(편안 안/쌀 안)',
      collocations: [{ jp: 'ねだんが やすい', meaning: '가격이 싸다' }, { jp: 'やすくて おいしい', meaning: '싸고 맛있다' }],
      examples: [
        { jp: 'この おみせは やすくて おいしいです。', romaji: 'kono omise wa yasukute oishii desu.', meaning: '이 가게는 싸고 맛있습니다.' },
        { jp: 'スーパーの ほうが やすいです。', romaji: 'suupaa no hou ga yasui desu.', meaning: '슈퍼 쪽이 쌉니다.' },
        { jp: 'もっと やすい ものは ありますか。', romaji: 'motto yasui mono wa arimasu ka.', meaning: '더 저렴한 것은 있나요?' }
      ]
    },
    {
      id: 'ia_b057', category: 'i_adj', jp: 'あたらしい', kanji: '新しい', romaji: 'atarashii', meaning: '새롭다', emoji: '✨',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '新(새 신)',
      collocations: [{ jp: 'あたらしい ともだち', meaning: '새 친구' }, { jp: 'あたらしい くつ', meaning: '새 신발' }],
      examples: [
        { jp: 'あたらしい スマホを かいました。', romaji: 'atarashii sumaho o kaimashita.', meaning: '새 스마트폰을 샀습니다.' },
        { jp: 'えきの まえに あたらしい カフェが できました。', romaji: 'eki no mae ni atarashii kafe ga dekimashita.', meaning: '역 앞에 새 카페가 생겼습니다.' },
        { jp: 'あたらしい ともだちが できました。', romaji: 'atarashii tomodachi ga dekimashita.', meaning: '새 친구가 생겼습니다.' }
      ]
    },
    {
      id: 'ia_b058', category: 'i_adj', jp: 'ふるい', kanji: '古い', romaji: 'furui', meaning: '오래되다 / 낡다', emoji: '🏛️',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '古(옛 고) — 사람 나이에는 쓰지 않음',
      collocations: [{ jp: 'ふるい おてら', meaning: '오래된 절' }, { jp: 'ふるい しゃしん', meaning: '오래된 사진' }],
      examples: [
        { jp: 'きょうとには ふるい おてらが おおいです。', romaji: 'kyouto ni wa furui otera ga ooi desu.', meaning: '교토에는 오래된 절이 많습니다.' },
        { jp: 'この たてものは とても ふるいです。', romaji: 'kono tatemono wa totemo furui desu.', meaning: '이 건물은 매우 오래되었습니다.' },
        { jp: 'ふるい しゃしんを みて います。', romaji: 'furui shashin o mite imasu.', meaning: '오래된 사진을 보고 있습니다.' }
      ]
    },
    {
      id: 'ia_b059', category: 'i_adj', jp: 'わかい', kanji: '若い', romaji: 'wakai', meaning: '젊다 / 어리다', emoji: '🧑',
      situation: ['시간·거리·속도·양·가격', '성격·외모·평가'], level: 2,
      kanjiNote: '若(젊을 약)',
      collocations: [{ jp: 'わかい ひと', meaning: '젊은 사람' }, { jp: 'わかく みえる', meaning: '젊어 보이다' }],
      examples: [
        { jp: 'とても わかく みえますね。', romaji: 'totemo wakaku miemasu ne.', meaning: '매우 젊어 보이시네요.' },
        { jp: 'わかい ひとに にんきが あります。', romaji: 'wakai hito ni ninki ga arimasu.', meaning: '젊은 사람들에게 인기가 있습니다.' },
        { jp: 'わかい うちに りょこうしたいです。', romaji: 'wakai uchi ni ryokou shitai desu.', meaning: '젊을 때 여행하고 싶습니다.' }
      ]
    },
    {
      id: 'ia_b060', category: 'i_adj', jp: 'いそがしい', kanji: '忙しい', romaji: 'isogashii', meaning: '바쁘다', emoji: '🏃',
      situation: ['시간·거리·속도·양·가격'], level: 1,
      kanjiNote: '忙(바쁠 망)',
      collocations: [{ jp: 'しごとが いそがしい', meaning: '일이 바쁘다' }, { jp: 'いそがしい まいにち', meaning: '바쁜 매일' }],
      examples: [
        { jp: 'さいきん しごとが いそがしいです。', romaji: 'saikin shigoto ga isogashii desu.', meaning: '요즘 일이 바쁩니다.' },
        { jp: 'おいそがしい ところ ありがとうございます。', romaji: 'oisogashii tokoro arigatou gozaimasu.', meaning: '바쁘신 와중에 감사합니다.' },
        { jp: 'あしたは あまり いそがしくないです。', romaji: 'ashita wa amari isogashikunai desu.', meaning: '내일은 별로 바쁘지 않습니다.' }
      ]
    },
    // ==================== 감정·기분 ====================
    {
      id: 'ia_b061', category: 'i_adj', jp: 'うれしい', kanji: '嬉しい', romaji: 'ureshii', meaning: '기쁘다', emoji: '😄',
      situation: ['감정·기분'], level: 1,
      kanjiNote: '嬉(기쁠 희)',
      collocations: [{ jp: 'とても うれしい', meaning: '매우 기쁘다' }, { jp: 'あえて うれしい', meaning: '만나서 기쁘다' }],
      examples: [
        { jp: 'おあいできて うれしいです。', romaji: 'oaidekite ureshii desu.', meaning: '만나 뵙게 되어 기쁩니다.' },
        { jp: 'プレゼントを もらって うれしかったです。', romaji: 'purezento o moratte ureshikatta desu.', meaning: '선물을 받아서 기뻤습니다.' },
        { jp: 'そう いって もらえると うれしいです。', romaji: 'sou itte moraeru to ureshii desu.', meaning: '그렇게 말해 주시니 기쁩니다.' }
      ]
    },
    {
      id: 'ia_b062', category: 'i_adj', jp: 'たのしい', kanji: '楽しい', romaji: 'tanoshii', meaning: '즐겁다', emoji: '🥳',
      situation: ['감정·기분'], level: 1,
      kanjiNote: '楽(즐길 락)',
      collocations: [{ jp: 'たのしい じかん', meaning: '즐거운 시간' }, { jp: 'たのしい りょこう', meaning: '즐거운 여행' }],
      examples: [
        { jp: 'きょうは とても たのしかったです。', romaji: 'kyou wa totemo tanoshikatta desu.', meaning: '오늘은 매우 즐거웠습니다.' },
        { jp: 'ともだちと はなすのは たのしいです。', romaji: 'tomodachi to hanasu no wa tanoshii desu.', meaning: '친구와 이야기하는 것은 즐겁습니다.' },
        { jp: 'たのしい やすみに なりました。', romaji: 'tanoshii yasumi ni narimashita.', meaning: '즐거운 휴일이 되었습니다.' }
      ]
    },
    {
      id: 'ia_b063', category: 'i_adj', jp: 'かなしい', kanji: '悲しい', romaji: 'kanashii', meaning: '슬프다', emoji: '😢',
      situation: ['감정·기분'], level: 1,
      kanjiNote: '悲(슬플 비)',
      collocations: [{ jp: 'かなしい えいが', meaning: '슬픈 영화' }, { jp: 'かなしい きもち', meaning: '슬픈 마음' }],
      examples: [
        { jp: 'その えいがは とても かなしかったです。', romaji: 'sono eiga wa totemo kanashikatta desu.', meaning: '그 영화는 매우 슬펐습니다.' },
        { jp: 'わかれるのは かなしいです。', romaji: 'wakareru no wa kanashii desu.', meaning: '헤어지는 것은 슬픕니다.' },
        { jp: 'かなしい かおを しないで ください。', romaji: 'kanashii kao o shinaide kudasai.', meaning: '슬픈 표정 짓지 마세요.' }
      ]
    },
    {
      id: 'ia_b064', category: 'i_adj', jp: 'さびしい', kanji: '寂しい', romaji: 'sabishii', meaning: '외롭다 / 쓸쓸하다', emoji: '🍂',
      situation: ['감정·기분'], level: 2,
      kanjiNote: '寂(고요할 적) — さみしい라고도 읽음',
      collocations: [{ jp: 'ひとりだと さびしい', meaning: '혼자라 외롭다' }, { jp: 'さびしく なる', meaning: '쓸쓸해지다' }],
      examples: [
        { jp: 'ひとりは すこし さびしいです。', romaji: 'hitori wa sukoshi sabishii desu.', meaning: '혼자는 조금 외롭습니다.' },
        { jp: 'かえる ときは いつも さびしいです。', romaji: 'kaeru toki wa itsumo sabishii desu.', meaning: '돌아갈 때는 언제나 아쉽고 쓸쓸합니다.' },
        { jp: 'さびしく なったら でんわして ください。', romaji: 'sabishiku nattara denwa shite kudasai.', meaning: '외로워지면 전화해 주세요.' }
      ]
    },
    {
      id: 'ia_b065', category: 'i_adj', jp: 'こわい', kanji: '怖い', romaji: 'kowai', meaning: '무섭다', emoji: '😱',
      situation: ['감정·기분'], level: 2,
      kanjiNote: '怖(두려워할 포)',
      collocations: [{ jp: 'こわい えいが', meaning: '무서운 영화' }, { jp: 'ひこうきが こわい', meaning: '비행기가 무섭다' }],
      examples: [
        { jp: 'こわい えいがは にがてです。', romaji: 'kowai eiga wa nigate desu.', meaning: '무서운 영화는 못 봅니다.' },
        { jp: 'ひこうきが ゆれて こわかったです。', romaji: 'hikouki ga yurete kowakatta desu.', meaning: '비행기가 흔들려서 무서웠습니다.' },
        { jp: 'よるの みちは すこし こわいです。', romaji: 'yoru no michi wa sukoshi kowai desu.', meaning: '밤길은 조금 무섭습니다.' }
      ]
    },
    {
      id: 'ia_b066', category: 'i_adj', jp: 'はずかしい', kanji: '恥ずかしい', romaji: 'hazukashii', meaning: '부끄럽다', emoji: '😳',
      situation: ['감정·기분'], level: 3,
      kanjiNote: '恥(부끄러울 치)',
      collocations: [{ jp: 'とても はずかしい', meaning: '매우 부끄럽다' }, { jp: 'はずかしい けいけん', meaning: '창피한 경험' }],
      examples: [
        { jp: 'ひとまえで はなすのは はずかしいです。', romaji: 'hitomae de hanasu no wa hazukashii desu.', meaning: '사람들 앞에서 말하는 것은 부끄럽습니다.' },
        { jp: 'まちがえて しまって はずかしかったです。', romaji: 'machigaete shimatte hazukashikatta desu.', meaning: '틀려 버려서 창피했습니다.' },
        { jp: 'はずかしがらずに はなして ください。', romaji: 'hazukashigarazu ni hanashite kudasai.', meaning: '부끄러워하지 말고 말해 주세요.' }
      ]
    },
    {
      id: 'ia_b067', category: 'i_adj', jp: 'くやしい', kanji: '悔しい', romaji: 'kuyashii', meaning: '분하다 / 억울하다', emoji: '😣',
      situation: ['감정·기분'], level: 4,
      kanjiNote: '悔(뉘우칠 회)',
      collocations: [{ jp: 'くやしい おもい', meaning: '분한 마음' }, { jp: 'ほんとうに くやしい', meaning: '정말 분하다' }],
      examples: [
        { jp: 'まけて しまって とても くやしいです。', romaji: 'makete shimatte totemo kuyashii desu.', meaning: '져 버려서 매우 분합니다.' },
        { jp: 'あと すこしだったので くやしいです。', romaji: 'ato sukoshi datta node kuyashii desu.', meaning: '조금 모자랐어서 아쉽고 분합니다.' },
        { jp: 'くやしい けいけんを つぎに いかします。', romaji: 'kuyashii keiken o tsugi ni ikashimasu.', meaning: '분한 경험을 다음에 살리겠습니다.' }
      ]
    },
    {
      id: 'ia_b068', category: 'i_adj', jp: 'うらやましい', kanji: '羨ましい', romaji: 'urayamashii', meaning: '부럽다', emoji: '🥹',
      situation: ['감정·기분'], level: 4,
      kanjiNote: '羨(부러워할 선)',
      collocations: [{ jp: 'ほんとうに うらやましい', meaning: '정말 부럽다' }, { jp: 'うらやましく おもう', meaning: '부럽게 여기다' }],
      examples: [
        { jp: 'にほんに すんで いて うらやましいです。', romaji: 'nihon ni sunde ite urayamashii desu.', meaning: '일본에 살고 있어서 부럽습니다.' },
        { jp: 'じょうずに はなせて うらやましいですね。', romaji: 'jouzu ni hanasete urayamashii desu ne.', meaning: '유창하게 말할 수 있어서 부럽네요.' },
        { jp: 'いつも げんきで うらやましいです。', romaji: 'itsumo genki de urayamashii desu.', meaning: '언제나 건강해서 부럽습니다.' }
      ]
    },
    {
      id: 'ia_b069', category: 'i_adj', jp: 'なつかしい', kanji: '懐かしい', romaji: 'natsukashii', meaning: '그립다 / 정겹다', emoji: '🎞️',
      situation: ['감정·기분'], level: 4,
      kanjiNote: '懐(품을 회)',
      collocations: [{ jp: 'なつかしい うた', meaning: '그리운 노래' }, { jp: 'なつかしい ばしょ', meaning: '그리운 장소' }],
      examples: [
        { jp: 'この うたは とても なつかしいです。', romaji: 'kono uta wa totemo natsukashii desu.', meaning: '이 노래는 매우 그립습니다.' },
        { jp: 'ひさしぶりに きて なつかしいです。', romaji: 'hisashiburi ni kite natsukashii desu.', meaning: '오랜만에 와서 반갑고 그립습니다.' },
        { jp: 'なつかしい ともだちに あいました。', romaji: 'natsukashii tomodachi ni aimashita.', meaning: '그리운 친구를 만났습니다.' }
      ]
    },
    {
      id: 'ia_b070', category: 'i_adj', jp: 'ほしい', kanji: '欲しい', romaji: 'hoshii', meaning: '갖고 싶다 / 원하다', emoji: '🤩',
      situation: ['감정·기분'], level: 1,
      kanjiNote: '欲(하고자 할 욕) — 대상 앞에 조사 が 사용',
      collocations: [{ jp: 'おみやげが ほしい', meaning: '기념품을 갖고 싶다' }, { jp: 'じかんが ほしい', meaning: '시간이 필요하다' }],
      examples: [
        { jp: 'あたらしい とけいが ほしいです。', romaji: 'atarashii tokei ga hoshii desu.', meaning: '새 시계를 갖고 싶습니다.' },
        { jp: 'いま いちばん ほしい ものは なんですか。', romaji: 'ima ichiban hoshii mono wa nan desu ka.', meaning: '지금 가장 갖고 싶은 것은 무엇인가요?' },
        { jp: 'やすむ じかんが ほしいです。', romaji: 'yasumu jikan ga hoshii desu.', meaning: '쉴 시간이 필요합니다.' }
      ]
    },
    {
      id: 'ia_b071', category: 'i_adj', jp: 'つらい', kanji: '辛い', romaji: 'tsurai', meaning: '괴롭다 / 힘들다', emoji: '😫',
      situation: ['감정·기분'], level: 3,
      kanjiNote: '辛(매울 신) — 맛일 때는 からい로 읽음',
      collocations: [{ jp: 'つらい けいけん', meaning: '힘든 경험' }, { jp: 'とても つらい', meaning: '매우 괴롭다' }],
      examples: [
        { jp: 'さいきん しごとが すこし つらいです。', romaji: 'saikin shigoto ga sukoshi tsurai desu.', meaning: '요즘 일이 조금 힘듭니다.' },
        { jp: 'つらい ときは むりを しないで ください。', romaji: 'tsurai toki wa muri o shinaide kudasai.', meaning: '힘들 때는 무리하지 마세요.' },
        { jp: 'かぜを ひいて つらいです。', romaji: 'kaze o hiite tsurai desu.', meaning: '감기에 걸려서 괴롭습니다.' }
      ]
    },
    {
      id: 'ia_b072', category: 'i_adj', jp: 'くるしい', kanji: '苦しい', romaji: 'kurushii', meaning: '괴롭다 / 숨차다', emoji: '😮‍💨',
      situation: ['감정·기분', '신체·감각·성질'], level: 3,
      kanjiNote: '苦(쓸 고) — 숨이 막히거나 상황이 괴로울 때',
      collocations: [{ jp: 'いきが くるしい', meaning: '숨이 차다' }, { jp: 'せいかつが くるしい', meaning: '생활이 어렵다' }],
      examples: [
        { jp: 'はしりすぎて いきが くるしいです。', romaji: 'hashirisugite iki ga kurushii desu.', meaning: '너무 뛰어서 숨이 찹니다.' },
        { jp: 'おなかが いっぱいで くるしいです。', romaji: 'onaka ga ippai de kurushii desu.', meaning: '배가 너무 불러서 괴롭습니다.' },
        { jp: 'くるしい じょうきょうが つづいています。', romaji: 'kurushii joukyou ga tsuzuite imasu.', meaning: '괴로운 상황이 계속되고 있습니다.' }
      ]
    },
    {
      id: 'ia_b073', category: 'i_adj', jp: 'にくい', kanji: '憎い', romaji: 'nikui', meaning: '밉다', emoji: '😠',
      situation: ['감정·기분'], level: 4,
      kanjiNote: '憎(미워할 증)',
      collocations: [{ jp: 'にくい あいて', meaning: '미운 상대' }, { jp: 'にくめない', meaning: '미워할 수 없다' }],
      examples: [
        { jp: 'うそを つく ひとが にくいです。', romaji: 'uso o tsuku hito ga nikui desu.', meaning: '거짓말하는 사람이 밉습니다.' },
        { jp: 'かれの ことは にくく おもって いません。', romaji: 'kare no koto wa nikuku omotte imasen.', meaning: '그를 밉게 생각하고 있지 않습니다.' },
        { jp: 'なんだか にくい えんしゅつですね。', romaji: 'nandaka nikui enshutsu desu ne.', meaning: '어쩐지 얄미울 정도로 멋진 연출이네요.' }
      ]
    },
    {
      id: 'ia_b074', category: 'i_adj', jp: 'おかしい', kanji: '可笑しい', romaji: 'okashii', meaning: '우습다 / 이상하다', emoji: '🤪',
      situation: ['감정·기분', '성격·외모·평가'], level: 3,
      kanjiNote: '可(옳을 가) + 笑(웃음 소) — 보통 히라가나 표기',
      collocations: [{ jp: 'おかしい はなし', meaning: '우스운 이야기' }, { jp: 'なんだか おかしい', meaning: '왠지 이상하다' }],
      examples: [
        { jp: 'この きかい、ちょっと おかしいです。', romaji: 'kono kikai, chotto okashii desu.', meaning: '이 기계, 조금 이상합니다.' },
        { jp: 'かれの じょうだんは おかしいですね。', romaji: 'kare no joudan wa okashii desu ne.', meaning: '그의 농담은 웃기네요.' },
        { jp: 'おなかの ちょうしが おかしいです。', romaji: 'onaka no choushi ga okashii desu.', meaning: '배 상태가 이상합니다.' }
      ]
    },
    // ==================== 성격·외모·평가 ====================
    {
      id: 'ia_b075', category: 'i_adj', jp: 'いい / よい', kanji: '良い', romaji: 'ii / yoi', meaning: '좋다', emoji: '👍',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '良(어질 량) — 활용 시 よくない, よかった로 변함',
      collocations: [{ jp: 'いい てんき', meaning: '좋은 날씨' }, { jp: 'ちょうど いい', meaning: '딱 좋다' }],
      examples: [
        { jp: 'きょうは いい てんきですね。', romaji: 'kyou wa ii tenki desu ne.', meaning: '오늘은 좋은 날씨네요.' },
        { jp: 'この サイズが ちょうど いいです。', romaji: 'kono saizu ga choudo ii desu.', meaning: '이 사이즈가 딱 좋습니다.' },
        { jp: 'きのうの えいがは よかったです。', romaji: 'kinou no eiga wa yokatta desu.', meaning: '어제 영화는 좋았습니다.' }
      ]
    },
    {
      id: 'ia_b076', category: 'i_adj', jp: 'わるい', kanji: '悪い', romaji: 'warui', meaning: '나쁘다', emoji: '👎',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '悪(악할 악) — 컨디션·날씨·사과에도 사용',
      collocations: [{ jp: 'てんきが わるい', meaning: '날씨가 나쁘다' }, { jp: 'きぶんが わるい', meaning: '기분이 나쁘다' }],
      examples: [
        { jp: 'きょうは てんきが わるいです。', romaji: 'kyou wa tenki ga warui desu.', meaning: '오늘은 날씨가 안 좋습니다.' },
        { jp: 'おくれて わるいですね。', romaji: 'okurete warui desu ne.', meaning: '늦어서 미안해요.' },
        { jp: 'たいちょうが わるいので かえります。', romaji: 'taichou ga warui node kaerimasu.', meaning: '몸 상태가 안 좋아서 돌아갑니다.' }
      ]
    },
    {
      id: 'ia_b077', category: 'i_adj', jp: 'やさしい', kanji: '優しい / 易しい', romaji: 'yasashii', meaning: '상냥하다 / 쉽다', emoji: '🥰',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '優(상냥하다) / 易(쉽다) — 한자에 따라 의미 구분',
      collocations: [{ jp: 'やさしい ひと', meaning: '상냥한 사람' }, { jp: 'やさしい もんだい', meaning: '쉬운 문제' }],
      examples: [
        { jp: 'にほんの ひとは みんな やさしいです。', romaji: 'nihon no hito wa minna yasashii desu.', meaning: '일본 사람들은 모두 상냥합니다.' },
        { jp: 'やさしい にほんごで はなして ください。', romaji: 'yasashii nihongo de hanashite kudasai.', meaning: '쉬운 일본어로 말해 주세요.' },
        { jp: 'テストは とても やさしかったです。', romaji: 'tesuto wa totemo yasashikatta desu.', meaning: '시험은 매우 쉬웠습니다.' }
      ]
    },
    {
      id: 'ia_b078', category: 'i_adj', jp: 'きびしい', kanji: '厳しい', romaji: 'kibishii', meaning: '엄격하다 / 혹독하다', emoji: '📏',
      situation: ['성격·외모·평가'], level: 3,
      kanjiNote: '厳(엄할 엄)',
      collocations: [{ jp: 'ルールが きびしい', meaning: '규칙이 엄격하다' }, { jp: 'じかんが きびしい', meaning: '시간이 빠듯하다' }],
      examples: [
        { jp: 'この がっこうは ルールが きびしいです。', romaji: 'kono gakkou wa ruuru ga kibishii desu.', meaning: '이 학교는 규칙이 엄격합니다.' },
        { jp: 'きょうは さむさが きびしいです。', romaji: 'kyou wa samusa ga kibishii desu.', meaning: '오늘은 추위가 혹독합니다.' },
        { jp: 'チェックが とても きびしいです。', romaji: 'chekku ga totemo kibishii desu.', meaning: '검사가 매우 엄격합니다.' }
      ]
    },
    {
      id: 'ia_b079', category: 'i_adj', jp: 'かわいい', kanji: '可愛い', romaji: 'kawaii', meaning: '귀엽다', emoji: '🧸',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '可(옳을 가) + 愛(사랑 애) — 보통 히라가나 표기',
      collocations: [{ jp: 'かわいい いぬ', meaning: '귀여운 강아지' }, { jp: 'すごく かわいい', meaning: '엄청 귀엽다' }],
      examples: [
        { jp: 'この キーホルダー、かわいいですね。', romaji: 'kono kiihorudaa, kawaii desu ne.', meaning: '이 열쇠고리, 귀엽네요.' },
        { jp: 'あの こは とても かわいいです。', romaji: 'ano ko wa totemo kawaii desu.', meaning: '저 아이는 매우 귀엽습니다.' },
        { jp: 'かわいい カフェに いきました。', romaji: 'kawaii kafe ni ikimashita.', meaning: '귀여운 카페에 갔습니다.' }
      ]
    },
    {
      id: 'ia_b080', category: 'i_adj', jp: 'うつくしい', kanji: '美しい', romaji: 'utsukushii', meaning: '아름답다', emoji: '🌸',
      situation: ['성격·외모·평가'], level: 2,
      kanjiNote: '美(아름다울 미) — きれい보다 격식 있는 표현',
      collocations: [{ jp: 'うつくしい けしき', meaning: '아름다운 경치' }, { jp: 'うつくしい はな', meaning: '아름다운 꽃' }],
      examples: [
        { jp: 'ふじさんは とても うつくしいです。', romaji: 'fujisan wa totemo utsukushii desu.', meaning: '후지산은 매우 아름답습니다.' },
        { jp: 'さくらの きせつは うつくしいですね。', romaji: 'sakura no kisetsu wa utsukushii desu ne.', meaning: '벚꽃 계절은 아름답네요.' },
        { jp: 'うつくしい おんがくを ききます。', romaji: 'utsukushii ongaku o kikimasu.', meaning: '아름다운 음악을 듣습니다.' }
      ]
    },
    {
      id: 'ia_b081', category: 'i_adj', jp: 'かっこいい', kanji: '格好いい', romaji: 'kakkoii', meaning: '멋있다', emoji: '😎',
      situation: ['성격·외모·평가'], level: 2,
      kanjiNote: '格(격식 격) + 好(좋을 호) — 활용 시 かっこよくない',
      collocations: [{ jp: 'かっこいい ひと', meaning: '멋있는 사람' }, { jp: 'かっこいい ふく', meaning: '멋진 옷' }],
      examples: [
        { jp: 'その ジャケット、かっこいいですね。', romaji: 'sono jaketto, kakkoii desu ne.', meaning: '그 재킷, 멋지네요.' },
        { jp: 'かれは せが たかくて かっこいいです。', romaji: 'kare wa se ga takakute kakkoii desu.', meaning: '그는 키가 크고 멋집니다.' },
        { jp: 'にほんごが はなせて かっこいいです。', romaji: 'nihongo ga hanasete kakkoii desu.', meaning: '일본어를 할 수 있어서 멋집니다.' }
      ]
    },
    {
      id: 'ia_b082', category: 'i_adj', jp: 'すごい', kanji: '凄い', romaji: 'sugoi', meaning: '대단하다 / 굉장하다', emoji: '😲',
      situation: ['성격·외모·평가'], level: 2,
      kanjiNote: '凄(굉장할 처) — 구어체에서 자주 사용',
      collocations: [{ jp: 'すごい ひと', meaning: '대단한 사람' }, { jp: 'すごい ぎょうれつ', meaning: '엄청난 대기 줄' }],
      examples: [
        { jp: 'にほんごが ぺらぺらで すごいですね。', romaji: 'nihongo ga perapera de sugoi desu ne.', meaning: '일본어가 유창해서 대단하시네요.' },
        { jp: 'きのうは あめが すごかったです。', romaji: 'kinou wa ame ga sugokatta desu.', meaning: '어제는 비가 엄청났습니다.' },
        { jp: 'えきの まえが すごい ひとです。', romaji: 'eki no mae ga sugoi hito desu.', meaning: '역 앞이 엄청난 인파입니다.' }
      ]
    },
    {
      id: 'ia_b083', category: 'i_adj', jp: 'すばらしい', kanji: '素晴らしい', romaji: 'subarashii', meaning: '훌륭하다 / 근사하다', emoji: '🌟',
      situation: ['성격·외모·평가'], level: 3,
      kanjiNote: '素(본디 소) + 晴(갤 청)',
      collocations: [{ jp: 'すばらしい けしき', meaning: '근사한 경치' }, { jp: 'すばらしい アイデア', meaning: '훌륭한 아이디어' }],
      examples: [
        { jp: 'すばらしい アイデアですね。', romaji: 'subarashii aidea desu ne.', meaning: '훌륭한 아이디어네요.' },
        { jp: 'りょうりも サービスも すばらしいです。', romaji: 'ryouri mo saabisu mo subarashii desu.', meaning: '요리도 서비스도 훌륭합니다.' },
        { jp: 'すばらしい けいけんが できました。', romaji: 'subarashii keiken ga dekimashita.', meaning: '훌륭한 경험을 할 수 있었습니다.' }
      ]
    },
    {
      id: 'ia_b084', category: 'i_adj', jp: 'おもしろい', kanji: '面白い', romaji: 'omoshiroi', meaning: '재미있다 / 흥미롭다', emoji: '🤣',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '面(낯 면) + 白(흰 백)',
      collocations: [{ jp: 'おもしろい はなし', meaning: '재미있는 이야기' }, { jp: 'おもしろい えいが', meaning: '재미있는 영화' }],
      examples: [
        { jp: 'その はなしは おもしろいですね。', romaji: 'sono hanashi wa omoshiroi desu ne.', meaning: '그 이야기는 재미있네요.' },
        { jp: 'おもしろい ほんを よんでいます。', romaji: 'omoshiroi hon o yonde imasu.', meaning: '재미있는 책을 읽고 있습니다.' },
        { jp: 'かれは おもしろい ひとです。', romaji: 'kare wa omoshiroi hito desu.', meaning: '그는 재미있는 사람입니다.' }
      ]
    },
    {
      id: 'ia_b085', category: 'i_adj', jp: 'つまらない', kanji: '詰まらない', romaji: 'tsumaranai', meaning: '시시하다 / 재미없다', emoji: '😑',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '詰(막힐 힐) — 보통 히라가나 표기',
      collocations: [{ jp: 'つまらない えいが', meaning: '재미없는 영화' }, { jp: 'つまらない ものですが', meaning: '변변찮은 것입니다만' }],
      examples: [
        { jp: 'この ばんぐみは つまらないです。', romaji: 'kono bangumi wa tsumaranai desu.', meaning: '이 프로그램은 재미없습니다.' },
        { jp: 'つまらない ものですが、どうぞ。', romaji: 'tsumaranai mono desu ga, douzo.', meaning: '변변찮은 것이지만 받으세요.' },
        { jp: 'ひとりは すこし つまらないですね。', romaji: 'hitori wa sukoshi tsumaranai desu ne.', meaning: '혼자는 조금 심심하네요.' }
      ]
    },
    {
      id: 'ia_b086', category: 'i_adj', jp: 'むずかしい', kanji: '難しい', romaji: 'muzukashii', meaning: '어렵다', emoji: '🤯',
      situation: ['성격·외모·평가'], level: 1,
      kanjiNote: '難(어려울 난)',
      collocations: [{ jp: 'かんじが むずかしい', meaning: '한자가 어렵다' }, { jp: 'むずかしい もんだい', meaning: '어려운 문제' }],
      examples: [
        { jp: 'にほんごの かんじは むずかしいです。', romaji: 'nihongo no kanji wa muzukashii desu.', meaning: '일본어 한자는 어렵습니다.' },
        { jp: 'これは そんなに むずかしくないです。', romaji: 'kore wa sonna ni muzukashikunai desu.', meaning: '이것은 그렇게 어렵지 않습니다.' },
        { jp: 'のりかえが すこし むずかしかったです。', romaji: 'norikae ga sukoshi muzukashikatta desu.', meaning: '환승이 조금 어려웠습니다.' }
      ]
    },
    {
      id: 'ia_b087', category: 'i_adj', jp: 'ただしい', kanji: '正しい', romaji: 'tadashii', meaning: '올바르다 / 맞다', emoji: '✅',
      situation: ['성격·외모·평가'], level: 2,
      kanjiNote: '正(바를 정)',
      collocations: [{ jp: 'ただしい こたえ', meaning: '올바른 답' }, { jp: 'ただしい みち', meaning: '올바른 길' }],
      examples: [
        { jp: 'この みちで ただしいですか。', romaji: 'kono michi de tadashii desu ka.', meaning: '이 길이 맞나요?' },
        { jp: 'ただしい こたえを えらんで ください。', romaji: 'tadashii kotae o erande kudasai.', meaning: '올바른 답을 골라 주세요.' },
        { jp: 'ただしい じょうほうを しりたいです。', romaji: 'tadashii jouhou o shiritai desu.', meaning: '정확한 정보를 알고 싶습니다.' }
      ]
    },
    {
      id: 'ia_b088', category: 'i_adj', jp: 'あぶない', kanji: '危ない', romaji: 'abunai', meaning: '위험하다', emoji: '⚠️',
      situation: ['성격·외모·평가'], level: 2,
      kanjiNote: '危(위태할 위)',
      collocations: [{ jp: 'あぶない ばしょ', meaning: '위험한 장소' }, { jp: 'あぶないですから', meaning: '위험하니까' }],
      examples: [
        { jp: 'あぶないですから さがって ください。', romaji: 'abunai desu kara sagatte kudasai.', meaning: '위험하니까 물러나 주세요.' },
        { jp: 'よる ひとりで あるくのは あぶないです。', romaji: 'yoru hitori de aruku no wa abunai desu.', meaning: '밤에 혼자 걷는 것은 위험합니다.' },
        { jp: 'あるきスマホは あぶないですよ。', romaji: 'arukisumaho wa abunai desu yo.', meaning: '걸으면서 스마트폰을 보는 것은 위험해요.' }
      ]
    },
    // ==================== 신체·감각·성질 ====================
    {
      id: 'ia_b089', category: 'i_adj', jp: 'いたい', kanji: '痛い', romaji: 'itai', meaning: '아프다', emoji: '🤕',
      situation: ['신체·감각·성질'], level: 1,
      kanjiNote: '痛(아플 통) — 신체 부위 + が いたい',
      collocations: [{ jp: 'あたまが いたい', meaning: '머리가 아프다' }, { jp: 'あしが いたい', meaning: '다리가 아프다' }],
      examples: [
        { jp: 'たくさん あるいて あしが いたいです。', romaji: 'takusan aruite ashi ga itai desu.', meaning: '많이 걸어서 다리가 아픕니다.' },
        { jp: 'あたまが いたいので やすみます。', romaji: 'atama ga itai node yasumimasu.', meaning: '머리가 아파서 쉽니다.' },
        { jp: 'のどが いたいですね。', romaji: 'nodo ga itai desu ne.', meaning: '목이 아프네요.' }
      ]
    },
    {
      id: 'ia_b090', category: 'i_adj', jp: 'かゆい', kanji: '痒い', romaji: 'kayui', meaning: '가렵다', emoji: '🦟',
      situation: ['신체·감각·성질'], level: 3,
      kanjiNote: '痒(가려울 양)',
      collocations: [{ jp: 'てが かゆい', meaning: '손이 가렵다' }, { jp: 'めが かゆい', meaning: '눈이 가렵다' }],
      examples: [
        { jp: 'かに さされて かゆいです。', romaji: 'ka ni sasarete kayui desu.', meaning: '모기에 물려서 가렵습니다.' },
        { jp: 'かふんしょうで めが かゆいです。', romaji: 'kafunshou de me ga kayui desu.', meaning: '꽃가루 알레르기로 눈이 가렵습니다.' },
        { jp: 'かゆい ところに てが とどきます。', romaji: 'kayui tokoro ni te ga todokimasu.', meaning: '가려운 곳을 잘 긁어 줍니다.' }
      ]
    },
    {
      id: 'ia_b091', category: 'i_adj', jp: 'ねむい', kanji: '眠い', romaji: 'nemui', meaning: '졸리다', emoji: '😴',
      situation: ['신체·감각·성질'], level: 2,
      kanjiNote: '眠(잘 면)',
      collocations: [{ jp: 'とても ねむい', meaning: '매우 졸리다' }, { jp: 'ねむく なる', meaning: '졸려지다' }],
      examples: [
        { jp: 'あさ はやく おきて ねむいです。', romaji: 'asa hayaku okite nemui desu.', meaning: '아침 일찍 일어나서 졸립니다.' },
        { jp: 'ごはんの あとは ねむく なります。', romaji: 'gohan no ato wa nemuku narimasu.', meaning: '밥 먹은 뒤에는 졸려집니다.' },
        { jp: 'ねむくて べんきょうできません。', romaji: 'nemukute benkyou dekimasen.', meaning: '졸려서 공부할 수 없습니다.' }
      ]
    },
    {
      id: 'ia_b092', category: 'i_adj', jp: 'だるい', kanji: '怠い', romaji: 'darui', meaning: '나른하다 / 노곤하다', emoji: '🥱',
      situation: ['신체·감각·성질'], level: 4,
      kanjiNote: '怠(게으를 태)',
      collocations: [{ jp: 'からだが だるい', meaning: '몸이 나른하다' }, { jp: 'あしが だるい', meaning: '다리가 뻐근하다' }],
      examples: [
        { jp: 'かぜぎみで からだが だるいです。', romaji: 'kazegimi de karada ga darui desu.', meaning: '감기 기운이 있어 몸이 나른합니다.' },
        { jp: 'しごとが おわって とても だるいです。', romaji: 'shigoto ga owatte totemo darui desu.', meaning: '일이 끝나서 매우 노곤합니다.' },
        { jp: 'つかれて あしが だるく なりました。', romaji: 'tsukarete ashi ga daruku narimashita.', meaning: '피곤해서 다리가 무겁고 뻐근해졌습니다.' }
      ]
    },
    {
      id: 'ia_b093', category: 'i_adj', jp: 'うるさい', kanji: '煩い', romaji: 'urusai', meaning: '시끄럽다', emoji: '🙉',
      situation: ['신체·감각·성질'], level: 2,
      kanjiNote: '煩(번거로울 번) — 보통 히라가나 표기',
      collocations: [{ jp: 'おとが うるさい', meaning: '소리가 시끄럽다' }, { jp: 'こえが うるさい', meaning: '목소리가 시끄럽다' }],
      examples: [
        { jp: 'となりの せきが うるさいです。', romaji: 'tonari no seki ga urusai desu.', meaning: '옆자리가 시끄럽습니다.' },
        { jp: 'こうじの おとが うるさくて ねられません。', romaji: 'kouji no oto ga urusakute neraremasen.', meaning: '공사 소리가 시끄러워서 잘 수 없습니다.' },
        { jp: 'でんしゃの なかで うるさく しないで ください。', romaji: 'densha no naka de urusaku shinaide kudasai.', meaning: '전철 안에서 시끄럽게 하지 마세요.' }
      ]
    },
    {
      id: 'ia_b094', category: 'i_adj', jp: 'くさい', kanji: '臭い', romaji: 'kusai', meaning: '냄새가 고약하다', emoji: '🦨',
      situation: ['신체·감각·성질'], level: 3,
      kanjiNote: '臭(냄새 취)',
      collocations: [{ jp: 'あせくさい', meaning: '땀 냄새가 나다' }, { jp: 'へやが くさい', meaning: '방에서 냄새가 난다' }],
      examples: [
        { jp: 'ゴミばこが ちょっと くさいです。', romaji: 'gomibako ga chotto kusai desu.', meaning: '쓰레기통에서 조금 냄새가 납니다.' },
        { jp: 'ここは たばこくさいですね。', romaji: 'koko wa tabakokusai desu ne.', meaning: '여기는 담배 냄새가 심하네요.' },
        { jp: 'にんにくを たべて くさく なりました。', romaji: 'ninniku o tabete kusaku narimashita.', meaning: '마늘을 먹어서 냄새가 나게 되었습니다.' }
      ]
    },
    {
      id: 'ia_b095', category: 'i_adj', jp: 'きたない', kanji: '汚い', romaji: 'kitanai', meaning: '더럽다', emoji: '🗑️',
      situation: ['신체·감각·성질'], level: 2,
      kanjiNote: '汚(더러울 오)',
      collocations: [{ jp: 'てが きたない', meaning: '손이 더럽다' }, { jp: 'へやが きたない', meaning: '방이 더럽다' }],
      examples: [
        { jp: 'あめで くつが きたなく なりました。', romaji: 'ame de kutsu ga kitanaku narimashita.', meaning: '비 때문에 신발이 더러워졌습니다.' },
        { jp: 'てが きたないので あらいます。', romaji: 'te ga kitanai node araimasu.', meaning: '손이 더러워서 씻습니다.' },
        { jp: 'じが きたなくて すみません。', romaji: 'ji ga kitanakute sumimasen.', meaning: '글씨가 악필이라 죄송합니다.' }
      ]
    },
    {
      id: 'ia_b096', category: 'i_adj', jp: 'つよい', kanji: '強い', romaji: 'tsuyoi', meaning: '강하다', emoji: '💪',
      situation: ['신체·감각·성질'], level: 2,
      kanjiNote: '強(강할 강)',
      collocations: [{ jp: 'かぜが つよい', meaning: '바람이 세다' }, { jp: 'おさけに つよい', meaning: '술이 세다' }],
      examples: [
        { jp: 'きょうは かぜが つよいです。', romaji: 'kyou wa kaze ga tsuyoi desu.', meaning: '오늘은 바람이 셉니다.' },
        { jp: 'かれは おさけに つよいです。', romaji: 'kare wa osake ni tsuyoi desu.', meaning: '그는 술이 셉니다.' },
        { jp: 'つよい あめが ふって います。', romaji: 'tsuyoi ame ga futte imasu.', meaning: '센 비가 내리고 있습니다.' }
      ]
    },
    {
      id: 'ia_b097', category: 'i_adj', jp: 'よわい', kanji: '弱い', romaji: 'yowai', meaning: '약하다', emoji: '🥀',
      situation: ['신체·감각·성질'], level: 2,
      kanjiNote: '弱(약할 약)',
      collocations: [{ jp: 'おさけに よわい', meaning: '술이 약하다' }, { jp: 'からだが よわい', meaning: '몸이 약하다' }],
      examples: [
        { jp: 'わたしは おさけに よわいです。', romaji: 'watashi wa osake ni yowai desu.', meaning: '저는 술이 약합니다.' },
        { jp: 'さむさに よわくて ふゆが にがてです。', romaji: 'samusa ni yowakute fuyu ga nigate desu.', meaning: '추위에 약해서 겨울이 힘듭니다.' },
        { jp: 'でんぱが すこし よわいですね。', romaji: 'denpa ga sukoshi yowai desu ne.', meaning: '전파가 조금 약하네요.' }
      ]
    },
    {
      id: 'ia_b098', category: 'i_adj', jp: 'するどい', kanji: '鋭い', romaji: 'surudoi', meaning: '날카롭다 / 예리하다', emoji: '🔪',
      situation: ['신체·감각·성질'], level: 4,
      kanjiNote: '鋭(날카로울 예)',
      collocations: [{ jp: 'するどい ナイフ', meaning: '날카로운 칼' }, { jp: 'するどい しつもん', meaning: '예리한 질문' }],
      examples: [
        { jp: 'この ナイフは とても するどいです。', romaji: 'kono naifu wa totemo surudoi desu.', meaning: '이 칼은 매우 날카롭습니다.' },
        { jp: 'するどい いけんを ありがとう。', romaji: 'surudoi iken o arigatou.', meaning: '예리한 의견 고마워요.' },
        { jp: 'ねこの つめは するどいです。', romaji: 'neko no tsume wa surudoi desu.', meaning: '고양이 발톱은 날카롭습니다.' }
      ]
    },
    {
      id: 'ia_b099', category: 'i_adj', jp: 'あらい', kanji: '荒い / 粗い', romaji: 'arai', meaning: '거칠다', emoji: '🌊',
      situation: ['신체·감각·성질'], level: 4,
      kanjiNote: '荒(거칠 황) / 粗(거칠 조)',
      collocations: [{ jp: 'なみが あらい', meaning: '파도가 거칠다' }, { jp: 'うんてんが あらい', meaning: '운전이 거칠다' }],
      examples: [
        { jp: 'きょうは うみの なみが あらいです。', romaji: 'kyou wa umi no nami ga arai desu.', meaning: '오늘은 바다 파도가 거칩니다.' },
        { jp: 'かれは きづかいが すこし あらいです。', romaji: 'kare wa kizukai ga sukoshi arai desu.', meaning: '그는 말투나 태도가 조금 거칩니다.' },
        { jp: 'てが あらくて クリームを ぬります。', romaji: 'te ga arakute kuriimu o nurimasu.', meaning: '손이 거칠어서 크림을 바릅니다.' }
      ]
    },
    {
      id: 'ia_b100', category: 'i_adj', jp: 'めずらしい', kanji: '珍しい', romaji: 'mezurashii', meaning: '드물다 / 진귀하다', emoji: '🦄',
      situation: ['신체·감각·성질'], level: 3,
      kanjiNote: '珍(보배 진)',
      collocations: [{ jp: 'めずらしい おみやげ', meaning: '특이한 기념품' }, { jp: 'めずらしい はな', meaning: '희귀한 꽃' }],
      examples: [
        { jp: 'めずらしい おかしを かいました。', romaji: 'mezurashii okashi o kaimashita.', meaning: '특이한 과자를 샀습니다.' },
        { jp: 'きょうは めずらしく はやいですね。', romaji: 'kyou wa mezurashiku hayai desu ne.', meaning: '오늘은 드물게 일찍 오셨네요.' },
        { jp: 'この まちでは めずらしい てんきです。', romaji: 'kono machi de wa mezurashii tenki desu.', meaning: '이 도시에서는 드문 날씨입니다.' }
      ]
    }
  ];

  global.I_ADJ_SITUATIONS = I_ADJ_SITUATIONS;
  global.I_ADJ_LEVELS = I_ADJ_LEVELS;
  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(BASIC_100);
})(window);
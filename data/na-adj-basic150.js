// 기초 な형용사 150선 DB (na_b001 ~ na_b150)
(function (global) {
  const NA_ADJ_SITUATIONS = [
    '호감·감정·기분',
    '성격·태도·성향',
    '외모·분위기·평가',
    '상태·난이도·안전·건강',
    '편리함·일상·생활·환경',
    '능력·취향·숙련도',
    '시간·빈도·중요도·정도',
    '색·무늬·모양·성질'
  ];

  const NA_ADJ_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '일본어 입문 직후 반드시 외워야 할 필수 な형용사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상 회화에서 바로 쓰는 기본 な형용사' },
    3: { level: 3, short: '3레벨 (유용한)', label: '3레벨 (유용한)', desc: '감정·성격·상황 묘사를 풍부하게 해 주는 실용 な형용사' },
    4: { level: 4, short: '4레벨', label: '4레벨 (어렵지만 자주 쓰는)', desc: '자연스러운 회화와 표현력 확장에 자주 쓰이는 な형용사' },
    5: { level: 5, short: '5레벨', label: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '뉘앙스와 섬세한 묘사를 살려주는 고급 な형용사' }
  };

  const NA_ADJ_BASIC_150 = [
    // ==================== 호감·감정·기분 ====================
    {
      id: 'na_b001', category: 'na_adj', jp: 'すき', kanji: '好き', romaji: 'suki', meaning: '좋아하다', emoji: '❤️',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '好(좋을 호) — 대상 앞에는 が를 사용',
      collocations: [{ jp: 'すきな たべもの', meaning: '좋아하는 음식' }, { jp: 'にほんごが すき', meaning: '일본어를 좋아함' }],
      examples: [
        { jp: 'わたしは すしが すきです。', romaji: 'watashi wa sushi ga suki desu.', meaning: '저는 초밥을 좋아합니다.' },
        { jp: 'すきな いろは あおです。', romaji: 'suki na iro wa ao desu.', meaning: '좋아하는 색은 파란색입니다.' },
        { jp: 'どんな おんがくが すきですか。', romaji: 'donna ongaku ga suki desu ka.', meaning: '어떤 음악을 좋아하나요?' }
      ]
    },
    {
      id: 'na_b002', category: 'na_adj', jp: 'きらい', kanji: '嫌い', romaji: 'kirai', meaning: '싫어하다', emoji: '🙅',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '嫌(싫어할 혐) — い로 끝나지만 な형용사',
      collocations: [{ jp: 'きらいな やさい', meaning: '싫어하는 채소' }, { jp: 'あめが きらい', meaning: '비를 싫어함' }],
      examples: [
        { jp: 'わたしは にんじんが きらいです。', romaji: 'watashi wa ninjin ga kirai desu.', meaning: '저는 당근을 싫어합니다.' },
        { jp: 'きらいな ものを むりに たべません。', romaji: 'kirai na mono o muri ni tabemasen.', meaning: '싫어하는 것을 억지로 먹지 않습니다.' },
        { jp: 'うそを つく ひとが きらいです。', romaji: 'uso o tsuku hito ga kirai desu.', meaning: '거짓말하는 사람이 싫습니다.' }
      ]
    },
    {
      id: 'na_b003', category: 'na_adj', jp: 'だいすき', kanji: '大好き', romaji: 'daisuki', meaning: '매우 좋아하다', emoji: '💖',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '大(큰 대) + 好(좋을 호)',
      collocations: [{ jp: 'だいすきな ひと', meaning: '아주 좋아하는 사람' }, { jp: 'ねこが だいすき', meaning: '고양이를 정말 좋아함' }],
      examples: [
        { jp: 'わたしは コーヒーが だいすきです。', romaji: 'watashi wa koohii ga daisuki desu.', meaning: '저는 커피를 매우 좋아합니다.' },
        { jp: 'だいすきな えいがを みました。', romaji: 'daisuki na eiga o mimashita.', meaning: '정말 좋아하는 영화를 봤습니다.' },
        { jp: 'かぞくの ことが だいすきです。', romaji: 'kazoku no koto ga daisuki desu.', meaning: '가족을 정말 좋아합니다.' }
      ]
    },
    {
      id: 'na_b004', category: 'na_adj', jp: 'だいきらい', kanji: '大嫌い', romaji: 'daikirai', meaning: '매우 싫어하다', emoji: '😤',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '大(큰 대) + 嫌(싫어할 혐) — な형용사',
      collocations: [{ jp: 'だいきらいな むし', meaning: '딱 질색인 벌레' }, { jp: 'さむい のが だいきらい', meaning: '추운 걸 정말 싫어함' }],
      examples: [
        { jp: 'わたしは むしが だいきらいです。', romaji: 'watashi wa mushi ga daikirai desu.', meaning: '저는 벌레를 정말 싫어합니다.' },
        { jp: 'だいきらいな ことを わすれます。', romaji: 'daikirai na koto o wasuremasu.', meaning: '아주 싫어하는 일은 잊어버립니다.' },
        { jp: 'おきる のが だいきらいです。', romaji: 'okiru no ga daikirai desu.', meaning: '일어나는 것이 정말 싫습니다.' }
      ]
    },
    {
      id: 'na_b005', category: 'na_adj', jp: 'らく', kanji: '楽', romaji: 'raku', meaning: '편하다 / 수월하다', emoji: '😌',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '楽(즐거울 락/편할 락)',
      collocations: [{ jp: 'らくな ふく', meaning: '편한 옷' }, { jp: 'からだが らく', meaning: '몸이 편함' }],
      examples: [
        { jp: 'この くつは あるきやすくて らくです。', romaji: 'kono kutsu wa arukiyasuku te raku desu.', meaning: '이 신발은 걷기 편합니다.' },
        { jp: 'らくな しせいで すわって ください。', romaji: 'raku na shisei de suwatte kudasai.', meaning: '편한 자세로 앉아 주세요.' },
        { jp: 'でんしゃの ほうが くるまより らくです。', romaji: 'densha no hou ga kuruma yori raku desu.', meaning: '전철이 차보다 편합니다.' }
      ]
    },
    {
      id: 'na_b006', category: 'na_adj', jp: 'しあわせ', kanji: '幸せ', romaji: 'shiawase', meaning: '행복하다', emoji: '😊',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '幸(다행 행)',
      collocations: [{ jp: 'しあわせな かぞく', meaning: '행복한 가족' }, { jp: 'しあわせな じかん', meaning: '행복한 시간' }],
      examples: [
        { jp: 'いま とても しあわせです。', romaji: 'ima totemo shiawase desu.', meaning: '지금 매우 행복합니다.' },
        { jp: 'しあわせな いちにちに なりました。', romaji: 'shiawase na ichinichi ni narimashita.', meaning: '행복한 하루가 되었습니다.' },
        { jp: 'おいしい ものを たべると しあわせです。', romaji: 'oishii mono o taberu to shiawase desu.', meaning: '맛있는 것을 먹으면 행복합니다.' }
      ]
    },
    {
      id: 'na_b007', category: 'na_adj', jp: 'ふしあわせ', kanji: '不幸せ', romaji: 'fushiawase', meaning: '불행하다', emoji: '😔',
      situation: ['호감·감정·기분'], level: 3,
      kanjiNote: '不(아닐 불) + 幸(다행 행)',
      collocations: [{ jp: 'ふしあわせな けっか', meaning: '불행한 결과' }, { jp: 'ふしあわせな きもち', meaning: '불행한 마음' }],
      examples: [
        { jp: 'そんな ふしあわせな はなしは ありません。', romaji: 'sonna fushiawase na hanashi wa arimasen.', meaning: '그런 불행한 이야기는 없습니다.' },
        { jp: 'じぶんを ふしあわせだと おもわないで ください。', romaji: 'jibun o fushiawase da to omowanaide kudasai.', meaning: '자신을 불행하다고 생각하지 마세요.' },
        { jp: 'ふしあわせに ならない ように きをつけます。', romaji: 'fushiawase ni naranai you ni ki o tsukemasu.', meaning: '불행해지지 않도록 조심합니다.' }
      ]
    },
    {
      id: 'na_b008', category: 'na_adj', jp: 'ふあん', kanji: '不安', romaji: 'fuan', meaning: '불안하다', emoji: '😟',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '不(아닐 불) + 安(편안 안)',
      collocations: [{ jp: 'ふあんな きもち', meaning: '불안한 마음' }, { jp: 'しょうらいが ふあん', meaning: '미래가 불안함' }],
      examples: [
        { jp: 'あしたの しけんが すこし ふあんです。', romaji: 'ashita no shiken ga sukoshi fuan desu.', meaning: '내일 시험이 조금 불안합니다.' },
        { jp: 'ふあんな ときは そうだんして ください。', romaji: 'fuan na toki wa soudan shite kudasai.', meaning: '불안할 때는 상담해 주세요.' },
        { jp: 'はじめてで ふあんに なりました。', romaji: 'hajimete de fuan ni narimashita.', meaning: '처음이라 불안해졌습니다.' }
      ]
    },
    {
      id: 'na_b009', category: 'na_adj', jp: 'あんしん', kanji: '安心', romaji: 'anshin', meaning: '안심되다', emoji: '😮‍💨',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '安(편안 안) + 心(마음 심)',
      collocations: [{ jp: 'あんしんな せいかつ', meaning: '안심되는 생활' }, { jp: 'あんしんの 笑顔', meaning: '안심의 미소' }],
      examples: [
        { jp: 'それを きいて あんしんしました。', romaji: 'sore o kiite anshin shimashita.', meaning: '그 말을 듣고 안심했습니다.' },
        { jp: 'ここは あんしんな ばしょです。', romaji: 'koko wa anshin na basho desu.', meaning: '여기는 안심할 수 있는 곳입니다.' },
        { jp: 'あんしんして おやすみ ください。', romaji: 'anshin shite oyasumi kudasai.', meaning: '안심하고 편히 쉬세요.' }
      ]
    },
    {
      id: 'na_b010', category: 'na_adj', jp: 'ざんねん', kanji: '残念', romaji: 'zannen', meaning: '아쉽다 / 유감이다', emoji: '😞',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '残(남을 잔) + 念(생각 념)',
      collocations: [{ jp: 'ざんねんな けっか', meaning: '아쉬운 결과' }, { jp: 'とても ざんねん', meaning: '매우 유감' }],
      examples: [
        { jp: 'あめが ふって とても ざんねんです。', romaji: 'ame ga futte totemo zannen desu.', meaning: '비가 와서 정말 아쉽습니다.' },
        { jp: 'ざんねんながら いけません。', romaji: 'zannen nagara ikemasen.', meaning: '아쉽지만 갈 수 없습니다.' },
        { jp: 'ざんねんな けっかに なりました。', romaji: 'zannen na kekka ni narimashita.', meaning: '아쉬운 결과가 되었습니다.' }
      ]
    },
    {
      id: 'na_b011', category: 'na_adj', jp: 'しんぱい', kanji: '心配', romaji: 'shinpai', meaning: '걱정되다', emoji: '😥',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '心(마음 심) + 配(나눌 배)',
      collocations: [{ jp: 'しんぱいな ニュース', meaning: '걱정되는 뉴스' }, { jp: 'からだの ことが しんぱい', meaning: '건강이 걱정됨' }],
      examples: [
        { jp: 'ははが わたしの ことを しんぱいしています。', romaji: 'haha ga watashi no koto o shinpai shite imasu.', meaning: '어머니가 저를 걱정하고 계십니다.' },
        { jp: 'しんぱいな ことが あれば いって ください。', romaji: 'shinpai na koto ga areba itte kudasai.', meaning: '걱정되는 일이 있으면 말해 주세요.' },
        { jp: 'じかんに まにあうか しんぱいです。', romaji: 'jikan ni maniau ka shinpai desu.', meaning: '제시간에 맞출 수 있을지 걱정입니다.' }
      ]
    },
    {
      id: 'na_b012', category: 'na_adj', jp: 'たいくつ', kanji: '退屈', romaji: 'taikutsu', meaning: '지루하다', emoji: '🥱',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '退(물러날 퇴) + 屈(굽힐 굴)',
      collocations: [{ jp: 'たいくつな じかん', meaning: '지루한 시간' }, { jp: 'たいくつな はなし', meaning: '지루한 이야기' }],
      examples: [
        { jp: 'あめの ひは いえに いると たいくつです。', romaji: 'ame no hi wa ie ni iru to taikutsu desu.', meaning: '비 오는 날은 집에 있으면 지루합니다.' },
        { jp: 'たいくつな えいがでした。', romaji: 'taikutsu na eiga deshita.', meaning: '지루한 영화였습니다.' },
        { jp: 'たいくつに ならない ように ほんを よみます。', romaji: 'taikutsu ni naranai you ni hon o yomimasu.', meaning: '지루해지지 않도록 책을 읽습니다.' }
      ]
    },
    {
      id: 'na_b013', category: 'na_adj', jp: 'いや', kanji: '嫌', romaji: 'iya', meaning: '싫다 / 곤란하다', emoji: '😣',
      situation: ['호감·감정·기분'], level: 1,
      kanjiNote: '嫌(싫어할 혐) — 일상에서 매우 자주 쓰는 거절 표현',
      collocations: [{ jp: 'いやな きもち', meaning: '불쾌한 기분' }, { jp: 'いやな しごと', meaning: '하기 싫은 일' }],
      examples: [
        { jp: 'そんな いやな ことは したくありません。', romaji: 'sonna iya na koto wa shitaku arimasen.', meaning: '그런 싫은 일은 하고 싶지 않습니다.' },
        { jp: 'あしたは やまに いくのは いやです。', romaji: 'ashita wa yama ni iku no wa iya desu.', meaning: '내일 산에 가는 것은 싫습니다.' },
        { jp: 'いやな おもいを させました。', romaji: 'iya na omoi o sasemashita.', meaning: '불쾌한 기분을 들게 했습니다.' }
      ]
    },
    {
      id: 'na_b014', category: 'na_adj', jp: 'ゆううつ', kanji: '憂鬱', romaji: 'yuuutsu', meaning: '우울하다', emoji: '🌧️',
      situation: ['호감·감정·기분'], level: 3,
      kanjiNote: '憂(근심 우) + 鬱(답답할 울)',
      collocations: [{ jp: 'ゆううつな きぶん', meaning: '우울한 기분' }, { jp: 'げつようびは ゆううつ', meaning: '월요일은 우울함' }],
      examples: [
        { jp: 'あめが つづくと きぶんが ゆううつです。', romaji: 'ame ga tsuzuku to kibun ga yuuutsu desu.', meaning: '비가 계속되면 기분이 우울합니다.' },
        { jp: 'ゆううつな あさを むかえました。', romaji: 'yuuutsu na asa o mukaemashita.', meaning: '우울한 아침을 맞았습니다.' },
        { jp: 'ゆううつな ときは おんがくを ききます。', romaji: 'yuuutsu na toki wa ongaku o kikimasu.', meaning: '우울할 때는 음악을 듣습니다.' }
      ]
    },
    {
      id: 'na_b015', category: 'na_adj', jp: 'まんぞく', kanji: '満足', romaji: 'manzoku', meaning: '만족스럽다', emoji: '😄',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '満(찰 만) + 足(발 족)',
      collocations: [{ jp: 'まんぞくな けっか', meaning: '만족스러운 결과' }, { jp: 'りょうりに まんぞく', meaning: '요리에 만족함' }],
      examples: [
        { jp: 'この けっかに とても まんぞくしています。', romaji: 'kono kekka ni totemo manzoku shite imasu.', meaning: '이 결과에 매우 만족하고 있습니다.' },
        { jp: 'まんぞくな りょこうに なりました。', romaji: 'manzoku na ryokou ni narimashita.', meaning: '만족스러운 여행이 되었습니다.' },
        { jp: 'まんぞくする まで れんしゅうします。', romaji: 'manzoku suru made renshuu shimasu.', meaning: '만족할 때까지 연습합니다.' }
      ]
    },
    {
      id: 'na_b016', category: 'na_adj', jp: 'ふまん', kanji: '不満', romaji: 'fuman', meaning: '불만스럽다', emoji: '😒',
      situation: ['호감·감정·기분'], level: 3,
      kanjiNote: '不(아닐 불) + 満(찰 만)',
      collocations: [{ jp: 'ふまんな てん', meaning: '불만인 점' }, { jp: 'きゅうりょうに ふまん', meaning: '월급에 불만' }],
      examples: [
        { jp: 'この サービスに ふまんが あります。', romaji: 'kono saabisu ni fuman ga arimasu.', meaning: '이 서비스에 불만이 있습니다.' },
        { jp: 'ふまんな かおを しています。', romaji: 'fuman na kao o shite imasu.', meaning: '불만스러운 표정을 짓고 있습니다.' },
        { jp: 'ふまんが あるなら いって ください。', romaji: 'fuman ga aru nara itte kudasai.', meaning: '불만이 있으면 말해 주세요.' }
      ]
    },
    {
      id: 'na_b017', category: 'na_adj', jp: 'めいわく', kanji: '迷惑', romaji: 'meiwaku', meaning: '민폐다 / 폐가 되다', emoji: '🙇',
      situation: ['호감·감정·기분'], level: 2,
      kanjiNote: '迷(헤맬 미) + 惑(미혹할 혹) — 일본 필수 매너 어휘',
      collocations: [{ jp: 'めいわくな こうい', meaning: '민폐 행동' }, { jp: 'ひとに めいわく', meaning: '남에게 폐를 끼침' }],
      examples: [
        { jp: 'ほかの ひとに めいわくを かけないで ください。', romaji: 'hoka no hito ni meiwaku o kakenaide kudasai.', meaning: '다른 사람에게 폐를 끼치지 마세요.' },
        { jp: 'よるの おおきな おとは めいわくです。', romaji: 'yoru no ookina oto wa meiwaku desu.', meaning: '밤의 큰 소리는 민폐입니다.' },
        { jp: 'ごめいわくを おかけして すみません。', romaji: 'gomeiwaku o okake shite sumimasen.', meaning: '폐를 끼쳐 드려 죄송합니다.' }
      ]
    },
    {
      id: 'na_b018', category: 'na_adj', jp: 'きらく', kanji: '気楽', romaji: 'kiraku', meaning: '마음이 편하다 / 홀가분하다', emoji: '🍃',
      situation: ['호감·감정·기분'], level: 3,
      kanjiNote: '気(기운 기) + 楽(편할 락)',
      collocations: [{ jp: 'きらくな せいかつ', meaning: '마음 편한 생활' }, { jp: 'きらくに はなす', meaning: '편하게 이야기함' }],
      examples: [
        { jp: 'きらくに あそびに きて ください。', romaji: 'kiraku ni asobi ni kite kudasai.', meaning: '편하게 놀러 오세요.' },
        { jp: 'ひとりだと きらくで いいです。', romaji: 'hitori da to kiraku de ii desu.', meaning: '혼자 있으면 마음이 편해서 좋습니다.' },
        { jp: 'きらくな きもちで スタートしましょう。', romaji: 'kiraku na kimochi de sutaato shimashou.', meaning: '가벼운 마음으로 시작합시다.' }
      ]
    },
    {
      id: 'na_b019', category: 'na_adj', jp: 'おっくう', kanji: 'おっくう', romaji: 'okkuu', meaning: '귀찮다 / 내키지 않다', emoji: '😑',
      situation: ['호감·감정·기분'], level: 4,
      kanjiNote: '億(억 억) + 劫(겁 겁) — 보통 히라가나 표기',
      collocations: [{ jp: 'そとに でるのが おっくう', meaning: '외출하기 귀찮음' }, { jp: 'おっくうな しごと', meaning: '손이 잘 안 가는 일' }],
      examples: [
        { jp: 'さむい あさは おきるのが おっくうです。', romaji: 'samui asa wa okiru no ga okkuu desu.', meaning: '추운 아침은 일어나는 게 귀찮습니다.' },
        { jp: 'でんわを かけるのが すこし おっくうです。', romaji: 'denwa o kakeru no ga sukoshi okkuu desu.', meaning: '전화 거는 것이 조금 내키지 않습니다.' },
        { jp: 'おっくうな てつづきも すぐ おわりました。', romaji: 'okkuu na tetsuzuki mo sugu owarimashita.', meaning: '귀찮던 절차도 금방 끝났습니다.' }
      ]
    },
    // ==================== 성격·태도·성향 ====================
    {
      id: 'na_b020', category: 'na_adj', jp: 'しんせつ', kanji: '親切', romaji: 'shinsetsu', meaning: '친절하다', emoji: '🤝',
      situation: ['성격·태도·성향'], level: 1,
      kanjiNote: '親(친할 친) + 切(간절할 절)',
      collocations: [{ jp: 'しんせつな ひと', meaning: '친절한 사람' }, { jp: 'しんせつな あんない', meaning: '친절한 안내' }],
      examples: [
        { jp: 'にほんの ひとたちは とても しんせつです。', romaji: 'nihon no hitotachi wa totemo shinsetsu desu.', meaning: '일본 사람들은 매우 친절합니다.' },
        { jp: 'しんせつな てんいんさんに たすかりました。', romaji: 'shinsetsu na teninsan ni tasukarimashita.', meaning: '친절한 점원분 덕분에 살았습니다.' },
        { jp: 'いつも しんせつに して くれて ありがとう。', romaji: 'itsumo shinsetsu ni shite kurete arigatou.', meaning: '항상 친절하게 대해 줘서 고마워요.' }
      ]
    },
    {
      id: 'na_b021', category: 'na_adj', jp: 'まじめ', kanji: '真面目', romaji: 'majime', meaning: '성실하다 / 진지하다', emoji: '📘',
      situation: ['성격·태도·성향'], level: 2,
      kanjiNote: '真(참 진) + 面(낯 면) + 目(눈 목)',
      collocations: [{ jp: 'まじめな がくせい', meaning: '성실한 학생' }, { jp: 'まじめな はなし', meaning: '진지한 이야기' }],
      examples: [
        { jp: 'かれは とても まじめな がくせいです。', romaji: 'kare wa totemo majime na gakusei desu.', meaning: '그는 매우 성실한 학생입니다.' },
        { jp: 'まじめに べんきょうしています。', romaji: 'majime ni benkyou shite imasu.', meaning: '성실하게 공부하고 있습니다.' },
        { jp: 'ちょっと まじめな はなしが あります。', romaji: 'chotto majime na hanashi ga arimasu.', meaning: '조금 진지한 이야기가 있습니다.' }
      ]
    },
    {
      id: 'na_b022', category: 'na_adj', jp: 'げんき', kanji: '元気', romaji: 'genki', meaning: '건강하다 / 활기차다', emoji: '💪',
      situation: ['성격·태도·성향'], level: 1,
      kanjiNote: '元(으뜸 원) + 気(기운 기)',
      collocations: [{ jp: 'げんきな こども', meaning: '활기찬 아이' }, { jp: 'おげんきですか', meaning: '잘 지내세요?' }],
      examples: [
        { jp: 'おげんきですか。はい、げんきです。', romaji: 'ogenki desu ka. hai, genki desu.', meaning: '잘 지내세요? 네, 잘 지냅니다.' },
        { jp: 'あさから げんきな こえが きこえます。', romaji: 'asa kara genki na koe ga kikoemasu.', meaning: '아침부터 활기찬 목소리가 들립니다.' },
        { jp: 'げんきに すごして ください。', romaji: 'genki ni sugoshite kudasai.', meaning: '건강하게 지내세요.' }
      ]
    },
    {
      id: 'na_b023', category: 'na_adj', jp: 'ゆうかん', kanji: '勇敢', romaji: 'yuukan', meaning: '용감하다', emoji: '🦁',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '勇(날랠 용) + 敢(감히 감)',
      collocations: [{ jp: 'ゆうかんな ひと', meaning: '용감한 사람' }, { jp: 'ゆうかんな こうどう', meaning: '용감한 행동' }],
      examples: [
        { jp: 'かれは とても ゆうかんな ひとです。', romaji: 'kare wa totemo yuukan na hito desu.', meaning: '그는 매우 용감한 사람입니다.' },
        { jp: 'ゆうかんな こうどうに かんどうしました。', romaji: 'yuukan na koudou ni kandou shimashita.', meaning: '용감한 행동에 감동했습니다.' },
        { jp: 'ゆうかんに もんだいに むかいます。', romaji: 'yuukan ni mondai ni mukaimasu.', meaning: '용감하게 문제에 맞섭니다.' }
      ]
    },
    {
      id: 'na_b024', category: 'na_adj', jp: 'ていねい', kanji: '丁寧', romaji: 'teinei', meaning: '정중하다 / 꼼꼼하다', emoji: '🙇',
      situation: ['성격·태도·성향'], level: 2,
      kanjiNote: '丁(고무래 정) + 寧(편안할 녕) — い로 끝나지만 な형용사',
      collocations: [{ jp: 'ていねいな せつめい', meaning: '정중한 설명' }, { jp: 'ていねいな ことば', meaning: '정중한 말' }],
      examples: [
        { jp: 'ていねいに おしえて くれて ありがとう。', romaji: 'teinei ni oshiete kurete arigatou.', meaning: '꼼꼼하게 가르쳐 줘서 고마워요.' },
        { jp: 'ていねいな たいおうを うけました。', romaji: 'teinei na taiou o ukemashita.', meaning: '정중한 응대를 받았습니다.' },
        { jp: 'ていねいな じで かきます。', romaji: 'teinei na ji de kakimasu.', meaning: '정성스러운 글씨로 씁니다.' }
      ]
    },
    {
      id: 'na_b025', category: 'na_adj', jp: 'いじわる', kanji: '意地悪', romaji: 'ijiwaru', meaning: '심술궂다', emoji: '😈',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '意(뜻 의) + 地(땅 지) + 悪(악할 악)',
      collocations: [{ jp: 'いじわるな ひと', meaning: '심술궂은 사람' }, { jp: 'いじわるな しつもん', meaning: '짓궂은 질문' }],
      examples: [
        { jp: 'いじわるな ことは いわないで ください。', romaji: 'ijiwaru na koto wa iwanaide kudasai.', meaning: '심술궂은 말은 하지 마세요.' },
        { jp: 'あの子は ちょっと いじわるです。', romaji: 'ano ko wa chotto ijiwaru desu.', meaning: '저 아이는 조금 심술궂습니다.' },
        { jp: 'いじわるを されて かなしかったです。', romaji: 'ijiwaru o sarete kanashikatta desu.', meaning: '심술을 부려서 슬펐습니다.' }
      ]
    },
    {
      id: 'na_b026', category: 'na_adj', jp: 'わがまま', kanji: '我儘', romaji: 'wagamama', meaning: '제멋대로다 / 이기적이다', emoji: '😤',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '我(나 아) + 儘(다할 진)',
      collocations: [{ jp: 'わがままな せいかく', meaning: '이기적인 성격' }, { jp: 'わがままを いう', meaning: '어리광을 부리다' }],
      examples: [
        { jp: 'あまり わがままを いわないで。', romaji: 'amari wagamama o iwanaide.', meaning: '너무 어리광 부리지 마.' },
        { jp: 'わがままな おねがいを しました。', romaji: 'wagamama na onegai o shimashita.', meaning: '제멋대로인 부탁을 했습니다.' },
        { jp: 'こどもは ときどき わがままです。', romaji: 'kodomo wa tokidoki wagamama desu.', meaning: '아이는 가끔 제멋대로입니다.' }
      ]
    },
    {
      id: 'na_b027', category: 'na_adj', jp: 'すなお', kanji: '素直', romaji: 'sunao', meaning: '솔직하다 / 순수하다', emoji: '🌱',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '素(본디 소) + 直(곧을 직)',
      collocations: [{ jp: 'すなおな きもち', meaning: '솔직한 마음' }, { jp: 'すなおな こども', meaning: '순수한 아이' }],
      examples: [
        { jp: 'すなおな せいかくが すきです。', romaji: 'sunao na seikaku ga suki desu.', meaning: '솔직한 성격이 좋습니다.' },
        { jp: 'すなおに あやまる ことが だいじです。', romaji: 'sunao ni ayamaru koto ga daiji desu.', meaning: '솔직하게 사과하는 것이 중요합니다.' },
        { jp: 'かれは とても すなおな ひとです。', romaji: 'kare wa totemo sunao na hito desu.', meaning: '그는 매우 순수하고 솔직한 사람입니다.' }
      ]
    },
    {
      id: 'na_b028', category: 'na_adj', jp: 'しょうじき', kanji: '正直', romaji: 'shoujiki', meaning: '정직하다', emoji: '✋',
      situation: ['성격·태도·성향'], level: 2,
      kanjiNote: '正(바를 정) + 直(곧을 직)',
      collocations: [{ jp: 'しょうじきな ひと', meaning: '정직한 사람' }, { jp: 'しょうじきな いけん', meaning: '솔직한 의견' }],
      examples: [
        { jp: 'しょうじきな きもちを はなして ください。', romaji: 'shoujiki na kimochi o hanashite kudasai.', meaning: '솔직한 마음을 말해 주세요.' },
        { jp: 'しょうじきに いうと わかりません。', romaji: 'shoujiki ni iu to wakarimasen.', meaning: '솔직히 말하면 모르겠습니다.' },
        { jp: 'かれは いつも しょうじきです。', romaji: 'kare wa itsumo shoujiki desu.', meaning: '그는 언제나 정직합니다.' }
      ]
    },
    {
      id: 'na_b029', category: 'na_adj', jp: 'のんき', kanji: '呑気', romaji: 'nonki', meaning: '태평하다', emoji: '🐢',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '呑(삼킬 탄) + 気(기운 기)',
      collocations: [{ jp: 'のんきな せいかく', meaning: '태평한 성격' }, { jp: 'のんきな いちにち', meaning: '여유로운 하루' }],
      examples: [
        { jp: 'しけんの まえなのに のんきですね。', romaji: 'shiken no mae nanoni nonki desu ne.', meaning: '시험 전인데도 태평하네요.' },
        { jp: 'のんきに おちゃを のんでいます。', romaji: 'nonki ni ocha o nonde imasu.', meaning: '태평하게 차를 마시고 있습니다.' },
        { jp: 'ちちは のんきな ひとです。', romaji: 'chichi wa nonki na hito desu.', meaning: '아버지는 태평한 분이십니다.' }
      ]
    },
    {
      id: 'na_b030', category: 'na_adj', jp: 'せっきょくてき', kanji: '積極的', romaji: 'sekkyokuteki', meaning: '적극적이다', emoji: '🔥',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '積(쌓을 적) + 極(극진할 극) + 的(과녁 적)',
      collocations: [{ jp: 'せっきょくてきな たいど', meaning: '적극적인 태도' }, { jp: 'せっきょくてきに さんか', meaning: '적극적으로 참가' }],
      examples: [
        { jp: 'にほんごの はなしに せっきょくてきに さんかします。', romaji: 'nihongo no hanashi ni sekkyokuteki ni sanka shimasu.', meaning: '일본어 대화에 적극적으로 참가합니다.' },
        { jp: 'かのじょは とても せっきょくてきです。', romaji: 'kanojo wa totemo sekkyokuteki desu.', meaning: '그녀는 매우 적극적입니다.' },
        { jp: 'せっきょくてきな ひとと しごとが したいです。', romaji: 'sekkyokuteki na hito to shigoto ga shitai desu.', meaning: '적극적인 사람과 일하고 싶습니다.' }
      ]
    },
    {
      id: 'na_b031', category: 'na_adj', jp: 'しょうきょくてき', kanji: '消極的', romaji: 'shoukyokuteki', meaning: '소극적이다', emoji: '🐚',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '消(사라질 소) + 極(극진할 극) + 的(과녁 적)',
      collocations: [{ jp: 'しょうきょくてきな たいど', meaning: '소극적인 태도' }, { jp: 'あたらしい ことに しょうきょくてき', meaning: '새로운 일에 소극적' }],
      examples: [
        { jp: 'わたしは ちょっと しょうきょくてきな せいかくです。', romaji: 'watashi wa chotto shoukyokuteki na seikaku desu.', meaning: '저는 조금 소극적인 성격입니다.' },
        { jp: 'しょうきょくてきに ならないで ください。', romaji: 'shoukyokuteki ni naranaide kudasai.', meaning: '소극적이 되지 마세요.' },
        { jp: 'その てあんには しょうきょくてきです。', romaji: 'sono teian ni wa shoukyokuteki desu.', meaning: '그 제안에는 소극적입니다.' }
      ]
    },
    {
      id: 'na_b032', category: 'na_adj', jp: 'おだやか', kanji: '穏やか', romaji: 'odayaka', meaning: '온화하다 / 평온하다', emoji: '🕊️',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '穏(평온할 온)',
      collocations: [{ jp: 'おだやかな てんき', meaning: '온화한 날씨' }, { jp: 'おだやかな せいかく', meaning: '온화한 성격' }],
      examples: [
        { jp: 'きょうは おだやかな てんきですね。', romaji: 'kyou wa odayaka na tenki desu ne.', meaning: '오늘은 온화한 날씨네요.' },
        { jp: 'おだやかな ひとと いると おちつきます。', romaji: 'odayaka na hito to iru to ochitsukimasu.', meaning: '온화한 사람과 있으면 마음이 편안합니다.' },
        { jp: 'うみが おだやかに ひろがっています。', romaji: 'umi ga odayaka ni hirogatte imasu.', meaning: '바다가 잔잔하게 펼쳐져 있습니다.' }
      ]
    },
    {
      id: 'na_b033', category: 'na_adj', jp: 'ぶれい', kanji: '無礼', romaji: 'burei', meaning: '무례하다', emoji: '🚫',
      situation: ['성격·태도·성향'], level: 4,
      kanjiNote: '無(없을 무) + 礼(예도 례)',
      collocations: [{ jp: 'ぶれいな たいど', meaning: '무례한 태도' }, { jp: 'ぶれいな ことば', meaning: '무례한 말' }],
      examples: [
        { jp: 'めうえの ひとに ぶれいな たいどは だめです。', romaji: 'meue no hito ni burei na taido wa dame desu.', meaning: '웃어른께 무례한 태도는 안 됩니다.' },
        { jp: 'ぶれいな はなしを して すみません。', romaji: 'burei na hanashi o shite sumimasen.', meaning: '무례한 이야기를 해서 죄송합니다.' },
        { jp: 'そんな ぶれいな まねは やめて ください。', romaji: 'sonna burei na mane wa yamete kudasai.', meaning: '그런 무례한 짓은 그만두세요.' }
      ]
    },
    {
      id: 'na_b034', category: 'na_adj', jp: 'しつれい', kanji: '失礼', romaji: 'shitsurei', meaning: '실례다 / 버릇없다', emoji: '🙏',
      situation: ['성격·태도·성향'], level: 1,
      kanjiNote: '失(잃을 실) + 礼(예도 례) — しつれいします 필수 인사',
      collocations: [{ jp: 'しつれいな しつもん', meaning: '실례되는 질문' }, { jp: 'お先に しつれいします', meaning: '먼저 실례하겠습니다' }],
      examples: [
        { jp: 'しつれいですが おなまえは なんですか。', romaji: 'shitsurei desu ga onamae wa nan desu ka.', meaning: '실례지만 성함이 어떻게 되세요?' },
        { jp: 'おさきに しつれいします。', romaji: 'osaki ni shitsurei shimasu.', meaning: '먼저 실례하겠습니다.' },
        { jp: 'しつれいな ことを いって ごめんなさい。', romaji: 'shitsurei na koto o itte gomennasai.', meaning: '실례되는 말을 해서 미안해요.' }
      ]
    },
    {
      id: 'na_b035', category: 'na_adj', jp: 'けち', kanji: '吝嗇 / ケチ', romaji: 'kechi', meaning: '인색하다', emoji: '🪙',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '일상에서는 보통 히라가나·가타카나로 표기',
      collocations: [{ jp: 'けちな ひと', meaning: '인색한 사람' }, { jp: 'けちを つける', meaning: '트집을 잡다' }],
      examples: [
        { jp: 'かれは あまり けちでは ありません。', romaji: 'kare wa amari kechi de wa arimasen.', meaning: '그는 그다지 인색하지 않습니다.' },
        { jp: 'せつやくは いいですが けちは いやです。', romaji: 'setsuyaku wa ii desu ga kechi wa iya desu.', meaning: '절약은 좋지만 인색한 것은 싫습니다.' },
        { jp: 'けちな ことは いわずに わけましょう。', romaji: 'kechi na koto wa iwazu ni wakemashou.', meaning: '야박하게 굴지 말고 나눕시다.' }
      ]
    },
    {
      id: 'na_b036', category: 'na_adj', jp: 'なまいき', kanji: '生意気', romaji: 'namaiki', meaning: '건방지다', emoji: '🤨',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '生(날 생) + 意(뜻 의) + 気(기운 기)',
      collocations: [{ jp: 'なまいきな たいど', meaning: '건방진 태도' }, { jp: 'なまいきな こども', meaning: '건방진 아이' }],
      examples: [
        { jp: 'なまいきな ことを いって ごめんなさい。', romaji: 'namaiki na koto o itte gomennasai.', meaning: '건방진 말을 해서 죄송합니다.' },
        { jp: 'あの子は ちょっと なまいきですね。', romaji: 'ano ko wa chotto namaiki desu ne.', meaning: '저 아이는 조금 건방지네요.' },
        { jp: 'なまいきな いいかたは やめましょう。', romaji: 'namaiki na iikata wa yamemashou.', meaning: '건방진 말투는 그만둡시다.' }
      ]
    },
    {
      id: 'na_b037', category: 'na_adj', jp: 'おくびょう', kanji: 'おくびょう', romaji: 'okubyou', meaning: '겁이 많다 / 소심하다', emoji: '🐥',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '臆(가슴 억) + 病(병 병)',
      collocations: [{ jp: 'おくびょうな せいかく', meaning: '소심한 성격' }, { jp: 'おくびょうな いぬ', meaning: '겁 많은 강아지' }],
      examples: [
        { jp: 'この ねこは とても おくびょうです。', romaji: 'kono neko wa totemo okubyou desu.', meaning: '이 고양이는 매우 겁이 많습니다.' },
        { jp: 'しっぱいを おそれて おくびょうに なりました。', romaji: 'shippai o osorete okubyou ni narimashita.', meaning: '실패가 두려워 소심해졌습니다.' },
        { jp: 'おくびょうな ひとでも ちょうせんできます。', romaji: 'okubyou na hito demo chousen dekimasu.', meaning: '겁이 많은 사람도 도전할 수 있습니다.' }
      ]
    },
    {
      id: 'na_b038', category: 'na_adj', jp: 'がんこ', kanji: '頑固', romaji: 'ganko', meaning: '고집이 세다 / 완고하다', emoji: '🪨',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '頑(완고할 완) + 固(굳을 고)',
      collocations: [{ jp: 'がんこな ひと', meaning: '고집 센 사람' }, { jp: 'がんこな よごれ', meaning: '찌든 때' }],
      examples: [
        { jp: 'そふは すこし がんこな せいかくです。', romaji: 'sofu wa sukoshi ganko na seikaku desu.', meaning: '할아버지는 조금 고집이 센 성격입니다.' },
        { jp: 'がんこな よごれが おちました。', romaji: 'ganko na yogore ga ochimashita.', meaning: '찌든 때가 빠졌습니다.' },
        { jp: 'そんなに がんこに ならないで。', romaji: 'sonna ni ganko ni naranaide.', meaning: '그렇게 고집부리지 마.' }
      ]
    },
    {
      id: 'na_b039', category: 'na_adj', jp: 'かっぱつ', kanji: 'かっぱつ', romaji: 'kappatsu', meaning: '활발하다', emoji: '🤸',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '活(살 활) + 発(필 발)',
      collocations: [{ jp: 'かっぱつな こども', meaning: '활발한 아이' }, { jp: 'かっぱつな ぎろん', meaning: '활발한 토론' }],
      examples: [
        { jp: 'いもうとは とても かっぱつです。', romaji: 'imouto wa totemo kappatsu desu.', meaning: '여동생은 매우 활발합니다.' },
        { jp: 'きょうしつで かっぱつな ぎろんが ありました。', romaji: 'kyoushitsu de kappatsu na giron ga arimashita.', meaning: '교실에서 활발한 토론이 있었습니다.' },
        { jp: 'かっぱつに うごいて げんきです。', romaji: 'kappatsu ni ugoite genki desu.', meaning: '활발하게 움직여서 건강합니다.' }
      ]
    },
    {
      id: 'na_b040', category: 'na_adj', jp: 'きまぐれ', kanji: '気まぐれ', romaji: 'kimagure', meaning: '변덕스럽다', emoji: '🐈',
      situation: ['성격·태도·성향'], level: 3,
      kanjiNote: '気(기운 기)',
      collocations: [{ jp: 'きまぐれな てんき', meaning: '변덕스러운 날씨' }, { jp: 'きまぐれな ねこ', meaning: '변덕스러운 고양이' }],
      examples: [
        { jp: 'あきの てんきは きまぐれです。', romaji: 'aki no tenki wa kimagure desu.', meaning: '가을 날씨는 변덕스럽습니다.' },
        { jp: 'ねこは とても きまぐれな どうぶつです。', romaji: 'neko wa totemo kimagure na doubutsu desu.', meaning: '고양이는 매우 변덕스러운 동물입니다.' },
        { jp: 'きまぐれな きぶん で パンを かいました。', romaji: 'kimagure na kibun de pan o kaimashita.', meaning: '변덕스러운 기분에 빵을 샀습니다.' }
      ]
    },
    {
      id: 'na_b041', category: 'na_adj', jp: 'けんきょ', kanji: 'けんきょ', romaji: 'kenkyo', meaning: '겸손하다', emoji: '🙇‍♂️',
      situation: ['성격·태도·성향'], level: 4,
      kanjiNote: '謙(겸손할 겸) + 虚(빌 허)',
      collocations: [{ jp: 'けんきょな たいど', meaning: '겸손한 태도' }, { jp: 'けんきょな ひと', meaning: '겸손한 사람' }],
      examples: [
        { jp: 'かれは じょうずなのに とても けんきょです。', romaji: 'kare wa jouzu nanoni totemo kenkyo desu.', meaning: '그는 잘하는데도 매우 겸손합니다.' },
        { jp: 'けんきょな きもちを わすれません。', romaji: 'kenkyo na kimochi o wasuremasen.', meaning: '겸손한 마음을 잊지 않습니다.' },
        { jp: 'いつも けんきょに まなびたいです。', romaji: 'itsumo kenkyo ni manabitai desu.', meaning: '언제나 겸손하게 배우고 싶습니다.' }
      ]
    },
    {
      id: 'na_b042', category: 'na_adj', jp: 'きさく', kanji: '気さく', romaji: 'kisaku', meaning: '소탈하다 / 격의 없다', emoji: '😄',
      situation: ['성격·태도·성향'], level: 4,
      kanjiNote: '気(기운 기)',
      collocations: [{ jp: 'きさくな ひと', meaning: '소탈한 사람' }, { jp: 'きさくな せんせい', meaning: '편안한 선생님' }],
      examples: [
        { jp: 'しゃちょうは とても きさくな かたです。', romaji: 'shachou wa totemo kisaku na kata desu.', meaning: '사장님은 매우 소탈한 분이십니다.' },
        { jp: 'きさくに はなしかけて くれました。', romaji: 'kisaku ni hanashikakete kuremashita.', meaning: '격의 없이 말을 걸어 주셨습니다.' },
        { jp: 'きさくな ふんいきの おみせです。', romaji: 'kisaku na funiki no omise desu.', meaning: '편안한 분위기의 가게입니다.' }
      ]
    },
    // ==================== 외모·분위기·평가 ====================
    {
      id: 'na_b043', category: 'na_adj', jp: 'きれい', kanji: '綺麗', romaji: 'kirei', meaning: '예쁘다 / 깨끗하다', emoji: '✨',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '綺(비단 기) + 麗(고울 려) — 대표적인 い 끝 な형용사',
      collocations: [{ jp: 'きれいな はな', meaning: '예쁜 꽃' }, { jp: 'へやが きれい', meaning: '방이 깨끗함' }],
      examples: [
        { jp: 'この こうえんは とても きれいです。', romaji: 'kono kouen wa totemo kirei desu.', meaning: '이 공원은 매우 깨끗합니다.' },
        { jp: 'きれいな けしきを みました。', romaji: 'kirei na keshiki o mimashita.', meaning: '아름다운 경치를 봤습니다.' },
        { jp: 'へやを きれいに そうじしました。', romaji: 'heya o kirei ni souji shimashita.', meaning: '방을 깨끗하게 청소했습니다.' }
      ]
    },
    {
      id: 'na_b044', category: 'na_adj', jp: 'ゆうめい', kanji: '有名', romaji: 'yuumei', meaning: '유명하다', emoji: '🌟',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '有(있을 유) + 名(이름 명) — 대표적인 い 끝 な형용사',
      collocations: [{ jp: 'ゆうめいな おてら', meaning: '유명한 절' }, { jp: 'ゆうめいな みせ', meaning: '유명한 가게' }],
      examples: [
        { jp: 'きょうとは ゆうめいな かんこうちです。', romaji: 'kyouto wa yuumei na kankouchi desu.', meaning: '교토는 유명한 관광지입니다.' },
        { jp: 'ここには ゆうめいな ラーメンやが あります。', romaji: 'koko ni wa yuumei na raamenya ga arimasu.', meaning: '여기에는 유명한 라멘집이 있습니다.' },
        { jp: 'せかいじゅうで ゆうめいに なりました。', romaji: 'sekaijuu de yuumei ni narimashita.', meaning: '전 세계적으로 유명해졌습니다.' }
      ]
    },
    {
      id: 'na_b045', category: 'na_adj', jp: 'すてき', kanji: '素敵', romaji: 'suteki', meaning: '멋지다 / 근사하다', emoji: '💐',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '素(본디 소) + 敵(대적할 적)',
      collocations: [{ jp: 'すてきな カフェ', meaning: '멋진 카페' }, { jp: 'すてきな ふく', meaning: '근사한 옷' }],
      examples: [
        { jp: 'とても すてきな プレゼントですね。', romaji: 'totemo suteki na purezento desu ne.', meaning: '정말 멋진 선물이네요.' },
        { jp: 'すてきな おみせで ごはんを たべました。', romaji: 'suteki na omise de gohan o tabemashita.', meaning: '근사한 가게에서 밥을 먹었습니다.' },
        { jp: 'きょうの ふくは すてきですよ。', romaji: 'kyou no fuku wa suteki desu yo.', meaning: '오늘 옷이 멋지네요.' }
      ]
    },
    {
      id: 'na_b046', category: 'na_adj', jp: 'はで', kanji: '派手', romaji: 'hade', meaning: '화려하다', emoji: '🎉',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '派(갈래 파) + 手(손 수)',
      collocations: [{ jp: 'はでな いろ', meaning: '화려한 색' }, { jp: 'はでな ふく', meaning: '화려한 옷' }],
      examples: [
        { jp: 'きょうの ドレスは とても はでです。', romaji: 'kyou no doresu wa totemo hade desu.', meaning: '오늘 드레스는 매우 화려합니다.' },
        { jp: 'はでな いろは すこし にがてです。', romaji: 'hade na iro wa sukoshi nigate desu.', meaning: '화려한 색은 조금 어렵습니다.' },
        { jp: 'はでに いわいましょう。', romaji: 'hade ni iwaimashou.', meaning: '화려하게 축하합시다.' }
      ]
    },
    {
      id: 'na_b047', category: 'na_adj', jp: 'じみ', kanji: '地味', romaji: 'jimi', meaning: '수수하다 / 밋밋하다', emoji: '🧥',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '地(땅 지) + 味(맛 미)',
      collocations: [{ jp: 'じみな いろ', meaning: '수수한 색' }, { jp: 'じみな さぎょう', meaning: '눈에 안 띄는 작업' }],
      examples: [
        { jp: 'じみな いろの ふくが らくです。', romaji: 'jimi na iro no fuku ga raku desu.', meaning: '수수한 색 옷이 편합니다.' },
        { jp: 'おとなしく て じみな ふんいきです。', romaji: 'otonashikute jimi na funiki desu.', meaning: '차분하고 수수한 분위기입니다.' },
        { jp: 'まいにちの れんしゅうは じみですが だいじです。', romaji: 'mainichi no renshuu wa jimi desu ga daiji desu.', meaning: '매일 연습은 수수하지만 중요합니다.' }
      ]
    },
    {
      id: 'na_b048', category: 'na_adj', jp: 'しずか', kanji: '静か', romaji: 'shizuka', meaning: '조용하다', emoji: '🤫',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '静(고요할 정)',
      collocations: [{ jp: 'しずかな へや', meaning: '조용한 방' }, { jp: 'しずかな としょかん', meaning: '조용한 도서관' }],
      examples: [
        { jp: 'この としょかんは とても しずかです。', romaji: 'kono toshokan wa totemo shizuka desu.', meaning: '이 도서관은 매우 조용합니다.' },
        { jp: 'しずかな ところで べんきょうしたいです。', romaji: 'shizuka na tokoro de benkyou shitai desu.', meaning: '조용한 곳에서 공부하고 싶습니다.' },
        { jp: 'よるは しずかに してください。', romaji: 'yoru wa shizuka ni shite kudasai.', meaning: '밤에는 조용히 해 주세요.' }
      ]
    },
    {
      id: 'na_b049', category: 'na_adj', jp: 'にぎやか', kanji: '賑やか', romaji: 'nigiyaka', meaning: '번화하다 / 활기차다', emoji: '🏮',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '賑(구휼할 진)',
      collocations: [{ jp: 'にぎやかな まち', meaning: '번화한 거리' }, { jp: 'にぎやかな パーティー', meaning: '활기찬 파티' }],
      examples: [
        { jp: 'しぶやは いつも にぎやかです。', romaji: 'shibuya wa itsumo nigiyaka desu.', meaning: '시부야는 언제나 번화합니다.' },
        { jp: 'にぎやかな いざかやに いきました。', romaji: 'nigiyaka na izakaya ni ikimashita.', meaning: '활기찬 이자카야에 갔습니다.' },
        { jp: 'こどもたちが きて いえが にぎやかに なりました。', romaji: 'kodomotachi ga kite ie ga nigiyaka ni narimashita.', meaning: '아이들이 와서 집이 활기차졌습니다.' }
      ]
    },
    {
      id: 'na_b050', category: 'na_adj', jp: 'りっぱ', kanji: '立派', romaji: 'rippa', meaning: '훌륭하다 / 늠름하다', emoji: '🏆',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '立(설 립) + 派(갈래 파)',
      collocations: [{ jp: 'りっぱな いえ', meaning: '훌륭한 집' }, { jp: 'りっぱな おとな', meaning: '훌륭한 어른' }],
      examples: [
        { jp: 'とても りっぱな たてものですね。', romaji: 'totemo rippa na tatemono desu ne.', meaning: '정말 훌륭한 건물이네요.' },
        { jp: 'りっぱな けっかを のこしました。', romaji: 'rippa na kekka o nokoshimashita.', meaning: '훌륭한 결과를 남겼습니다.' },
        { jp: 'かれは りっぱに せいちょうしました。', romaji: 'kare wa rippa ni seichou shimashita.', meaning: '그는 훌륭하게 성장했습니다.' }
      ]
    },
    {
      id: 'na_b051', category: 'na_adj', jp: 'へん', kanji: '変', romaji: 'hen', meaning: '이상하다', emoji: '🤨',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '変(변할 변)',
      collocations: [{ jp: 'へんな おと', meaning: '이상한 소리' }, { jp: 'へんな かお', meaning: '이상한 얼굴' }],
      examples: [
        { jp: 'きょうは すこし へんな てんきです。', romaji: 'kyou wa sukoshi hen na tenki desu.', meaning: '오늘은 조금 이상한 날씨입니다.' },
        { jp: 'どこからか へんな おとが します。', romaji: 'dokokara ka hen na oto ga shimasu.', meaning: '어디선가 이상한 소리가 납니다.' },
        { jp: 'この ケーキ、あじが へんですね。', romaji: 'kono keeki, aji ga hen desu ne.', meaning: '이 케이크, 맛이 이상하네요.' }
      ]
    },
    {
      id: 'na_b052', category: 'na_adj', jp: 'ふしぎ', kanji: '不思議', romaji: 'fushigi', meaning: '신기하다 / 불가사의하다', emoji: '🔮',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '不(아닐 불) + 思(생각 사) + 議(의논할 의)',
      collocations: [{ jp: 'ふしぎな はなし', meaning: '신기한 이야기' }, { jp: 'ふしぎな けいけん', meaning: '신기한 경험' }],
      examples: [
        { jp: 'にほんごには ふしぎな ひょうげんが あります。', romaji: 'nihongo ni wa fushigi na hyougen ga arimasu.', meaning: '일본어에는 신기한 표현이 있습니다.' },
        { jp: 'それは ほんとうに ふしぎですね。', romaji: 'sore wa hontou ni fushigi desu ne.', meaning: '그것은 정말 신기하네요.' },
        { jp: 'ふしぎな ゆめを みました。', romaji: 'fushigi na yume o mimashita.', meaning: '신기한 꿈을 꿨습니다.' }
      ]
    },
    {
      id: 'na_b053', category: 'na_adj', jp: 'おしゃれ', kanji: 'お洒落', romaji: 'oshare', meaning: '멋쟁이다 / 세련되다', emoji: '👗',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '일상에서 카페·옷·분위기에 매우 자주 사용',
      collocations: [{ jp: 'おしゃれな カフェ', meaning: '세련된 카페' }, { jp: 'おしゃれな ひと', meaning: '멋쟁이' }],
      examples: [
        { jp: 'この まちには おしゃれな みせが おおいです。', romaji: 'kono machi ni wa oshare na mise ga ooi desu.', meaning: '이 거리에는 세련된 가게가 많습니다.' },
        { jp: 'とても おしゃれな ふくですね。', romaji: 'totemo oshare na fuku desu ne.', meaning: '정말 세련된 옷이네요.' },
        { jp: 'おしゃれな へやに すみたいです。', romaji: 'oshare na heya ni sumitai desu.', meaning: '세련된 방에 살고 싶습니다.' }
      ]
    },
    {
      id: 'na_b054', category: 'na_adj', jp: 'じょうひん', kanji: '上品', romaji: 'jouhin', meaning: '우아하다 / 품위 있다', emoji: '🍵',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '上(위 상) + 品(물건 품)',
      collocations: [{ jp: 'じょうひんな あじ', meaning: '품위 있는 맛' }, { jp: 'じょうひんな ふくそう', meaning: '우아한 복장' }],
      examples: [
        { jp: 'この おかしは じょうひんな あじです。', romaji: 'kono okashi wa jouhin na aji desu.', meaning: '이 과자는 고급스럽고 우아한 맛입니다.' },
        { jp: 'じょうひんな はなしかたを します。', romaji: 'jouhin na hanashikata o shimasu.', meaning: '품위 있는 말투를 씁니다.' },
        { jp: 'いろづかいが とても じょうひんです。', romaji: 'irozukai ga totemo jouhin desu.', meaning: '색 조합이 매우 우아합니다.' }
      ]
    },
    {
      id: 'na_b055', category: 'na_adj', jp: 'げひん', kanji: '下品', romaji: 'gehin', meaning: '천박하다 / 저속하다', emoji: '👎',
      situation: ['외모·분위기·평가'], level: 4,
      kanjiNote: '下(아래 하) + 品(물건 품)',
      collocations: [{ jp: 'げひんな じょうだん', meaning: '저속한 농담' }, { jp: 'げひんな たいど', meaning: '품위 없는 태도' }],
      examples: [
        { jp: 'げひんな ことばは つかいません。', romaji: 'gehin na kotoba wa tsukaimasen.', meaning: '천박한 말은 쓰지 않습니다.' },
        { jp: 'そんな げひんな わらいかたは だめです。', romaji: 'sonna gehin na waraikata wa dame desu.', meaning: '그런 품위 없는 웃음소리는 안 됩니다.' },
        { jp: 'すこし げひんな いろですね。', romaji: 'sukoshi gehin na iro desu ne.', meaning: '조금 촌스럽고 천박한 색이네요.' }
      ]
    },
    {
      id: 'na_b056', category: 'na_adj', jp: 'おおげさ', kanji: '大げさ', romaji: 'oogesa', meaning: '과장되다 / 호들갑스럽다', emoji: '🎭',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '大(큰 대)',
      collocations: [{ jp: 'おおげさな ひょうげん', meaning: '과장된 표현' }, { jp: 'おおげさな はなし', meaning: '허풍 섞인 이야기' }],
      examples: [
        { jp: 'それは すこし おおげさですよ。', romaji: 'sore wa sukoshi oogesa desu yo.', meaning: '그것은 조금 과장되었어요.' },
        { jp: 'おおげさな たいどに わらいました。', romaji: 'oogesa na taido ni waraimashita.', meaning: '호들갑스러운 태도에 웃었습니다.' },
        { jp: 'おおげさに いう ひつようは ありません。', romaji: 'oogesa ni iu hitsuyou wa arimasen.', meaning: '과장해서 말할 필요는 없습니다.' }
      ]
    },
    {
      id: 'na_b057', category: 'na_adj', jp: 'ハンサム', kanji: 'ハンサム', romaji: 'hansamu', meaning: '잘생기다', emoji: '😎',
      situation: ['외모·분위기·평가'], level: 1,
      kanjiNote: '외래어 기반 な형용사',
      collocations: [{ jp: 'ハンサムな ひと', meaning: '잘생긴 사람' }, { jp: 'ハンサムな はいゆう', meaning: '잘생긴 배우' }],
      examples: [
        { jp: 'あのかたは とても ハンサムですね。', romaji: 'ano kata wa totemo hansamu desu ne.', meaning: '저분은 정말 잘생기셨네요.' },
        { jp: 'ハンサムな いぬを みました。', romaji: 'hansamu na inu o mimashita.', meaning: '늠름하고 잘생긴 강아지를 봤습니다.' },
        { jp: 'おとうさんは わかい ころ ハンサムでした。', romaji: 'otousan wa wakai koro hansamu deshita.', meaning: '아버지는 젊었을 때 잘생기셨습니다.' }
      ]
    },
    {
      id: 'na_b058', category: 'na_adj', jp: 'チャーミング', kanji: 'チャーミング', romaji: 'chaamingu', meaning: '매력적이다 / 사랑스럽다', emoji: '🥰',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '외래어 기반 な형용사',
      collocations: [{ jp: 'チャーミングな えがお', meaning: '매력적인 미소' }, { jp: 'チャーミングな ひと', meaning: '사랑스러운 사람' }],
      examples: [
        { jp: 'かのじょは チャーミングな えがおです。', romaji: 'kanojo wa chaamingu na egao desu.', meaning: '그녀는 매력적인 미소를 가졌습니다.' },
        { jp: 'とても チャーミングな こえですね。', romaji: 'totemo chaamingu na koe desu ne.', meaning: '매우 매력적인 목소리네요.' },
        { jp: 'チャーミングな ふくそうが にあいます。', romaji: 'chaamingu na fukusou ga niaimasu.', meaning: '사랑스러운 옷차림이 어울립니다.' }
      ]
    },
    {
      id: 'na_b059', category: 'na_adj', jp: 'ユニーク', kanji: 'ユニーク', romaji: 'yuniiku', meaning: '독특하다 / 개성 있다', emoji: '🦄',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '외래어 기반 な형용사',
      collocations: [{ jp: 'ユニークな アイデア', meaning: '독특한 아이디어' }, { jp: 'ユニークな デザイン', meaning: '개성 있는 디자인' }],
      examples: [
        { jp: 'かれの はっそうは とても ユニークです。', romaji: 'kare no hassou wa totemo yuniiku desu.', meaning: '그의 발상은 매우 독특합니다.' },
        { jp: 'ユニークな かたちの ビルですね。', romaji: 'yuniiku na katachi no biru desu ne.', meaning: '독특한 모양의 빌딩이네요.' },
        { jp: 'ユニークな せんせいに おそわっています。', romaji: 'yuniiku na sensei ni osowatte imasu.', meaning: '개성 있는 선생님께 배우고 있습니다.' }
      ]
    },
    {
      id: 'na_b060', category: 'na_adj', jp: 'シンプル', kanji: 'シンプル', romaji: 'shinpuru', meaning: '단순하다 / 깔끔하다', emoji: '◻️',
      situation: ['외모·분위기·평가'], level: 2,
      kanjiNote: '외래어 기반 な형용사',
      collocations: [{ jp: 'シンプルな デザイン', meaning: '깔끔한 디자인' }, { jp: 'シンプルな ふく', meaning: '심플한 옷' }],
      examples: [
        { jp: 'わたしは シンプルな へやが すきです。', romaji: 'watashi wa shinpuru na heya ga suki desu.', meaning: '저는 깔끔한 방을 좋아합니다.' },
        { jp: 'せつめいは シンプルに おねがいします。', romaji: 'setsumei wa shinpuru ni onegaishimasu.', meaning: '설명은 간단하게 부탁드립니다.' },
        { jp: 'シンプルな りょうりが おいしいです。', romaji: 'shinpuru na ryouri ga oishii desu.', meaning: '단순한 요리가 맛있습니다.' }
      ]
    },
    {
      id: 'na_b061', category: 'na_adj', jp: 'みりょくてき', kanji: '魅力的', romaji: 'miryokuteki', meaning: '매력적이다', emoji: '💫',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '魅(매료할 매) + 力(힘 력) + 的(과녁 적)',
      collocations: [{ jp: 'みりょくてきな まち', meaning: '매력적인 도시' }, { jp: 'みりょくてきな てあん', meaning: '매력적인 제안' }],
      examples: [
        { jp: 'にほんは とても みりょくてきな くにです。', romaji: 'nihon wa totemo miryokuteki na kuni desu.', meaning: '일본은 매우 매력적인 나라입니다.' },
        { jp: 'みりょくてきな プランが たくさん あります。', romaji: 'miryokuteki na puran ga takusan arimasu.', meaning: '매력적인 플랜이 많이 있습니다.' },
        { jp: 'えがおが みりょくてきな ひとです。', romaji: 'egao ga miryokuteki na hito desu.', meaning: '미소가 매력적인 사람입니다.' }
      ]
    },
    {
      id: 'na_b062', category: 'na_adj', jp: 'ごうか', kanji: '豪華', romaji: 'gouka', meaning: '호화롭다 / 푸짐하다', emoji: '👑',
      situation: ['외모·분위기·평가'], level: 3,
      kanjiNote: '豪(호걸 호) + 華(빛날 화)',
      collocations: [{ jp: 'ごうかな ホテル', meaning: '호화로운 호텔' }, { jp: 'ごうかな しょくじ', meaning: '푸짐한 식사' }],
      examples: [
        { jp: 'きょうの ディナーは とても ごうかです。', romaji: 'kyou no dinaa wa totemo gouka desu.', meaning: '오늘 저녁 식사는 매우 호화롭습니다.' },
        { jp: 'ごうかな しょうひんが あたりました。', romaji: 'gouka na shouhin ga atarimashita.', meaning: '호화로운 경품에 당첨되었습니다.' },
        { jp: 'ごうかな おへやに とまりました。', romaji: 'gouka na oheya ni tomarimashita.', meaning: '고급스러운 방에 묵었습니다.' }
      ]
    },
    {
      id: 'na_b063', category: 'na_adj', jp: 'みじめ', kanji: '惨め', romaji: 'mijime', meaning: '비참하다 / 초라하다', emoji: '🥀',
      situation: ['외모·분위기·평가'], level: 4,
      kanjiNote: '惨(참혹할 참)',
      collocations: [{ jp: 'みじめな きもち', meaning: '비참한 기분' }, { jp: 'みじめな けっか', meaning: '초라한 결과' }],
      examples: [
        { jp: 'あめに ぬれて みじめな かっこうです。', romaji: 'ame ni nurete mijime na kakkou desu.', meaning: '비에 젖어서 초라한 꼴입니다.' },
        { jp: 'みじめな おもいを したくありません。', romaji: 'mijime na omoi o shitaku arimasen.', meaning: '비참한 기분을 느끼고 싶지 않습니다.' },
        { jp: 'じぶんが みじめに おもえました。', romaji: 'jibun ga mijime ni omoemashita.', meaning: '자신이 초라하게 느껴졌습니다.' }
      ]
    },
    // ==================== 상태·난이도·안전·건강 ====================
    {
      id: 'na_b064', category: 'na_adj', jp: 'だいじょうぶ', kanji: '大丈夫', romaji: 'daijoubu', meaning: '괜찮다', emoji: '🙆',
      situation: ['상태·난이도·안전·건강'], level: 1,
      kanjiNote: '大(큰 대) + 丈(어른 장) + 夫(사내 부)',
      collocations: [{ jp: 'だいじょうぶですか', meaning: '괜찮으세요?' }, { jp: 'じかんは だいじょうぶ', meaning: '시간은 괜찮음' }],
      examples: [
        { jp: 'すみません、だいじょうぶですか。はい、だいじょうぶです。', romaji: 'sumimasen, daijoubu desu ka. hai, daijoubu desu.', meaning: '죄송한데 괜찮으세요? 네, 괜찮습니다.' },
        { jp: 'あしたでも だいじょうぶですよ。', romaji: 'ashita demo daijoubu desu yo.', meaning: '내일이어도 괜찮아요.' },
        { jp: 'からだが だいじょうぶに なりました。', romaji: 'karada ga daijoubu ni narimashita.', meaning: '몸이 괜찮아졌습니다.' }
      ]
    },
    {
      id: 'na_b065', category: 'na_adj', jp: 'じょうぶ', kanji: '丈夫', romaji: 'joubu', meaning: '튼튼하다', emoji: '🛡️',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '丈(어른 장) + 夫(사내 부)',
      collocations: [{ jp: 'じょうぶな かばん', meaning: '튼튼한 가방' }, { jp: 'からだが じょうぶ', meaning: '몸이 튼튼함' }],
      examples: [
        { jp: 'この かばんは とても じょうぶです。', romaji: 'kono kaban wa totemo joubu desu.', meaning: '이 가방은 매우 튼튼합니다.' },
        { jp: 'じょうぶな からだを つくりたいです。', romaji: 'joubu na karada o tsukuritai desu.', meaning: '튼튼한 몸을 만들고 싶습니다.' },
        { jp: 'じょうぶな ふくろに いれて ください。', romaji: 'joubu na fukuro ni irete kudasai.', meaning: '튼튼한 봉투에 넣어 주세요.' }
      ]
    },
    {
      id: 'na_b066', category: 'na_adj', jp: 'けんこう', kanji: '健康', romaji: 'kenkou', meaning: '건강하다', emoji: '🥗',
      situation: ['상태·난이도·안전·건강'], level: 1,
      kanjiNote: '健(건강할 건) + 康(편안할 강)',
      collocations: [{ jp: 'けんこうな せいかつ', meaning: '건강한 생활' }, { jp: 'けんこうに いい', meaning: '건강에 좋다' }],
      examples: [
        { jp: 'まいにち あるいて とても けんこうです。', romaji: 'mainichi aruite totemo kenkou desu.', meaning: '매일 걸어서 매우 건강합니다.' },
        { jp: 'けんこうな しょくじを こころがけます。', romaji: 'kenkou na shokuji o kokorogakemasu.', meaning: '건강한 식사를 하려고 신경 씁니다.' },
        { jp: 'けんこうが いちばん だいじです。', romaji: 'kenkou ga ichiban daiji desu.', meaning: '건강이 가장 중요합니다.' }
      ]
    },
    {
      id: 'na_b067', category: 'na_adj', jp: 'かんたん', kanji: '簡単', romaji: 'kantan', meaning: '간단하다 / 쉽다', emoji: '👌',
      situation: ['상태·난이도·안전·건강'], level: 1,
      kanjiNote: '簡(간략할 간) + 単(홑 단)',
      collocations: [{ jp: 'かんたんな もんだい', meaning: '쉬운 문제' }, { jp: 'かんたんな りょうり', meaning: '간단한 요리' }],
      examples: [
        { jp: 'この テストは とても かんたんです。', romaji: 'kono tesuto wa totemo kantan desu.', meaning: '이 테스트는 매우 쉽습니다.' },
        { jp: 'かんたんに つくれる ケーキです。', romaji: 'kantan ni tsukureru keeki desu.', meaning: '간단하게 만들 수 있는 케이크입니다.' },
        { jp: 'かんたんな にほんごで はなして ください。', romaji: 'kantan na nihongo de hanashite kudasai.', meaning: '쉬운 일본어로 말해 주세요.' }
      ]
    },
    {
      id: 'na_b068', category: 'na_adj', jp: 'ふくざつ', kanji: '複雑', romaji: 'fukuzatsu', meaning: '복잡하다', emoji: '🧩',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '複(겹칠 복) + 雑(섞일 잡)',
      collocations: [{ jp: 'ふくざつな みち', meaning: '복잡한 길' }, { jp: 'ふくざつな きもち', meaning: '복잡한 마음' }],
      examples: [
        { jp: 'とうきょうの ちかてつは すこし ふくざつです。', romaji: 'toukyou no chikatetsu wa sukoshi fukuzatsu desu.', meaning: '도쿄 지하철은 조금 복잡합니다.' },
        { jp: 'ふくざつな もんだいが おきました。', romaji: 'fukuzatsu na mondai ga okimashita.', meaning: '복잡한 문제가 생겼습니다.' },
        { jp: 'ふくざつな きもちで いっぱいです。', romaji: 'fukuzatsu na kimochi de ippai desu.', meaning: '복잡한 마음으로 가득합니다.' }
      ]
    },
    {
      id: 'na_b069', category: 'na_adj', jp: 'むり', kanji: '無理', romaji: 'muri', meaning: '무리다', emoji: '⛔',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '無(없을 무) + 理(이치 리)',
      collocations: [{ jp: 'むりな よてい', meaning: '무리한 일정' }, { jp: 'むりを しない', meaning: '무리하지 않음' }],
      examples: [
        { jp: 'きょうじゅうに おわるのは むりです。', romaji: 'kyoujuu ni owaru no wa muri desu.', meaning: '오늘 안에 끝나는 것은 무리입니다.' },
        { jp: 'むりな うんどうは きけんです。', romaji: 'muri na undou wa kiken desu.', meaning: '무리한 운동은 위험합니다.' },
        { jp: 'むりを しないで やすんで ください。', romaji: 'muri o shinaide yasunde kudasai.', meaning: '무리하지 말고 쉬세요.' }
      ]
    },
    {
      id: 'na_b070', category: 'na_adj', jp: 'あんぜん', kanji: '安全', romaji: 'anzen', meaning: '안전하다', emoji: '🛟',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '安(편안 안) + 全(온전할 전)',
      collocations: [{ jp: 'あんぜんな ばしょ', meaning: '안전한 장소' }, { jp: 'あんぜんな まち', meaning: '안전한 도시' }],
      examples: [
        { jp: 'この まちは よるでも あんぜんです。', romaji: 'kono machi wa yoru demo anzen desu.', meaning: '이 도시는 밤에도 안전합니다.' },
        { jp: 'あんぜんな ほうほうを えらびましょう。', romaji: 'anzen na houhou o erabimashou.', meaning: '안전한 방법을 고릅시다.' },
        { jp: 'あんぜんに うんてんして ください。', romaji: 'anzen ni unten shite kudasai.', meaning: '안전하게 운전해 주세요.' }
      ]
    },
    {
      id: 'na_b071', category: 'na_adj', jp: 'きけん', kanji: '危険', romaji: 'kiken', meaning: '위험하다', emoji: '⚠️',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '危(위태할 위) + 険(험할 험)',
      collocations: [{ jp: 'きけんな ばしょ', meaning: '위험한 장소' }, { jp: 'きけんな あそび', meaning: '위험한 놀이' }],
      examples: [
        { jp: 'よる おそく あるくのは きけんです。', romaji: 'yoru osoku aruku no wa kiken desu.', meaning: '밤늦게 걷는 것은 위험합니다.' },
        { jp: 'ここは きけんですから はいらないで ください。', romaji: 'koko wa kiken desu kara hairanaide kudasai.', meaning: '여기는 위험하니 들어가지 마세요.' },
        { jp: 'きけんな ことは やめましょう。', romaji: 'kiken na koto wa yamemashou.', meaning: '위험한 일은 그만둡시다.' }
      ]
    },
    {
      id: 'na_b072', category: 'na_adj', jp: 'たしか', kanji: '確か', romaji: 'tashika', meaning: '확실하다', emoji: '✅',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '確(굳을 확)',
      collocations: [{ jp: 'たしかな じょうほう', meaning: '확실한 정보' }, { jp: 'たしかな きおく', meaning: '확실한 기억' }],
      examples: [
        { jp: 'たしか あしたは あめだったと おもいます。', romaji: 'tashika ashita wa ame datta to omoimasu.', meaning: '확실히 내일은 비였던 것 같습니다.' },
        { jp: 'たしかな ことは まだ わかりません。', romaji: 'tashika na koto wa mada wakarimasen.', meaning: '확실한 것은 아직 모릅니다.' },
        { jp: 'たしかに わたしも そう おもいます。', romaji: 'tashika ni watashi mo sou omoimasu.', meaning: '확실히 저도 그렇게 생각합니다.' }
      ]
    },
    {
      id: 'na_b073', category: 'na_adj', jp: 'あいまい', kanji: '曖昧', romaji: 'aimai', meaning: '애매하다 / 불분명하다', emoji: '🌫️',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '曖(희미할 애) + 昧(어두울 매)',
      collocations: [{ jp: 'あいまいな へんじ', meaning: '애매한 대답' }, { jp: 'あいまいな きおく', meaning: '흐릿한 기억' }],
      examples: [
        { jp: 'あいまいな いいかたは やめて ください。', romaji: 'aimai na iikata wa yamete kudasai.', meaning: '애매한 말투는 그만해 주세요.' },
        { jp: 'きおくが すこし あいまいです。', romaji: 'kioku ga sukoshi aimai desu.', meaning: '기억이 조금 흐릿합니다.' },
        { jp: 'あいまいな ままに しない ほうが いいです。', romaji: 'aimai na mama ni shinai hou ga ii desu.', meaning: '애매한 채로 두지 않는 편이 좋습니다.' }
      ]
    },
    {
      id: 'na_b074', category: 'na_adj', jp: 'むだ', kanji: '無駄', romaji: 'muda', meaning: '헛되다 / 낭비다', emoji: '🗑️',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '無(없을 무) + 駄(짐 타)',
      collocations: [{ jp: 'むだな じかん', meaning: '헛된 시간' }, { jp: 'むだづかい', meaning: '낭비' }],
      examples: [
        { jp: 'むだな かいものは したくありません。', romaji: 'muda na kaimono wa shitaku arimasen.', meaning: '쓸데없는 쇼핑은 하고 싶지 않습니다.' },
        { jp: 'じかんを むだに しないで ください。', romaji: 'jikan o muda ni shinaide kudasai.', meaning: '시간을 낭비하지 마세요.' },
        { jp: 'べんきょうは けっして むだでは ありません。', romaji: 'benkyou wa kesshite muda de wa arimasen.', meaning: '공부는 결코 헛되지 않습니다.' }
      ]
    },
    {
      id: 'na_b075', category: 'na_adj', jp: 'せいけつ', kanji: '清潔', romaji: 'seiketsu', meaning: '청결하다', emoji: '🧼',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '清(맑을 청) + 潔(깨끗할 결)',
      collocations: [{ jp: 'せいけつな へや', meaning: '청결한 방' }, { jp: 'せいけつな ふく', meaning: '깔끔한 옷' }],
      examples: [
        { jp: 'この ホテルは とても せいけつです。', romaji: 'kono hoteru wa totemo seiketsu desu.', meaning: '이 호텔은 매우 청결합니다.' },
        { jp: 'てを いつも せいけつに たもちます。', romaji: 'te o itsumo seiketsu ni tamochimasu.', meaning: '손을 언제나 청결하게 유지합니다.' },
        { jp: 'せいけつな ふくを きて いきました。', romaji: 'seiketsu na fuku o kite ikimashita.', meaning: '깔끔한 옷을 입고 갔습니다.' }
      ]
    },
    {
      id: 'na_b076', category: 'na_adj', jp: 'ふけつ', kanji: '不潔', romaji: 'fuketsu', meaning: '불결하다', emoji: '🦠',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '不(아닐 불) + 潔(깨끗할 결)',
      collocations: [{ jp: 'ふけつな へや', meaning: '불결한 방' }, { jp: 'ふけつな ばしょ', meaning: '비위생적인 곳' }],
      examples: [
        { jp: 'その トイレは すこし ふけつでした。', romaji: 'sono toire wa sukoshi fuketsu deshita.', meaning: '그 화장실은 조금 불결했습니다.' },
        { jp: 'ふけつな てで たべては だめです。', romaji: 'fuketsu na te de tabete wa dame desu.', meaning: '더러운 손으로 먹으면 안 됩니다.' },
        { jp: 'へやが ふけつに ならない ように そうじします。', romaji: 'heya ga fuketsu ni naranai you ni souji shimasu.', meaning: '방이 불결해지지 않도록 청소합니다.' }
      ]
    },
    {
      id: 'na_b077', category: 'na_adj', jp: 'たいへん', kanji: '大変', romaji: 'taihen', meaning: '힘들다 / 큰일이다', emoji: '💦',
      situation: ['상태·난이도·안전·건강'], level: 1,
      kanjiNote: '大(큰 대) + 変(변할 변)',
      collocations: [{ jp: 'たいへんな しごと', meaning: '힘든 일' }, { jp: 'たいへんな じかん', meaning: '고된 시간' }],
      examples: [
        { jp: 'まいにちの しごとは とても たいへんです。', romaji: 'mainichi no shigoto wa totemo taihen desu.', meaning: '매일 일하는 것은 매우 힘듭니다.' },
        { jp: 'たいへんでしたね。おつかれさまでした。', romaji: 'taihen deshita ne. otsukaresama deshita.', meaning: '힘드셨겠네요. 수고하셨습니다.' },
        { jp: 'たいへんな ことに なりました。', romaji: 'taihen na koto ni narimashita.', meaning: '큰일이 났습니다.' }
      ]
    },
    {
      id: 'na_b078', category: 'na_adj', jp: 'きゅうくつ', kanji: '窮屈', romaji: 'kyuukutsu', meaning: '갑갑하다 / 답답하다', emoji: '🧥',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '窮(다할 궁) + 屈(굽힐 굴)',
      collocations: [{ jp: 'きゅうくつな くつ', meaning: '끼는 신발' }, { jp: 'きゅうくつな へや', meaning: '답답한 방' }],
      examples: [
        { jp: 'この ズボンは すこし きゅうくつです。', romaji: 'kono zubon wa sukoshi kyuukutsu desu.', meaning: '이 바지는 조금 꽉 낍니다.' },
        { jp: 'きゅうくつな きぶんに なりました。', romaji: 'kyuukutsu na kibun ni narimashita.', meaning: '갑갑한 기분이 들었습니다.' },
        { jp: 'でんしゃが こんでいて きゅうくつです。', romaji: 'densha ga konde ite kyuukutsu desu.', meaning: '전철이 붐벼서 답답합니다.' }
      ]
    },
    {
      id: 'na_b079', category: 'na_adj', jp: 'へいき', kanji: '平気', romaji: 'heiki', meaning: '아무렇지도 않다 / 태연하다', emoji: '😌',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '平(평평할 평) + 気(기운 기)',
      collocations: [{ jp: 'へいきな かお', meaning: '태연한 얼굴' }, { jp: 'さむくても へいき', meaning: '추워도 끄떡없음' }],
      examples: [
        { jp: 'からい ものでも わたしは へいきです。', romaji: 'karai mono demo watashi wa heiki desu.', meaning: '매운 음식이라도 저는 괜찮습니다.' },
        { jp: 'ころびましたが へいきです。', romaji: 'korobimashita ga heiki desu.', meaning: '넘어졌지만 아무렇지 않습니다.' },
        { jp: 'へいきな ふりを しないで ください。', romaji: 'heiki na furi o shinaide kudasai.', meaning: '괜찮은 척하지 마세요.' }
      ]
    },
    {
      id: 'na_b080', category: 'na_adj', jp: 'あんてい', kanji: 'あんてい', romaji: 'antei', meaning: '안정적이다', emoji: '⚖️',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '安(편안 안) + 定(정할 정)',
      collocations: [{ jp: 'あんていな せいかつ', meaning: '안정된 생활' }, { jp: 'あんていした しごと', meaning: '안정적인 일' }],
      examples: [
        { jp: 'きもちが あんていしています。', romaji: 'kimochi ga antei shite imasu.', meaning: '마음이 안정되어 있습니다.' },
        { jp: 'あんていな かんきょうが ほしいです。', romaji: 'antei na kankyou ga hoshii desu.', meaning: '안정적인 환경을 원합니다.' },
        { jp: 'てんきが あんていする と いいですね。', romaji: 'tenki ga antei suru to ii desu ne.', meaning: '날씨가 안정되면 좋겠네요.' }
      ]
    },
    {
      id: 'na_b081', category: 'na_adj', jp: 'びょうき', kanji: '病気', romaji: 'byouki', meaning: '병들다 / 아프다', emoji: '🤒',
      situation: ['상태·난이도·안전·건강'], level: 1,
      kanjiNote: '病(병 병) + 気(기운 기)',
      collocations: [{ jp: 'びょうきに なる', meaning: '병에 걸리다' }, { jp: 'おもい びょうき', meaning: '큰 병' }],
      examples: [
        { jp: 'きのうは びょうきで がっこうを やすみました。', romaji: 'kinou wa byouki de gakkou o yasumimashita.', meaning: '어제는 아파서 학교를 쉬었습니다.' },
        { jp: 'びょうきに ならない ように きをつけます。', romaji: 'byouki ni naranai you ni ki o tsukemasu.', meaning: '아프지 않도록 조심합니다.' },
        { jp: 'はやく びょうきが なおりますように。', romaji: 'hayaku byouki ga naorimasu you ni.', meaning: '빨리 병이 낫기를 바랍니다.' }
      ]
    },
    {
      id: 'na_b082', category: 'na_adj', jp: 'せいじょう', kanji: '正常', romaji: 'seijou', meaning: '정상적이다', emoji: '🟢',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '正(바를 정) + 常(항상 상)',
      collocations: [{ jp: 'せいじょうな じょうたい', meaning: '정상적인 상태' }, { jp: 'せいじょうに うごく', meaning: '정상적으로 작동함' }],
      examples: [
        { jp: 'でんしゃは せいじょうに うんてんしています。', romaji: 'densha wa seijou ni unten shite imasu.', meaning: '전철은 정상 운행 중입니다.' },
        { jp: 'パソコンが せいじょうに もどりました。', romaji: 'pasokon ga seijou ni modorimashita.', meaning: '컴퓨터가 정상으로 돌아왔습니다.' },
        { jp: 'けんさの けっかは せいじょうでした。', romaji: 'kensa no kekka wa seijou deshita.', meaning: '검사 결과는 정상이었습니다.' }
      ]
    },
    {
      id: 'na_b083', category: 'na_adj', jp: 'いじょう', kanji: '異常', romaji: 'ijou', meaning: '이상하다 / 비정상적이다', emoji: '🚨',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '異(다를 이) + 常(항상 상)',
      collocations: [{ jp: 'いじょうな あつさ', meaning: '이상 더위' }, { jp: 'いじょうが ない', meaning: '이상이 없음' }],
      examples: [
        { jp: 'きょうは いじょうな あつさですね。', romaji: 'kyou wa ijou na atsusa desu ne.', meaning: '오늘은 이상할 정도로 덥네요.' },
        { jp: 'からだに いじょうは ありませんか。', romaji: 'karada ni ijou wa arimasen ka.', meaning: '몸에 이상은 없으신가요?' },
        { jp: 'いじょうな おとが きこえました。', romaji: 'ijou na oto ga kikoemashita.', meaning: '이상한 소리가 들렸습니다.' }
      ]
    },
    {
      id: 'na_b084', category: 'na_adj', jp: 'こんなん', kanji: 'こんなん', romaji: 'konnan', meaning: '곤란하다 / 어렵다', emoji: '🧗',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '困(곤할 곤) + 難(어려울 난)',
      collocations: [{ jp: 'こんなんな もんだい', meaning: '어려운 문제' }, { jp: 'こんなんな じょうきょう', meaning: '곤란한 상황' }],
      examples: [
        { jp: 'いま すぐ いくのは こんなんです。', romaji: 'ima sugu iku no wa konnan desu.', meaning: '지금 바로 가는 것은 어렵습니다.' },
        { jp: 'こんなんな ことでも あきらめません。', romaji: 'konnan na koto demo akiramemasen.', meaning: '어려운 일이라도 포기하지 않습니다.' },
        { jp: 'りかいするのが こんなんでした。', romaji: 'rikai suru no ga konnan deshita.', meaning: '이해하는 것이 어려웠습니다.' }
      ]
    },
    {
      id: 'na_b085', category: 'na_adj', jp: 'かんぺき', kanji: '完璧', romaji: 'kanpeki', meaning: '완벽하다', emoji: '💯',
      situation: ['상태·난이도·안전·건강'], level: 2,
      kanjiNote: '完(완전할 완) + 璧(구슬 벽)',
      collocations: [{ jp: 'かんぺきな じゅんび', meaning: '완벽한 준비' }, { jp: 'かんぺきな にほんご', meaning: '완벽한 일본어' }],
      examples: [
        { jp: 'きょうの はっぴょうは かんぺきでした。', romaji: 'kyou no happyou wa kanpeki deshita.', meaning: '오늘 발표는 완벽했습니다.' },
        { jp: 'かんぺきに おぼえるのは たいへんです。', romaji: 'kanpeki ni oboeru no wa taihen desu.', meaning: '완벽하게 외우는 것은 힘듭니다.' },
        { jp: 'かんぺきな プランを つくりましょう。', romaji: 'kanpeki na puran o tsukurimashou.', meaning: '완벽한 계획을 세웁시다.' }
      ]
    },
    {
      id: 'na_b086', category: 'na_adj', jp: 'あきらか', kanji: 'あきらか', romaji: 'akiraka', meaning: '분명하다 / 명백하다', emoji: '🔎',
      situation: ['상태·난이도·안전·건강'], level: 3,
      kanjiNote: '明(밝을 명)',
      collocations: [{ jp: 'あきらかな まちがい', meaning: '명백한 실수' }, { jp: 'あきらかな りゆう', meaning: '분명한 이유' }],
      examples: [
        { jp: 'それは あきらかな まちがいです。', romaji: 'sore wa akiraka na machigai desu.', meaning: '그것은 명백한 실수입니다.' },
        { jp: 'あきらかに じょうたつしましたね。', romaji: 'akiraka ni joutatsu shimashita ne.', meaning: '분명하게 실력이 늘었네요.' },
        { jp: 'りゆうが あきらかに なりました。', romaji: 'riyuu ga akiraka ni narimashita.', meaning: '이유가 분명해졌습니다.' }
      ]
    },
    // ==================== 편리함·일상·생활·환경 ====================
    {
      id: 'na_b087', category: 'na_adj', jp: 'べんり', kanji: '便利', romaji: 'benri', meaning: '편리하다', emoji: '📱',
      situation: ['편리함·일상·생활·환경'], level: 1,
      kanjiNote: '便(편할 편) + 利(이로울 리)',
      collocations: [{ jp: 'べんりな アプリ', meaning: '편리한 앱' }, { jp: 'べんりな ばしょ', meaning: '편리한 위치' }],
      examples: [
        { jp: 'この まちは こうつうが べんりです。', romaji: 'kono machi wa koutsuu ga benri desu.', meaning: '이 도시는 교통이 편리합니다.' },
        { jp: 'べんりな どうぐを かいました。', romaji: 'benri na dougu o kaimashita.', meaning: '편리한 도구를 샀습니다.' },
        { jp: 'コンビニが ちかくて べんりです。', romaji: 'konbini ga chikakute benri desu.', meaning: '편의점이 가까워서 편리합니다.' }
      ]
    },
    {
      id: 'na_b088', category: 'na_adj', jp: 'ふべん', kanji: '不便', romaji: 'fuben', meaning: '불편하다', emoji: '🚧',
      situation: ['편리함·일상·생활·환경'], level: 1,
      kanjiNote: '不(아닐 불) + 便(편할 편)',
      collocations: [{ jp: 'ふべんな ばしょ', meaning: '불편한 위치' }, { jp: 'せいかつが ふべん', meaning: '생활이 불편함' }],
      examples: [
        { jp: 'えきから とおくて ふべんです。', romaji: 'eki kara tookute fuben desu.', meaning: '역에서 멀어서 불편합니다.' },
        { jp: 'ふべんな ことが あれば おしえて ください。', romaji: 'fuben na koto ga areba oshiete kudasai.', meaning: '불편한 점이 있으면 알려 주세요.' },
        { jp: 'くるまが ないと すこし ふべんです。', romaji: 'kuruma ga nai to sukoshi fuben desu.', meaning: '차가 없으면 조금 불편합니다.' }
      ]
    },
    {
      id: 'na_b089', category: 'na_adj', jp: 'ひま', kanji: '暇', romaji: 'hima', meaning: '한가하다', emoji: '☕',
      situation: ['편리함·일상·생활·환경'], level: 1,
      kanjiNote: '暇(겨를 하)',
      collocations: [{ jp: 'ひまな じかん', meaning: '한가한 시간' }, { jp: 'あしたは ひま', meaning: '내일은 한가함' }],
      examples: [
        { jp: 'どようびは ひまですか。', romaji: 'doyoubi wa hima desu ka.', meaning: '토요일은 한가하세요?' },
        { jp: 'ひまな ときに ほんを よみます。', romaji: 'hima na toki ni hon o yomimasu.', meaning: '한가할 때 책을 읽습니다.' },
        { jp: 'きょうは とても ひまでした。', romaji: 'kyou wa totemo hima deshita.', meaning: '오늘은 매우 한가했습니다.' }
      ]
    },
    {
      id: 'na_b090', category: 'na_adj', jp: 'じゆう', kanji: '自由', romaji: 'jiyuu', meaning: '자유롭다', emoji: '🕊️',
      situation: ['편리함·일상·생활·환경'], level: 2,
      kanjiNote: '自(스스로 자) + 由(말미암을 유)',
      collocations: [{ jp: 'じゆうな じかん', meaning: '자유 시간' }, { jp: 'じゆうに えらぶ', meaning: '자유롭게 고르다' }],
      examples: [
        { jp: 'じゆうな ふんいきの かいしゃです。', romaji: 'jiyuu na funiki no kaisha desu.', meaning: '자유로운 분위기의 회사입니다.' },
        { jp: 'じゆうに つかって ください。', romaji: 'jiyuu ni tsukatte kudasai.', meaning: '자유롭게 사용해 주세요.' },
        { jp: 'あしたは じゆうな ひです。', romaji: 'ashita wa jiyuu na hi desu.', meaning: '내일은 자유로운 날입니다.' }
      ]
    },
    {
      id: 'na_b091', category: 'na_adj', jp: 'ふじゆう', kanji: '不自由', romaji: 'fujiyuu', meaning: '부자유스럽다 / 불편하다', emoji: '♿',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '不(아닐 불) + 自(스스로 자) + 由(말미암을 유)',
      collocations: [{ jp: 'せいかつが ふじゆう', meaning: '생활이 불편함' }, { jp: 'ふじゆうな おもい', meaning: '불편한 마음' }],
      examples: [
        { jp: 'おかねには ふじゆうしていません。', romaji: 'okane ni wa fujiyuu shite imasen.', meaning: '돈에는 부족함이 없습니다.' },
        { jp: 'あしを けがして ふじゆうです。', romaji: 'ashi o kega shite fujiyuu desu.', meaning: '다리를 다쳐서 불편합니다.' },
        { jp: 'ふじゆうな ところは ありませんか。', romaji: 'fujiyuu na tokoro wa arimasen ka.', meaning: '불편한 곳은 없으신가요?' }
      ]
    },
    {
      id: 'na_b092', category: 'na_adj', jp: 'ゆたか', kanji: '豊か', romaji: 'yutaka', meaning: '풍요롭다 / 풍부하다', emoji: '🌾',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '豊(풍년 풍)',
      collocations: [{ jp: 'ゆたかな しぜん', meaning: '풍부한 자연' }, { jp: 'ゆたかな けいけん', meaning: '풍부한 경험' }],
      examples: [
        { jp: 'この しまは しぜんが ゆたかです。', romaji: 'kono shima wa shizen ga yutaka desu.', meaning: '이 섬은 자연이 풍부합니다.' },
        { jp: 'ゆたかな せいかつを おくりたいです。', romaji: 'yutaka na seikatsu o okuritai desu.', meaning: '풍요로운 생활을 하고 싶습니다.' },
        { jp: 'こころが ゆたかに なります。', romaji: 'kokoro ga yutaka ni narimasu.', meaning: '마음이 풍요로워집니다.' }
      ]
    },
    {
      id: 'na_b093', category: 'na_adj', jp: 'びんぼう', kanji: '貧乏', romaji: 'binbou', meaning: '가난하다', emoji: '💸',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '貧(가난할 빈) + 乏(모자랄 핍)',
      collocations: [{ jp: 'びんぼうな せいかつ', meaning: '가난한 생활' }, { jp: 'びんぼうがくせい', meaning: '가난한 학생' }],
      examples: [
        { jp: 'がくせいの ころは びんぼうでした。', romaji: 'gakusei no koro wa binbou deshita.', meaning: '학생 시절에는 가난했습니다.' },
        { jp: 'びんぼうでも しあわせです。', romaji: 'binbou demo shiawase desu.', meaning: '가난해도 행복합니다.' },
        { jp: 'びんぼうに ならない ように はたらきます。', romaji: 'binbou ni naranai you ni hatarakimasu.', meaning: '가난해지지 않도록 일합니다.' }
      ]
    },
    {
      id: 'na_b094', category: 'na_adj', jp: 'いっぱんてき', kanji: '一般的', romaji: 'ippanteki', meaning: '일반적이다', emoji: '📊',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '一(한 일) + 般(일반 반) + 的(과녁 적)',
      collocations: [{ jp: 'いっぱんてきな いけん', meaning: '일반적인 의견' }, { jp: 'いっぱんてきな ほうほう', meaning: '일반적인 방법' }],
      examples: [
        { jp: 'にほんでは いっぱんてきな まなーです。', romaji: 'nihon de wa ippanteki na manaa desu.', meaning: '일본에서는 일반적인 매너입니다.' },
        { jp: 'いっぱんてきに よく つかわれます。', romaji: 'ippanteki ni yoku tsukawaremasu.', meaning: '일반적으로 자주 쓰입니다.' },
        { jp: 'それは いっぱんてきな かんがえです。', romaji: 'sore wa ippanteki na kangae desu.', meaning: '그것은 일반적인 생각입니다.' }
      ]
    },
    {
      id: 'na_b095', category: 'na_adj', jp: 'べつ', kanji: '別', romaji: 'betsu', meaning: '별도다 / 다르다', emoji: '↔️',
      situation: ['편리함·일상·생활·환경'], level: 2,
      kanjiNote: '別(다를 별)',
      collocations: [{ jp: 'べつの ひと', meaning: '다른 사람' }, { jp: 'べつの ひ', meaning: '다른 날' }],
      examples: [
        { jp: 'べつの ほうほうを ためしましょう。', romaji: 'betsu no houhou o tameshimashou.', meaning: '다른 방법을 시도해 봅시다.' },
        { jp: 'しごとと プライベートは べつです。', romaji: 'shigoto to puraibeeto wa betsu desu.', meaning: '일과 사생활은 별개입니다.' },
        { jp: 'べつべつに おねがいします。', romaji: 'betsubetsu ni onegaishimasu.', meaning: '따로따로 부탁드립니다.' }
      ]
    },
    {
      id: 'na_b096', category: 'na_adj', jp: 'てきとう', kanji: '適当', romaji: 'tekitou', meaning: '적당하다', emoji: '⚖️',
      situation: ['편리함·일상·생활·환경'], level: 2,
      kanjiNote: '適(맞을 적) + 当(마땅 당) — 맥락에 따라 "대충"의 뜻도 됨',
      collocations: [{ jp: 'てきとうな おおきさ', meaning: '적당한 크기' }, { jp: 'てきとうな じかん', meaning: '적당한 시간' }],
      examples: [
        { jp: 'てきとうな ところで やすみましょう。', romaji: 'tekitou na tokoro de yasumimashou.', meaning: '적당한 곳에서 쉽시다.' },
        { jp: 'しおは てきとうに いれて ください。', romaji: 'shio wa tekitou ni irete kudasai.', meaning: '소금은 적당히 넣어 주세요.' },
        { jp: 'てきとうな へんじは だめです。', romaji: 'tekitou na henji wa dame desu.', meaning: '대충 하는 대답은 안 됩니다.' }
      ]
    },
    {
      id: 'na_b097', category: 'na_adj', jp: 'みぢか', kanji: '身近', romaji: 'mijika', meaning: '친근하다 / 가까이 있다', emoji: '🏘️',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '身(몸 신) + 近(가까울 근)',
      collocations: [{ jp: 'みぢかな もんだい', meaning: '가까운 문제' }, { jp: 'みぢかな ひと', meaning: '주변 사람' }],
      examples: [
        { jp: 'みぢかな ところから はじめます。', romaji: 'mijika na tokoro kara hajimemasu.', meaning: '가까운 곳부터 시작합니다.' },
        { jp: 'みぢかに ある べんりな ものです。', romaji: 'mijika ni aru benri na mono desu.', meaning: '주변에 있는 편리한 물건입니다.' },
        { jp: 'かれは とても みぢかな そんざいです。', romaji: 'kare wa totemo mijika na sonzai desu.', meaning: '그는 매우 가까운 존재입니다.' }
      ]
    },
    {
      id: 'na_b098', category: 'na_adj', jp: 'のどか', kanji: '長閑', romaji: 'nodoka', meaning: '한적하다 / 평화롭다', emoji: '🌾',
      situation: ['편리함·일상·생활·환경'], level: 4,
      kanjiNote: '長(길 장) + 閑(한가할 한)',
      collocations: [{ jp: 'のどかな むら', meaning: '한적한 마을' }, { jp: 'のどかな はるの ひ', meaning: '평화로운 봄날' }],
      examples: [
        { jp: 'のどかな ふうけいに いやされます。', romaji: 'nodoka na fuukei ni iyasaremasu.', meaning: '한적한 풍경에 치유됩니다.' },
        { jp: 'きょうは のどかな てんきですね。', romaji: 'kyou wa nodoka na tenki desu ne.', meaning: '오늘은 평화로운 날씨네요.' },
        { jp: 'のどかな ところで くらしたいです。', romaji: 'nodoka na tokoro de kurashitai desu.', meaning: '한적한 곳에서 살고 싶습니다.' }
      ]
    },
    {
      id: 'na_b099', category: 'na_adj', jp: 'さわやか', kanji: '爽やか', romaji: 'sawayaka', meaning: '상쾌하다', emoji: '🌬️',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '爽(시원할 상)',
      collocations: [{ jp: 'さわやかな あさ', meaning: '상쾌한 아침' }, { jp: 'さわやかな かぜ', meaning: '상쾌한 바람' }],
      examples: [
        { jp: 'あさの くうきは さわやかです。', romaji: 'asa no kuuki wa sawayaka desu.', meaning: '아침 공기는 상쾌합니다.' },
        { jp: 'さわやかな えがおが すてきです。', romaji: 'sawayaka na egao ga suteki desu.', meaning: '상쾌한 미소가 멋집니다.' },
        { jp: 'さわやかな きぶんで しゅっきんしました。', romaji: 'sawayaka na kibun de shukkin shimashita.', meaning: '상쾌한 기분으로 출근했습니다.' }
      ]
    },
    {
      id: 'na_b100', category: 'na_adj', jp: 'かいてき', kanji: '快適', romaji: 'kaiteki', meaning: '쾌적하다', emoji: '🛋️',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '快(쾌할 쾌) + 適(맞을 적)',
      collocations: [{ jp: 'かいてきな へや', meaning: '쾌적한 방' }, { jp: 'かいてきな りょこう', meaning: '쾌적한 여행' }],
      examples: [
        { jp: 'エアコンが きいて とても かいてきです。', romaji: 'eakon ga kiite totemo kaiteki desu.', meaning: '에어컨이 잘 나와서 매우 쾌적합니다.' },
        { jp: 'かいてきな くうかんを つくります。', romaji: 'kaiteki na kuukan o tsukurimasu.', meaning: '쾌적한 공간을 만듭니다.' },
        { jp: 'かいてきに すごす ことができました。', romaji: 'kaiteki ni sugosu koto ga dekimashita.', meaning: '쾌적하게 지낼 수 있었습니다.' }
      ]
    },
    {
      id: 'na_b101', category: 'na_adj', jp: 'おとく', kanji: 'おとく', romaji: 'otoku', meaning: '이득이다 / 알차다', emoji: '🏷️',
      situation: ['편리함·일상·생활·환경'], level: 2,
      kanjiNote: '得(얻을 득) — 쇼핑·여행에서 자주 쓰는 표현',
      collocations: [{ jp: 'おとくな セット', meaning: '알찬 세트' }, { jp: 'おとくな チケット', meaning: '이득인 티켓' }],
      examples: [
        { jp: 'この チケットは とても おとくです。', romaji: 'kono chiketto wa totemo otoku desu.', meaning: '이 티켓은 매우 이득입니다.' },
        { jp: 'おとくな ランチを たべました。', romaji: 'otoku na ranchi o tabemashita.', meaning: '가성비 좋은 런치를 먹었습니다.' },
        { jp: 'まとめ買いの ほうが おとくです。', romaji: 'matomegai no hou ga otoku desu.', meaning: '묶음 구매가 더 이득입니다.' }
      ]
    },
    {
      id: 'na_b102', category: 'na_adj', jp: 'しんぴてき', kanji: 'しんぴてき', romaji: 'shinpiteki', meaning: '신비롭다', emoji: '🌌',
      situation: ['편리함·일상·생활·환경'], level: 4,
      kanjiNote: '神(귀신 신) + 秘(숨길 비) + 的(과녁 적)',
      collocations: [{ jp: 'しんぴてきな けしき', meaning: '신비로운 경치' }, { jp: 'しんぴてきな ばしょ', meaning: '신비로운 장소' }],
      examples: [
        { jp: 'よぞらが とても しんぴてきです。', romaji: 'yozora ga totemo shinpiteki desu.', meaning: '밤하늘이 매우 신비롭습니다.' },
        { jp: 'しんぴてきな じんじゃに いきました。', romaji: 'shinpiteki na jinja ni ikimashita.', meaning: '신비로운 신사에 갔습니다.' },
        { jp: 'しんぴてきな おんがくが ながれています。', romaji: 'shinpiteki na ongaku ga nagarete imasu.', meaning: '신비로운 음악이 흐르고 있습니다.' }
      ]
    },
    {
      id: 'na_b103', category: 'na_adj', jp: 'しぜん', kanji: '自然', romaji: 'shizen', meaning: '자연스럽다', emoji: '🌿',
      situation: ['편리함·일상·생활·환경'], level: 2,
      kanjiNote: '自(스스로 자) + 然(그럴 연)',
      collocations: [{ jp: 'しぜんな えがお', meaning: '자연스러운 미소' }, { jp: 'しぜんな にほんご', meaning: '자연스러운 일본어' }],
      examples: [
        { jp: 'しぜんな にほんごを はなしたいです。', romaji: 'shizen na nihongo o hanashitai desu.', meaning: '자연스러운 일본어를 말하고 싶습니다.' },
        { jp: 'その ひょうげんは とても しぜんです。', romaji: 'sono hyougen wa totemo shizen desu.', meaning: '그 표현은 매우 자연스럽습니다.' },
        { jp: 'しぜんに わらえる ように なりました。', romaji: 'shizen ni waraeru you ni narimashita.', meaning: '자연스럽게 웃을 수 있게 되었습니다.' }
      ]
    },
    {
      id: 'na_b104', category: 'na_adj', jp: 'ふしぜん', kanji: '不自然', romaji: 'fushizen', meaning: '부자연스럽다', emoji: '🤖',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '不(아닐 불) + 自(스스로 자) + 然(그럴 연)',
      collocations: [{ jp: 'ふしぜんな たいど', meaning: '부자연스러운 태도' }, { jp: 'ふしぜんな いみ', meaning: '부자연스러운 의미' }],
      examples: [
        { jp: 'その ぶんは すこし ふしぜんです。', romaji: 'sono bun wa sukoshi fushizen desu.', meaning: '그 문장은 조금 부자연스럽습니다.' },
        { jp: 'ふしぜんな うごきに みえます。', romaji: 'fushizen na ugoki ni miemasu.', meaning: '부자연스러운 움직임으로 보입니다.' },
        { jp: 'ふしぜんに ならない ように きをつけます。', romaji: 'fushizen ni naranai you ni ki o tsukemasu.', meaning: '부자연스러워지지 않도록 조심합니다.' }
      ]
    },
    {
      id: 'na_b105', category: 'na_adj', jp: 'てごろ', kanji: '手頃', romaji: 'tegoro', meaning: '알맞다 / 적당하다 (가격·크기)', emoji: '🛍️',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '手(손 수) + 頃(이럴 경)',
      collocations: [{ jp: 'てごろな ねだん', meaning: '적당한 가격' }, { jp: 'てごろな おおきさ', meaning: '알맞은 크기' }],
      examples: [
        { jp: 'てごろな ねだんの おみやげを かいました。', romaji: 'tegoro na nedan no omiyage o kaimashita.', meaning: '적당한 가격의 기념품을 샀습니다.' },
        { jp: 'てごろな サイズの かばんを さがしています。', romaji: 'tegoro na saizu no kaban o sagashite imasu.', meaning: '알맞은 크기의 가방을 찾고 있습니다.' },
        { jp: 'これは とても てごろで いいです。', romaji: 'kore wa totemo tegoro de ii desu.', meaning: '이것은 매우 적당해서 좋습니다.' }
      ]
    },
    {
      id: 'na_b106', category: 'na_adj', jp: 'こくさいてき', kanji: 'こくさいき', romaji: 'kokusaiteki', meaning: '국제적이다', emoji: '🌍',
      situation: ['편리함·일상·생활·환경'], level: 3,
      kanjiNote: '国(나라 국) + 際(가 제) + 的(과녁 적)',
      collocations: [{ jp: 'こくさいてきな まち', meaning: '국제적인 도시' }, { jp: 'こくさいてきな かつどう', meaning: '국제적인 활동' }],
      examples: [
        { jp: 'とうきょうは こくさいてきな まちです。', romaji: 'toukyou wa kokusaiteki na machi desu.', meaning: '도쿄는 국제적인 도시입니다.' },
        { jp: 'こくさいてきな してんが ひつようです。', romaji: 'kokusaiteki na shiten ga hitsuyou desu.', meaning: '국제적인 시선이 필요합니다.' },
        { jp: 'こくさいてきな イベントに さんかしました。', romaji: 'kokusaiteki na ibento ni sanka shimashita.', meaning: '국제적인 행사에 참가했습니다.' }
      ]
    },
    // ==================== 능력·취향·숙련도 ====================
    {
      id: 'na_b107', category: 'na_adj', jp: 'じょうず', kanji: '上手', romaji: 'jouzu', meaning: '잘하다 / 능숙하다', emoji: '👏',
      situation: ['능력·취향·숙련도'], level: 1,
      kanjiNote: '上(위 상) + 手(손 수) — 대상 앞에는 が 사용',
      collocations: [{ jp: 'にほんごが じょうず', meaning: '일본어를 잘함' }, { jp: 'りょうりが じょうず', meaning: '요리를 잘함' }],
      examples: [
        { jp: 'にほんごが とても じょうずですね。', romaji: 'nihongo ga totemo jouzu desu ne.', meaning: '일본어를 정말 잘하시네요.' },
        { jp: 'はしを つかうのが じょうずです。', romaji: 'hashi o tsukau no ga jouzu desu.', meaning: '젓가락 사용이 능숙합니다.' },
        { jp: 'じょうずに はなせる ように れんしゅうします。', romaji: 'jouzu ni hanaseru you ni renshuu shimasu.', meaning: '능숙하게 말할 수 있도록 연습합니다.' }
      ]
    },
    {
      id: 'na_b108', category: 'na_adj', jp: 'へた', kanji: '下手', romaji: 'heta', meaning: '못하다 / 서투르다', emoji: '😅',
      situation: ['능력·취향·숙련도'], level: 1,
      kanjiNote: '下(아래 하) + 手(손 수)',
      collocations: [{ jp: 'うたが へた', meaning: '노래를 못함' }, { jp: 'えが へた', meaning: '그림을 못 그림' }],
      examples: [
        { jp: 'わたしは りょうりが へたです。', romaji: 'watashi wa ryouri ga heta desu.', meaning: '저는 요리를 못합니다.' },
        { jp: 'へたでも たのしく やります。', romaji: 'heta demo tanoshiku yarimasu.', meaning: '서툴러도 즐겁게 합니다.' },
        { jp: 'せつめいが へたで ごめんなさい。', romaji: 'setsumei ga heta de gomennasai.', meaning: '설명이 서툴러서 죄송합니다.' }
      ]
    },
    {
      id: 'na_b109', category: 'na_adj', jp: 'とくい', kanji: '得意', romaji: 'tokui', meaning: '잘하다 / 자신 있다', emoji: '🏅',
      situation: ['능력·취향·숙련도'], level: 2,
      kanjiNote: '得(얻을 득) + 意(뜻 의) — い로 끝나지만 な형용사',
      collocations: [{ jp: 'とくいな りょうり', meaning: '자신 있는 요리' }, { jp: 'えいごが とくい', meaning: '영어에 자신 있음' }],
      examples: [
        { jp: 'わたしの とくいな りょうりは カレーです。', romaji: 'watashi no tokui na ryouri wa karee desu.', meaning: '제가 자신 있는 요리는 카레입니다.' },
        { jp: 'かれは うんどうが とくいです。', romaji: 'kare wa undou ga tokui desu.', meaning: '그는 운동을 잘합니다.' },
        { jp: 'とくいな ことを のばしたいです。', romaji: 'tokui na koto o nobashitai desu.', meaning: '잘하는 것을 더 키우고 싶습니다.' }
      ]
    },
    {
      id: 'na_b110', category: 'na_adj', jp: 'にがて', kanji: '苦手', romaji: 'nigate', meaning: '서투르다 / 어려워하다', emoji: '😓',
      situation: ['능력·취향·숙련도'], level: 2,
      kanjiNote: '苦(쓸 고) + 手(손 수) — 성격·음식에도 사용',
      collocations: [{ jp: 'にがてな かもく', meaning: '어려워하는 과목' }, { jp: 'からい ものが にがて', meaning: '매운 것을 못 먹음' }],
      examples: [
        { jp: 'わたしは かんじが にがてです。', romaji: 'watashi wa kanji ga nigate desu.', meaning: '저는 한자를 어려워합니다.' },
        { jp: 'にがてな ものも すこし たべます。', romaji: 'nigate na mono mo sukoshi tabemasu.', meaning: '잘 못 먹는 것도 조금 먹습니다.' },
        { jp: 'あさは やくおきるのが にがてです。', romaji: 'asa hayaku okiru no ga nigate desu.', meaning: '아침 일찍 일어나는 것이 어렵습니다.' }
      ]
    },
    {
      id: 'na_b111', category: 'na_adj', jp: 'りこう', kanji: '利口', romaji: 'rikou', meaning: '똑똑하다 / 영리하다', emoji: '🦉',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '利(이로울 리) + 口(입 구)',
      collocations: [{ jp: 'りこうな いぬ', meaning: '영리한 개' }, { jp: 'りこうな こども', meaning: '똑똑한 아이' }],
      examples: [
        { jp: 'この いぬは とても りこうです。', romaji: 'kono inu wa totemo rikou desu.', meaning: '이 강아지는 매우 영리합니다.' },
        { jp: 'りこうな せんたくを しましたね。', romaji: 'rikou na sentaku o shimashita ne.', meaning: '현명한 선택을 하셨네요.' },
        { jp: 'りこうに たちまわります。', romaji: 'rikou ni tachimawarimasu.', meaning: '영리하게 처신합니다.' }
      ]
    },
    {
      id: 'na_b112', category: 'na_adj', jp: 'ばか', kanji: '馬鹿', romaji: 'baka', meaning: '바보 같다 / 어리석다', emoji: '🤪',
      situation: ['능력·취향·숙련도'], level: 2,
      kanjiNote: '馬(말 마) + 鹿(사슴 록)',
      collocations: [{ jp: 'ばかな まね', meaning: '어리석은 짓' }, { jp: 'ばかな はなし', meaning: '황당한 이야기' }],
      examples: [
        { jp: 'ばかな ことを いわないで ください。', romaji: 'baka na koto o iwanaide kudasai.', meaning: '바보 같은 소리를 하지 마세요.' },
        { jp: 'そんな ばかな はなしは ありません。', romaji: 'sonna baka na hanashi wa arimasen.', meaning: '그런 말도 안 되는 이야기는 없습니다.' },
        { jp: 'じぶんが ばかに おもえました。', romaji: 'jibun ga baka ni omoemashita.', meaning: '자신이 어리석게 느껴졌습니다.' }
      ]
    },
    {
      id: 'na_b113', category: 'na_adj', jp: 'むちゅう', kanji: '夢中', romaji: 'muchuu', meaning: '푹 빠지다 / 열중하다', emoji: '🤩',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '夢(꿈 몽) + 中(가운데 중)',
      collocations: [{ jp: 'ゲームに むちゅう', meaning: '게임에 푹 빠짐' }, { jp: 'むちゅうで みる', meaning: '정신없이 봄' }],
      examples: [
        { jp: 'いま にほんごの べんきょうに むちゅうです。', romaji: 'ima nihongo no benkyou ni muchuu desu.', meaning: '지금 일본어 공부에 푹 빠져 있습니다.' },
        { jp: 'むちゅうで ほんを よんでいました。', romaji: 'muchuu de hon o yonde imashita.', meaning: '열중해서 책을 읽고 있었습니다.' },
        { jp: 'こどもたちが むちゅうに なって あそんでいます。', romaji: 'kodomotachi ga muchuu ni natte asonde imasu.', meaning: '아이들이 정신없이 놀고 있습니다.' }
      ]
    },
    {
      id: 'na_b114', category: 'na_adj', jp: 'ねっしん', kanji: '熱心', romaji: 'nesshin', meaning: '열심이다', emoji: '🔥',
      situation: ['능력·취향·숙련도'], level: 2,
      kanjiNote: '熱(더울 열) + 心(마음 심)',
      collocations: [{ jp: 'ねっしんな がくせい', meaning: '열심인 학생' }, { jp: 'ねっしんに きく', meaning: '열심히 듣다' }],
      examples: [
        { jp: 'かれは とても ねっしんに べんきょうします。', romaji: 'kare wa totemo nesshin ni benkyou shimasu.', meaning: '그는 매우 열심히 공부합니다.' },
        { jp: 'ねっしんな せんせいに おそわりました。', romaji: 'nesshin na sensei ni osowarimashita.', meaning: '열정적인 선생님께 배웠습니다.' },
        { jp: 'しごとに ねっしんな ひとです。', romaji: 'shigoto ni nesshin na hito desu.', meaning: '일에 열심인 사람입니다.' }
      ]
    },
    {
      id: 'na_b115', category: 'na_adj', jp: 'いっしょうけんめい', kanji: '一生懸命', romaji: 'isshoukenmei', meaning: '열심히', emoji: '💪',
      situation: ['능력·취향·숙련도'], level: 2,
      kanjiNote: '一(한 일) + 生(살 생) + 懸(달 현) + 命(목숨 명)',
      collocations: [{ jp: 'いっしょうけんめいな すがた', meaning: '열심히 하는 모습' }, { jp: 'いっしょうけんめい がんばる', meaning: '열심히 노력함' }],
      examples: [
        { jp: 'いっしょうけんめい れんしゅうしました。', romaji: 'isshoukenmei renshuu shimashita.', meaning: '열심히 연습했습니다.' },
        { jp: 'いっしょうけんめいな ひとを おうえんしたいです。', romaji: 'isshoukenmei na hito o ouen shitai desu.', meaning: '열심히 하는 사람을 응원하고 싶습니다.' },
        { jp: 'いっしょうけんめいに かきました。', romaji: 'isshoukenmei ni kakimashita.', meaning: '열심히 썼습니다.' }
      ]
    },
    {
      id: 'na_b116', category: 'na_adj', jp: 'てきせつ', kanji: '適切', romaji: 'tekisetsu', meaning: '적절하다', emoji: '🎯',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '適(맞을 적) + 切(간절할 절)',
      collocations: [{ jp: 'てきせつな ことば', meaning: '적절한 말' }, { jp: 'てきせつな たいおう', meaning: '적절한 대응' }],
      examples: [
        { jp: 'てきせつな ことばが おもいうかびません。', romaji: 'tekisetsu na kotoba ga omoiukabimasen.', meaning: '적절한 단어가 떠오르지 않습니다.' },
        { jp: 'てきせつに アドバイスして くれました。', romaji: 'tekisetsu ni adobaisu shite kuremashita.', meaning: '적절하게 조언해 주었습니다.' },
        { jp: 'てきせつな タイミングを まちます。', romaji: 'tekisetsu na taimingu o machimasu.', meaning: '적절한 타이밍을 기다립니다.' }
      ]
    },
    {
      id: 'na_b117', category: 'na_adj', jp: 'ゆうのう', kanji: '有能', romaji: 'yuunou', meaning: '유능하다', emoji: '💼',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '有(있을 유) + 能(능할 능)',
      collocations: [{ jp: 'ゆうのうな ひと', meaning: '유능한 사람' }, { jp: 'ゆうのうな スタッフ', meaning: '유능한 스태프' }],
      examples: [
        { jp: 'かのじょは とても ゆうのうな しゃいんです。', romaji: 'kanojo wa totemo yuunou na shain desu.', meaning: '그녀는 매우 유능한 사원입니다.' },
        { jp: 'ゆうのうな リーダーが ひつようです。', romaji: 'yuunou na riidaa ga hitsuyou desu.', meaning: '유능한 리더가 필요합니다.' },
        { jp: 'ゆうのうな いけんを いただきました。', romaji: 'yuunou na iken o itadakimashita.', meaning: '훌륭한 의견을 받았습니다.' }
      ]
    },
    {
      id: 'na_b118', category: 'na_adj', jp: 'せいかく', kanji: '正確', romaji: 'seikaku', meaning: '정확하다', emoji: '📐',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '正(바를 정) + 確(굳을 확)',
      collocations: [{ jp: 'せいかくな じかん', meaning: '정확한 시간' }, { jp: 'せいかくな じょうほう', meaning: '정확한 정보' }],
      examples: [
        { jp: 'せいかくな じかんを おしえて ください。', romaji: 'seikaku na jikan o oshiete kudasai.', meaning: '정확한 시간을 알려 주세요.' },
        { jp: 'せいかくに はつおんする のは むずかしいです。', romaji: 'seikaku ni hatsuon suru no wa muzukashii desu.', meaning: '정확하게 발음하는 것은 어렵습니다.' },
        { jp: 'せいかくな こたえを かきました。', romaji: 'seikaku na kotae o kakimashita.', meaning: '정확한 답을 썼습니다.' }
      ]
    },
    {
      id: 'na_b119', category: 'na_adj', jp: 'てきかく', kanji: '的確', romaji: 'tekikaku', meaning: '적확하다 / 딱 들어맞다', emoji: '🎯',
      situation: ['능력·취향·숙련도'], level: 4,
      kanjiNote: '的(과녁 적) + 確(굳을 확)',
      collocations: [{ jp: 'てきかくな しじ', meaning: '적확한 지시' }, { jp: 'てきかくな アドバイス', meaning: '정확한 조언' }],
      examples: [
        { jp: 'せんせいの アドバイスは いつも てきかくです。', romaji: 'sensei no adobaisu wa itsumo tekikaku desu.', meaning: '선생님의 조언은 언제나 적확합니다.' },
        { jp: 'てきかくに もんだいを かいけつしました。', romaji: 'tekikaku ni mondai o kaiketsu shimashita.', meaning: '정확하게 문제를 해결했습니다.' },
        { jp: 'てきかくな はんだんが できました。', romaji: 'tekikaku na handan ga dekimashita.', meaning: '정확한 판단을 할 수 있었습니다.' }
      ]
    },
    {
      id: 'na_b120', category: 'na_adj', jp: 'きよう', kanji: 'きよう', romaji: 'kiyou', meaning: '손재주가 좋다 / 요령이 좋다', emoji: '🧶',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '器(그릇 기) + 用(쓸 용)',
      collocations: [{ jp: 'てさきが きよう', meaning: '손재주가 좋음' }, { jp: 'きような ひと', meaning: '재주 많은 사람' }],
      examples: [
        { jp: 'あねは てさきが とても きようです。', romaji: 'ane wa tesaki ga totemo kiyou desu.', meaning: '언니는 손재주가 매우 좋습니다.' },
        { jp: 'きように なんででも つくります。', romaji: 'kiyou ni nandemo tsukurimasu.', meaning: '솜씨 좋게 무엇이든 만듭니다.' },
        { jp: 'きような いぬですね。', romaji: 'kiyou na inu desu ne.', meaning: '재주가 많은 강아지네요.' }
      ]
    },
    {
      id: 'na_b121', category: 'na_adj', jp: 'ぶきよう', kanji: '不器用', romaji: 'bukiyou', meaning: '손재주가 없다 / 서투르다', emoji: '🔧',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '不(아닐 불) + 器(그릇 기) + 用(쓸 용)',
      collocations: [{ jp: 'ぶきような て', meaning: '서툰 손' }, { jp: 'ぶきような せいかく', meaning: '무뚝뚝한 성격' }],
      examples: [
        { jp: 'わたしは ぶきようで うまく できません。', romaji: 'watashi wa bukiyou de umaku dekimasen.', meaning: '저는 손재주가 없어서 잘 못합니다.' },
        { jp: 'ぶきようながら いっしょうけんめい つくりました。', romaji: 'bukiyou nagara isshoukenmei tsukurimashita.', meaning: '서툴지만 열심히 만들었습니다.' },
        { jp: 'かれは すこし ぶきような ひとです。', romaji: 'kare wa sukoshi bukiyou na hito desu.', meaning: '그는 조금 서투른 사람입니다.' }
      ]
    },
    {
      id: 'na_b122', category: 'na_adj', jp: 'せんもんてき', kanji: 'プロ', romaji: 'senmonteki', meaning: '전문적이다', emoji: '🎓',
      situation: ['능력·취향·숙련도'], level: 3,
      kanjiNote: '専(오로지 전) + 門(문 문) + 的(과녁 적)',
      collocations: [{ jp: 'せんもんてきな ちしき', meaning: '전문적인 지식' }, { jp: 'せんもんてきな はなし', meaning: '전문적인 이야기' }],
      examples: [
        { jp: 'せんもんてきな ようごは むずかしいです。', romaji: 'senmonteki na yougo wa muzukashii desu.', meaning: '전문적인 용어는 어렵습니다.' },
        { jp: 'せんもんてきな アドバイスを もらいました。', romaji: 'senmonteki na adobaisu o moraimashita.', meaning: '전문적인 조언을 받았습니다.' },
        { jp: 'もっと せんもんてきに まなびたいです。', romaji: 'motto senmonteki ni manabitai desu.', meaning: '좀 더 전문적으로 배우고 싶습니다.' }
      ]
    },
    // ==================== 시간·빈도·중요도·정도 ====================
    {
      id: 'na_b123', category: 'na_adj', jp: 'たいせつ', kanji: '大切', romaji: 'taisetsu', meaning: '소중하다', emoji: '💎',
      situation: ['시간·빈도·중요도·정도'], level: 1,
      kanjiNote: '大(큰 대) + 切(간절할 절)',
      collocations: [{ jp: 'たいせつな ひと', meaning: '소중한 사람' }, { jp: 'たいせつな じかん', meaning: '소중한 시간' }],
      examples: [
        { jp: 'かぞくは わたしにとって たいせつです。', romaji: 'kazoku wa watashi ni totte taisetsu desu.', meaning: '가족은 저에게 소중합니다.' },
        { jp: 'たいせつな おもいでを わすれません。', romaji: 'taisetsu na omoide o wasuremasen.', meaning: '소중한 추억을 잊지 않습니다.' },
        { jp: 'ものを たいせつに つかいます。', romaji: 'mono o taisetsu ni tsukaimasu.', meaning: '물건을 소중히 씁니다.' }
      ]
    },
    {
      id: 'na_b124', category: 'na_adj', jp: 'だいじ', kanji: '大事', romaji: 'daiji', meaning: '중요하다', emoji: '📌',
      situation: ['시간·빈도·중요도·정도'], level: 1,
      kanjiNote: '大(큰 대) + 事(일 사)',
      collocations: [{ jp: 'だいじな はなし', meaning: '중요한 이야기' }, { jp: 'おだいじに', meaning: '몸조리 잘하세요' }],
      examples: [
        { jp: 'きょうは だいじな かいぎが あります。', romaji: 'kyou wa daiji na kaigi ga arimasu.', meaning: '오늘은 중요한 회의가 있습니다.' },
        { jp: 'けんこうが いちばん だいじです。', romaji: 'kenkou ga ichiban daiji desu.', meaning: '건강이 가장 중요합니다.' },
        { jp: 'おからだを おだいじに してください。', romaji: 'okarada o odaiji ni shite kudasai.', meaning: '몸조리 잘하세요.' }
      ]
    },
    {
      id: 'na_b125', category: 'na_adj', jp: 'じゅうよう', kanji: '重要', romaji: 'juuyou', meaning: '중요하다', emoji: '⭐',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '重(무거울 중) + 要(요긴할 요)',
      collocations: [{ jp: 'じゅうような てん', meaning: '중요한 점' }, { jp: 'じゅうような じょうほう', meaning: '중요한 정보' }],
      examples: [
        { jp: 'これは とても じゅうような もんだいです。', romaji: 'kore wa totemo juuyou na mondai desu.', meaning: '이것은 매우 중요한 문제입니다.' },
        { jp: 'じゅうような ところは メモして ください。', romaji: 'juuyou na tokoro wa memo shite kudasai.', meaning: '중요한 부분은 메모해 주세요.' },
        { jp: 'じゅうような やくわりを たんとします。', romaji: 'juuyou na yakuwari o tantou shimasu.', meaning: '중요한 역할을 담당합니다.' }
      ]
    },
    {
      id: 'na_b126', category: 'na_adj', jp: 'ひつよう', kanji: '必要', romaji: 'hitsuyou', meaning: '필요하다', emoji: '✅',
      situation: ['시간·빈도·중요도·정도'], level: 1,
      kanjiNote: '必(반드시 필) + 要(요긴할 요)',
      collocations: [{ jp: 'ひつような もの', meaning: '필요한 것' }, { jp: 'じかんが ひつよう', meaning: '시간이 필요함' }],
      examples: [
        { jp: 'にほんごの れんしゅうが ひつようです。', romaji: 'nihongo no renshuu ga hitsuyou desu.', meaning: '일본어 연습이 필요합니다.' },
        { jp: 'ひつような しょるいを じゅんびしました。', romaji: 'hitsuyou na shorui o junbi shimashita.', meaning: '필요한 서류를 준비했습니다.' },
        { jp: 'もし ひつようでしたら いって ください。', romaji: 'moshi hitsuyou deshitara itte kudasai.', meaning: '혹시 필요하시다면 말씀해 주세요.' }
      ]
    },
    {
      id: 'na_b127', category: 'na_adj', jp: 'ふよう', kanji: '不要', romaji: 'fuyou', meaning: '불필요하다', emoji: '🚫',
      situation: ['시간·빈도·중요도·정도'], level: 3,
      kanjiNote: '不(아닐 불) + 要(요긴할 요)',
      collocations: [{ jp: 'ふような もの', meaning: '불필요한 것' }, { jp: 'よやくは ふよう', meaning: '예약 불필요' }],
      examples: [
        { jp: 'この ツアーは よやくが ふようです。', romaji: 'kono tsuaa wa yoyaku ga fuyou desu.', meaning: '이 투어는 예약이 불필요합니다.' },
        { jp: 'ふような ファイルを けしました。', romaji: 'fuyou na fairu o keshimashita.', meaning: '불필요한 파일을 지웠습니다.' },
        { jp: 'ふような しゅっぴを へらします。', romaji: 'fuyou na shuppi o herashimasu.', meaning: '불필요한 지출을 줄입니다.' }
      ]
    },
    {
      id: 'na_b128', category: 'na_adj', jp: 'とくべつ', kanji: '特別', romaji: 'tokubetsu', meaning: '특별하다', emoji: '🎁',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '特(특별할 특) + 別(다를 별)',
      collocations: [{ jp: 'とくべつな ひ', meaning: '특별한 날' }, { jp: 'とくべつな りょうり', meaning: '특별한 요리' }],
      examples: [
        { jp: 'きょうは とくべつな ひです。', romaji: 'kyou wa tokubetsu na hi desu.', meaning: '오늘은 특별한 날입니다.' },
        { jp: 'とくべつな プランを よういしました。', romaji: 'tokubetsu na puran o youi shimashita.', meaning: '특별한 플랜을 준비했습니다.' },
        { jp: 'とくべつに おおきい サイズです。', romaji: 'tokubetsu ni ookii saizu desu.', meaning: '유난히 큰 사이즈입니다.' }
      ]
    },
    {
      id: 'na_b129', category: 'na_adj', jp: 'ふつう', kanji: '普通', romaji: 'futsuu', meaning: '보통이다', emoji: '😐',
      situation: ['시간·빈도·중요도·정도'], level: 1,
      kanjiNote: '普(넓을 보) + 通(통할 통)',
      collocations: [{ jp: 'ふつうの ひと', meaning: '보통 사람' }, { jp: 'ふつうの でんしゃ', meaning: '보통 열차' }],
      examples: [
        { jp: 'あじは ふつうでした。', romaji: 'aji wa futsuu deshita.', meaning: '맛은 보통이었습니다.' },
        { jp: 'ふつうの せいかつが いちばんです。', romaji: 'futsuu na seikatsu ga ichiban desu.', meaning: '평범한 생활이 최고입니다.' },
        { jp: 'ふつうに おいしく たべました。', romaji: 'futsuu ni oishiku tabemashita.', meaning: '무난하게 맛있게 먹었습니다.' }
      ]
    },
    {
      id: 'na_b130', category: 'na_adj', jp: 'きゅう', kanji: '急', romaji: 'kyuu', meaning: '급하다 / 갑작스럽다', emoji: '⚡',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '急(급할 급)',
      collocations: [{ jp: 'きゅうな ようじ', meaning: '갑작스러운 용무' }, { jp: 'きゅうな さか', meaning: '가파른 언덕' }],
      examples: [
        { jp: 'きゅうな れんらくで ごめんなさい。', romaji: 'kyuu na renraku de gomennasai.', meaning: '갑작스러운 연락이라 미안해요.' },
        { jp: 'きゅうに あめが ふりだしました。', romaji: 'kyuu ni ame ga furidashimashita.', meaning: '갑자기 비가 내리기 시작했습니다.' },
        { jp: 'きゅうな へんこうに なり ました。', romaji: 'kyuu na henkou ni narimashita.', meaning: '급한 변경이 되었습니다.' }
      ]
    },
    {
      id: 'na_b131', category: 'na_adj', jp: 'しんせん', kanji: '新鮮', romaji: 'shinsen', meaning: '신선하다', emoji: '🐟',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '新(새 신) + 鮮(고울 선)',
      collocations: [{ jp: 'しんせんな さかな', meaning: '신선한 생선' }, { jp: 'しんせんな やさい', meaning: '신선한 채소' }],
      examples: [
        { jp: 'この いちばの さかなは しんせんです。', romaji: 'kono ichiba no sakana wa shinsen desu.', meaning: '이 시장의 생선은 신선합니다.' },
        { jp: 'しんせんな くうきを すいました。', romaji: 'shinsen na kuuki o suimashita.', meaning: '신선한 공기를 마셨습니다.' },
        { jp: 'しんせんな けいけんが できました。', romaji: 'shinsen na keiken ga dekimashita.', meaning: '신선한 경험을 할 수 있었습니다.' }
      ]
    },
    {
      id: 'na_b132', category: 'na_adj', jp: 'じゅうぶん', kanji: '十分', romaji: 'juubun', meaning: '충분하다', emoji: '🥤',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '十(열 십) + 分(나눌 분)',
      collocations: [{ jp: 'じゅうぶんな じかん', meaning: '충분한 시간' }, { jp: 'もう じゅうぶん', meaning: '이제 충분함' }],
      examples: [
        { jp: 'じかんは まだ じゅうぶんに あります。', romaji: 'jikan wa mada juubun ni arimasu.', meaning: '시간은 아직 충분히 있습니다.' },
        { jp: 'じゅうぶんな すいみんを とって ください。', romaji: 'juubun na suimin o totte kudasai.', meaning: '충분한 수면을 취해 주세요.' },
        { jp: 'おなかが いっぱいで もう じゅうぶんです。', romaji: 'onaka ga ippai de mou juubun desu.', meaning: '배가 불러서 이제 충분합니다.' }
      ]
    },
    {
      id: 'na_b133', category: 'na_adj', jp: 'わずか', kanji: 'わずか', romaji: 'wazuka', meaning: '얼마 안 되다 / 근소하다', emoji: '🤏',
      situation: ['시간·빈도·중요도·정도'], level: 3,
      kanjiNote: '僅(겨우 근)',
      collocations: [{ jp: 'わずかな じかん', meaning: '잠깐의 시간' }, { jp: 'わずかな ちがい', meaning: '근소한 차이' }],
      examples: [
        { jp: 'わずかな じかんで おわりました。', romaji: 'wazuka na jikan de owarimashita.', meaning: '아주 짧은 시간에 끝났습니다.' },
        { jp: 'わずかな がくですが おねがいします。', romaji: 'wazuka na gaku desu ga onegaishimasu.', meaning: '적은 금액이지만 부탁드립니다.' },
        { jp: 'わずかに あじが ちがいます。', romaji: 'wazuka ni aji ga chigaimasu.', meaning: '미세하게 맛이 다릅니다.' }
      ]
    },
    {
      id: 'na_b134', category: 'na_adj', jp: 'ひんぱん', kanji: '頻繁', romaji: 'hinpan', meaning: '빈번하다 / 잦다', emoji: '🔁',
      situation: ['시간·빈도·중요도·정도'], level: 3,
      kanjiNote: '頻(자주 빈) + 繁(번성할 번)',
      collocations: [{ jp: 'ひんぱんな れんらく', meaning: '잦은 연락' }, { jp: 'ひんぱんに おこる', meaning: '자주 일어남' }],
      examples: [
        { jp: 'この バスは ひんぱんに きます。', romaji: 'kono basu wa hinpan ni kimasu.', meaning: '이 버스는 자주 옵니다.' },
        { jp: 'ひんぱんな こうしんが あります。', romaji: 'hinpan na koushin ga arimasu.', meaning: '잦은 업데이트가 있습니다.' },
        { jp: 'さいきん ひんぱんに あっています。', romaji: 'saikin hinpan ni atte imasu.', meaning: '요즘 자주 만나고 있습니다.' }
      ]
    },
    {
      id: 'na_b135', category: 'na_adj', jp: 'まれ', kanji: 'まれ', romaji: 'mare', meaning: '드물다', emoji: '🦄',
      situation: ['시간·빈도·중요도·정도'], level: 4,
      kanjiNote: '稀(드물 희)',
      collocations: [{ jp: 'まれな ケース', meaning: '드문 경우' }, { jp: 'まれな さいのう', meaning: '드문 재능' }],
      examples: [
        { jp: 'そんな ことは とても まれです。', romaji: 'sonna koto wa totemo mare desu.', meaning: '그런 일은 매우 드뭅니다.' },
        { jp: 'まれな チャンスを いかします。', romaji: 'mare na chansu o ikashimasu.', meaning: '드문 기회를 살립니다.' },
        { jp: 'まれに ゆきが ふります。', romaji: 'mare ni yuki ga furimasu.', meaning: '드물게 눈이 내립니다.' }
      ]
    },
    {
      id: 'na_b136', category: 'na_adj', jp: 'いがい', kanji: '意外', romaji: 'igai', meaning: '의외다', emoji: '😲',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '意(뜻 의) + 外(바깥 외)',
      collocations: [{ jp: 'いがいな けっか', meaning: '의외의 결과' }, { jp: 'いがいな ひと', meaning: '의외의 사람' }],
      examples: [
        { jp: 'しけんは いがいと かんたんでした。', romaji: 'shiken wa igai to kantan deshita.', meaning: '시험은 의외로 쉬웠습니다.' },
        { jp: 'いがいな けっかに おどろきました。', romaji: 'igai na kekka ni odorokimashita.', meaning: '의외의 결과에 놀랐습니다.' },
        { jp: 'いがいな ところで あいました。', romaji: 'igai na tokoro de aimashita.', meaning: '의외의 곳에서 만났습니다.' }
      ]
    },
    {
      id: 'na_b137', category: 'na_adj', jp: 'とうぜん', kanji: '当然', romaji: 'touzen', meaning: '당연하다', emoji: '👍',
      situation: ['시간·빈도·중요도·정도'], level: 2,
      kanjiNote: '当(마땅 당) + 然(그럴 연)',
      collocations: [{ jp: 'とうぜんな けっか', meaning: '당연한 결과' }, { jp: 'とうぜんの こと', meaning: '당연한 일' }],
      examples: [
        { jp: 'まいにち れんしゅうすれば とうぜんです。', romaji: 'mainichi renshuu sureba touzen desu.', meaning: '매일 연습하면 당연한 일입니다.' },
        { jp: 'とうぜんの ことを しただけです。', romaji: 'touzen no koto o shita dake desu.', meaning: '당연한 일을 했을 뿐입니다.' },
        { jp: 'とうぜん わたしも いきますよ。', romaji: 'touzen watashi mo ikimasu yo.', meaning: '당연히 저도 가죠.' }
      ]
    },
    {
      id: 'na_b138', category: 'na_adj', jp: 'えいえん', kanji: 'えいえん', romaji: 'eien', meaning: '영원하다', emoji: '♾️',
      situation: ['시간·빈도·중요도·정도'], level: 3,
      kanjiNote: '永(길 영) + 遠(멀 원)',
      collocations: [{ jp: 'えいえんな あい', meaning: '영원한 사랑' }, { jp: 'えいえんに つづく', meaning: '영원히 계속됨' }],
      examples: [
        { jp: 'えいえんに わすれない おもいでです。', romaji: 'eien ni wasurenai omoide desu.', meaning: '영원히 잊지 못할 추억입니다.' },
        { jp: 'えいえんな ものなど ありません。', romaji: 'eien na mono nado arimasen.', meaning: '영원한 것 따위는 없습니다.' },
        { jp: 'えいえんに ともだちで いようね。', romaji: 'eien ni tomodachi de iyou ne.', meaning: '영원히 친구로 지내자.' }
      ]
    },
    // ==================== 색·무늬·모양·성질 ====================
    {
      id: 'na_b139', category: 'na_adj', jp: 'まっすぐ', kanji: '真っ直ぐ', romaji: 'massugu', meaning: '똑바르다', emoji: '⬆️',
      situation: ['색·무늬·모양·성질'], level: 1,
      kanjiNote: '真(참 진) + 直(곧을 직)',
      collocations: [{ jp: 'まっすぐな みち', meaning: '똑바른 길' }, { jp: 'まっすぐ いく', meaning: '직진하다' }],
      examples: [
        { jp: 'この みちを まっすぐ いって ください。', romaji: 'kono michi o massugu itte kudasai.', meaning: '이 길을 똑바로 가 주세요.' },
        { jp: 'まっすぐな せんで かきます。', romaji: 'massugu na sen de kakimasu.', meaning: '똑바른 선으로 그립니다.' },
        { jp: 'かれは まっすぐな せいかくです。', romaji: 'kare wa massugu na seikaku desu.', meaning: '그는 곧은 성격입니다.' }
      ]
    },
    {
      id: 'na_b140', category: 'na_adj', jp: 'ななめ', kanji: '斜め', romaji: 'naname', meaning: '비스듬하다', emoji: '↗️',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '斜(비스듬할 사)',
      collocations: [{ jp: 'ななめ まえ', meaning: '대각선 앞' }, { jp: 'ななめな せん', meaning: '비스듬한 선' }],
      examples: [
        { jp: 'えきの ななめ まえに カフェが あります。', romaji: 'eki no naname mae ni kafe ga arimasu.', meaning: '역의 대각선 앞에 카페가 있습니다.' },
        { jp: 'しゃしんを ななめに とりました。', romaji: 'shashin o naname ni torimashita.', meaning: '사진을 비스듬하게 찍었습니다.' },
        { jp: 'ななめな かたちの テーブルです。', romaji: 'naname na katachi no teeburu desu.', meaning: '비스듬한 모양의 테이블입니다.' }
      ]
    },
    {
      id: 'na_b141', category: 'na_adj', jp: 'たいら', kanji: '平ら', romaji: 'taira', meaning: '평평하다', emoji: '📏',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '平(평평할 평)',
      collocations: [{ jp: 'たいらな ばしょ', meaning: '평평한 곳' }, { jp: 'たいらな いし', meaning: '납작한 돌' }],
      examples: [
        { jp: 'たいらな ところに おいて ください。', romaji: 'taira na tokoro ni oite kudasai.', meaning: '평평한 곳에 놓아 주세요.' },
        { jp: 'この こうえんは とても たいらです。', romaji: 'kono kouen wa totemo taira desu.', meaning: '이 공원은 매우 평탄합니다.' },
        { jp: 'たいらに のばして やきます。', romaji: 'taira ni nobashite yakimasu.', meaning: '평평하게 펴서 굽습니다.' }
      ]
    },
    {
      id: 'na_b142', category: 'na_adj', jp: 'とうめい', kanji: '透明', romaji: 'toumei', meaning: '투명하다', emoji: '💧',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '透(비칠 투) + 明(밝을 명)',
      collocations: [{ jp: 'とうめいな ガラス', meaning: '투명한 유리' }, { jp: 'とうめいな みず', meaning: '투명한 물' }],
      examples: [
        { jp: 'この うみの みずは とても とうめいです。', romaji: 'kono umi no mizu wa totemo toumei desu.', meaning: '이 바다의 물은 매우 투명합니다.' },
        { jp: 'とうめいな ふくろに いれました。', romaji: 'toumei na fukuro ni iremashita.', meaning: '투명한 봉투에 넣었습니다.' },
        { jp: 'とうめいな ガラスが きれいです。', romaji: 'toumei na garasu ga kirei desu.', meaning: '투명한 유리가 예쁩니다.' }
      ]
    },
    {
      id: 'na_b143', category: 'na_adj', jp: 'やわらか', kanji: '柔らか', romaji: 'yawaraka', meaning: '부드럽다', emoji: '🍞',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '柔(부드러울 유) — い형용사 やわらかい와 의미 유사',
      collocations: [{ jp: 'やわらかな かぜ', meaning: '부드러운 바람' }, { jp: 'やわらかな いろ', meaning: '부드러운 색' }],
      examples: [
        { jp: 'やわらかな ひかりが さしています。', romaji: 'yawaraka na hikari ga sashite imasu.', meaning: '부드러운 빛이 비추고 있습니다.' },
        { jp: 'やわらかな かぜが ふきます。', romaji: 'yawaraka na kaze ga fukimasu.', meaning: '부드러운 바람이 붑니다.' },
        { jp: 'やわらかな ふんいきの ひとです。', romaji: 'yawaraka na funiki no hito desu.', meaning: '부드러운 분위기의 사람입니다.' }
      ]
    },
    {
      id: 'na_b144', category: 'na_adj', jp: 'しっとり', kanji: 'しっとり', romaji: 'shittori', meaning: '촉촉하다', emoji: '🧴',
      situation: ['색·무늬·모양·성질'], level: 3,
      kanjiNote: '의태어 기반 な형용사',
      collocations: [{ jp: 'しっとりな おはだ', meaning: '촉촉한 피부' }, { jp: 'しっとりした ケーキ', meaning: '촉촉한 케이크' }],
      examples: [
        { jp: 'この クリームは しっとりな つかいごこちです。', romaji: 'kono kuriimu wa shittori na tsukaigokochi desu.', meaning: '이 크림은 촉촉한 사용감입니다.' },
        { jp: 'しっとりした チーズケーキが すきです。', romaji: 'shittori shita chiizukeeki ga suki desu.', meaning: '촉촉한 치즈케이크를 좋아합니다.' },
        { jp: 'あめあがりの もりは しっとりしています。', romaji: 'ameagari no mori wa shittori shite imasu.', meaning: '비 갠 뒤의 숲은 촉촉합니다.' }
      ]
    },
    {
      id: 'na_b145', category: 'na_adj', jp: 'あざやか', kanji: '鮮やか', romaji: 'azayaka', meaning: '선명하다 / 산뜻하다', emoji: '🎨',
      situation: ['색·무늬·모양·성질'], level: 3,
      kanjiNote: '鮮(고울 선)',
      collocations: [{ jp: 'あざやかな いろ', meaning: '선명한 색' }, { jp: 'あざやかな あか', meaning: '선명한 빨강' }],
      examples: [
        { jp: 'あきの もみじが あざやかです。', romaji: 'aki no momiji ga azayaka desu.', meaning: '가을 단풍이 선명합니다.' },
        { jp: 'あざやかな いろの はなを かいました。', romaji: 'azayaka na iro no hana o kaimashita.', meaning: '선명한 색의 꽃을 샀습니다.' },
        { jp: 'あざやかに ゴールを きめました。', romaji: 'azayaka ni gooru o kimemashita.', meaning: '멋지고 선명하게 골을 넣었습니다.' }
      ]
    },
    {
      id: 'na_b146', category: 'na_adj', jp: 'かすか', kanji: '微か', romaji: 'kasuka', meaning: '희미하다', emoji: '🕯️',
      situation: ['색·무늬·모양·성질'], level: 4,
      kanjiNote: '微(작을 미)',
      collocations: [{ jp: 'かすかな おと', meaning: '희미한 소리' }, { jp: 'かすかな ひかり', meaning: '희미한 빛' }],
      examples: [
        { jp: 'とおくから かすかな おとが きこえます。', romaji: 'tooku kara kasuka na oto ga kikoemasu.', meaning: '멀리서 희미한 소리가 들립니다.' },
        { jp: 'かすかな かおりが します。', romaji: 'kasuka na kaori ga shimasu.', meaning: '은은한 향기가 납니다.' },
        { jp: 'かすかに おぼえて います。', romaji: 'kasuka ni oboete imasu.', meaning: '희미하게 기억하고 있습니다.' }
      ]
    },
    {
      id: 'na_b147', category: 'na_adj', jp: 'なめらか', kanji: '滑らか', romaji: 'nameraka', meaning: '매끄럽다 / 부드럽다', emoji: '🍮',
      situation: ['색·무늬·모양·성질'], level: 3,
      kanjiNote: '滑(미끄러울 활)',
      collocations: [{ jp: 'なめらかな プリン', meaning: '부드러운 푸딩' }, { jp: 'なめらかな はだ', meaning: '매끄러운 피부' }],
      examples: [
        { jp: 'この プリンは とても なめらかです。', romaji: 'kono purin wa totemo nameraka desu.', meaning: '이 푸딩은 매우 부드럽습니다.' },
        { jp: 'なめらかな うごきの カメラです。', romaji: 'nameraka na ugoki no kamera desu.', meaning: '움직임이 매끄러운 카메라입니다.' },
        { jp: 'クリームを なめらかに まぜます。', romaji: 'kuriimu o nameraka ni mazemasu.', meaning: '크림을 매끄럽게 섞습니다.' }
      ]
    },
    {
      id: 'na_b148', category: 'na_adj', jp: 'カラフル', kanji: 'あざやか2', romaji: 'karafuru', meaning: '알록달록하다 / 다채롭다', emoji: '🌈',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '외래어 기반 な형용사',
      collocations: [{ jp: 'カラフルな ケーキ', meaning: '알록달록한 케이크' }, { jp: 'カラフルな ふく', meaning: '화려한 색의 옷' }],
      examples: [
        { jp: 'カラフルな おかしを たくさん かいました。', romaji: 'karafuru na okashi o takusan kaimashita.', meaning: '알록달록한 과자를 많이 샀습니다.' },
        { jp: 'とても カラフルな イラストですね。', romaji: 'totemo karafuru na irasuto desu ne.', meaning: '정말 다채로운 일러스트네요.' },
        { jp: 'カラフルな いろで かきました。', romaji: 'karafuru na iro de kakimashita.', meaning: '알록달록한 색으로 그렸습니다.' }
      ]
    },
    {
      id: 'na_b149', category: 'na_adj', jp: 'まっか', kanji: '真っ赤', romaji: 'makka', meaning: '새빨갛다', emoji: '🍎',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '真(참 진) + 赤(붉을 적)',
      collocations: [{ jp: 'まっかな りんご', meaning: '새빨간 사과' }, { jp: 'かおが まっか', meaning: '얼굴이 새빨감' }],
      examples: [
        { jp: 'はずかしくて かおが まっかに なりました。', romaji: 'hazukashikute kao ga makka ni narimashita.', meaning: '부끄러워서 얼굴이 새빨개졌습니다.' },
        { jp: 'まっかな もみじが きれいです。', romaji: 'makka na momiji ga kirei desu.', meaning: '새빨간 단풍이 예쁩니다.' },
        { jp: 'まっかな ばらを もらいました。', romaji: 'makka na bara o moraimashita.', meaning: '새빨간 장미를 받았습니다.' }
      ]
    },
    {
      id: 'na_b150', category: 'na_adj', jp: 'まっしろ', kanji: '真っ白', romaji: 'masshiro', meaning: '새하얗다', emoji: '⛄',
      situation: ['색·무늬·모양·성질'], level: 2,
      kanjiNote: '真(참 진) + 白(흰 백)',
      collocations: [{ jp: 'まっしろな ゆき', meaning: '새하얀 눈' }, { jp: 'まっしろな シャツ', meaning: '새하얀 셔츠' }],
      examples: [
        { jp: 'やまの うえは ゆきで まっしろです。', romaji: 'yama no ue wa yuki de masshiro desu.', meaning: '산 위는 눈으로 새하얗습니다.' },
        { jp: 'まっしろな かみに えを かきます。', romaji: 'masshiro na kami ni e o kakimasu.', meaning: '새하얀 종이에 그림을 그립니다.' },
        { jp: 'あたまの なかが まっしろに なりました。', romaji: 'atama no naka ga masshiro ni narimashita.', meaning: '머릿속이 하얘졌습니다.' }
      ]
    }
  ];

  global.NA_ADJ_SITUATIONS = NA_ADJ_SITUATIONS;
  global.NA_ADJ_LEVELS = NA_ADJ_LEVELS;
  global.NA_ADJ_DATA = (global.NA_ADJ_DATA || []).concat(NA_ADJ_BASIC_150);
})(window);

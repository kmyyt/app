// 명사 DB Part 1 (001 ~ 100) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const NOUN_SITUATIONS = [
    '새로운 만남·자기소개',
    '일상대화',
    '이자카야',
    '식당·카페',
    '지하철에서',
    '공항',
    '쇼핑·편의점'
  ];

  const NOUN_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 인사·사물 등 필수 입문 명사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상에서 바로 쓰는 기본 명사' },
    3: { level: 3, short: '3레벨', label: '3레벨 (유용한)', desc: '상황별 의사소통의 폭을 넓히는 실용 명사' },
    4: { level: 4, short: '4레벨 (어렵지만 자주 쓰는)', desc: '한자어·복합어지만 현지에서 빈도가 높은 명사' },
    5: { level: 5, short: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '실전 회화·안내문에서 알면 큰 도움이 되는 심화 명사' }
  };

  const PART_1 = [
    // ==================== 1레벨 (001 ~ 020) ====================
    {
      id: 'n_001', category: 'noun', jp: 'なまえ', kanji: '名前', romaji: 'namae', meaning: '이름', emoji: '🪪',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '名(이름 명) + 前(앞 전) — 사람을 부르는 호칭',
      collocations: [{ jp: 'おなまえを きく', meaning: '성함을 묻다' }, { jp: 'なまえを かく', meaning: '이름을 적다' }],
      examples: [
        { jp: 'おなまえは なんですか。', romaji: 'onamae wa nan desu ka.', meaning: '성함이 어떻게 되세요?' },
        { jp: 'わたしの なまえは ミンジュです。', romaji: 'watashi no namae wa minju desu.', meaning: '제 이름은 민수입니다.' },
        { jp: 'ここに なまえを かいて ください。', romaji: 'koko ni namae o kaite kudasai.', meaning: '여기에 이름을 적어 주세요.' }
      ]
    },
    {
      id: 'n_002', category: 'noun', jp: 'かんこく', kanji: '韓国', romaji: 'kankoku', meaning: '한국', emoji: '🇰🇷',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 1,
      kanjiNote: '韓(나라 한) + 国(나라 국) — 대한민국',
      collocations: [{ jp: 'かんこくから くる', meaning: '한국에서 오다' }, { jp: 'かんこくへ かえる', meaning: '한국으로 돌아가다' }],
      examples: [
        { jp: 'わたしは かんこくから きました。', romaji: 'watashi wa kankoku kara kimashita.', meaning: '저는 한국에서 왔습니다.' },
        { jp: 'かんこくの りょうりは おいしいです。', romaji: 'kankoku no ryouri wa oishii desu.', meaning: '한국 요리는 맛있습니다.' },
        { jp: 'らいげつ かんこくへ かえります。', romaji: 'raigetsu kankoku e kaerimasu.', meaning: '다음 달에 한국으로 돌아갑니다.' }
      ]
    },
    {
      id: 'n_003', category: 'noun', jp: 'にほん', kanji: '日本', romaji: 'nihon', meaning: '일본', emoji: '🇯🇵',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 1,
      kanjiNote: '日(해 일) + 本(근본 본) — 일본',
      collocations: [{ jp: 'にほんへ いく', meaning: '일본에 가다' }, { jp: 'にほんの ぶんか', meaning: '일본의 문화' }],
      examples: [
        { jp: 'にほんに りょこうに きました。', romaji: 'nihon ni ryokou ni kimashita.', meaning: '일본에 여행하러 왔습니다.' },
        { jp: 'にほんの たべものが だいすきです。', romaji: 'nihon no tabemono ga daisuki desu.', meaning: '일본 음식을 매우 좋아합니다.' },
        { jp: 'にほんに なんにち いますか。', romaji: 'nihon ni nannichi imasu ka.', meaning: '일본에 며칠 동안 머무르나요?' }
      ]
    },
    {
      id: 'n_004', category: 'noun', jp: 'ともだち', kanji: '友達', romaji: 'tomodachi', meaning: '친구', emoji: '🧑‍🤝‍🧑',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '友(벗 우) + 達(통달할 달/복수 접미사)',
      collocations: [{ jp: 'ともだちと あう', meaning: '친구와 만나다' }, { jp: 'ともだちが できる', meaning: '친구가 생기다' }],
      examples: [
        { jp: 'こちらは かんこくの ともだちです。', romaji: 'kochira wa kankoku no tomodachi desu.', meaning: '이쪽은 한국 친구입니다.' },
        { jp: 'ともだちと いっしょに りょこうします。', romaji: 'tomodachi to issho ni ryokou shimasu.', meaning: '친구와 함께 여행합니다.' },
        { jp: 'にほんじんの ともだちが ほしいです。', romaji: 'nihonjin no tomodachi ga hoshii desu.', meaning: '일본인 친구를 사귀고 싶습니다.' }
      ]
    },
    {
      id: 'n_005', category: 'noun', jp: 'ひと', kanji: '人', romaji: 'hito', meaning: '사람', emoji: '🧑',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '人(사람 인) — 단독으로 읽을 때는 ひと',
      collocations: [{ jp: 'やさしい ひと', meaning: '상냥한 사람' }, { jp: 'たくさんの ひと', meaning: '많은 사람' }],
      examples: [
        { jp: 'あの ひとは だれですか。', romaji: 'ano hito wa dare desu ka.', meaning: '저 사람은 누구인가요?' },
        { jp: 'しんせつな ひとに みちを ききました。', romaji: 'shinsetsuna hito ni michi o kikimashita.', meaning: '친절한 사람에게 길을 물었습니다.' },
        { jp: 'えきに ひとが おおいです。', romaji: 'eki ni hito ga ooi desu.', meaning: '역에 사람이 많습니다.' }
      ]
    },
    {
      id: 'n_006', category: 'noun', jp: 'みず', kanji: '水', romaji: 'mizu', meaning: '물', emoji: '💧',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 1,
      kanjiNote: '水(물 수) — 식당에서는 정중하게 おみず라고 함',
      collocations: [{ jp: 'おみずを ください', meaning: '물 좀 주세요' }, { jp: 'つめたい みず', meaning: '차가운 물' }],
      examples: [
        { jp: 'すみません、おみずを ください。', romaji: 'sumimasen, omizu o kudasai.', meaning: '실례합니다, 물 좀 주세요.' },
        { jp: 'つめたい みずを のみます。', romaji: 'tsumetai mizu o nomimasu.', meaning: '차가운 물을 마십니다.' },
        { jp: 'コンビニで みずを いっぽん かいました。', romaji: 'konbini de mizu o ippon kaimashita.', meaning: '편의점에서 물 한 병을 샀습니다.' }
      ]
    },
    {
      id: 'n_007', category: 'noun', jp: 'おちゃ', kanji: 'お茶', romaji: 'ocha', meaning: '차 (녹차 등)', emoji: '🍵',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 1,
      kanjiNote: 'お(미화어) + 茶(차 다)',
      collocations: [{ jp: 'おちゃを のむ', meaning: '차를 마시다' }, { jp: 'あたたかい おちゃ', meaning: '따뜻한 차' }],
      examples: [
        { jp: 'あたたかい おちゃを のみます。', romaji: 'atatakai ocha o nomimasu.', meaning: '따뜻한 차를 마십니다.' },
        { jp: 'しょくじの あとで おちゃを いただきました。', romaji: 'shokuji no ato de ocha o itadakimashita.', meaning: '식사 후에 차를 마셨습니다.' },
        { jp: 'ウーロンちゃを ひとつ おねがいします。', romaji: 'uuroncha o hitotsu onegaishimasu.', meaning: '우롱차 한 잔 부탁드립니다.' }
      ]
    },
    {
      id: 'n_008', category: 'noun', jp: 'コーヒー', kanji: null, romaji: 'koohii', meaning: '커피', emoji: '☕',
      situation: ['식당·카페', '일상대화'], level: 1,
      kanjiNote: '가타카나 외래어 (Coffee)',
      collocations: [{ jp: 'ホットコーヒー', meaning: '따뜻한 커피' }, { jp: 'アイスコーヒー', meaning: '아이스 커피' }],
      examples: [
        { jp: 'ホットコーヒーを ひとつ ください。', romaji: 'hotto koohii o hitotsu kudasai.', meaning: '따뜻한 커피 한 잔 주세요.' },
        { jp: 'まいあさ コーヒーを のみます。', romaji: 'maiasa koohii o nomimasu.', meaning: '매일 아침 커피를 마십니다.' },
        { jp: 'この カフェの コーヒーは とても おいしいです。', romaji: 'kono kafe no koohii wa totemo oishii desu.', meaning: '이 카페의 커피는 매우 맛있습니다.' }
      ]
    },
    {
      id: 'n_009', category: 'noun', jp: 'ビール', kanji: null, romaji: 'biiru', meaning: '맥주', emoji: '🍺',
      situation: ['이자카야', '식당·카페'], level: 1,
      kanjiNote: '가타카나 외래어 (네덜란드어 Bier 유래)',
      collocations: [{ jp: 'なまビール', meaning: '생맥주' }, { jp: 'とりあえず ビール', meaning: '우선 맥주' }],
      examples: [
        { jp: 'とりあえず ビールを ください。', romaji: 'toriaezu biiru o kudasai.', meaning: '우선 맥주 주세요.' },
        { jp: 'なまビールを ふたつ おねがいします。', romaji: 'namabiiru o futatsu onegaishimasu.', meaning: '생맥주 두 잔 부탁드립니다.' },
        { jp: 'しごとの あとの ビールは さいこうです。', romaji: 'shigoto no ato no biiru wa saikou desu.', meaning: '퇴근 후 맥주는 최고입니다.' }
      ]
    },
    {
      id: 'n_010', category: 'noun', jp: 'ごはん', kanji: 'ご飯', romaji: 'gohan', meaning: '밥 / 식사', emoji: '🍚',
      situation: ['식당·카페', '일상대화'], level: 1,
      kanjiNote: 'ご(미화어) + 飯(밥 반)',
      collocations: [{ jp: 'ごはんを たべる', meaning: '밥을 먹다' }, { jp: 'ばんごはん', meaning: '저녁밥' }],
      examples: [
        { jp: 'いっしょに ごはんを たべませんか。', romaji: 'issho ni gohan o tabemasen ka.', meaning: '함께 식사하지 않을래요?' },
        { jp: 'もう あさごはんを たべましたか。', romaji: 'mou asagohan o tabemashita ka.', meaning: '벌써 아침밥을 먹었나요?' },
        { jp: 'しろい ごはんを おかわりします。', romaji: 'shiroi gohan o okawari shimasu.', meaning: '흰쌀밥을 한 그릇 더 추가합니다.' }
      ]
    },
    {
      id: 'n_011', category: 'noun', jp: 'パン', kanji: null, romaji: 'pan', meaning: '빵', emoji: '🍞',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '포르투갈어 Pão에서 유래한 외래어',
      collocations: [{ jp: 'パンを やく', meaning: '빵을 굽다' }, { jp: 'パンや', meaning: '빵집' }],
      examples: [
        { jp: 'あさごはんに パンと たまごを たべます。', romaji: 'asagohan ni pan to tamago o tabemasu.', meaning: '아침밥으로 빵과 달걀을 먹습니다.' },
        { jp: 'えきの ちかくに おいしい パンやが あります。', romaji: 'eki no chikaku ni oishii panya ga arimasu.', meaning: '역 근처에 맛있는 빵집이 있습니다.' },
        { jp: 'コンビニで メロンパンを かいました。', romaji: 'konbini de meronpan o kaimashita.', meaning: '편의점에서 멜론빵을 샀습니다.' }
      ]
    },
    {
      id: 'n_012', category: 'noun', jp: 'えき', kanji: '駅', romaji: 'eki', meaning: '역', emoji: '🚉',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '駅(역 역) — 기차·전철 정거장',
      collocations: [{ jp: 'えきに つく', meaning: '역에 도착하다' }, { jp: 'えきの まえ', meaning: '역 앞' }],
      examples: [
        { jp: 'すみません、えきは どこですか。', romaji: 'sumimasen, eki wa doko desu ka.', meaning: '실례합니다, 역은 어디인가요?' },
        { jp: 'えきの まえで ともだちと あいます。', romaji: 'eki no mae de tomodachi to aimasu.', meaning: '역 앞에서 친구와 만납니다.' },
        { jp: 'ここから えきまで あるいて ごふんです。', romaji: 'koko kara eki made aruite gofun desu.', meaning: '여기서 역까지 걸어서 5분입니다.' }
      ]
    },
    {
      id: 'n_013', category: 'noun', jp: 'でんしゃ', kanji: '電車', romaji: 'densha', meaning: '전철 / 지하철', emoji: '🚃',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '電(번개 전) + 車(수레 차)',
      collocations: [{ jp: 'でんしゃに のる', meaning: '전철을 타다' }, { jp: 'でんしゃを おりる', meaning: '전철에서 내리다' }],
      examples: [
        { jp: 'でんしゃで しぶやへ いきます。', romaji: 'densha de shibuya e ikimasu.', meaning: '전철로 시부야에 갑니다.' },
        { jp: 'あさの でんしゃは とても こみます。', romaji: 'asa no densha wa totemo komimasu.', meaning: '아침 전철은 매우 붐빕니다.' },
        { jp: 'つぎの えきで でんしゃを おります。', romaji: 'tsugi no eki de densha o orimasu.', meaning: '다음 역에서 전철을 내립니다.' }
      ]
    },
    {
      id: 'n_014', category: 'noun', jp: 'きっぷ', kanji: '切符', romaji: 'kippu', meaning: '표 / 승차권', emoji: '🎫',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '切(끊을 절) + 符(부호 부)',
      collocations: [{ jp: 'きっぷを かう', meaning: '표를 사다' }, { jp: 'きっぷうりば', meaning: '매표소' }],
      examples: [
        { jp: 'けんばいきで きっぷを かいます。', romaji: 'kenbaiki de kippu o kaimasu.', meaning: '발매기에서 표를 삽니다.' },
        { jp: 'きっぷうりばは あそこです。', romaji: 'kippu uriba wa asoko desu.', meaning: '매표소는 저기입니다.' },
        { jp: 'きっぷを なくして しまいました。', romaji: 'kippu o nakushite shimaimashita.', meaning: '표를 잃어버리고 말았습니다.' }
      ]
    },
    {
      id: 'n_015', category: 'noun', jp: 'バス', kanji: null, romaji: 'basu', meaning: '버스', emoji: '🚌',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '가타카나 외래어 (Bus)',
      collocations: [{ jp: 'バスに のる', meaning: '버스를 타다' }, { jp: 'くうこうバス', meaning: '공항버스' }],
      examples: [
        { jp: 'くうこうから バスで ホテルへ いきます。', romaji: 'kuukou kara basu de hoteru e ikimasu.', meaning: '공항에서 버스로 호텔에 갑니다.' },
        { jp: 'この バスは とうきょうえきに いきますか。', romaji: 'kono basu wa toukyou eki ni ikimasu ka.', meaning: '이 버스는 도쿄역에 가나요?' },
        { jp: 'バスていは みちの むこうがわです。', romaji: 'basutei wa michi no mukougawa desu.', meaning: '버스 정류장은 길 건너편입니다.' }
      ]
    },
    {
      id: 'n_016', category: 'noun', jp: 'ひこうき', kanji: '飛行機', romaji: 'hikouki', meaning: '비행기', emoji: '✈️',
      situation: ['공항'], level: 1,
      kanjiNote: '飛(날 비) + 行(갈 행) + 機(틀 기)',
      collocations: [{ jp: 'ひこうきに のる', meaning: '비행기를 타다' }, { jp: 'ひこうきが とぶ', meaning: '비행기가 날다' }],
      examples: [
        { jp: 'じゅうじの ひこうきで にほんへ いきます。', romaji: 'juuji no hikouki de nihon e ikimasu.', meaning: '10시 비행기로 일본에 갑니다.' },
        { jp: 'ひこうきの まどから ふじさんが みえました。', romaji: 'hikouki no mado kara fujisan ga miemashita.', meaning: '비행기 창문에서 후지산이 보였습니다.' },
        { jp: 'ひこうきが ぶじに とうちゃくしました。', romaji: 'hikouki ga buji ni touchaku shimashita.', meaning: '비행기가 무사히 도착했습니다.' }
      ]
    },
    {
      id: 'n_017', category: 'noun', jp: 'かばん', kanji: '鞄', romaji: 'kaban', meaning: '가방', emoji: '👜',
      situation: ['공항', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '鞄(가방 포) — 보통 히라가나로 표기',
      collocations: [{ jp: 'かばんを もつ', meaning: '가방을 들다' }, { jp: 'かばんの なか', meaning: '가방 안' }],
      examples: [
        { jp: 'これは わたしの かばんです。', romaji: 'kore wa watashi no kaban desu.', meaning: '이것은 제 가방입니다.' },
        { jp: 'かばんの なかに パスポートが あります。', romaji: 'kaban no naka ni pasupooto ga arimasu.', meaning: '가방 안에 여권이 있습니다.' },
        { jp: 'おおきい かばんを ひとつ もっています。', romaji: 'ookii kaban o hitotsu motte imasu.', meaning: '큰 가방을 하나 가지고 있습니다.' }
      ]
    },
    {
      id: 'n_018', category: 'noun', jp: 'おかね', kanji: 'お金', romaji: 'okane', meaning: '돈', emoji: '💴',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: 'お(미화어) + 金(쇠/돈 금)',
      collocations: [{ jp: 'おかねを はらう', meaning: '돈을 내다' }, { jp: 'おかねを おろす', meaning: '돈을 인출하다' }],
      examples: [
        { jp: 'ATMで おかねを おろします。', romaji: 'eetiiemu de okane o oroshimasu.', meaning: 'ATM에서 돈을 인출합니다.' },
        { jp: 'いま おかねが あまり ありません。', romaji: 'ima okane ga amari arimasen.', meaning: '지금 돈이 별로 없습니다.' },
        { jp: 'おかねは ここに いれて ください。', romaji: 'okane wa koko ni irete kudasai.', meaning: '돈은 여기에 넣어 주세요.' }
      ]
    },
    {
      id: 'n_019', category: 'noun', jp: 'みせ', kanji: '店', romaji: 'mise', meaning: '가게 / 상점', emoji: '🏪',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 1,
      kanjiNote: '店(가게 점) — 정중하게는 おみせ',
      collocations: [{ jp: 'おみせに はいる', meaning: '가게에 들어가다' }, { jp: 'にんきの みせ', meaning: '인기 있는 가게' }],
      examples: [
        { jp: 'この おみせは なんじまで ですか。', romaji: 'kono omise wa nanji made desu ka.', meaning: '이 가게는 몇 시까지 영업하나요?' },
        { jp: 'えきの まえに いい みせが あります。', romaji: 'eki no mae ni ii mise ga arimasu.', meaning: '역 앞에 좋은 가게가 있습니다.' },
        { jp: 'その みせの ラーメンは ゆうめいです。', romaji: 'sono mise no raamen wa yuumei desu.', meaning: '그 가게의 라멘은 유명합니다.' }
      ]
    },
    {
      id: 'n_020', category: 'noun', jp: 'トイレ', kanji: null, romaji: 'toire', meaning: '화장실', emoji: '🚻',
      situation: ['일상대화', '식당·카페', '지하철에서', '공항'], level: 1,
      kanjiNote: '가타카나 외래어 (Toilet) — おてあらい도 자주 씀',
      collocations: [{ jp: 'トイレに いく', meaning: '화장실에 가다' }, { jp: 'トイレは どこ', meaning: '화장실은 어디' }],
      examples: [
        { jp: 'すみません、トイレは どこですか。', romaji: 'sumimasen, toire wa doko desu ka.', meaning: '실례합니다, 화장실은 어디인가요?' },
        { jp: 'トイレは おくの みぎがわに あります。', romaji: 'toire wa oku no migigawa ni arimasu.', meaning: '화장실은 안쪽 오른쪽에 있습니다.' },
        { jp: 'ちょっと トイレに いって きます。', romaji: 'chotto toire ni itte kimasu.', meaning: '잠깐 화장실에 다녀오겠습니다.' }
      ]
    },

    // ==================== 2레벨 (021 ~ 040) ====================
    {
      id: 'n_021', category: 'noun', jp: 'しゅみ', kanji: '趣味', romaji: 'shumi', meaning: '취미', emoji: '🎨',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '趣(취지 취) + 味(맛 미)',
      collocations: [{ jp: 'しゅみは なんですか', meaning: '취미가 무엇인가요?' }, { jp: 'しゅみが おなじ', meaning: '취미가 같다' }],
      examples: [
        { jp: 'しゅみは なんですか。', romaji: 'shumi wa nan desu ka.', meaning: '취미가 무엇인가요?' },
        { jp: 'わたしの しゅみは しゃしんを とることです。', romaji: 'watashi no shumi wa shashin o toru koto desu.', meaning: '제 취미는 사진을 찍는 것입니다.' },
        { jp: 'しゅみが おなじですね。', romaji: 'shumi ga onaji desu ne.', meaning: '취미가 같네요.' }
      ]
    },
    {
      id: 'n_022', category: 'noun', jp: 'しごと', kanji: '仕事', romaji: 'shigoto', meaning: '일 / 직업', emoji: '💼',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '仕(섬길 사) + 事(일 사)',
      collocations: [{ jp: 'しごとを する', meaning: '일을 하다' }, { jp: 'しごとが おわる', meaning: '일이 끝나다' }],
      examples: [
        { jp: 'おしごとは なんですか。', romaji: 'oshigoto wa nan desu ka.', meaning: '직업이 무엇인가요?' },
        { jp: 'きょうは しごとが いそがしいです。', romaji: 'kyou wa shigoto ga isogashii desu.', meaning: '오늘은 일이 바쁩니다.' },
        { jp: 'しごとが おわったら のみに いきましょう。', romaji: 'shigoto ga owattara nomi ni ikimashou.', meaning: '일이 끝나면 한잔하러 갑시다.' }
      ]
    },
    {
      id: 'n_023', category: 'noun', jp: 'かいしゃ', kanji: '会社', romaji: 'kaisha', meaning: '회사', emoji: '🏢',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '会(모일 회) + 社(모일 사)',
      collocations: [{ jp: 'かいしゃに いく', meaning: '회사에 가다' }, { jp: 'かいしゃいん', meaning: '회사원' }],
      examples: [
        { jp: 'わたしは ソウルの かいしゃで はたらいています。', romaji: 'watashi wa souru no kaisha de hataraite imasu.', meaning: '저는 서울의 회사에서 일하고 있습니다.' },
        { jp: 'まいにち でんしゃで かいしゃに いきます。', romaji: 'mainichi densha de kaisha ni ikimasu.', meaning: '매일 전철로 회사에 갑니다.' },
        { jp: 'かいしゃの ちかくで ランチを たべます。', romaji: 'kaisha no chikaku de ranchi o tabemasu.', meaning: '회사 근처에서 점심을 먹습니다.' }
      ]
    },
    {
      id: 'n_024', category: 'noun', jp: 'がくせい', kanji: '学生', romaji: 'gakusei', meaning: '학생', emoji: '🎓',
      situation: ['새로운 만남·자기소개'], level: 2,
      kanjiNote: '学(배울 학) + 生(날 생)',
      collocations: [{ jp: 'だいがくせい', meaning: '대학생' }, { jp: 'りゅうがくせい', meaning: '유학생' }],
      examples: [
        { jp: 'わたしは だいがくの がくせいです。', romaji: 'watashi wa daigaku no gakusei desu.', meaning: '저는 대학생입니다.' },
        { jp: 'かんこくから きた りゅうがくせいです。', romaji: 'kankoku kara kita ryuugakusei desu.', meaning: '한국에서 온 유학생입니다.' },
        { jp: 'がくせいの ときは よく りょこうしました。', romaji: 'gakusei no toki wa yoku ryokou shimashita.', meaning: '학생 때는 자주 여행했습니다.' }
      ]
    },
    {
      id: 'n_025', category: 'noun', jp: 'てんき', kanji: '天気', romaji: 'tenki', meaning: '날씨', emoji: '🌤️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '天(하늘 천) + 気(기운 기)',
      collocations: [{ jp: 'いい てんき', meaning: '좋은 날씨' }, { jp: 'てんきよほう', meaning: '일기예보' }],
      examples: [
        { jp: 'きょうは いい てんきですね。', romaji: 'kyou wa ii tenki desu ne.', meaning: '오늘은 날씨가 좋네요.' },
        { jp: 'あしたの てんきは あめだそうです。', romaji: 'ashita no tenki wa ame da sou desu.', meaning: '내일 날씨는 비라고 합니다.' },
        { jp: 'てんきが いいので さんぽしましょう。', romaji: 'tenki ga ii node sanpo shimashou.', meaning: '날씨가 좋으니 산책합시다.' }
      ]
    },
    {
      id: 'n_026', category: 'noun', jp: 'じかん', kanji: '時間', romaji: 'jikan', meaning: '시간', emoji: '⏰',
      situation: ['일상대화', '지하철에서', '공항'], level: 2,
      kanjiNote: '時(때 시) + 間(사이 간)',
      collocations: [{ jp: 'じかんが ある', meaning: '시간이 있다' }, { jp: 'じかんが かかる', meaning: '시간이 걸리다' }],
      examples: [
        { jp: 'いま ちょっと じかんが ありますか。', romaji: 'ima chotto jikan ga arimasu ka.', meaning: '지금 잠깐 시간 있나요?' },
        { jp: 'くうこうまで いちじかん かかります。', romaji: 'kuukou made ichijikan kakarimasu.', meaning: '공항까지 1시간 걸립니다.' },
        { jp: 'しゅうごうの じかんに まにあいました。', romaji: 'shuugou no jikan ni maniaimashita.', meaning: '집합 시간에 제때 도착했습니다.' }
      ]
    },
    {
      id: 'n_027', category: 'noun', jp: 'でんわ', kanji: '電話', romaji: 'denwa', meaning: '전화', emoji: '📞',
      situation: ['일상대화', '식당·카페'], level: 2,
      kanjiNote: '電(번개 전) + 話(말씀 화)',
      collocations: [{ jp: 'でんわを かける', meaning: '전화를 걸다' }, { jp: 'でんわばんごう', meaning: '전화번호' }],
      examples: [
        { jp: 'あとで でんわを かけます。', romaji: 'ato de denwa o kakemasu.', meaning: '나중에 전화를 걸겠습니다.' },
        { jp: 'おみせに でんわで よやくしました。', romaji: 'omise ni denwa de yoyaku shimashita.', meaning: '가게에 전화로 예약했습니다.' },
        { jp: 'でんわばんごうを おしえて ください。', romaji: 'denwa bangou o oshiete kudasai.', meaning: '전화번호를 알려 주세요.' }
      ]
    },
    {
      id: 'n_028', category: 'noun', jp: 'メニュー', kanji: null, romaji: 'menyuu', meaning: '메뉴 / 메뉴판', emoji: '📋',
      situation: ['이자카야', '식당·카페'], level: 2,
      kanjiNote: '가타카나 외래어 (Menu)',
      collocations: [{ jp: 'メニューを みる', meaning: '메뉴판을 보다' }, { jp: 'おすすめメニュー', meaning: '추천 메뉴' }],
      examples: [
        { jp: 'メニューを みせて ください。', romaji: 'menyuu o misete kudasai.', meaning: '메뉴판을 보여 주세요.' },
        { jp: 'かんこくごの メニューは ありますか。', romaji: 'kankokugo no menyuu wa arimasu ka.', meaning: '한국어 메뉴판이 있나요?' },
        { jp: 'おすすめの メニューは どれですか。', romaji: 'osusume no menyuu wa dore desu ka.', meaning: '추천 메뉴는 어느 것인가요?' }
      ]
    },
    {
      id: 'n_029', category: 'noun', jp: 'やきとり', kanji: '焼き鳥', romaji: 'yakitori', meaning: '닭꼬치', emoji: '🍢',
      situation: ['이자카야'], level: 2,
      kanjiNote: '焼(불사를 소/구울 야키) + 鳥(새 조)',
      collocations: [{ jp: 'やきとりを たべる', meaning: '닭꼬치를 먹다' }, { jp: 'しおと タレ', meaning: '소금구이와 양념' }],
      examples: [
        { jp: 'やきとりを ごほん おねがいします。', romaji: 'yakitori o gohon onegaishimasu.', meaning: '닭꼬치 5개 부탁드립니다.' },
        { jp: 'しおと タレ、どちらに しますか。', romaji: 'shio to tare, dochira ni shimasu ka.', meaning: '소금구이와 양념 중 어느 쪽으로 하시겠어요?' },
        { jp: 'この みせの やきとりは ほんとうに おいしいです。', romaji: 'kono mise no yakitori wa hontou ni oishii desu.', meaning: '이 가게의 닭꼬치는 정말 맛있습니다.' }
      ]
    },
    {
      id: 'n_030', category: 'noun', jp: 'おさけ', kanji: 'お酒', romaji: 'osake', meaning: '술 / 사케', emoji: '🍶',
      situation: ['이자카야', '식당·카페'], level: 2,
      kanjiNote: 'お(미화어) + 酒(술 주)',
      collocations: [{ jp: 'おさけを のむ', meaning: '술을 마시다' }, { jp: 'おさけが つよい', meaning: '술이 세다' }],
      examples: [
        { jp: 'おさけは すきですか。', romaji: 'osake wa suki desu ka.', meaning: '술을 좋아하시나요?' },
        { jp: 'わたしは おさけが あまり つよくないです。', romaji: 'watashi wa osake ga amari tsuyokunai desu.', meaning: '저는 술이 별로 세지 않습니다.' },
        { jp: 'おいしい おさけを たくさん のみました。', romaji: 'oishii osake o takusan nomimashita.', meaning: '맛있는 술을 많이 마셨습니다.' }
      ]
    },
    {
      id: 'n_031', category: 'noun', jp: 'せき', kanji: '席', romaji: 'seki', meaning: '자리 / 좌석', emoji: '💺',
      situation: ['식당·카페', '이자카야', '지하철에서', '공항'], level: 2,
      kanjiNote: '席(자리 석)',
      collocations: [{ jp: 'せきに すわる', meaning: '자리에 앉다' }, { jp: 'せきが あく', meaning: '자리가 비다' }],
      examples: [
        { jp: 'この せきは あいて いますか。', romaji: 'kono seki wa aite imasu ka.', meaning: '이 자리는 비어 있나요?' },
        { jp: 'まどがわの せきを おねがいします。', romaji: 'madogawa no seki o onegaishimasu.', meaning: '창가 자리로 부탁드립니다.' },
        { jp: 'おせきまで ごあんないします。', romaji: 'oseki made goannai shimasu.', meaning: '자리까지 안내해 드리겠습니다.' }
      ]
    },
    {
      id: 'n_032', category: 'noun', jp: 'でぐち', kanji: '出口', romaji: 'deguchi', meaning: '출구', emoji: '🚪',
      situation: ['지하철에서', '공항'], level: 2,
      kanjiNote: '出(날 출) + 口(입 구)',
      collocations: [{ jp: 'きたぐちの でぐち', meaning: '북쪽 출구' }, { jp: 'でぐちを でる', meaning: '출구로 나가다' }],
      examples: [
        { jp: 'ひがしぐちの でぐちは どこですか。', romaji: 'higashiguchi no deguchi wa doko desu ka.', meaning: '동쪽 출구는 어디인가요?' },
        { jp: 'さんばんの でぐちから でて ください。', romaji: 'sanban no deguchi kara dete kudasai.', meaning: '3번 출구로 나가 주세요.' },
        { jp: 'でぐちの ちかくに コンビニが あります。', romaji: 'deguchi no chikaku ni konbini ga arimasu.', meaning: '출구 근처에 편의점이 있습니다.' }
      ]
    },
    {
      id: 'n_033', category: 'noun', jp: 'のりば', kanji: '乗り場', romaji: 'noriba', meaning: '타는 곳 / 승강장', emoji: '🚏',
      situation: ['지하철에서', '공항'], level: 2,
      kanjiNote: '乗(탈 승) + 場(마당 장)',
      collocations: [{ jp: 'タクシーのりば', meaning: '택시 승강장' }, { jp: 'バスのりば', meaning: '버스 타는 곳' }],
      examples: [
        { jp: 'タクシーのりばは どこですか。', romaji: 'takushii noriba wa doko desu ka.', meaning: '택시 타는 곳은 어디인가요?' },
        { jp: 'くうこうバスの のりばを さがしています。', romaji: 'kuukou basu no noriba o sagashite imasu.', meaning: '공항버스 타는 곳을 찾고 있습니다.' },
        { jp: 'しんかんせんの のりばは にかいです。', romaji: 'shinkansen no noriba wa nikai desu.', meaning: '신칸센 승강장은 2층입니다.' }
      ]
    },
    {
      id: 'n_034', category: 'noun', jp: 'ちず', kanji: '地図', romaji: 'chizu', meaning: '지도', emoji: '🗺️',
      situation: ['지하철에서', '일상대화'], level: 2,
      kanjiNote: '地(땅 지) + 図(그림 도)',
      collocations: [{ jp: 'ちずを みる', meaning: '지도를 보다' }, { jp: 'ちずアプリ', meaning: '지도 앱' }],
      examples: [
        { jp: 'スマホで ちずを みます。', romaji: 'sumaho de chizu o mimasu.', meaning: '스마트폰으로 지도를 봅니다.' },
        { jp: 'ちずで えきの ばしょを しらべます。', romaji: 'chizu de eki no basho o shirabemasu.', meaning: '지도로 역의 위치를 찾아봅니다.' },
        { jp: 'すみません、この ちずの ばしょへ いきたいです。', romaji: 'sumimasen, kono chizu no basho e ikitai desu.', meaning: '실례합니다, 이 지도의 장소로 가고 싶습니다.' }
      ]
    },
    {
      id: 'n_035', category: 'noun', jp: 'パスポート', kanji: null, romaji: 'pasupooto', meaning: '여권', emoji: '🛂',
      situation: ['공항', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Passport)',
      collocations: [{ jp: 'パスポートを みせる', meaning: '여권을 보여주다' }, { jp: 'パスポートばんごう', meaning: '여권 번호' }],
      examples: [
        { jp: 'パスポートを みせて ください。', romaji: 'pasupooto o misete kudasai.', meaning: '여권을 보여 주세요.' },
        { jp: 'めんぜいの ときは パスポートが ひつようです。', romaji: 'menzei no toki wa pasupooto ga hitsuyou desu.', meaning: '면세 받을 때는 여권이 필요합니다.' },
        { jp: 'パスポートを わすれないように して ください。', romaji: 'pasupooto o wasurenai you ni shite kudasai.', meaning: '여권을 잊지 않도록 해 주세요.' }
      ]
    },
    {
      id: 'n_036', category: 'noun', jp: 'にもつ', kanji: '荷物', romaji: 'nimotsu', meaning: '짐 / 수하물', emoji: '🧳',
      situation: ['공항', '지하철에서'], level: 2,
      kanjiNote: '荷(짐 하) + 物(물건 물)',
      collocations: [{ jp: 'にもつを あずける', meaning: '짐을 맡기다' }, { jp: 'てにもつ', meaning: '기내 수하물' }],
      examples: [
        { jp: 'にもつを あずけたいです。', romaji: 'nimotsu o azuketai desu.', meaning: '짐을 맡기고 싶습니다.' },
        { jp: 'にもつが おおくて たいへんです。', romaji: 'nimotsu ga ookute taihen desu.', meaning: '짐이 많아서 힘듭니다.' },
        { jp: 'てにもつは ひとつまで もちこめます。', romaji: 'tenimotsu wa hitotsu made mochikomemasu.', meaning: '기내 수하물은 1개까지 반입할 수 있습니다.' }
      ]
    },
    {
      id: 'n_037', category: 'noun', jp: 'くうこう', kanji: '空港', romaji: 'kuukou', meaning: '공항', emoji: '🛫',
      situation: ['공항', '지하철에서'], level: 2,
      kanjiNote: '空(하늘 공) + 港(항구 항)',
      collocations: [{ jp: 'くうこうに つく', meaning: '공항에 도착하다' }, { jp: 'くうこうバス', meaning: '공항버스' }],
      examples: [
        { jp: 'なりたくうこうまで どうやって いきますか。', romaji: 'narita kuukou made douyatte ikimasu ka.', meaning: '나리타 공항까지 어떻게 가나요?' },
        { jp: 'にじかん まえに くうこうに つきました。', romaji: 'nijikan mae ni kuukou ni tsukimashita.', meaning: '2시간 전에 공항에 도착했습니다.' },
        { jp: 'くうこうの なかで おみやげを かいます。', romaji: 'kuukou no naka de omiyage o kaimasu.', meaning: '공항 안에서 기념품을 삽니다.' }
      ]
    },
    {
      id: 'n_038', category: 'noun', jp: 'ふくろ', kanji: '袋', romaji: 'fukuro', meaning: '봉투 / 쇼핑백', emoji: '🛍️',
      situation: ['쇼핑·편의점'], level: 2,
      kanjiNote: '袋(자루 대) — 편의점 계산대 필수 단어',
      collocations: [{ jp: 'ふくろは いりますか', meaning: '봉투 필요하세요?' }, { jp: 'レジぶくろ', meaning: '비닐봉투' }],
      examples: [
        { jp: 'ふくろは いりますか。', romaji: 'fukuro wa irimasu ka.', meaning: '봉투 필요하신가요?' },
        { jp: 'はい、ふくろを ひとつ おねがいします。', romaji: 'hai, fukuro o hitotsu onegaishimasu.', meaning: '네, 봉투 하나 부탁드립니다.' },
        { jp: 'いいえ、ふくろは だいじょうぶです。', romaji: 'iie, fukuro wa daijoubu desu.', meaning: '아니요, 봉투는 괜찮습니다.' }
      ]
    },
    {
      id: 'n_039', category: 'noun', jp: 'コンビニ', kanji: null, romaji: 'konbini', meaning: '편의점', emoji: '🏪',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: 'コンビニエンスストア의 줄임말',
      collocations: [{ jp: 'コンビニに いく', meaning: '편의점에 가다' }, { jp: 'コンビニべんとう', meaning: '편의점 도시락' }],
      examples: [
        { jp: 'コンビニで おにぎりを かいました。', romaji: 'konbini de onigiri o kaimashita.', meaning: '편의점에서 주먹밥을 샀습니다.' },
        { jp: 'ホテルの となりに コンビニが あります。', romaji: 'hoteru no tonari ni konbini ga arimasu.', meaning: '호텔 옆에 편의점이 있습니다.' },
        { jp: 'よる おそくでも コンビニは あいています。', romaji: 'yoru osoku demo konbini wa aite imasu.', meaning: '밤늦게도 편의점은 열려 있습니다.' }
      ]
    },
    {
      id: 'n_040', category: 'noun', jp: 'おみやげ', kanji: 'お土産', romaji: 'omiyage', meaning: '기념품 / 여행 선물', emoji: '🎁',
      situation: ['쇼핑·편의점', '공항'], level: 2,
      kanjiNote: 'お + 土(흙 토) + 産(낳을 산) — 지역 특산 선물',
      collocations: [{ jp: 'おみやげを かう', meaning: '기념품을 사다' }, { jp: 'おみやげを わたす', meaning: '선물을 건네다' }],
      examples: [
        { jp: 'かぞくに おみやげを かいました。', romaji: 'kazoku ni omiyage o kaimashita.', meaning: '가족에게 줄 기념품을 샀습니다.' },
        { jp: 'とうきょうの ゆうめいな おみやげは なんですか。', romaji: 'toukyou no yuumeina omiyage wa nan desu ka.', meaning: '도쿄의 유명한 기념품은 무엇인가요?' },
        { jp: 'これは にほんの おみやげです。どうぞ。', romaji: 'kore wa nihon no omiyage desu. douzo.', meaning: '이것은 일본 여행 선물입니다. 받으세요.' }
      ]
    },

    // ==================== 3레벨 (041 ~ 060) ====================
    {
      id: 'n_041', category: 'noun', jp: 'しゅっしん', kanji: '出身', romaji: 'shusshin', meaning: '출신 / 고향', emoji: '🏡',
      situation: ['새로운 만남·자기소개'], level: 3,
      kanjiNote: '出(날 출) + 身(몸 신)',
      collocations: [{ jp: 'ごしゅっしんは どちら', meaning: '출신이 어디세요?' }, { jp: 'ソウルしゅっしん', meaning: '서울 출신' }],
      examples: [
        { jp: 'ごしゅっしんは どちらですか。', romaji: 'goshusshin wa dochira desu ka.', meaning: '고향(출신)이 어디이신가요?' },
        { jp: 'わたしは プサン しゅっしんです。', romaji: 'watashi wa pusan shusshin desu.', meaning: '저는 부산 출신입니다.' },
        { jp: 'しゅっしんが ちかい ひとと なかよくなりました。', romaji: 'shusshin ga chikai hito to nakayoku narimashita.', meaning: '출신지가 가까운 사람과 친해졌습니다.' }
      ]
    },
    {
      id: 'n_042', category: 'noun', jp: 'れんらくさき', kanji: '連絡先', romaji: 'renrakusaki', meaning: '연락처', emoji: '📱',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '連(이을 련) + 絡(이을 락) + 先(먼저/상대 선)',
      collocations: [{ jp: 'れんらくさきを こうかんする', meaning: '연락처를 교환하다' }, { jp: 'れんらくさきを おしえる', meaning: '연락처를 알려주다' }],
      examples: [
        { jp: 'れんらくさきを こうかんしませんか。', romaji: 'renrakusaki o koukan shimasen ka.', meaning: '연락처를 교환하지 않을래요?' },
        { jp: 'ここに れんらくさきを きにゅうして ください。', romaji: 'koko ni renrakusaki o kinyuu shite kudasai.', meaning: '여기에 연락처를 기입해 주세요.' },
        { jp: 'きゅうな ときは この れんらくさきに でんわして ください。', romaji: 'kyuuna toki wa kono renrakusaki ni denwa shite kudasai.', meaning: '급할 때는 이 연락처로 전화해 주세요.' }
      ]
    },
    {
      id: 'n_043', category: 'noun', jp: 'ねんれい', kanji: '年齢', romaji: 'nenrei', meaning: '연령 / 나이', emoji: '🎂',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '年(해 년) + 齢(나이 령)',
      collocations: [{ jp: 'ねんれいを きく', meaning: '나이를 묻다' }, { jp: 'おなじ ねんれい', meaning: '동갑' }],
      examples: [
        { jp: 'ねんれいは かんけい ありません。', romaji: 'nenrei wa kankei arimasen.', meaning: '나이는 상관없습니다.' },
        { jp: 'わたしたちは ねんれいが ちかいです。', romaji: 'watashitachi wa nenrei ga chikai desu.', meaning: '우리는 나이가 비슷합니다.' },
        { jp: 'もうしこみしょに ねんれいを かきます。', romaji: 'moushikomisho ni nenrei o kakimasu.', meaning: '신청서에 연령을 적습니다.' }
      ]
    },
    {
      id: 'n_044', category: 'noun', jp: 'やくそく', kanji: '約束', romaji: 'yakusoku', meaning: '약속', emoji: '🤝',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '約(맺을 약) + 束(묶을 속)',
      collocations: [{ jp: 'やくそくが ある', meaning: '약속이 있다' }, { jp: 'やくそくを まもる', meaning: '약속을 지키다' }],
      examples: [
        { jp: 'きょうは ともだちと やくそくが あります。', romaji: 'kyou wa tomodachi to yakusoku ga arimasu.', meaning: '오늘은 친구와 약속이 있습니다.' },
        { jp: 'やくそくの じかんに おくれないように します。', romaji: 'yakusoku no jikan ni okurenai you ni shimasu.', meaning: '약속 시간에 늦지 않도록 하겠습니다.' },
        { jp: 'また あう やくそくを しました。', romaji: 'mata au yakusoku o shimashita.', meaning: '다시 만날 약속을 했습니다.' }
      ]
    },
    {
      id: 'n_045', category: 'noun', jp: 'よてい', kanji: '予定', romaji: 'yotei', meaning: '일정 / 예정', emoji: '🗓️',
      situation: ['일상대화', '공항'], level: 3,
      kanjiNote: '予(미리 예) + 定(정할 정)',
      collocations: [{ jp: 'よていを たてる', meaning: '일정을 세우다' }, { jp: 'しゅうまつの よてい', meaning: '주말 일정' }],
      examples: [
        { jp: 'しゅうまつは なにか よていが ありますか。', romaji: 'shuumatsu wa nanika yotei ga arimasu ka.', meaning: '주말에 무슨 일정이 있나요?' },
        { jp: 'りょこうの よていを いっしょに きめましょう。', romaji: 'ryokou no yotei o issho ni kimemashou.', meaning: '여행 일정을 함께 정합시다.' },
        { jp: 'あしたは ともだちと あう よていです。', romaji: 'ashita wa tomodachi to au yotei desu.', meaning: '내일은 친구와 만날 예정입니다.' }
      ]
    },
    {
      id: 'n_046', category: 'noun', jp: 'おとおし', kanji: 'お通し', romaji: 'otooshi', meaning: '기본 안주 (자릿세 개념)', emoji: '🥗',
      situation: ['이자카야'], level: 3,
      kanjiNote: 'お + 通(통할 통) — 주문을 주방에 통과시켰다는 의미에서 유래',
      collocations: [{ jp: 'きょうの おとおし', meaning: '오늘의 기본 안주' }, { jp: 'おとおしだい', meaning: '기본 안주 요금' }],
      examples: [
        { jp: 'こちらが おとおしに なります。', romaji: 'kochira ga otooshi ni narimasu.', meaning: '이쪽이 기본 안주입니다.' },
        { jp: 'きょうの おとおしは えだまめです。', romaji: 'kyou no otooshi wa edamame desu.', meaning: '오늘의 기본 안주는 풋콩입니다.' },
        { jp: 'にほんの いざかやには おとおしの ぶんかが あります。', romaji: 'nihon no izakaya ni wa otooshi no bunka ga arimasu.', meaning: '일본 이자카야에는 오토시 문화가 있습니다.' }
      ]
    },
    {
      id: 'n_047', category: 'noun', jp: 'のみほうだい', kanji: '飲み放題', romaji: 'nomihoudai', meaning: '음료·주류 무제한', emoji: '🍻',
      situation: ['이자카야'], level: 3,
      kanjiNote: '飲(마실 음) + 放(놓을 방) + 題(제목 제)',
      collocations: [{ jp: 'にじかん のみほうだい', meaning: '2시간 음료 무제한' }, { jp: 'のみほうだいコース', meaning: '무제한 코스' }],
      examples: [
        { jp: 'にじかんの のみほうだいに しますか。', romaji: 'nijikan no nomihoudai ni shimasu ka.', meaning: '2시간 음료 무제한으로 하시겠습니까?' },
        { jp: 'のみほうだいの メニューは こちらです。', romaji: 'nomihoudai no menyuu wa kochira desu.', meaning: '무제한 음료 메뉴는 이쪽입니다.' },
        { jp: 'たくさん のむ なら のみほうだいが おとくです。', romaji: 'takusan nomu nara nomihoudai ga otoku desu.', meaning: '많이 마실 거라면 무제한이 이득입니다.' }
      ]
    },
    {
      id: 'n_048', category: 'noun', jp: 'おつまみ', kanji: 'お摘み', romaji: 'otsumami', meaning: '술안주', emoji: '🥜',
      situation: ['이자카야', '쇼핑·편의점'], level: 3,
      kanjiNote: 'お + 摘(딸 적) — 손으로 집어 먹는 안주',
      collocations: [{ jp: 'おつまみを たのむ', meaning: '안주를 시키다' }, { jp: 'かるい おつまみ', meaning: '가벼운 안주' }],
      examples: [
        { jp: 'なにか かるい おつまみを たのみましょう。', romaji: 'nanika karui otsumami o tanomimashou.', meaning: '뭔가 가벼운 안주를 시킵시다.' },
        { jp: 'コンビニで ビールと おつまみを かいました。', romaji: 'konbini de biiru to otsumami o kaimashita.', meaning: '편의점에서 맥주와 안주를 샀습니다.' },
        { jp: 'この おみせは おつまみが やすくて おいしいです。', romaji: 'kono omise wa otsumami ga yasukute oishii desu.', meaning: '이 가게는 안주가 싸고 맛있습니다.' }
      ]
    },
    {
      id: 'n_049', category: 'noun', jp: 'おかいけい', kanji: 'お会計', romaji: 'okaikei', meaning: '계산 / 결제', emoji: '🧾',
      situation: ['이자카야', '식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: 'お + 会(모일 회) + 計(셈 계)',
      collocations: [{ jp: 'おかいけいを おねがいします', meaning: '계산 부탁드립니다' }, { jp: 'べつべつに おかいけい', meaning: '따로 계산' }],
      examples: [
        { jp: 'すみません、おかいけいを おねがいします。', romaji: 'sumimasen, okaikei o onegaishimasu.', meaning: '실례합니다, 계산 부탁드립니다.' },
        { jp: 'おかいけいは べつべつに できますか。', romaji: 'okaikei wa betsubetsu ni dekimasu ka.', meaning: '계산은 따로따로 할 수 있나요?' },
        { jp: 'おかいけいは レジで おねがいします。', romaji: 'okaikei wa reji de onegaishimasu.', meaning: '계산은 카운터에서 부탁드립니다.' }
      ]
    },
    {
      id: 'n_050', category: 'noun', jp: 'ちゅうもん', kanji: '注文', romaji: 'chuumon', meaning: '주문', emoji: '🛎️',
      situation: ['식당·카페', '이자카야'], level: 3,
      kanjiNote: '注(부을 주) + 文(글월 문)',
      collocations: [{ jp: 'ちゅうもんを する', meaning: '주문을 하다' }, { jp: 'ついかちゅうもん', meaning: '추가 주문' }],
      examples: [
        { jp: 'すみません、ちゅうもんを おねがいします。', romaji: 'sumimasen, chuumon o onegaishimasu.', meaning: '실례합니다, 주문 부탁드립니다.' },
        { jp: 'タブレットで ちゅうもん できます。', romaji: 'taburetto de chuumon dekimasu.', meaning: '태블릿으로 주문할 수 있습니다.' },
        { jp: 'ちゅうもんした りょうりが まだ きません。', romaji: 'chuumon shita ryouri ga mada kimasen.', meaning: '주문한 요리가 아직 안 나왔습니다.' }
      ]
    },
    {
      id: 'n_051', category: 'noun', jp: 'のりかえ', kanji: '乗り換え', romaji: 'norikae', meaning: '환승 / 갈아타기', emoji: '🔄',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '乗(탈 승) + 換(바꿀 환)',
      collocations: [{ jp: 'のりかえあんない', meaning: '환승 안내' }, { jp: 'でんしゃを のりかえる', meaning: '전철을 갈아타다' }],
      examples: [
        { jp: 'つぎの えきで のりかえです。', romaji: 'tsugi no eki de norikae desu.', meaning: '다음 역에서 환승입니다.' },
        { jp: 'しんじゅくえきで ほかの せんに のりかえます。', romaji: 'shinjuku eki de hoka no sen ni norikaemasu.', meaning: '신주쿠역에서 다른 노선으로 갈아탑니다.' },
        { jp: 'のりかえの じかんが あまり ありません。', romaji: 'norikae no jikan ga amari arimasen.', meaning: '환승 시간이 별로 없습니다.' }
      ]
    },
    {
      id: 'n_052', category: 'noun', jp: 'かいさつ', kanji: '改札', romaji: 'kaisatsu', meaning: '개찰구', emoji: '🚧',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '改(고칠 개) + 札(패 찰) — 승차권을 확인하는 곳',
      collocations: [{ jp: 'かいさつを でる', meaning: '개찰구를 나가다' }, { jp: 'かいさつぐち', meaning: '개찰구 입구' }],
      examples: [
        { jp: 'かいさつの まえで まっています。', romaji: 'kaisatsu no mae de matte imasu.', meaning: '개찰구 앞에서 기다리고 있습니다.' },
        { jp: 'ちゅうおうかいさつを でて みぎへ いって ください。', romaji: 'chuuou kaisatsu o dete migi e itte kudasai.', meaning: '중앙 개찰구를 나와 오른쪽으로 가 주세요.' },
        { jp: 'ICカードを かいさつに タッチします。', romaji: 'aishii kaado o kaisatsu ni tacchi shimasu.', meaning: '교통카드를 개찰구에 터치합니다.' }
      ]
    },
    {
      id: 'n_053', category: 'noun', jp: 'いりぐち', kanji: '入り口', romaji: 'iriguchi', meaning: '입구', emoji: '🚪',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: '入(들 입) + 口(입 구)',
      collocations: [{ jp: 'いりぐちと でぐち', meaning: '입구와 출구' }, { jp: 'いりぐちの まえ', meaning: '입구 앞' }],
      examples: [
        { jp: 'デパートの いりぐちで まちあわせしましょう。', romaji: 'depaato no iriguchi de machiawase shimashou.', meaning: '백화점 입구에서 만납시다.' },
        { jp: 'いりぐちは 建物の うらがわに あります。', romaji: 'iriguchi wa tatemono no uragawa ni arimasu.', meaning: '입구는 건물 뒤편에 있습니다.' },
        { jp: 'いりぐちで チケットを みせて ください。', romaji: 'iriguchi de chiketto o misete kudasai.', meaning: '입구에서 티켓을 보여 주세요.' }
      ]
    },
    {
      id: 'n_054', category: 'noun', jp: 'とうじょうけん', kanji: '搭乗券', romaji: 'toujouken', meaning: '탑승권 (보딩패스)', emoji: '🎫',
      situation: ['공항'], level: 3,
      kanjiNote: '搭(탈 탑) + 乗(탈 승) + 券(문서 권)',
      collocations: [{ jp: 'とうじょうけんを だす', meaning: '탑승권을 내밀다' }, { jp: 'モバイルとうじょうけん', meaning: '모바일 탑승권' }],
      examples: [
        { jp: 'とうじょうけんと パスポートを おだし ください。', romaji: 'toujouken to pasupooto o odashi kudasai.', meaning: '탑승권과 여권을 제시해 주세요.' },
        { jp: 'とうじょうけんに ゲートばんごうが かいて あります。', romaji: 'toujouken ni geeto bangou ga kaite arimasu.', meaning: '탑승권에 게이트 번호가 적혀 있습니다.' },
        { jp: 'モバイルとうじょうけんを つかいます。', romaji: 'mobairu toujouken o tsukaimasu.', meaning: '모바일 탑승권을 사용합니다.' }
      ]
    },
    {
      id: 'n_055', category: 'noun', jp: 'びん', kanji: '便', romaji: 'bin', meaning: '항공편 / 편수', emoji: '🛫',
      situation: ['공항'], level: 3,
      kanjiNote: '便(편할 변/편 빈) — 비행기나 우편의 편수',
      collocations: [{ jp: 'こくさいびん', meaning: '국제선 항공편' }, { jp: 'つぎの びん', meaning: '다음 편' }],
      examples: [
        { jp: 'ごぜん じゅういちじの びんで ソウルへ かえります。', romaji: 'gozen juuichiji no bin de souru e kaerimasu.', meaning: '오전 11시 편으로 서울로 돌아갑니다.' },
        { jp: 'おきゃくさまの びんは ていこくどおりに しゅっぱつします。', romaji: 'okyakusama no bin wa teikoku doori ni shuppatsu shimasu.', meaning: '고객님의 항공편은 정각대로 출발합니다.' },
        { jp: 'あしたの あさの びんに へんこう できますか。', romaji: 'ashita no asa no bin ni henkou dekimasu ka.', meaning: '내일 아침 편으로 변경할 수 있나요?' }
      ]
    },
    {
      id: 'n_056', category: 'noun', jp: 'わりびき', kanji: '割引', romaji: 'waribiki', meaning: '할인', emoji: '🏷️',
      situation: ['쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: '割(나눌 할) + 引(끌 인)',
      collocations: [{ jp: 'わりびきシール', meaning: '할인 스티커' }, { jp: 'がくせいわりびき', meaning: '학생 할인' }],
      examples: [
        { jp: 'この しょうひんは にじゅっぱーせんと わりびきです。', romaji: 'kono shouhin wa nijuppaasento waribiki desu.', meaning: '이 상품은 20% 할인입니다.' },
        { jp: 'がくせいわりびきは ありますか。', romaji: 'gakusei waribiki wa arimasu ka.', meaning: '학생 할인이 있나요?' },
        { jp: 'よるに なると おべんとうに わりびきシールが はられます。', romaji: 'yoru ni naru to obentou ni waribiki shiiru ga hararemasu.', meaning: '밤이 되면 도시락에 할인 스티커가 붙습니다.' }
      ]
    },
    {
      id: 'n_057', category: 'noun', jp: 'レシート', kanji: null, romaji: 'reshiito', meaning: '영수증 (일반 결제용)', emoji: '🧾',
      situation: ['쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: '가타카나 외래어 (Receipt)',
      collocations: [{ jp: 'レシートを もらう', meaning: '영수증을 받다' }, { jp: 'レシートは よろしいですか', meaning: '영수증 괜찮으신가요?' }],
      examples: [
        { jp: 'レシートを ください。', romaji: 'reshiito o kudasai.', meaning: '영수증 주세요.' },
        { jp: 'めんぜいの てつづきに レシートが ひつようです。', romaji: 'menzei no tetsuzuki ni reshiito ga hitsuyou desu.', meaning: '면세 절차에 영수증이 필요합니다.' },
        { jp: 'レシートは ごりように なりますか。', romaji: 'reshiito wa goriyou ni narimasu ka.', meaning: '영수증 필요하신가요?' }
      ]
    },
    {
      id: 'n_058', category: 'noun', jp: 'げんきん', kanji: '現金', romaji: 'genkin', meaning: '현금', emoji: '💵',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 3,
      kanjiNote: '現(나타날 현) + 金(돈 금)',
      collocations: [{ jp: 'げんきんで はらう', meaning: '현금으로 내다' }, { jp: 'げんきんのみ', meaning: '현금만 가능' }],
      examples: [
        { jp: 'この おみせは げんきんのみです。', romaji: 'kono omise wa genkin nomi desu.', meaning: '이 가게는 현금만 가능합니다.' },
        { jp: 'げんきんで おしはらい します。', romaji: 'genkin de oshiharai shimasu.', meaning: '현금으로 결제하겠습니다.' },
        { jp: 'にほんでは すこし げんきんを もって いると あんしんです。', romaji: 'nihon de wa sukoshi genkin o motte iru to anshin desu.', meaning: '일본에서는 현금을 조금 가지고 있으면 안심됩니다.' }
      ]
    },
    {
      id: 'n_059', category: 'noun', jp: 'しつもん', kanji: '質問', romaji: 'shitsumon', meaning: '질문', emoji: '❓',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '質(바탕 질) + 問(물을 문)',
      collocations: [{ jp: 'しつもんを する', meaning: '질문을 하다' }, { jp: 'しつもんに こたえる', meaning: '질문에 대답하다' }],
      examples: [
        { jp: 'ひとつ しつもんしても いいですか。', romaji: 'hitotsu shitsumon shite mo ii desu ka.', meaning: '질문 하나 해도 될까요?' },
        { jp: 'なにか しつもんが あったら きいて ください。', romaji: 'nanika shitsumon ga attara kiite kudasai.', meaning: '무슨 질문이 있으면 물어보세요.' },
        { jp: 'その しつもんには ちょっと こたえにくいです。', romaji: 'sono shitsumon ni wa chotto kotaenikui desu.', meaning: '그 질문에는 조금 대답하기 어렵습니다.' }
      ]
    },
    {
      id: 'n_060', category: 'noun', jp: 'でんち', kanji: '電池', romaji: 'denchi', meaning: '배터리 / 건전지', emoji: '🔋',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '電(번개 전) + 池(못 지)',
      collocations: [{ jp: 'でんちが なくなる', meaning: '배터리가 다 되다' }, { jp: 'じゅうでんち', meaning: '충전지' }],
      examples: [
        { jp: 'スマホの でんちが もうすぐ なくなります。', romaji: 'sumaho no denchi ga mousugu nakunarimasu.', meaning: '스마트폰 배터리가 곧 다 떨어집니다.' },
        { jp: 'コンビニで かんでんちを かいました。', romaji: 'konbini de kandenchi o kaimashita.', meaning: '편의점에서 건전지를 샀습니다.' },
        { jp: 'モバイルバッテリーで でんちを じゅうでんします。', romaji: 'mobairu batterii de denchi o juuden shimasu.', meaning: '보조배터리로 배터리를 충전합니다.' }
      ]
    },

    // ==================== 4레벨 (061 ~ 080) ====================
    {
      id: 'n_061', category: 'noun', jp: 'じこしょうかい', kanji: '自己紹介', romaji: 'jikoshoukai', meaning: '자기소개', emoji: '🙋',
      situation: ['새로운 만남·자기소개'], level: 4,
      kanjiNote: '自(스스로 자) + 己(몸 기) + 紹(이을 소) + 介(낄 개)',
      collocations: [{ jp: 'じこしょうかいを する', meaning: '자기소개를 하다' }, { jp: 'かんたんな じこしょうかい', meaning: '간단한 자기소개' }],
      examples: [
        { jp: 'まず かんたんに じこしょうかいを おねがいします。', romaji: 'mazu kantan ni jikoshoukai o onegaishimasu.', meaning: '먼저 간단히 자기소개를 부탁드립니다.' },
        { jp: 'にほんごで じこしょうかいが できるように なりました。', romaji: 'nihongo de jikoshoukai ga dekiru you ni narimashita.', meaning: '일본어로 자기소개를 할 수 있게 되었습니다.' },
        { jp: 'じこしょうかいは いつも ちょっと きんちょうします。', romaji: 'jikoshoukai wa itsumo chotto kinchou shimasu.', meaning: '자기소개는 언제나 조금 긴장됩니다.' }
      ]
    },
    {
      id: 'n_062', category: 'noun', jp: 'かんげいかい', kanji: '歓迎会', romaji: 'kangeikai', meaning: '환영회', emoji: '🎉',
      situation: ['새로운 만남·자기소개', '이자카야'], level: 4,
      kanjiNote: '歓(기뻐할 환) + 迎(맞이할 영) + 会(모일 회)',
      collocations: [{ jp: 'かんげいかいを ひらく', meaning: '환영회를 열다' }, { jp: 'かんげいかいに さんかする', meaning: '환영회에 참석하다' }],
      examples: [
        { jp: 'こんしゅうの きんようびに かんげいかいが あります。', romaji: 'konshuu no kinyoubi ni kangeikai ga arimasu.', meaning: '이번 주 금요일에 환영회가 있습니다.' },
        { jp: 'かんげいかいの ばしょは えきまえの いざかやです。', romaji: 'kangeikai no basho wa ekimae no izakaya desu.', meaning: '환영회 장소는 역 앞 이자카야입니다.' },
        { jp: 'すてきな かんげいかいを ひらいて くれて ありがとうございます。', romaji: 'sutekina kangeikai o hiraite kurete arigatou gozaimasu.', meaning: '멋진 환영회를 열어 주셔서 감사합니다.' }
      ]
    },
    {
      id: 'n_063', category: 'noun', jp: 'だいいちいんしょう', kanji: '第一印象', romaji: 'daiichi inshou', meaning: '첫인상', emoji: '✨',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '第(차례 제) + 一(한 일) + 印(도장 인) + 象(코끼리/모양 상)',
      collocations: [{ jp: 'だいいちいんしょうが いい', meaning: '첫인상이 좋다' }, { jp: 'だいいちいんしょうを たいせつにする', meaning: '첫인상을 중요시하다' }],
      examples: [
        { jp: 'えがおが すてきで だいいちいんしょうが とても よかったです。', romaji: 'egao ga suteki de daiichi inshou ga totemo yokatta desu.', meaning: '미소가 멋져서 첫인상이 매우 좋았습니다.' },
        { jp: 'めんせつでは だいいちいんしょうが たいせつです。', romaji: 'mensetsu de wa daiichi inshou ga taisetsu desu.', meaning: '면접에서는 첫인상이 중요합니다.' },
        { jp: 'だいいちいんしょうと はなした あとの いんしょうが ちがいました。', romaji: 'daiichi inshou to hanashita ato no inshou ga chigaimashita.', meaning: '첫인상과 대화한 뒤의 인상이 달랐습니다.' }
      ]
    },
    {
      id: 'n_064', category: 'noun', jp: 'ラストオーダー', kanji: null, romaji: 'rasuto oodaa', meaning: '마지막 주문 (라스트 오더)', emoji: '⏰',
      situation: ['이자카야', '식당·카페'], level: 4,
      kanjiNote: '가타카나 외래어 (Last Order)',
      collocations: [{ jp: 'おのみものの ラストオーダー', meaning: '음료 마지막 주문' }, { jp: 'ラストオーダーの じかん', meaning: '마감 주문 시간' }],
      examples: [
        { jp: 'そろそろ おのみものの ラストオーダーです。', romaji: 'sorosoro onomimono no rasuto oodaa desu.', meaning: '슬슬 음료 마지막 주문 시간입니다.' },
        { jp: 'ラストオーダーは なんじですか。', romaji: 'rasuto oodaa wa nanji desu ka.', meaning: '마지막 주문은 몇 시인가요?' },
        { jp: 'ラストオーダーの まえに もう いっぱい たのみましょう。', romaji: 'rasuto oodaa no mae ni mou ippai tanomimashou.', meaning: '라스트 오더 전에 한 잔 더 시킵시다.' }
      ]
    },
    {
      id: 'n_065', category: 'noun', jp: 'よやく', kanji: '予約', romaji: 'yoyaku', meaning: '예약', emoji: '📅',
      situation: ['식당·카페', '이자카야', '공항'], level: 4,
      kanjiNote: '予(미리 예) + 約(맺을 약)',
      collocations: [{ jp: 'よやくを する', meaning: '예약하다' }, { jp: 'よやくばんごう', meaning: '예약 번호' }],
      examples: [
        { jp: 'しちじに よやくして いる キムです。', romaji: 'shichiji ni yoyaku shite iru kimu desu.', meaning: '7시에 예약한 김입니다.' },
        { jp: 'にんきが ある みせなので よやくが ひつようです。', romaji: 'ninki ga aru mise nanode yoyaku ga hitsuyou desu.', meaning: '인기 있는 가게라서 예약이 필요합니다.' },
        { jp: 'よやくの じかんを へんこうしたいです。', romaji: 'yoyaku no jikan o henkou shitai desu.', meaning: '예약 시간을 변경하고 싶습니다.' }
      ]
    },
    {
      id: 'n_066', category: 'noun', jp: 'きんえんせき', kanji: '禁煙席', romaji: 'kinenseki', meaning: '금연석', emoji: '🚭',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: '禁(금할 금) + 煙(연기 연) + 席(자리 석)',
      collocations: [{ jp: 'きんえんせきを おねがいします', meaning: '금연석으로 부탁합니다' }, { jp: 'きつえんせき', meaning: '흡연석' }],
      examples: [
        { jp: 'きんえんせきを おねがいします。', romaji: 'kinenseki o onegaishimasu.', meaning: '금연석으로 부탁드립니다.' },
        { jp: 'ただいま きんえんせきが まんせきです。', romaji: 'tadaima kinenseki ga manseki desu.', meaning: '지금 금연석이 만석입니다.' },
        { jp: 'この カフェは ぜんせき きんえんせきです。', romaji: 'kono kafe wa zenseki kinenseki desu.', meaning: '이 카페는 전 좌석 금연석입니다.' }
      ]
    },
    {
      id: 'n_067', category: 'noun', jp: 'アレルギー', kanji: null, romaji: 'arerugii', meaning: '알레르기', emoji: '⚠️',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: '가타카나 외래어 (독일어 Allergie 유래)',
      collocations: [{ jp: 'たべものアレルギー', meaning: '음식 알레르기' }, { jp: 'アレルギーが ある', meaning: '알레르기가 있다' }],
      examples: [
        { jp: 'えびの アレルギーが あります。', romaji: 'ebi no arerugii ga arimasu.', meaning: '새우 알레르기가 있습니다.' },
        { jp: 'アレルギーが ある しょくざいは ありますか。', romaji: 'arerugii ga aru shokuzai wa arimasu ka.', meaning: '알레르기가 있는 식재료가 있나요?' },
        { jp: 'メニューに アレルギーひょうじが かいて あります。', romaji: 'menyuu ni arerugii hyouji ga kaite arimasu.', meaning: '메뉴판에 알레르기 표시가 적혀 있습니다.' }
      ]
    },
    {
      id: 'n_068', category: 'noun', jp: 'しゅうでん', kanji: '終電', romaji: 'shuuden', meaning: '막차', emoji: '🌃',
      situation: ['지하철에서', '이자카야'], level: 4,
      kanjiNote: '終(마칠 종) + 電(번개 전)',
      collocations: [{ jp: 'しゅうでんに のる', meaning: '막차를 타다' }, { jp: 'しゅうでんを のがす', meaning: '막차를 놓치다' }],
      examples: [
        { jp: 'しゅうでんの じかんを しらべて おきます。', romaji: 'shuuden no jikan o shirabete okimasu.', meaning: '막차 시간을 미리 알아 두겠습니다.' },
        { jp: 'しゅうでんに のりおくれて しまいました。', romaji: 'shuuden ni noriokurete shimaimashita.', meaning: '막차를 놓치고 말았습니다.' },
        { jp: 'もうすぐ しゅうでんだから かえりましょう。', romaji: 'mousugu shuuden dakara kaerimashou.', meaning: '곧 막차 시간이니 돌아갑시다.' }
      ]
    },
    {
      id: 'n_069', category: 'noun', jp: 'きゅうこう', kanji: '急行', romaji: 'kyuukou', meaning: '급행 열차', emoji: '🚄',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '急(급할 급) + 行(갈 행)',
      collocations: [{ jp: 'きゅうこうでんしゃ', meaning: '급행 전철' }, { jp: 'きゅうこうが とまる', meaning: '급행이 정차하다' }],
      examples: [
        { jp: 'この でんしゃは きゅうこうですか。', romaji: 'kono densha wa kyuukou desu ka.', meaning: '이 전철은 급행인가요?' },
        { jp: 'きゅうこうに のると はやく つきます。', romaji: 'kyuukou ni noru to hayaku tsukimasu.', meaning: '급행을 타면 빨리 도착합니다.' },
        { jp: 'その えきには きゅうこうが とまりません。', romaji: 'sono eki ni wa kyuukou ga tomarimasen.', meaning: '그 역에는 급행이 정차하지 않습니다.' }
      ]
    },
    {
      id: 'n_070', category: 'noun', jp: 'かくえきていしゃ', kanji: '各駅停車', romaji: 'kakueki teisha', meaning: '완행 열차 (각 역 정차)', emoji: '🚃',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '各(각각 각) + 駅(역 역) + 停(머무를 정) + 車(수레 차)',
      collocations: [{ jp: 'かくえきていしゃに のる', meaning: '완행 열차를 타다' }, { jp: 'かくえきのみ', meaning: '완행만 정차' }],
      examples: [
        { jp: 'つぎの えきへ いく なら かくえきていしゃに のって ください。', romaji: 'tsugi no eki e iku nara kakueki teisha ni notte kudasai.', meaning: '다음 역에 가려면 완행 열차를 타 주세요.' },
        { jp: 'かくえきていしゃは すべての えきに とまります。', romaji: 'kakueki teisha wa subete no eki ni tomarimasu.', meaning: '각역정차는 모든 역에 정차합니다.' },
        { jp: 'いそがない ときは かくえきていしゃで ゆっくり いきます。', romaji: 'isoganai toki wa kakueki teisha de yukkuri ikimasu.', meaning: '급하지 않을 때는 완행 열차로 천천히 갑니다.' }
      ]
    },
    {
      id: 'n_071', category: 'noun', jp: 'ゆきのりば / ほうめん', kanji: '方面', romaji: 'houmen', meaning: '방면 / 방향', emoji: '🧭',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '方(모 방) + 面(낯 면) — 열차 진행 방향 표기',
      collocations: [{ jp: 'しんじゅくほうめん', meaning: '신주쿠 방면' }, { jp: 'くうこうほうめん', meaning: '공항 방면' }],
      examples: [
        { jp: 'しぶやほうめんの ホームは いちばんせんです。', romaji: 'shibuya houmen no hoomu wa ichibansen desu.', meaning: '시부야 방면 승강장은 1번선입니다.' },
        { jp: 'はんたいほうめんの でんしゃに のって しまいました。', romaji: 'hantai houmen no densha ni notte shimaimashita.', meaning: '반대 방면 전철을 타고 말았습니다.' },
        { jp: 'この せんは とうきょうえきほうめんに いきますか。', romaji: 'kono sen wa toukyou eki houmen ni ikimasu ka.', meaning: '이 노선은 도쿄역 방면으로 가나요?' }
      ]
    },
    {
      id: 'n_072', category: 'noun', jp: 'とうじょうぐち', kanji: '搭乗口', romaji: 'toujouguchi', meaning: '탑승구 (게이트)', emoji: '🛫',
      situation: ['공항'], level: 4,
      kanjiNote: '搭(탈 탑) + 乗(탈 승) + 口(입 구)',
      collocations: [{ jp: 'とうじょうぐちに むかう', meaning: '탑승구로 향하다' }, { jp: 'とうじょうぐちの へんこう', meaning: '탑승구 변경' }],
      examples: [
        { jp: 'じゅうごばんの とうじょうぐちへ むかって ください。', romaji: 'juugoban no toujouguchi e mukatte kudasai.', meaning: '15번 탑승구로 향해 주세요.' },
        { jp: 'とうじょうぐちが へんこうに なりました。', romaji: 'toujouguchi ga henkou ni narimashita.', meaning: '탑승구가 변경되었습니다.' },
        { jp: 'とうじょうぐちまで あるいて じゅっぷん かかります。', romaji: 'toujouguchi made aruite juppun kakarimasu.', meaning: '탑승구까지 걸어서 10분 걸립니다.' }
      ]
    },
    {
      id: 'n_073', category: 'noun', jp: 'にゅうこくしんさ', kanji: '入国審査', romaji: 'nyuukoku shinsa', meaning: '입국 심사', emoji: '🛂',
      situation: ['공항'], level: 4,
      kanjiNote: '入(들 입) + 国(나라 국) + 審(살필 심) + 査(조사할 사)',
      collocations: [{ jp: 'にゅうこくしんさを うける', meaning: '입국 심사를 받다' }, { jp: 'にゅうこくしんさの れつ', meaning: '입국 심사 줄' }],
      examples: [
        { jp: 'にゅうこくしんさの れつに ならびます。', romaji: 'nyuukoku shinsa no retsu ni narabimasu.', meaning: '입국 심사 줄에 섭니다.' },
        { jp: 'にゅうこくしんさで たいざいきかんを きかれました。', romaji: 'nyuukoku shinsa de taizai kikan o kikaremashita.', meaning: '입국 심사에서 체류 기간을 질문받았습니다.' },
        { jp: 'きょうは にゅうこくしんさが とても こんでいます。', romaji: 'kyou wa nyuukoku shinsa ga totemo konde imasu.', meaning: '오늘은 입국 심사가 매우 붐비고 있습니다.' }
      ]
    },
    {
      id: 'n_074', category: 'noun', jp: 'ほあんけんさじょう', kanji: '保安検査場', romaji: 'hoan kensajou', meaning: '보안 검색대', emoji: '🔍',
      situation: ['공항'], level: 4,
      kanjiNote: '保(지킬 보) + 安(편안 안) + 検(검사할 검) + 査(조사 사) + 場(장소 장)',
      collocations: [{ jp: 'ほあんけんさじょうを とおる', meaning: '보안 검색대를 통과하다' }, { jp: 'ほあんけんさが こむ', meaning: '보안 검색이 붐비다' }],
      examples: [
        { jp: 'ほあんけんさじょうで パソコンを かばんから だします。', romaji: 'hoan kensajou de pasokon o kaban kara dashimasu.', meaning: '보안 검색대에서 노트북을 가방에서 꺼냅니다.' },
        { jp: 'えきたいものは ほあんけんさじょうに もちこめません。', romaji: 'ekitaimono wa hoan kensajou ni mochikomemasen.', meaning: '액체류는 보안 검색대에 반입할 수 없습니다.' },
        { jp: 'はやめに ほあんけんさじょうを つうかしましょう。', romaji: 'hayame ni hoan kensajou o tsuuka shimashou.', meaning: '일찍 보안 검색대를 통과합시다.' }
      ]
    },
    {
      id: 'n_075', category: 'noun', jp: 'りょうがえ', kanji: '両替', romaji: 'ryougae', meaning: '환전', emoji: '💱',
      situation: ['공항', '쇼핑·편의점'], level: 4,
      kanjiNote: '両(두 량) + 替(바꿀 체)',
      collocations: [{ jp: 'りょうがえを する', meaning: '환전하다' }, { jp: 'りょうがえじょ', meaning: '환전소' }],
      examples: [
        { jp: 'くうこうで かんこくウォンを にほんえんに りょうがえしました。', romaji: 'kuukou de kankoku won o nihonen ni ryougae shimashita.', meaning: '공항에서 한국 원을 일본 엔으로 환전했습니다.' },
        { jp: 'この ちかくに りょうがえできる ばしょは ありますか。', romaji: 'kono chikaku ni ryougae dekiru basho wa arimasu ka.', meaning: '이 근처에 환전할 수 있는 곳이 있나요?' },
        { jp: 'りょうがえの レートを かくにんします。', romaji: 'ryougae no reeto o kakunin shimasu.', meaning: '환전 환율을 확인합니다.' }
      ]
    },
    {
      id: 'n_076', category: 'noun', jp: 'めんぜい', kanji: '免税', romaji: 'menzei', meaning: '면세', emoji: '🛍️',
      situation: ['쇼핑·편의점', '공항'], level: 4,
      kanjiNote: '免(면할 면) + 税(세금 세)',
      collocations: [{ jp: 'めんぜいカウンター', meaning: '면세 카운터' }, { jp: 'めんぜいてつづき', meaning: '면세 절차' }],
      examples: [
        { jp: 'この おみせは めんぜいに たいおうして いますか。', romaji: 'kono omise wa menzei ni taiou shite imasu ka.', meaning: '이 가게는 면세 지원이 되나요?' },
        { jp: 'めんぜいカウンターは ごかいに あります。', romaji: 'menzei kauntaa wa gokai ni arimasu.', meaning: '면세 카운터는 5층에 있습니다.' },
        { jp: 'ごせんえん いじょう かうと めんぜいに なります。', romaji: 'gosenen ijou kau to menzei ni narimasu.', meaning: '5천 엔 이상 구매하면 면세가 됩니다.' }
      ]
    },
    {
      id: 'n_077', category: 'noun', jp: 'りょうしゅうしょ', kanji: '領収書', romaji: 'ryoushuusho', meaning: '영수증 (공식 증빙용)', emoji: '🧾',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 4,
      kanjiNote: '領(거느릴 령) + 収(거둘 수) + 書(글 서)',
      collocations: [{ jp: 'りょうしゅうしょを もらう', meaning: '영수증을 받다' }, { jp: 'りょうしゅうしょの あてな', meaning: '영수증 수신인' }],
      examples: [
        { jp: 'りょうしゅうしょを ください。', romaji: 'ryoushuusho o kudasai.', meaning: '영수증을 주세요.' },
        { jp: 'りょうしゅうしょの あてなは どう なさいますか。', romaji: 'ryoushuusho no atena wa dou nasaimasu ka.', meaning: '영수증 받는 분 성함은 어떻게 해 드릴까요?' },
        { jp: 'かいしゃに だすので りょうしゅうしょが ひつようです。', romaji: 'kaisha ni dasu node ryoushuusho ga hitsuyou desu.', meaning: '회사에 제출해야 해서 영수증이 필요합니다.' }
      ]
    },
    {
      id: 'n_078', category: 'noun', jp: 'しちゃう / しちゃく', kanji: '試着', romaji: 'shichaku', meaning: '시착 (옷을 입어봄)', emoji: '👕',
      situation: ['쇼핑·편의점'], level: 4,
      kanjiNote: '試(시험할 시) + 着(입을 착)',
      collocations: [{ jp: 'しちゃくしても いいですか', meaning: '입어봐도 될까요?' }, { jp: 'しちゃくしつ', meaning: '탈의실(피팅룸)' }],
      examples: [
        { jp: 'この コートを しちゃくしても いいですか。', romaji: 'kono kooto o shichaku shite mo ii desu ka.', meaning: '이 코트를 입어봐도 될까요?' },
        { jp: 'しちゃくしつは あちらに ございます。', romaji: 'shichakushitsu wa achira ni gozaimasu.', meaning: '피팅룸은 저쪽에 있습니다.' },
        { jp: 'しちゃくして みたら サイズが ぴったりでした。', romaji: 'shichaku shite mitara saizu ga pittari deshita.', meaning: '입어 보니 사이즈가 딱 맞았습니다.' }
      ]
    },
    {
      id: 'n_079', category: 'noun', jp: 'ポイントカード', kanji: null, romaji: 'pointo kaado', meaning: '포인트 카드 (적립 카드)', emoji: '💳',
      situation: ['쇼핑·편의점'], level: 4,
      kanjiNote: '가타카나 외래어 (Point Card)',
      collocations: [{ jp: 'ポイントカードを おもちですか', meaning: '포인트 카드 있으세요?' }, { jp: 'ポイントを ためる', meaning: '포인트를 모으다' }],
      examples: [
        { jp: 'ポイントカードは おもちですか。', romaji: 'pointo kaado wa omochi desu ka.', meaning: '포인트 카드는 가지고 계신가요?' },
        { jp: 'いいえ、ポイントカードは もって いません。', romaji: 'iie, pointo kaado wa motte imasen.', meaning: '아니요, 포인트 카드는 가지고 있지 않습니다.' },
        { jp: 'かいものの たびに ポイントカードで ポイントを ためます。', romaji: 'kaimono no tabi ni pointo kaado de pointo o tamemasu.', meaning: '쇼핑할 때마다 포인트 카드로 포인트를 모읍니다.' }
      ]
    },
    {
      id: 'n_080', category: 'noun', jp: 'おつり', kanji: 'お釣り', romaji: 'otsuri', meaning: '거스름돈', emoji: '🪙',
      situation: ['쇼핑·편의점', '식당·카페'], level: 4,
      kanjiNote: 'お + 釣(낚을 조) — 낸 돈에서 낚아 돌려받는 잔돈',
      collocations: [{ jp: 'おつりを もらう', meaning: '거스름돈을 받다' }, { jp: 'おつりなし', meaning: '거스름돈 없음' }],
      examples: [
        { jp: 'おつりは ごひゃくえんです。おたしかめ ください。', romaji: 'otsuri wa gohyakuen desu. otashikame kudasai.', meaning: '거스름돈은 500엔입니다. 확인해 주세요.' },
        { jp: 'おつりを わすれないように とって ください。', romaji: 'otsuri o wasurenai you ni totte kudasai.', meaning: '거스름돈을 잊지 말고 챙겨 주세요.' },
        { jp: 'ちょうど あるので おつりは いりません。', romaji: 'choudo aru node otsuri wa irimasen.', meaning: '딱 맞게 있으므로 거스름돈은 필요 없습니다.' }
      ]
    },

    // ==================== 5레벨 (081 ~ 100) ====================
    {
      id: 'n_081', category: 'noun', jp: 'きょうつうてん', kanji: '共通点', romaji: 'kyoutsuuten', meaning: '공통점', emoji: '🧩',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '共(함께 공) + 通(통할 통) + 点(점 점)',
      collocations: [{ jp: 'きょうつうてんが ある', meaning: '공통점이 있다' }, { jp: 'きょうつうてんを みつける', meaning: '공통점을 찾다' }],
      examples: [
        { jp: 'はなして みたら きょうつうてんが たくさん ありました。', romaji: 'hanashite mitara kyoutsuuten ga takusan arimashita.', meaning: '이야기해 보니 공통점이 많이 있었습니다.' },
        { jp: 'きょうつうてんが あると すぐに うちとけられます。', romaji: 'kyoutsuuten ga aru to sugu ni uchitokeraremasu.', meaning: '공통점이 있으면 금방 허물없이 친해질 수 있습니다.' },
        { jp: 'わたしたちの きょうつうてんは りょこうが すきな ことです。', romaji: 'watashitachi no kyoutsuuten wa ryokou ga sukina koto desu.', meaning: '우리의 공통점은 여행을 좋아한다는 것입니다.' }
      ]
    },
    {
      id: 'n_082', category: 'noun', jp: 'せいかく', kanji: '性格', romaji: 'seikaku', meaning: '성격', emoji: '😊',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '性(성품 성) + 格(격식 격)',
      collocations: [{ jp: 'あかるい せいかく', meaning: '밝은 성격' }, { jp: 'せいかくが あう', meaning: '성격이 맞다' }],
      examples: [
        { jp: 'かのじょは とても あかるい せいかくです。', romaji: 'kanojo wa totemo akarui seikaku desu.', meaning: '그녀는 매우 밝은 성격입니다.' },
        { jp: 'せいかくが あう ひとと いっしょに いると たのしいです。', romaji: 'seikaku ga au hito to issho ni iru to tanoshii desu.', meaning: '성격이 잘 맞는 사람과 함께 있으면 즐겁습니다.' },
        { jp: 'じぶんの せいかくを ひとことで せつめいするのは むずかしいです。', romaji: 'jibun no seikaku o hitokoto de setsumei suru no wa muzukashii desu.', meaning: '자신의 성격을 한마디로 설명하기는 어렵습니다.' }
      ]
    },
    {
      id: 'n_083', category: 'noun', jp: 'ひとみしり', kanji: '人見知り', romaji: 'hitomishiri', meaning: '낯가림', emoji: '🫣',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '人(사람 인) + 見(볼 견) + 知(알 지)',
      collocations: [{ jp: 'ひとみしりを する', meaning: '낯을 가리다' }, { jp: 'ひとみしりな せいかく', meaning: '낯가리는 성격' }],
      examples: [
        { jp: 'わたしは すこし ひとみしりな せいかくです。', romaji: 'watashi wa sukoshi hitomishirina seikaku desu.', meaning: '저는 조금 낯을 가리는 성격입니다.' },
        { jp: 'さいしょは ひとみしりしますが、なれると よく しゃべります。', romaji: 'saisho wa hitomishiri shimasu ga, nareru to yoku shaberimasu.', meaning: '처음에는 낯을 가리지만, 익숙해지면 말을 잘합니다.' },
        { jp: 'かれは ひとみしりを しないので だれとでも すぐ ともだちに なれます。', romaji: 'kare wa hitomishiri o shinai node dare to demo sugu tomodachi ni naremasu.', meaning: '그는 낯을 가리지 않아서 누구와도 금방 친구가 될 수 있습니다.' }
      ]
    },
    {
      id: 'n_084', category: 'noun', jp: 'きくばり', kanji: '気配り', romaji: 'kikubari', meaning: '배려 / 세심한 신경 씀', emoji: '💐',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '気(기운 기) + 配(나눌 배)',
      collocations: [{ jp: 'きくばりが できる', meaning: '배려심이 있다' }, { jp: 'こまやかな きくばり', meaning: '세심한 배려' }],
      examples: [
        { jp: 'かのじょは いつも まわりへの きくばりが すばらしいです。', romaji: 'kanojo wa itsumo mawari e no kikubari ga subarashii desu.', meaning: '그녀는 언제나 주변에 대한 배려가 훌륭합니다.' },
        { jp: 'あたたかい きくばりに とても かんしゃして います。', romaji: 'atatakai kikubari ni totemo kansha shite imasu.', meaning: '따뜻한 배려에 매우 감사하고 있습니다.' },
        { jp: 'しごとでは あいての たちばに たった きくばりが たいせつです。', romaji: 'shigoto de wa aite no tachiba ni tatta kikubari ga taisetsu desu.', meaning: '일에서는 상대방 입장에 선 배려가 중요합니다.' }
      ]
    },
    {
      id: 'n_085', category: 'noun', jp: 'わりかん', kanji: '割り勘', romaji: 'warikan', meaning: '더치페이 / 각자 계산', emoji: '💸',
      situation: ['이자카야', '식당·카페', '일상대화'], level: 5,
      kanjiNote: '割(나눌 할) + 勘(헤아릴 감)',
      collocations: [{ jp: 'わりかんに する', meaning: '더치페이하다' }, { jp: 'わりかんで はらう', meaning: '각자 계산하다' }],
      examples: [
        { jp: 'きょうは わりかんに しましょう。', romaji: 'kyou wa warikan ni shimashou.', meaning: '오늘은 더치페이로 합시다.' },
        { jp: 'ひとり いくらに なるか わりかんで けいさんします。', romaji: 'hitori ikura ni naru ka warikan de keisan shimasu.', meaning: '한 사람당 얼마가 되는지 더치페이로 계산합니다.' },
        { jp: 'にほんでは ともだちどうしなら わりかんが ふつうです。', romaji: 'nihon de wa tomodachi doushi nara warikan ga futsuu desu.', meaning: '일본에서는 친구 사이라면 각자 계산하는 것이 보통입니다.' }
      ]
    },
    {
      id: 'n_086', category: 'noun', jp: 'のみくらべ', kanji: '飲み比べ', romaji: 'nomikurabe', meaning: '시음 비교 (여러 술 맛보기)', emoji: '🍶',
      situation: ['이자카야'], level: 5,
      kanjiNote: '飲(마실 음) + 比(견줄 비)',
      collocations: [{ jp: 'のみくらべセット', meaning: '시음 비교 세트' }, { jp: 'にほんしゅの のみくらべ', meaning: '사케 시음 비교' }],
      examples: [
        { jp: 'にほんしゅの のみくらべセットを ちゅうもんしました。', romaji: 'nihonshu no nomikurabe setto o chuumon shimashita.', meaning: '사케 시음 비교 세트를 주문했습니다.' },
        { jp: 'みっつの しゅるいを のみくらべ できます。', romaji: 'mittsu no shurui o nomikurabe dekimasu.', meaning: '세 가지 종류를 비교하며 마실 수 있습니다.' },
        { jp: 'のみくらべを して おきにいりの おさけを みつけました。', romaji: 'nomikurabe o shite okiniiri no osake o mitsukemashita.', meaning: '시음 비교를 해 보고 마음에 드는 술을 찾았습니다.' }
      ]
    },
    {
      id: 'n_087', category: 'noun', jp: 'いえのみ', kanji: '家飲み', romaji: 'ienomi', meaning: '홈술 (집에서 마시기)', emoji: '🏠',
      situation: ['이자카야', '쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '家(집 가) + 飲(마실 음)',
      collocations: [{ jp: 'いえのみを する', meaning: '홈술을 하다' }, { jp: 'いえのみの おつまみ', meaning: '홈술 안주' }],
      examples: [
        { jp: 'しゅうまつは ともだちと いえのみを します。', romaji: 'shuumatsu wa tomodachi to ienomi o shimasu.', meaning: '주말에는 친구와 홈술을 합니다.' },
        { jp: 'コンビニで いえのみの おつまみを かいました。', romaji: 'konbini de ienomi no otsumami o kaimashita.', meaning: '편의점에서 홈술 안주를 샀습니다.' },
        { jp: 'そとで のむより いえのみの ほうが ゆっくり できます。', romaji: 'soto de nomu yori ienomi no hou ga yukkuri dekimasu.', meaning: '밖에서 마시는 것보다 홈술 쪽이 느긋하게 쉴 수 있습니다.' }
      ]
    },
    {
      id: 'n_088', category: 'noun', jp: 'しめ', kanji: '締め', romaji: 'shime', meaning: '마무리 식사 (술자리 후 라멘·죽 등)', emoji: '🍜',
      situation: ['이자카야'], level: 5,
      kanjiNote: '締(맺을 체) — 술자리를 매듭짓는 마지막 탄수화물 메뉴',
      collocations: [{ jp: 'しめの ラーメン', meaning: '마무리 라멘' }, { jp: 'しめに おちゃづけを たべる', meaning: '마무리로 오차즈케를 먹다' }],
      examples: [
        { jp: 'そろそろ しめに なにか たべませんか。', romaji: 'sorosoro shime ni nanika tabemasen ka.', meaning: '슬슬 마무리 식사로 뭔가 먹지 않을래요?' },
        { jp: 'のんだ あとの しめの ラーメンは さいこうです。', romaji: 'nonda ato no shime no raamen wa saikou desu.', meaning: '술 마신 뒤 마무리 라멘은 최고입니다.' },
        { jp: 'この なべは さいごに ぞうすいで しめを たのしめます。', romaji: 'kono nabe wa saigo ni zousui de shime o tanoshimemasu.', meaning: '이 전골은 마지막에 죽으로 마무리를 즐길 수 있습니다.' }
      ]
    },
    {
      id: 'n_089', category: 'noun', jp: 'もちかえり', kanji: '持ち帰り', romaji: 'mochikaeri', meaning: '포장 (테이크아웃)', emoji: '🥡',
      situation: ['식당·카페', '쇼핑·편의점'], level: 5,
      kanjiNote: '持(가질 지) + 帰(돌아갈 귀)',
      collocations: [{ jp: 'おもちかえりですか', meaning: '포장이신가요?' }, { jp: 'もちかえりよう', meaning: '포장용' }],
      examples: [
        { jp: 'てんないで めしあがりますか、おもちかえりですか。', romaji: 'tennai de meshiagarimasu ka, omochikaeri desu ka.', meaning: '매장에서 드시나요, 포장이신가요?' },
        { jp: 'すみません、もちかえりで おねがいします。', romaji: 'sumimasen, mochikaeri de onegaishimasu.', meaning: '실례합니다, 포장으로 부탁드립니다.' },
        { jp: 'もちかえりの ばあいは しょうひぜいが はちパーセントです。', romaji: 'mochikaeri no baai wa shouhizei ga hachi paasento desu.', meaning: '포장의 경우에는 소비세가 8%입니다.' }
      ]
    },
    {
      id: 'n_090', category: 'noun', jp: 'ちえん', kanji: '遅延', romaji: 'chien', meaning: '지연 / 연착', emoji: '⏳',
      situation: ['지하철에서', '공항'], level: 5,
      kanjiNote: '遅(늦을 지) + 延(늘일 연)',
      collocations: [{ jp: 'ちえんが でる', meaning: '지연이 발생하다' }, { jp: 'ちえんしょうめいしょ', meaning: '지연 증명서' }],
      examples: [
        { jp: 'じこの ため でんしゃに ちえんが でて います。', romaji: 'jiko no tame densha ni chien ga dete imasu.', meaning: '사고로 인해 전철에 지연이 발생하고 있습니다.' },
        { jp: 'ちえんしょうめいしょを もらう ことが できますか。', romaji: 'chien shoumeisho o morau koto ga dekimasu ka.', meaning: '지연 증명서를 받을 수 있나요?' },
        { jp: 'たいふうで ひこうきに おおきな ちえんが でました。', romaji: 'taifuu de hikouki ni ookina chien ga demashita.', meaning: '태풍으로 비행기에 큰 지연이 발생했습니다.' }
      ]
    },
    {
      id: 'n_091', category: 'noun', jp: 'のりすごし', kanji: '乗り過ごし', romaji: 'norisugoshi', meaning: '지나쳐 탐 (내릴 역을 놓침)', emoji: '😴',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '乗(탈 승) + 過(지날 과)',
      collocations: [{ jp: 'のりすごしを する', meaning: '역을 지나치다' }, { jp: 'のりすごしの せいさん', meaning: '지나친 구간 정산' }],
      examples: [
        { jp: 'ねて しまって のりすごしを しました。', romaji: 'nete shimatte norisugoshi o shimashita.', meaning: '잠들어 버려서 내릴 역을 지나쳤습니다.' },
        { jp: 'のりすごしの せいさんは かいさつで できます。', romaji: 'norisugoshi no seisan wa kaisatsu de dekimasu.', meaning: '지나친 구간 정산은 개찰구에서 할 수 있습니다.' },
        { jp: 'しゅうでんでの のりすごしには きを つけて ください。', romaji: 'shuuden de no norisugoshi ni wa ki o tsukete kudasai.', meaning: '막차에서 역을 지나치는 것을 조심하세요.' }
      ]
    },
    {
      id: 'n_092', category: 'noun', jp: 'まんいんでんしゃ', kanji: '満員電車', romaji: 'manin densha', meaning: '만원 전철 (지옥철)', emoji: '🚃',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '満(찰 만) + 員(인원 원) + 電(번개 전) + 車(수레 차)',
      collocations: [{ jp: 'まんいんでんしゃに ゆられる', meaning: '만원 전철에 시달리다' }, { jp: 'あさの まんいんでんしゃ', meaning: '아침 만원 전철' }],
      examples: [
        { jp: 'とうきょうの あさの まんいんでんしゃは ほんとうに すごいです。', romaji: 'toukyou no asa no manin densha wa hontou ni sugoi desu.', meaning: '도쿄의 아침 만원 전철은 정말 대단합니다.' },
        { jp: 'おおきい スーツケースを もって まんいんでんしゃに のるのは たいへんです。', romaji: 'ookii suutsukeesu o motte manin densha ni noru no wa taihen desu.', meaning: '큰 캐리어를 들고 만원 전철을 타는 것은 힘듭니다.' },
        { jp: 'まんいんでんしゃを さける ため すこし はやく いえを でます。', romaji: 'manin densha o sakeru tame sukoshi hayaku ie o demasu.', meaning: '만원 전철을 피하기 위해 조금 일찍 집을 나섭니다.' }
      ]
    },
    {
      id: 'n_093', category: 'noun', jp: 'のりつぎ', kanji: '乗り継ぎ', romaji: 'noritsugi', meaning: '경유 / 연결 탑승 (항공·장거리)', emoji: '🛫',
      situation: ['공항'], level: 5,
      kanjiNote: '乗(탈 승) + 継(이을 계)',
      collocations: [{ jp: 'のりつぎびん', meaning: '연결 항공편' }, { jp: 'のりつぎの じかん', meaning: '경유 대기 시간' }],
      examples: [
        { jp: 'とうきょうで のりつぎが あります。', romaji: 'toukyou de noritsugi ga arimasu.', meaning: '도쿄에서 경유가 있습니다.' },
        { jp: 'のりつぎの じかんは にじかんはん あります。', romaji: 'noritsugi no jikan wa nijikan han arimasu.', meaning: '경유 대기 시간은 2시간 반 있습니다.' },
        { jp: 'のりつぎびんの にもつは さいしゅうもくてきちまで とどきます。', romaji: 'noritsugibin no nimotsu wa saishuu mokutekichi made todokimasu.', meaning: '연결편 수하물은 최종 목적지까지 도착합니다.' }
      ]
    },
    {
      id: 'n_094', category: 'noun', jp: 'ぜいかん', kanji: '税関', romaji: 'zeikan', meaning: '세관', emoji: '🛃',
      situation: ['공항'], level: 5,
      kanjiNote: '税(세금 세) + 関(빗장 관)',
      collocations: [{ jp: 'ぜいかんしんこくしょ', meaning: '세관 신고서' }, { jp: 'ぜいかんを とおる', meaning: '세관을 통과하다' }],
      examples: [
        { jp: 'ぜいかんで しんこくしょを だします。', romaji: 'zeikan de shinkokusho o dashimasu.', meaning: '세관에서 신고서를 제출합니다.' },
        { jp: 'ぜいかんの けんさは すぐに おわりました。', romaji: 'zeikan no kensa wa sugu ni owarimashita.', meaning: '세관 검사는 금방 끝났습니다.' },
        { jp: 'めんぜいひんを たくさん かった ときは ぜいかんで かくにんします。', romaji: 'menzeihin o takusan katta toki wa zeikan de kakunin shimasu.', meaning: '면세품을 많이 샀을 때는 세관에서 확인합니다.' }
      ]
    },
    {
      id: 'n_095', category: 'noun', jp: 'じゅんちょう / ていこく', kanji: '定刻', romaji: 'teikoku', meaning: '정각 (예정된 시각)', emoji: '⏱️',
      situation: ['공항', '지하철에서'], level: 5,
      kanjiNote: '定(정할 정) + 刻(새길 각) — 항공·열차 안내 방송 필수어',
      collocations: [{ jp: 'ていこくどおり', meaning: '정각대로' }, { jp: 'ていこくに とうちゃくする', meaning: '정각에 도착하다' }],
      examples: [
        { jp: 'ひこうきは ていこくどおりに しゅっぱつしました。', romaji: 'hikouki wa teikoku doori ni shuppatsu shimashita.', meaning: '비행기는 정각대로 출발했습니다.' },
        { jp: 'しんかんせんは ていこくに とうきょうえきに つきました。', romaji: 'shinkansen wa teikoku ni toukyou eki ni tsukimashita.', meaning: '신칸센은 정각에 도쿄역에 도착했습니다.' },
        { jp: 'てんこうが わるいですが ていこくでの うんこうを よていして います。', romaji: 'tenkou ga warui desu ga teikoku de no unkou o yotei shite imasu.', meaning: '날씨가 안 좋지만 정각 운행을 예정하고 있습니다.' }
      ]
    },
    {
      id: 'n_096', category: 'noun', jp: 'ざいこ', kanji: '在庫', romaji: 'zaiko', meaning: '재고 (매장 보유 수량)', emoji: '📦',
      situation: ['쇼핑·편의점'], level: 5,
      kanjiNote: '在(있을 재) + 庫(창고 고)',
      collocations: [{ jp: 'ざいこが ある', meaning: '재고가 있다' }, { jp: 'ざいこぎれ', meaning: '품절(재고 소진)' }],
      examples: [
        { jp: 'この サイズの ざいこは ありますか。', romaji: 'kono saizu no zaiko wa arimasu ka.', meaning: '이 사이즈 재고가 있나요?' },
        { jp: 'もうしわけありませんが、ただいま ざいこぎれです。', romaji: 'moushiwake arimasen ga, tadaima zaikogire desu.', meaning: '죄송합니다만, 지금 재고가 다 떨어졌습니다.' },
        { jp: 'ほかの てんぽの ざいこも しらべて いただけますか。', romaji: 'hoka no tenpo no zaiko mo shirabete itadakemasu ka.', meaning: '다른 지점의 재고도 조회해 주실 수 있나요?' }
      ]
    },
    {
      id: 'n_097', category: 'noun', jp: 'へんぴん', kanji: '返品', romaji: 'henpin', meaning: '반품', emoji: '↩️',
      situation: ['쇼핑·편의점'], level: 5,
      kanjiNote: '返(돌려보낼 반) + 品(물건 품)',
      collocations: [{ jp: 'へんぴんを する', meaning: '반품하다' }, { jp: 'へんぴん・こうかん', meaning: '반품·교환' }],
      examples: [
        { jp: 'サイズが あわない ばあい へんぴん できますか。', romaji: 'saizu ga awanai baai henpin dekimasu ka.', meaning: '사이즈가 맞지 않을 경우 반품할 수 있나요?' },
        { jp: 'へんぴんの ときは レシートが ひつようです。', romaji: 'henpin no toki wa reshiito ga hitsuyou desu.', meaning: '반품할 때는 영수증이 필요합니다.' },
        { jp: 'セールひんの へんぴんは おことわりして おります。', romaji: 'seeruhin no henpin wa okotowari shite orimasu.', meaning: '세일 상품의 반품은 정중히 사양하고 있습니다.' }
      ]
    },
    {
      id: 'n_098', category: 'noun', jp: 'げんていひん', kanji: '限定品', romaji: 'genteihin', meaning: '한정판 상품', emoji: '🌟',
      situation: ['쇼핑·편의점', '공항'], level: 5,
      kanjiNote: '限(한정할 한) + 定(정할 정) + 品(물건 품)',
      collocations: [{ jp: 'きかんげんていひん', meaning: '기간 한정 상품' }, { jp: 'くうこうげんていひん', meaning: '공항 한정 상품' }],
      examples: [
        { jp: 'これは とうきょうえきだけの げんていひんです。', romaji: 'kore wa toukyou eki dake no genteihin desu.', meaning: '이것은 도쿄역만의 한정판 상품입니다.' },
        { jp: 'にほんじんは げんていひんが とても すきです。', romaji: 'nihonjin wa genteihin ga totemo suki desu.', meaning: '일본인은 한정판 상품을 매우 좋아합니다.' },
        { jp: 'はるの げんていひんの おかしを かいました。', romaji: 'haru no genteihin no okashi o kaimashita.', meaning: '봄 한정판 과자를 샀습니다.' }
      ]
    },
    {
      id: 'n_099', category: 'noun', jp: 'しんさく', kanji: '新作', romaji: 'shinsaku', meaning: '신작 / 신상품', emoji: '🆕',
      situation: ['쇼핑·편의점', '식당·카페'], level: 5,
      kanjiNote: '新(새 신) + 作(지을 작)',
      collocations: [{ jp: 'しんさくメニュー', meaning: '신메뉴' }, { jp: 'しんさくが でる', meaning: '신작이 나오다' }],
      examples: [
        { jp: 'あの カフェの しんさくドリンクを のみました。', romaji: 'ano kafe no shinsaku dorinku o nomimashita.', meaning: '저 카페의 신메뉴 음료를 마셨습니다.' },
        { jp: 'こんしゅう はつばいの しんさくゲームを かいました。', romaji: 'konshuu hatsubai no shinsaku geemu o kaimashita.', meaning: '이번 주 발매된 신작 게임을 샀습니다.' },
        { jp: 'あきの しんさくコスメが ならんで います。', romaji: 'aki no shinsaku kosume ga narande imasu.', meaning: '가을 신상 화장품이 진열되어 있습니다.' }
      ]
    },
    {
      id: 'n_100', category: 'noun', jp: 'こみあい / こんざつ', kanji: '混雑', romaji: 'konzatsu', meaning: '혼잡 / 붐빔', emoji: '👥',
      situation: ['지하철에서', '공항', '식당·카페'], level: 5,
      kanjiNote: '混(섞일 혼) + 雑(섞일 잡) — 안내 방송·표지판 빈출어',
      collocations: [{ jp: 'こんざつを さける', meaning: '혼잡을 피하다' }, { jp: 'こんざつじかんたい', meaning: '혼잡 시간대' }],
      examples: [
        { jp: 'ただいま しゃないが たいへん こんざつして おります。', romaji: 'tadaima shanai ga taihen konzatsu shite orimasu.', meaning: '지금 차내가 매우 혼잡합니다.' },
        { jp: 'こんざつを さける ため よやくして いきましょう。', romaji: 'konzatsu o sakeru tame yoyaku shite ikimashou.', meaning: '혼잡을 피하기 위해 예약하고 갑시다.' },
        { jp: 'れんきゅうの くうこうは まいとし おおきな こんざつに なります。', romaji: 'renkyuu no kuukou wa maitoshi ookina konzatsu ni narimasu.', meaning: '연휴의 공항은 매년 크게 혼잡해집니다.' }
      ]
    }
  ];

  global.NOUN_SITUATIONS = NOUN_SITUATIONS;
  global.NOUN_LEVELS = NOUN_LEVELS;
  global.NOUN_DATA = (global.NOUN_DATA || []).concat(PART_1);
})(window);
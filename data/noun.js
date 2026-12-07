// 명사 전용 데이터베이스: 상황별 분류 + 난이도(1~5레벨) + 명사별 예문 3줄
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

  const NOUN_DATA = [
    // ================= 1레벨: 가장 쉽고 간단한 초급 (10개) =================
    {
      id: 'n_namae',
      category: 'noun',
      jp: 'なまえ',
      kanji: '名前',
      romaji: 'namae',
      meaning: '이름',
      emoji: '🪪',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 1,
      pronTip: '나마에(なまえ)처럼 세 박자를 또박또박 끊어 읽습니다.',
      mnemonic: '내(な) 마(ま)음에 새긴 이름(え)',
      examples: [
        { jp: 'おなまえは なんですか。', romaji: 'onamae wa nan desu ka.', meaning: '성함이 어떻게 되세요?' },
        { jp: 'わたしの なまえは ミンジュです。', romaji: 'watashi no namae wa minju desu.', meaning: '제 이름은 민수입니다.' },
        { jp: 'ここに なまえを かいて ください。', romaji: 'koko ni namae o kaite kudasai.', meaning: '여기에 이름을 적어 주세요.' }
      ]
    },
    {
      id: 'n_kankoku',
      category: 'noun',
      jp: 'かんこく',
      kanji: '韓国',
      romaji: 'kankoku',
      meaning: '한국',
      emoji: '🇰🇷',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'],
      level: 1,
      pronTip: '받침 ん(ㄴ) 뒤에 こ가 와서 "캉코쿠"에 가깝게 발음합니다.',
      mnemonic: '한국(かんこく)에서 온 여행자',
      examples: [
        { jp: 'わたしは かんこくから きました。', romaji: 'watashi wa kankoku kara kimashita.', meaning: '저는 한국에서 왔습니다.' },
        { jp: 'かんこくの りょうりは おいしいです。', romaji: 'kankoku no ryouri wa oishii desu.', meaning: '한국 요리는 맛있습니다.' },
        { jp: 'らいげつ かんこくへ かえります。', romaji: 'raigetsu kankoku e kaerimasu.', meaning: '다음 달에 한국으로 돌아갑니다.' }
      ]
    },
    {
      id: 'n_mizu',
      category: 'noun',
      jp: 'みず',
      kanji: '水',
      romaji: 'mizu',
      meaning: '물',
      emoji: '💧',
      situation: ['식당·카페', '이자카야', '일상대화'],
      level: 1,
      pronTip: 'ず는 탁음으로 "미즈"라고 부드럽게 발음합니다.',
      mnemonic: '시원한 생수 미즈(みず)',
      examples: [
        { jp: 'おみずを ください。', romaji: 'omizu o kudasai.', meaning: '물 좀 주세요.' },
        { jp: 'つめたい みずを のみます。', romaji: 'tsumetai mizu o nomimasu.', meaning: '차가운 물을 마십니다.' },
        { jp: 'すみません、おみずを もう いっぱい おねがいします。', romaji: 'sumimasen, omizu o mou ippai onegaishimasu.', meaning: '실례합니다, 물 한 잔 더 부탁드립니다.' }
      ]
    },
    {
      id: 'n_biiru',
      category: 'noun',
      jp: 'ビール',
      kanji: null,
      romaji: 'biiru',
      meaning: '맥주',
      emoji: '🍺',
      situation: ['이자카야', '식당·카페'],
      level: 1,
      pronTip: '장음 기호(ー)가 있으므로 "비-루"처럼 비를 길게 끕니다.',
      mnemonic: '이자카야 첫 주문은 역시 비루(ビール)!',
      examples: [
        { jp: 'とりあえず ビールを ください。', romaji: 'toriaezu biiru o kudasai.', meaning: '우선 맥주 주세요.' },
        { jp: 'なまビールを ふたつ おねがいします。', romaji: 'namabiiru o futatsu onegaishimasu.', meaning: '생맥주 두 잔 부탁드립니다.' },
        { jp: 'しごとの あとの ビールは さいこうです。', romaji: 'shigoto no ato no biiru wa saikou desu.', meaning: '퇴근 후 맥주는 최고입니다.' }
      ]
    },
    {
      id: 'n_eki',
      category: 'noun',
      jp: 'えき',
      kanji: '駅',
      romaji: 'eki',
      meaning: '역',
      emoji: '🚉',
      situation: ['지하철에서', '일상대화'],
      level: 1,
      pronTip: '에키(えき)처럼 짧은 두 박자로 발음합니다.',
      mnemonic: '기차가 서는 에키(えき)',
      examples: [
        { jp: 'えきは どこですか。', romaji: 'eki wa doko desu ka.', meaning: '역은 어디인가요?' },
        { jp: 'えきの まえで ともだちと あいます。', romaji: 'eki no mae de tomodachi to aimasu.', meaning: '역 앞에서 친구와 만납니다.' },
        { jp: 'ここから えきまで あるいて ごふんです。', romaji: 'koko kara eki made aruite gofun desu.', meaning: '여기서 역까지 걸어서 5분입니다.' }
      ]
    },
    {
      id: 'n_kippu',
      category: 'noun',
      jp: 'きっぷ',
      kanji: '切符',
      romaji: 'kippu',
      meaning: '표 / 승차권',
      emoji: '🎫',
      situation: ['지하철에서', '공항'],
      level: 1,
      pronTip: '작은 っ(촉음)에서 한 박자 쉬어 "킵뿌"로 발음합니다.',
      mnemonic: '지하철 탈 때 꼭 챙기는 킵뿌(きっぷ)',
      examples: [
        { jp: 'きっぷを かいます。', romaji: 'kippu o kaimasu.', meaning: '표를 삽니다.' },
        { jp: 'きっぷうりばは あそこです。', romaji: 'kippu uriba wa asoko desu.', meaning: '매표소는 저기입니다.' },
        { jp: 'きっぷを なくして しまいました。', romaji: 'kippu o nakushite shimaimashita.', meaning: '표를 잃어버리고 말았습니다.' }
      ]
    },
    {
      id: 'n_baggu',
      category: 'noun',
      jp: 'かばん',
      kanji: '鞄',
      romaji: 'kaban',
      meaning: '가방',
      emoji: '👜',
      situation: ['공항', '쇼핑·편의점', '일상대화'],
      level: 1,
      pronTip: '마지막 ん을 닫아 "카방"으로 발음합니다.',
      mnemonic: '가방(かばん)은 한국어와 발음이 비슷해요!',
      examples: [
        { jp: 'これは わたしの かばんです。', romaji: 'kore wa watashi no kaban desu.', meaning: '이것은 제 가방입니다.' },
        { jp: 'かばんの なかに パスポートが あります。', romaji: 'kaban no naka ni pasupooto ga arimasu.', meaning: '가방 안에 여권이 있습니다.' },
        { jp: 'おおきい かばんを ひとつ もっています。', romaji: 'ookii kaban o hitotsu motte imasu.', meaning: '큰 가방을 하나 가지고 있습니다.' }
      ]
    },
    {
      id: 'n_okane',
      category: 'noun',
      jp: 'おかね',
      kanji: 'お金',
      romaji: 'okane',
      meaning: '돈',
      emoji: '💴',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'],
      level: 1,
      pronTip: '미화 접두어 お가 붙어 정중하고 자연스러운 표현입니다.',
      mnemonic: '지갑 속 오카네(おかね)',
      examples: [
        { jp: 'おかねを おろします。', romaji: 'okane o oroshimasu.', meaning: '돈을 인출합니다.' },
        { jp: 'いま おかねが あまり ありません。', romaji: 'ima okane ga amari arimasen.', meaning: '지금 돈이 별로 없습니다.' },
        { jp: 'おかねは ここに いれて ください。', romaji: 'okane wa koko ni irete kudasai.', meaning: '돈은 여기에 넣어 주세요.' }
      ]
    },
    {
      id: 'n_tomodachi',
      category: 'noun',
      jp: 'ともだち',
      kanji: '友達',
      romaji: 'tomodachi',
      meaning: '친구',
      emoji: '🧑‍🤝‍🧑',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 1,
      pronTip: '토모다치(ともだち) 네 박자로 경쾌하게 발음합니다.',
      mnemonic: '함께 노는 토모다치(ともだち)',
      examples: [
        { jp: 'こちらは かんこくの ともだちです。', romaji: 'kochira wa kankoku no tomodachi desu.', meaning: '이쪽은 한국 친구입니다.' },
        { jp: 'ともだちと いっしょに りょこうします。', romaji: 'tomodachi to issho ni ryokou shimasu.', meaning: '친구와 함께 여행합니다.' },
        { jp: 'にほんじんの ともだちが ほしいです。', romaji: 'nihonjin no tomodachi ga hoshii desu.', meaning: '일본인 친구를 사귀고 싶습니다.' }
      ]
    },
    {
      id: 'n_koohii',
      category: 'noun',
      jp: 'コーヒー',
      kanji: null,
      romaji: 'koohii',
      meaning: '커피',
      emoji: '☕',
      situation: ['식당·카페', '일상대화'],
      level: 1,
      pronTip: 'コ와 ヒ 둘 다 장음으로 "코-히-"처럼 길게 발음합니다.',
      mnemonic: '아침마다 마시는 코-히-(コーヒー)',
      examples: [
        { jp: 'ホットコーヒーを ひとつ ください。', romaji: 'hotto koohii o hitotsu kudasai.', meaning: '따뜻한 커피 한 잔 주세요.' },
        { jp: 'まいあさ コーヒーを のみます。', romaji: 'maiasa koohii o nomimasu.', meaning: '매일 아침 커피를 마십니다.' },
        { jp: 'この カフェの コーヒーは とても おいしいです。', romaji: 'kono kafe no koohii wa totemo oishii desu.', meaning: '이 카페의 커피는 매우 맛있습니다.' }
      ]
    },

    // ================= 2레벨: 간단하고 유용한 (10개) =================
    {
      id: 'n_shumi',
      category: 'noun',
      jp: 'しゅみ',
      kanji: '趣味',
      romaji: 'shumi',
      meaning: '취미',
      emoji: '🎨',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 2,
      pronTip: 'しゅ는 요음이므로 한 박자로 "슈미"라고 읽습니다.',
      mnemonic: '첫 만남 단골 질문, 슈미(しゅみ)가 뭐예요?',
      examples: [
        { jp: 'しゅみは なんですか。', romaji: 'shumi wa nan desu ka.', meaning: '취미가 무엇인가요?' },
        { jp: 'わたしの しゅみは しゃしんを とることです。', romaji: 'watashi no shumi wa shashin o toru koto desu.', meaning: '제 취미는 사진을 찍는 것입니다.' },
        { jp: 'しゅみが おなじですね。', romaji: 'shumi ga onaji desu ne.', meaning: '취미가 같네요.' }
      ]
    },
    {
      id: 'n_shigoto',
      category: 'noun',
      jp: 'しごと',
      kanji: '仕事',
      romaji: 'shigoto',
      meaning: '일 / 직업',
      emoji: '💼',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 2,
      pronTip: '시고토(しごと)처럼 가운데 ご에 탁음을 살립니다.',
      mnemonic: '열심히 하는 시고토(しごと)',
      examples: [
        { jp: 'おしごとは なんですか。', romaji: 'oshigoto wa nan desu ka.', meaning: '직업이 무엇인가요?' },
        { jp: 'きょうは しごとが いそがしいです。', romaji: 'kyou wa shigoto ga isogashii desu.', meaning: '오늘은 일이 바쁩니다.' },
        { jp: 'しごとが おわったら のみに いきましょう。', romaji: 'shigoto ga owattara nomi ni ikimashou.', meaning: '일이 끝나면 한잔하러 갑시다.' }
      ]
    },
    {
      id: 'n_menyuu',
      category: 'noun',
      jp: 'メニュー',
      kanji: null,
      romaji: 'menyuu',
      meaning: '메뉴 / 메뉴판',
      emoji: '📋',
      situation: ['이자카야', '식당·카페'],
      level: 2,
      pronTip: 'ニュ는 요음 + 장음으로 "메뉴-"처럼 길게 읽습니다.',
      mnemonic: '식당 자리에 앉자마자 찾는 메뉴-(メニュー)',
      examples: [
        { jp: 'メニューを みせて ください。', romaji: 'menyuu o misete kudasai.', meaning: '메뉴판을 보여 주세요.' },
        { jp: 'かんこくごの メニューは ありますか。', romaji: 'kankokugo no menyuu wa arimasu ka.', meaning: '한국어 메뉴판이 있나요?' },
        { jp: 'おすすめの メニューは どれですか。', romaji: 'osusume no menyuu wa dore desu ka.', meaning: '추천 메뉴는 어느 것인가요?' }
      ]
    },
    {
      id: 'n_yakitori',
      category: 'noun',
      jp: 'やきとり',
      kanji: '焼き鳥',
      romaji: 'yakitori',
      meaning: '닭꼬치',
      emoji: '🍢',
      situation: ['이자카야'],
      level: 2,
      pronTip: '야키토리(やきとり) 네 박자로 발음합니다.',
      mnemonic: '구운(やき) 새(とり) = 이자카야 대표 안주 야키토리!',
      examples: [
        { jp: 'やきとりを ごほん おねがいします。', romaji: 'yakitori o gohon onegaishimasu.', meaning: '닭꼬치 5개 부탁드립니다.' },
        { jp: 'しおと タレ、どちらに しますか。', romaji: 'shio to tare, dochira ni shimasu ka.', meaning: '소금구이와 양념 중 어느 쪽으로 하시겠어요?' },
        { jp: 'この みせの やきとりは ほんとうに おいしいです。', romaji: 'kono mise no yakitori wa hontou ni oishii desu.', meaning: '이 가게의 닭꼬치는 정말 맛있습니다.' }
      ]
    },
    {
      id: 'n_deguchi',
      category: 'noun',
      jp: 'でぐち',
      kanji: '出口',
      romaji: 'deguchi',
      meaning: '출구',
      emoji: '🚪',
      situation: ['지하철에서', '공항'],
      level: 2,
      pronTip: '데구치(でぐち)로 첫 음절 で와 두 번째 ぐ 모두 탁음입니다.',
      mnemonic: '나가는(出) 입구(口) = 데구치(でぐち)',
      examples: [
        { jp: 'きたぐちの でぐちは どこですか。', romaji: 'kitaguchi no deguchi wa doko desu ka.', meaning: '북쪽 출구는 어디인가요?' },
        { jp: 'さんばんの でぐちから でて ください。', romaji: 'sanban no deguchi kara dete kudasai.', meaning: '3번 출구로 나가 주세요.' },
        { jp: 'でぐちの ちかくに コンビニが あります。', romaji: 'deguchi no chikaku ni konbini ga arimasu.', meaning: '출구 근처에 편의점이 있습니다.' }
      ]
    },
    {
      id: 'n_noriba',
      category: 'noun',
      jp: 'のりば',
      kanji: '乗り場',
      romaji: 'noriba',
      meaning: '타는 곳 / 승강장',
      emoji: '🚏',
      situation: ['지하철에서', '공항'],
      level: 2,
      pronTip: '노리바(のりば)처럼 마지막 ば를 탁음으로 읽습니다.',
      mnemonic: '타는(乗り) 장소(場) = 노리바(のりば)',
      examples: [
        { jp: 'タクシーのりばは どこですか。', romaji: 'takushii noriba wa doko desu ka.', meaning: '택시 타는 곳은 어디인가요?' },
        { jp: 'くうこうバスの のりばを さがしています。', romaji: 'kuukou basu no noriba o sagashite imasu.', meaning: '공항버스 타는 곳을 찾고 있습니다.' },
        { jp: 'しんかんせんの のりばは にかいです。', romaji: 'shinkansen no noriba wa nikai desu.', meaning: '신칸센 승강장은 2층입니다.' }
      ]
    },
    {
      id: 'n_pasupooto',
      category: 'noun',
      jp: 'パスポート',
      kanji: null,
      romaji: 'pasupooto',
      meaning: '여권',
      emoji: '🛂',
      situation: ['공항', '쇼핑·편의점'],
      level: 2,
      pronTip: 'ポー를 장음으로 길게 끌어 "파스포-토"로 발음합니다.',
      mnemonic: '면세 쇼핑과 공항 필수품 파스포-토(パスポート)',
      examples: [
        { jp: 'パスポートを みせて ください。', romaji: 'pasupooto o misete kudasai.', meaning: '여권을 보여 주세요.' },
        { jp: 'めんぜいの ときは パスポートが ひつようです。', romaji: 'menzei no toki wa pasupooto ga hitsuyou desu.', meaning: '면세 받을 때는 여권이 필요합니다.' },
        { jp: 'パスポートを わすれないように して ください。', romaji: 'pasupooto o wasurenai you ni shite kudasai.', meaning: '여권을 잊지 않도록 해 주세요.' }
      ]
    },
    {
      id: 'n_nimotsu',
      category: 'noun',
      jp: 'にもつ',
      kanji: '荷物',
      romaji: 'nimotsu',
      meaning: '짐 / 수하물',
      emoji: '🧳',
      situation: ['공항', '지하철에서'],
      level: 2,
      pronTip: '니모츠(にもつ)로 つ 발음이 약해지지 않게 주의합니다.',
      mnemonic: '여행 가방과 짐 니모츠(にもつ)',
      examples: [
        { jp: 'にもつを あずけたいです。', romaji: 'nimotsu o azuketai desu.', meaning: '짐을 맡기고 싶습니다.' },
        { jp: 'にもつが おおくて たいへんです。', romaji: 'nimotsu ga ookute taihen desu.', meaning: '짐이 많아서 힘듭니다.' },
        { jp: 'てにもつは ひとつまで もちこめます。', romaji: 'tenimotsu wa hitotsu made mochikomemasu.', meaning: '기내 수하물은 1개까지 반입할 수 있습니다.' }
      ]
    },
    {
      id: 'n_fukuro',
      category: 'noun',
      jp: 'ふくろ',
      kanji: '袋',
      romaji: 'fukuro',
      meaning: '봉투 / 쇼핑백',
      emoji: '🛍️',
      situation: ['쇼핑·편의점'],
      level: 2,
      pronTip: 'ふ는 입술을 둥글게 모아 바람을 내며 "후쿠로"로 발음합니다.',
      mnemonic: '편의점 계산대에서 항상 묻는 후쿠로(ふくろ)',
      examples: [
        { jp: 'ふくろは いりますか。', romaji: 'fukuro wa irimasu ka.', meaning: '봉투 필요하신가요?' },
        { jp: 'はい、ふくろを ひとつ おねがいします。', romaji: 'hai, fukuro o hitotsu onegaishimasu.', meaning: '네, 봉투 하나 부탁드립니다.' },
        { jp: 'いいえ、ふくろは だいじょうぶです。', romaji: 'iie, fukuro wa daijoubu desu.', meaning: '아니요, 봉투는 괜찮습니다.' }
      ]
    },
    {
      id: 'n_tenki',
      category: 'noun',
      jp: 'てんき',
      kanji: '天気',
      romaji: 'tenki',
      meaning: '날씨',
      emoji: '🌤️',
      situation: ['일상대화', '새로운 만남·자기소개'],
      level: 2,
      pronTip: 'ん 뒤의 き를 또박또박 발음해 "텡키"로 읽습니다.',
      mnemonic: '하늘(天)의 기운(気) = 텡키(てんき)',
      examples: [
        { jp: 'きょうは いい てんきですね。', romaji: 'kyou wa ii tenki desu ne.', meaning: '오늘은 날씨가 좋네요.' },
        { jp: 'あしたの てんきは あめだそうです。', romaji: 'ashita no tenki wa ame da sou desu.', meaning: '내일 날씨는 비라고 합니다.' },
        { jp: 'てんきが いいので さんぽしましょう。', romaji: 'tenki ga ii node sanpo shimashou.', meaning: '날씨가 좋으니 산책합시다.' }
      ]
    },

    // ================= 3레벨: 유용한 (10개) =================
    {
      id: 'n_shusshin',
      category: 'noun',
      jp: 'しゅっしん',
      kanji: '出身',
      romaji: 'shusshin',
      meaning: '출신 / 고향',
      emoji: '🏡',
      situation: ['새로운 만남·자기소개'],
      level: 3,
      pronTip: '요음 しゅ + 촉음 っ이 연속되므로 "슛신"처럼 힘주어 발음합니다.',
      mnemonic: '어느 도시에서 왔는지 묻는 슛신(しゅっしん)',
      examples: [
        { jp: 'ごしゅっしんは どちらですか。', romaji: 'goshusshin wa dochira desu ka.', meaning: '고향(출신)이 어디이신가요?' },
        { jp: 'わたしは ソウル しゅっしんです。', romaji: 'watashi wa souru shusshin desu.', meaning: '저는 서울 출신입니다.' },
        { jp: 'しゅっしんが ちかい ひとと なかよくなりました。', romaji: 'shusshin ga chikai hito to nakayoku narimashita.', meaning: '출신지가 가까운 사람과 친해졌습니다.' }
      ]
    },
    {
      id: 'n_renrakusaki',
      category: 'noun',
      jp: 'れんらくさき',
      kanji: '連絡先',
      romaji: 'renrakusaki',
      meaning: '연락처',
      emoji: '📱',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 3,
      pronTip: '렌라쿠사키(れんらくさき)로 ら행 발음을 가볍게 튕깁니다.',
      mnemonic: '친해진 뒤 교환하는 렌라쿠사키(れんらくさき)',
      examples: [
        { jp: 'れんらくさきを こうかんしませんか。', romaji: 'renrakusaki o koukan shimasen ka.', meaning: '연락처를 교환하지 않을래요?' },
        { jp: 'ここに れんらくさきを きにゅうして ください。', romaji: 'koko ni renrakusaki o kinyuu shite kudasai.', meaning: '여기에 연락처를 기입해 주세요.' },
        { jp: 'きゅうな ときは この れんらくさきに でんわして ください。', romaji: 'kyuuna toki wa kono renrakusaki ni denwa shite kudasai.', meaning: '급할 때는 이 연락처로 전화해 주세요.' }
      ]
    },
    {
      id: 'n_otooshi',
      category: 'noun',
      jp: 'おとおし',
      kanji: 'お通し',
      romaji: 'otooshi',
      meaning: '기본 안주 (자릿세 개념)',
      emoji: '🥗',
      situation: ['이자카야'],
      level: 3,
      pronTip: 'お 다음에 장음으로 "오토-시"처럼 길게 발음합니다.',
      mnemonic: '이자카야에 앉으면 주문 전에 먼저 나오는 오토-시(おとおし)',
      examples: [
        { jp: 'こちらが おとおしに なります。', romaji: 'kochira ga otooshi ni narimasu.', meaning: '이쪽이 기본 안주입니다.' },
        { jp: 'きょうの おとおしは えだまめです。', romaji: 'kyou no otooshi wa edamame desu.', meaning: '오늘의 기본 안주는 풋콩입니다.' },
        { jp: 'にほんの いざかやには おとおしの ぶんかが あります。', romaji: 'nihon no izakaya ni wa otooshi no bunka ga arimasu.', meaning: '일본 이자카야에는 오토시 문화가 있습니다.' }
      ]
    },
    {
      id: 'n_nomihoudai',
      category: 'noun',
      jp: 'のみほうだい',
      kanji: '飲み放題',
      romaji: 'nomihoudai',
      meaning: '음료·주류 무제한',
      emoji: '🍻',
      situation: ['이자카야'],
      level: 3,
      pronTip: 'ほう는 장음으로 "노미호-다이"라고 읽습니다.',
      mnemonic: '마시는 것(飲み) 마음껏(放題) = 노미호-다이(のみほうだい)',
      examples: [
        { jp: 'にじかんの のみほうだいに しますか。', romaji: 'nijikan no nomihoudai ni shimasu ka.', meaning: '2시간 음료 무제한으로 하시겠습니까?' },
        { jp: 'のみほうだいの メニューは こちらです。', romaji: 'nomihoudai no menyuu wa kochira desu.', meaning: '무제한 음료 메뉴는 이쪽입니다.' },
        { jp: 'たくさん のむ なら のみほうだいが おとくです。', romaji: 'takusan nomu nara nomihoudai ga otoku desu.', meaning: '많이 마실 거라면 무제한이 이득입니다.' }
      ]
    },
    {
      id: 'n_okaikei',
      category: 'noun',
      jp: 'おかいけい',
      kanji: 'お会計',
      romaji: 'okaikei',
      meaning: '계산 / 결제',
      emoji: '🧾',
      situation: ['이자카야', '식당·카페', '쇼핑·편의점'],
      level: 3,
      pronTip: 'けい는 장음으로 "오카이케-"처럼 발음합니다.',
      mnemonic: '식사를 마치고 직원을 부를 때 외치는 오카이케-(おかいけい)!',
      examples: [
        { jp: 'すみません、おかいけいを おねがいします。', romaji: 'sumimasen, okaikei o onegaishimasu.', meaning: '실례합니다, 계산 부탁드립니다.' },
        { jp: 'おかいけいは べつべつに できますか。', romaji: 'okaikei wa betsubetsu ni dekimasu ka.', meaning: '계산은 따로따로 할 수 있나요?' },
        { jp: 'おかいけいは レジで おねがいします。', romaji: 'okaikei wa reji de onegaishimasu.', meaning: '계산은 카운터에서 부탁드립니다.' }
      ]
    },
    {
      id: 'n_norikae',
      category: 'noun',
      jp: 'のりかえ',
      kanji: '乗り換え',
      romaji: 'norikae',
      meaning: '환승 / 갈아타기',
      emoji: '🔄',
      situation: ['지하철에서'],
      level: 3,
      pronTip: '노리카에(のりかえ) 네 박자로 또박또박 읽습니다.',
      mnemonic: '다른 노선으로 갈아타는 노리카에(のりかえ)',
      examples: [
        { jp: 'つぎの えきで のりかえです。', romaji: 'tsugi no eki de norikae desu.', meaning: '다음 역에서 환승입니다.' },
        { jp: 'しんじゅくえきで ほかの せんに のりかえます。', romaji: 'shinjuku eki de hoka no sen ni norikaemasu.', meaning: '신주쿠역에서 다른 노선으로 갈아탑니다.' },
        { jp: 'のりかえの じかんが あまり ありません。', romaji: 'norikae no jikan ga amari arimasen.', meaning: '환승 시간이 별로 없습니다.' }
      ]
    },
    {
      id: 'n_kaisatsu',
      category: 'noun',
      jp: 'かいさつ',
      kanji: '改札',
      romaji: 'kaisatsu',
      meaning: '개찰구',
      emoji: '🚧',
      situation: ['지하철에서'],
      level: 3,
      pronTip: '카이사츠(かいさつ)로 교통카드를 찍고 통과하는 곳입니다.',
      mnemonic: '표를 검사(改札)하는 역 입구 카이사츠(かいさつ)',
      examples: [
        { jp: 'かいさつの まえで まっています。', romaji: 'kaisatsu no mae de matte imasu.', meaning: '개찰구 앞에서 기다리고 있습니다.' },
        { jp: 'ちゅうおうかいさつを でて みぎへ いって ください。', romaji: 'chuuou kaisatsu o dete migi e itte kudasai.', meaning: '중앙 개찰구를 나와 오른쪽으로 가 주세요.' },
        { jp: 'ICカードを かいさつに タッチします。', romaji: 'aishii kaado o kaisatsu ni tacchi shimasu.', meaning: '교통카드를 개찰구에 터치합니다.' }
      ]
    },
    {
      id: 'n_toujouken',
      category: 'noun',
      jp: 'とうじょうけん',
      kanji: '搭乗券',
      romaji: 'toujouken',
      meaning: '탑승권 (보딩패스)',
      emoji: '✈️',
      situation: ['공항'],
      level: 3,
      pronTip: 'とう와 じょう 모두 장음으로 "토-죠-켄"으로 발음합니다.',
      mnemonic: '비행기에 오를(搭乗) 때 내미는 표(券) = 토-죠-켄(とうじょうけん)',
      examples: [
        { jp: 'とうじょうけんと パスポートを おだし ください。', romaji: 'toujouken to pasupooto o odashi kudasai.', meaning: '탑승권과 여권을 제시해 주세요.' },
        { jp: 'とうじょうけんに ゲートばんごうが かいて あります。', romaji: 'toujouken ni geeto bangou ga kaite arimasu.', meaning: '탑승권에 게이트 번호가 적혀 있습니다.' },
        { jp: 'モバイルとうじょうけんを つかいます。', romaji: 'mobairu toujouken o tsukaimasu.', meaning: '모바일 탑승권을 사용합니다.' }
      ]
    },
    {
      id: 'n_waribiki',
      category: 'noun',
      jp: 'わりびき',
      kanji: '割引',
      romaji: 'waribiki',
      meaning: '할인',
      emoji: '🏷️',
      situation: ['쇼핑·편의점', '식당·카페'],
      level: 3,
      pronTip: '와리비키(わりびき)로 び 탁음에 주의해 발음합니다.',
      mnemonic: '가격을 깎아주는 반가운 스티커 와리비키(わりびき)',
      examples: [
        { jp: 'この しょうひんは にじゅっぱーせんと わりびきです。', romaji: 'kono shouhin wa nijuppaasento waribiki desu.', meaning: '이 상품은 20% 할인입니다.' },
        { jp: 'がくせいわりびきは ありますか。', romaji: 'gakusei waribiki wa arimasu ka.', meaning: '학생 할인이 있나요?' },
        { jp: 'よるに なると おべんとうに わりびきシールが はられます。', romaji: 'yoru ni naru to obentou ni waribiki shiiru ga hararemasu.', meaning: '밤이 되면 도시락에 할인 스티커가 붙습니다.' }
      ]
    },
    {
      id: 'n_yakusoku',
      category: 'noun',
      jp: 'やくそく',
      kanji: '約束',
      romaji: 'yakusoku',
      meaning: '약속',
      emoji: '🤝',
      situation: ['일상대화', '새로운 만남·자기소개'],
      level: 3,
      pronTip: '야쿠소쿠(やくそく) 네 박자로 한국어 "약속"과 발음이 유사합니다.',
      mnemonic: '한국어 "약속"에서 온 야쿠소쿠(やくそく)',
      examples: [
        { jp: 'きょうは ともだちと やくそくが あります。', romaji: 'kyou wa tomodachi to yakusoku ga arimasu.', meaning: '오늘은 친구와 약속이 있습니다.' },
        { jp: 'やくそくの じかんに おくれないように します。', romaji: 'yakusoku no jikan ni okurenai you ni shimasu.', meaning: '약속 시간에 늦지 않도록 하겠습니다.' },
        { jp: 'また あう やくそくを しました。', romaji: 'mata au yakusoku o shimashita.', meaning: '다시 만날 약속을 했습니다.' }
      ]
    },

    // ================= 4레벨: 어렵지만 자주 쓰는 (10개) =================
    {
      id: 'n_jikosyoukai',
      category: 'noun',
      jp: 'じこしょうかい',
      kanji: '自己紹介',
      romaji: 'jikoshoukai',
      meaning: '자기소개',
      emoji: '🙋',
      situation: ['새로운 만남·자기소개'],
      level: 4,
      pronTip: 'しょう와 かい 모두 장음으로 "지코쇼-카이"로 읽습니다.',
      mnemonic: '자기(自己)를 소개(紹介)하는 지코쇼-카이(じこしょうかい)',
      examples: [
        { jp: 'まず かんたんに じこしょうかいを おねがいします。', romaji: 'mazu kantan ni jikoshoukai o onegaishimasu.', meaning: '먼저 간단히 자기소개를 부탁드립니다.' },
        { jp: 'にほんごで じこしょうかいが できるように なりました。', romaji: 'nihongo de jikoshoukai ga dekiru you ni narimashita.', meaning: '일본어로 자기소개를 할 수 있게 되었습니다.' },
        { jp: 'じこしょうかいは いつも ちょっと きんちょうします。', romaji: 'jikoshoukai wa itsumo chotto kinchou shimasu.', meaning: '자기소개는 언제나 조금 긴장됩니다.' }
      ]
    },
    {
      id: 'n_daikangei',
      category: 'noun',
      jp: 'かんげいかい',
      kanji: '歓迎会',
      romaji: 'kangeikai',
      meaning: '환영회',
      emoji: '🎉',
      situation: ['새로운 만남·자기소개', '이자카야'],
      level: 4,
      pronTip: 'かん(캉) + げい(게-) + かい(카이)로 길이에 유의합니다.',
      mnemonic: '새 멤버를 반기는 자리 캉게-카이(かんげいかい)',
      examples: [
        { jp: 'こんしゅうの きんようびに かんげいかいが あります。', romaji: 'konshuu no kinyoubi ni kangeikai ga arimasu.', meaning: '이번 주 금요일에 환영회가 있습니다.' },
        { jp: 'かんげいかいの ばしょは えきまえの いざかやです。', romaji: 'kangeikai no basho wa ekimae no izakaya desu.', meaning: '환영회 장소는 역 앞 이자카야입니다.' },
        { jp: 'すてきな かんげいかいを ひらいて くれて ありがとうございます。', romaji: 'sutekina kangeikai o hiraite kurete arigatou gozaimasu.', meaning: '멋진 환영회를 열어 주셔서 감사합니다.' }
      ]
    },
    {
      id: 'n_rasutoodaa',
      category: 'noun',
      jp: 'ラストオーダー',
      kanji: null,
      romaji: 'rasuto oodaa',
      meaning: '마지막 주문 (라스트 오더)',
      emoji: '⏰',
      situation: ['이자카야', '식당·카페'],
      level: 4,
      pronTip: 'オー와 ダー를 길게 끌어 "라스토 오-다-"로 발음합니다.',
      mnemonic: '마감 전 직원이 꼭 물어보는 라스토 오-다-(ラストオーダー)',
      examples: [
        { jp: 'そろそろ おのみものの ラストオーダーです。', romaji: 'sorosoro onomimono no rasuto oodaa desu.', meaning: '슬슬 음료 마지막 주문 시간입니다.' },
        { jp: 'ラストオーダーは なんじですか。', romaji: 'rasuto oodaa wa nanji desu ka.', meaning: '마지막 주문은 몇 시인가요?' },
        { jp: 'ラストオーダーの まえに もう いっぱい たのみましょう。', romaji: 'rasuto oodaa no mae ni mou ippai tanomimashou.', meaning: '라스트 오더 전에 한 잔 더 시킵시다.' }
      ]
    },
    {
      id: 'n_shuuden',
      category: 'noun',
      jp: 'しゅうでん',
      kanji: '終電',
      romaji: 'shuuden',
      meaning: '막차',
      emoji: '🌃',
      situation: ['지하철에서', '이자카야'],
      level: 4,
      pronTip: 'しゅう는 요음 + 장음으로 "슈-덴"으로 발음합니다.',
      mnemonic: '마지막(終) 전철(電) = 이자카야에서 꼭 확인하는 슈-덴(しゅうでん)',
      examples: [
        { jp: 'しゅうでんの じかんを しらべて おきます。', romaji: 'shuuden no jikan o shirabete okimasu.', meaning: '막차 시간을 미리 알아 두겠습니다.' },
        { jp: 'しゅうでんに のりおくれて しまいました。', romaji: 'shuuden ni noriokurete shimaimashita.', meaning: '막차를 놓치고 말았습니다.' },
        { jp: 'もうすぐ しゅうでんだから かえりましょう。', romaji: 'mousugu shuuden dakara kaerimashou.', meaning: '곧 막차 시간이니 돌아갑시다.' }
      ]
    },
    {
      id: 'n_kyuukou',
      category: 'noun',
      jp: 'きゅうこう',
      kanji: '急行',
      romaji: 'kyuukou',
      meaning: '급행 열차',
      emoji: '🚄',
      situation: ['지하철에서'],
      level: 4,
      pronTip: 'きゅう와 こう 모두 장음으로 "큐-코-"로 발음합니다.',
      mnemonic: '급하게(急) 가는(行) 열차 = 큐-코-(きゅうこう)',
      examples: [
        { jp: 'この でんしゃは きゅうこうですか。', romaji: 'kono densha wa kyuukou desu ka.', meaning: '이 전철은 급행인가요?' },
        { jp: 'きゅうこうに のると はやく つきます。', romaji: 'kyuukou ni noru to hayaku tsukimasu.', meaning: '급행을 타면 빨리 도착합니다.' },
        { jp: 'その えきには きゅうこうが とまりません。', romaji: 'sono eki ni wa kyuukou ga tomarimasen.', meaning: '그 역에는 급행이 정차하지 않습니다.' }
      ]
    },
    {
      id: 'n_toujouguchi',
      category: 'noun',
      jp: 'とうじょうぐち',
      kanji: '搭乗口',
      romaji: 'toujouguchi',
      meaning: '탑승구 (게이트)',
      emoji: '🛫',
      situation: ['공항'],
      level: 4,
      pronTip: '토-죠-구치(とうじょうぐち)로 장음 두 번과 탁음 ぐ를 살립니다.',
      mnemonic: '비행기에 타는(搭乗) 입구(口) = 토-죠-구치(とうじょうぐち)',
      examples: [
        { jp: 'じゅうごばんの とうじょうぐちへ むかって ください。', romaji: 'juugoban no toujouguchi e mukatte kudasai.', meaning: '15번 탑승구로 향해 주세요.' },
        { jp: 'とうじょうぐちが へんこうに なりました。', romaji: 'toujouguchi ga henkou ni narimashita.', meaning: '탑승구가 변경되었습니다.' },
        { jp: 'とうじょうぐちまで あるいて じゅっぷん かかります。', romaji: 'toujouguchi made aruite juppun kakarimasu.', meaning: '탑승구까지 걸어서 10분 걸립니다.' }
      ]
    },
    {
      id: 'n_nyuukoku',
      category: 'noun',
      jp: 'にゅうこくしんさ',
      kanji: '入国審査',
      romaji: 'nyuukoku shinsa',
      meaning: '입국 심사',
      emoji: '🛂',
      situation: ['공항'],
      level: 4,
      pronTip: 'にゅう는 장음으로 "뉴-코쿠 신사"처럼 끊어 발음합니다.',
      mnemonic: '나라(国)에 들어갈(入) 때 받는 심사(審査)',
      examples: [
        { jp: 'にゅうこくしんさの れつに ならびます。', romaji: 'nyuukoku shinsa no retsu ni narabimasu.', meaning: '입국 심사 줄에 섭니다.' },
        { jp: 'にゅうこくしんさで たいざいきかんを きかれました。', romaji: 'nyuukoku shinsa de taizai kikan o kikaremashita.', meaning: '입국 심사에서 체류 기간을 질문받았습니다.' },
        { jp: 'きょうは にゅうこくしんさが とても こんでいます。', romaji: 'kyou wa nyuukoku shinsa ga totemo konde imasu.', meaning: '오늘은 입국 심사가 매우 붐비고 있습니다.' }
      ]
    },
    {
      id: 'n_menzei',
      category: 'noun',
      jp: 'めんぜい',
      kanji: '免税',
      romaji: 'menzei',
      meaning: '면세',
      emoji: '🛍️',
      situation: ['쇼핑·편의점', '공항'],
      level: 4,
      pronTip: 'ぜ이는 장음으로 "멘제-"라고 읽습니다.',
      mnemonic: '세금(税)을 면제(免)받는 멘제-(めんぜい)',
      examples: [
        { jp: 'この おみせは めんぜいに たいおうして いますか。', romaji: 'kono omise wa menzei ni taiou shite imasu ka.', meaning: '이 가게는 면세 지원이 되나요?' },
        { jp: 'めんぜいカウンターは ごかいに あります。', romaji: 'menzei kauntaa wa gokai ni arimasu.', meaning: '면세 카운터는 5층에 있습니다.' },
        { jp: 'ごせんえん いじょう かうと めんぜいに なります。', romaji: 'gosenen ijou kau to menzei ni narimasu.', meaning: '5천 엔 이상 구매하면 면세가 됩니다.' }
      ]
    },
    {
      id: 'n_ryoushuusho',
      category: 'noun',
      jp: 'りょうしゅうしょ',
      kanji: '領収書',
      romaji: 'ryoushuusho',
      meaning: '영수증 (공식 증빙용)',
      emoji: '🧾',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'],
      level: 4,
      pronTip: 'りょう와 しゅう 모두 요음+장음으로 "료-슈-쇼"로 읽습니다.',
      mnemonic: '회사 경비 처리할 때 꼭 챙기는 료-슈-쇼(りょうしゅうしょ)',
      examples: [
        { jp: 'りょうしゅうしょを ください。', romaji: 'ryoushuusho o kudasai.', meaning: '영수증을 주세요.' },
        { jp: 'りょうしゅうしょの あてなは どう なさいますか。', romaji: 'ryoushuusho no atena wa dou nasaimasu ka.', meaning: '영수증 받는 분 성함은 어떻게 해 드릴까요?' },
        { jp: 'かいしゃに だすので りょうしゅうしょが ひつようです。', romaji: 'kaisha ni dasu node ryoushuusho ga hitsuyou desu.', meaning: '회사에 제출해야 해서 영수증이 필요합니다.' }
      ]
    },
    {
      id: 'n_yoyaku',
      category: 'noun',
      jp: 'よやく',
      kanji: '予約',
      romaji: 'yoyaku',
      meaning: '예약',
      emoji: '📅',
      situation: ['식당·카페', '이자카야', '공항'],
      level: 4,
      pronTip: '요야쿠(よやく) 세 박자로 깔끔하게 발음합니다.',
      mnemonic: '미리(予) 약속(約)해 두는 요야쿠(よやく)',
      examples: [
        { jp: 'しちじに よやくして いる キムです。', romaji: 'shichiji ni yoyaku shite iru kimu desu.', meaning: '7시에 예약한 김입니다.' },
        { jp: 'にんきが ある みせなので よやくが ひつようです。', romaji: 'ninki ga aru mise nanode yoyaku ga hitsuyou desu.', meaning: '인기 있는 가게라서 예약이 필요합니다.' },
        { jp: 'よやくの じかんを へんこうしたいです。', romaji: 'yoyaku no jikan o henkou shitai desu.', meaning: '예약 시간을 변경하고 싶습니다.' }
      ]
    },

    // ================= 5레벨: 때때로 쓰지만 어려운, 하지만 알면 좋은 (10개) =================
    {
      id: 'n_warikan',
      category: 'noun',
      jp: 'わりかん',
      kanji: '割り勘',
      romaji: 'warikan',
      meaning: '더치페이 / 각자 계산',
      emoji: '💸',
      situation: ['이자카야', '식당·카페', '일상대화'],
      level: 5,
      pronTip: '와리캉(わりかん)으로 술자리나 모임 정산 때 자주 쓰입니다.',
      mnemonic: '금액을 똑같이 나누는(割り) 계산(勘) = 와리캉(わりかん)',
      examples: [
        { jp: 'きょうは わりかんに しましょう。', romaji: 'kyou wa warikan ni shimashou.', meaning: '오늘은 더치페이로 합시다.' },
        { jp: 'ひとり いくらに なるか わりかんで けいさんします。', romaji: 'hitori ikura ni naru ka warikan de keisan shimasu.', meaning: '한 사람당 얼마가 되는지 더치페이로 계산합니다.' },
        { jp: 'にほんでは ともだちどうしなら わりかんが ふつうです。', romaji: 'nihon de wa tomodachi doushi nara warikan ga futsuu desu.', meaning: '일본에서는 친구 사이라면 각자 계산하는 것이 보통입니다.' }
      ]
    },
    {
      id: 'n_nomikura',
      category: 'noun',
      jp: 'のみくらべ',
      kanji: '飲み比べ',
      romaji: 'nomikurabe',
      meaning: '시음 비교 (여러 술 맛보기)',
      emoji: '🍶',
      situation: ['이자카야'],
      level: 5,
      pronTip: '노미쿠라베(のみくらべ)로 사케·크래프트 맥주 가게 메뉴판에 자주 등장합니다.',
      mnemonic: '마시며(飲み) 비교하는(比べ) = 노미쿠라베(のみくらべ)',
      examples: [
        { jp: 'にほんしゅの のみくらべセットを ちゅうもんしました。', romaji: 'nihonshu no nomikurabe setto o chuumon shimashita.', meaning: '사케 시음 비교 세트를 주문했습니다.' },
        { jp: 'みっつの しゅるいを のみくらべ できます。', romaji: 'mittsu no shurui o nomikurabe dekimasu.', meaning: '세 가지 종류를 비교하며 마실 수 있습니다.' },
        { jp: 'のみくらべを して おきにいりの おさけを みつけました。', romaji: 'nomikurabe o shite okiniiri no osake o mitsukemashita.', meaning: '시음 비교를 해 보고 마음에 드는 술을 찾았습니다.' }
      ]
    },
    {
      id: 'n_ienomi',
      category: 'noun',
      jp: 'いえのみ',
      kanji: '家飲み',
      romaji: 'ienomi',
      meaning: '홈술 (집에서 마시기)',
      emoji: '🏠',
      situation: ['이자카야', '쇼핑·편의점', '일상대화'],
      level: 5,
      pronTip: '이에노미(いえのみ) 네 박자로 현지 회화에서 아주 자연스러운 신조어급 표현입니다.',
      mnemonic: '집(家)에서 마시기(飲み) = 이에노미(いえのみ)',
      examples: [
        { jp: 'しゅうまつは ともだちと いえのみを します。', romaji: 'shuumatsu wa tomodachi to ienomi o shimasu.', meaning: '주말에는 친구와 홈술을 합니다.' },
        { jp: 'コンビニで いえのみの おつまみを かいました。', romaji: 'konbini de ienomi no otsumami o kaimashita.', meaning: '편의점에서 홈술 안주를 샀습니다.' },
        { jp: 'そとで のむより いえのみの ほうが ゆっくり できます。', romaji: 'soto de nomu yori ienomi no hou ga yukkuri dekimasu.', meaning: '밖에서 마시는 것보다 홈술 쪽이 느긋하게 쉴 수 있습니다.' }
      ]
    },
    {
      id: 'n_chien',
      category: 'noun',
      jp: 'ちえん',
      kanji: '遅延',
      romaji: 'chien',
      meaning: '지연 / 연착',
      emoji: '⏳',
      situation: ['지하철에서', '공항'],
      level: 5,
      pronTip: '치엔(ちえん)으로 전광판의 遅延 표시를 읽을 줄 알면 돌발 상황에 강해집니다.',
      mnemonic: '시간이 늦어지는(遅延) 치엔(ちえん)',
      examples: [
        { jp: 'じこの ため でんしゃに ちえんが でて います。', romaji: 'jiko no tame densha ni chien ga dete imasu.', meaning: '사고로 인해 전철에 지연이 발생하고 있습니다.' },
        { jp: 'ちえんしょうめいしょを もらう ことが できますか。', romaji: 'chien shoumeisho o morau koto ga dekimasu ka.', meaning: '지연 증명서를 받을 수 있나요?' },
        { jp: 'たいふうで ひこうきに おおきな ちえんが でました。', romaji: 'taifuu de hikouki ni ookina chien ga demashita.', meaning: '태풍으로 비행기에 큰 지연이 발생했습니다.' }
      ]
    },
    {
      id: 'n_norisugoshi',
      category: 'noun',
      jp: 'のりすごし',
      kanji: '乗り過ごし',
      romaji: 'norisugoshi',
      meaning: '지나쳐 탐 (내릴 역을 놓침)',
      emoji: '😴',
      situation: ['지하철에서'],
      level: 5,
      pronTip: '노리스고시(のりすごし)로 역무원에게 정산 요청할 때 유용합니다.',
      mnemonic: '타고(乗り) 지나침(過ごし) = 노리스고시(のりすごし)',
      examples: [
        { jp: 'ねて しまって のりすごしを しました。', romaji: 'nete shimatte norisugoshi o shimashita.', meaning: '잠들어 버려서 내릴 역을 지나쳤습니다.' },
        { jp: 'のりすごしの せいさんは かいさつで できます。', romaji: 'norisugoshi no seisan wa kaisatsu de dekimasu.', meaning: '지나친 구간 정산은 개찰구에서 할 수 있습니다.' },
        { jp: 'しゅうでんでの のりすごしには きを つけて ください。', romaji: 'shuuden de no norisugoshi ni wa ki o tsukete kudasai.', meaning: '막차에서 역을 지나치는 것을 조심하세요.' }
      ]
    },
    {
      id: 'n_noritsugi',
      category: 'noun',
      jp: 'のりつぎ',
      kanji: '乗り継ぎ',
      romaji: 'noritsugi',
      meaning: '경유 / 연결 탑승 (항공·장거리)',
      emoji: '🛫',
      situation: ['공항'],
      level: 5,
      pronTip: '노리츠기(のりつぎ)는 주로 공항 환승(Transfer) 안내에 쓰입니다.',
      mnemonic: '비행기를 이어(継ぎ) 타는(乗り) 노리츠기(のりつぎ)',
      examples: [
        { jp: 'とうきょうで のりつぎが あります。', romaji: 'toukyou de noritsugi ga arimasu.', meaning: '도쿄에서 경유가 있습니다.' },
        { jp: 'のりつぎの じかんは にじかんはん あります。', romaji: 'noritsugi no jikan wa nijikan han arimasu.', meaning: '경유 대기 시간은 2시간 반 있습니다.' },
        { jp: 'のりつぎびんの にもつは さいしゅうもくてきちまで とどきます。', romaji: 'noritsugibin no nimotsu wa saishuu mokutekichi made todokimasu.', meaning: '연결편 수하물은 최종 목적지까지 도착합니다.' }
      ]
    },
    {
      id: 'n_zeikan',
      category: 'noun',
      jp: 'ぜいかん',
      kanji: '税関',
      romaji: 'zeikan',
      meaning: '세관',
      emoji: '🛃',
      situation: ['공항'],
      level: 5,
      pronTip: '제이캉(ぜいかん)으로 수하물을 찾은 뒤 마지막 관문입니다.',
      mnemonic: '세금(税) 관문(関) = 제이캉(ぜいかん)',
      examples: [
        { jp: 'ぜいかんで しんこくしょを だします。', romaji: 'zeikan de shinkokusho o dashimasu.', meaning: '세관에서 신고서를 제출합니다.' },
        { jp: 'ぜいかんの けんさは すぐに おわりました。', romaji: 'zeikan no kensa wa sugu ni owarimashita.', meaning: '세관 검사는 금방 끝났습니다.' },
        { jp: 'めんぜいひんを たくさん かった ときは ぜいかんで かくにんします。', romaji: 'menzeihin o takusan katta toki wa zeikan de kakunin shimasu.', meaning: '면세품을 많이 샀을 때는 세관에서 확인합니다.' }
      ]
    },
    {
      id: 'n_kyoutsuuten',
      category: 'noun',
      jp: 'きょうつうてん',
      kanji: '共通点',
      romaji: 'kyoutsuuten',
      meaning: '공통점',
      emoji: '🧩',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 5,
      pronTip: 'きょう와 つう 모두 장음으로 "쿄-츠-텐"으로 발음합니다.',
      mnemonic: '서로 통하는(共通) 지점(点) = 쿄-츠-텐(きょうつうてん)',
      examples: [
        { jp: 'はなして みたら きょうつうてんが たくさん ありました。', romaji: 'hanashite mitara kyoutsuuten ga takusan arimashita.', meaning: '이야기해 보니 공통점이 많이 있었습니다.' },
        { jp: 'きょうつうてんが あると すぐに うちとけられます。', romaji: 'kyoutsuuten ga aru to sugu ni uchitokeraremasu.', meaning: '공통점이 있으면 금방 허물없이 친해질 수 있습니다.' },
        { jp: 'わたしたちの きょうつうてんは りょこうが すきな ことです。', romaji: 'watashitachi no kyoutsuuten wa ryokou ga sukina koto desu.', meaning: '우리의 공통점은 여행을 좋아한다는 것입니다.' }
      ]
    },
    {
      id: 'n_seikaku',
      category: 'noun',
      jp: 'せいかく',
      kanji: '性格',
      romaji: 'seikaku',
      meaning: '성격',
      emoji: '😊',
      situation: ['새로운 만남·자기소개', '일상대화'],
      level: 5,
      pronTip: 'せい는 장음으로 "세-카쿠"로 발음합니다.',
      mnemonic: '한국어 "성격"과 한자가 같은 세-카쿠(せいかく)',
      examples: [
        { jp: 'かのじょは とても あかるい せいかくです。', romaji: 'kanojo wa totemo akarui seikaku desu.', meaning: '그녀는 매우 밝은 성격입니다.' },
        { jp: 'せいかくが あう ひとと いっしょに いると たのしいです。', romaji: 'seikaku ga au hito to issho ni iru to tanoshii desu.', meaning: '성격이 잘 맞는 사람과 함께 있으면 즐겁습니다.' },
        { jp: 'じぶんの せいかくを ひとことで せつめいするのは むずかしいです。', romaji: 'jibun no seikaku o hitokoto de setsumei suru no wa muzukashii desu.', meaning: '자신의 성격을 한마디로 설명하기는 어렵습니다.' }
      ]
    },
    {
      id: 'n_zaiko',
      category: 'noun',
      jp: 'ざいこ',
      kanji: '在庫',
      romaji: 'zaiko',
      meaning: '재고 (매장 보유 수량)',
      emoji: '📦',
      situation: ['쇼핑·편의점'],
      level: 5,
      pronTip: '자이코(ざいこ)로 매장에 원하는 사이즈나 상품이 남아 있는지 물을 때 핵심 단어입니다.',
      mnemonic: '창고(庫)에 남아 있는(在) 물건 = 자이코(ざいこ)',
      examples: [
        { jp: 'この サイズの ざいこは ありますか。', romaji: 'kono saizu no zaiko wa arimasu ka.', meaning: '이 사이즈 재고가 있나요?' },
        { jp: 'もうしわけありませんが、ただいま ざいこぎれです。', romaji: 'moushiwake arimasen ga, tadaima zaikogire desu.', meaning: '죄송합니다만, 지금 재고가 다 떨어졌습니다.' },
        { jp: 'ほかの てんぽの ざいこも しらべて いただけますか。', romaji: 'hoka no tenpo no zaiko mo shirabete itadakemasu ka.', meaning: '다른 지점의 재고도 조회해 주실 수 있나요?' }
      ]
    }
  ];

  global.NOUN_SITUATIONS = NOUN_SITUATIONS;
  global.NOUN_LEVELS = NOUN_LEVELS;
  global.NOUN_DATA = NOUN_DATA;
})(window);
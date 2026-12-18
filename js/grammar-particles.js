// 기초 + 심화 필수 조사 데이터 (총 32개)
// 기존 12개 + 같은 조사의 다른 뜻 & 추가 핵심 조사 20개
// 연동: js/grammar-data.js -> js/grammar.js
window.GRAMMAR_PARTICLES = [
  // ==================== 1. 기초 필수 조사 (기존 12개) ====================
  {
    id: 'g_pt_wa',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj'],
    title: 'は (~은 / ~는) — 주제',
    formula: '명사 + は',
    summary: '문장의 주제("무엇에 대해 말하는가")를 나타냅니다. 조사로 쓰일 때는 "하"가 아니라 "와(wa)"로 읽습니다.',
    compare: [
      { label: '읽는 법', desc: '단어 속에서는 "하", 조사로 쓸 때는 "와(wa)"' },
      { label: '쓰임', desc: '자기소개, 대조, 이미 알고 있는 대상을 말할 때' }
    ],
    tip: '한국어의 "~은/는"과 거의 비슷하게 생각하면 가장 쉽습니다.',
    examples: [
      { jp: 'わたしは かんこくじんです。', romaji: 'watashi wa kankokujin desu.', meaning: '저는 한국인입니다.' },
      { jp: 'きょうは あついです。', romaji: 'kyou wa atsui desu.', meaning: '오늘은 덥습니다.' },
      { jp: 'これは わたしの ほんです。', romaji: 'kore wa watashi no hon desu.', meaning: '이것은 제 책입니다.' }
    ]
  },
  {
    id: 'g_pt_ga',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'が (~이 / ~가) — 주어·대상',
    formula: '명사 + が  |  명사 + が あります/います/すきです',
    summary: '동작이나 상태의 주체를 나타내며, 특히 "있다/없다", "좋아하다/잘하다" 같은 표현의 대상 앞에 꼭 쓰입니다.',
    compare: [
      { label: 'は vs が (기본)', desc: 'は는 문장의 화제(~은/는), が는 새 정보나 특정 대상을 콕 집을 때(~이/가)' },
      { label: '자주 붙는 말', desc: 'あります(있다), います(있다), すき(좋아함), じょうず(잘함), わかります(알다)' }
    ],
    tip: '한국어로는 "~을/를 좋아하다"지만 일본어로는 "〜が すきです"처럼 が를 씁니다.',
    examples: [
      { jp: 'へやに ねこが います。', romaji: 'heya ni neko ga imasu.', meaning: '방에 고양이가 있습니다.' },
      { jp: 'わたしは コーヒーが すきです。', romaji: 'watashi wa koohii ga suki desu.', meaning: '저는 커피를 좋아합니다.' },
      { jp: 'あめが ふって います。', romaji: 'ame ga futte imasu.', meaning: '비가 내리고 있습니다.' }
    ]
  },
  {
    id: 'g_pt_o',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'を (~을 / ~를) — 목적어',
    formula: '명사 + を + 동사',
    summary: '행동의 대상(목적어)을 나타냅니다. 현대 일본어에서는 "오(o)"로 발음하며, 주로 동사와 함께 쓰입니다.',
    compare: [
      { label: '읽는 법', desc: '히라가나 を는 조사 전용이며 "오(o)"로 읽습니다.' },
      { label: '쓰임', desc: '먹다, 마시다, 보다, 사다, 읽다 같은 타동사의 대상 앞' }
    ],
    tip: '키보드로 입력할 때는 "wo"를 쳐야 を가 나옵니다.',
    examples: [
      { jp: 'パンを たべます。', romaji: 'pan o tabemasu.', meaning: '빵을 먹습니다.' },
      { jp: 'みずを のみます。', romaji: 'mizu o nomimasu.', meaning: '물을 마십니다.' },
      { jp: 'えいがを みます。', romaji: 'eiga o mimasu.', meaning: '영화를 봅니다.' }
    ]
  },
  {
    id: 'g_pt_no',
    category: 'grammar',
    group: 'particle',
    related: ['noun'],
    title: 'の (~의) — 소유·연결',
    formula: '명사 + の + 명사',
    summary: '명사와 명사를 이어주며 소유("누구의"), 소속("어디의"), 종류·내용 등을 나타냅니다.',
    compare: [
      { label: '소유', desc: 'わたしの ほん (제 책)' },
      { label: '소속', desc: 'にほんの がっこう (일본의 학교)' }
    ],
    tip: '한국어에서는 "~의"를 자주 생략하지만, 일본어에서는 명사끼리 이을 때 の를 꼭 넣는 경우가 많습니다.',
    examples: [
      { jp: 'これは わたしの かばんです。', romaji: 'kore wa watashi no kaban desu.', meaning: '이것은 제 가방입니다.' },
      { jp: 'にほんごの べんきょうを します。', romaji: 'nihongo no benkyou o shimasu.', meaning: '일본어 공부를 합니다.' },
      { jp: 'ともだちの いえへ いきます。', romaji: 'tomodachi no ie e ikimasu.', meaning: '친구 집에 갑니다.' }
    ]
  },
  {
    id: 'g_pt_mo',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'も (~도) — 포함·추가',
    formula: '명사 + も',
    summary: '"~도", "~역시"라는 뜻으로 앞의 내용에 같은 상황을 덧붙일 때 씁니다. は, が, を 자리에 대신 들어갑니다.',
    compare: [
      { label: '바꿔 쓰기', desc: 'は → も, が → も, を → も (겹쳐 쓰지 않음)' },
      { label: '같이 쓰기', desc: 'に → にも, で → でも, へ → へも (뒤에 붙임)' }
    ],
    tip: '"わたしも(~저도)"는 회화에서 가장 많이 쓰이는 표현 중 하나입니다.',
    examples: [
      { jp: 'わたしも がくせいです。', romaji: 'watashi mo gakusei desu.', meaning: '저도 학생입니다.' },
      { jp: 'りんごも 買います。', romaji: 'ringo mo kaimasu.', meaning: '사과도 삽니다.' },
      { jp: 'あしたも やすみです。', romaji: 'ashita mo yasumi desu.', meaning: '내일도 휴일입니다.' }
    ]
  },
  {
    id: 'g_pt_ni',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'に (~에) — 시간·존재·도착점',
    formula: '시간 + に  |  존재 장소 + に  |  도착 장소 + に',
    summary: '특정한 시간(몇 시, 몇 월, 요일), 무언가가 있는 장소(あります/います), 이동의 도착점, 행동의 대상을 나타냅니다.',
    compare: [
      { label: '시간', desc: '7じに (7시에), げつようびに (월요일에) — 오늘·내일·매일은 に 생략' },
      { label: '장소', desc: '있는 곳(に あります/います)과 도착하는 곳(えきに つきます)' }
    ],
    tip: '오늘(きょう), 내일(あした), 어제(きのう), 매일(まいにち) 뒤에는 に를 붙이지 않습니다.',
    examples: [
      { jp: 'しちじに おきます。', romaji: 'shichiji ni okimasu.', meaning: '7시에 일어납니다.' },
      { jp: 'つくえの うえに ほんが あります。', romaji: 'tsukue no ue ni hon ga arimasu.', meaning: '책상 위에 책이 있습니다.' },
      { jp: 'ともだちに あいます。', romaji: 'tomodachi ni aimasu.', meaning: '친구를 만납니다.' }
    ]
  },
  {
    id: 'g_pt_de',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'で (~에서 / ~(으)로) — 동작 장소·수단',
    formula: '장소 + で + 동작동사  |  수단·도구 + で',
    summary: '실제로 어떤 행동이 일어나는 장소(~에서)와 교통수단·도구·언어(~로)를 나타냅니다.',
    compare: [
      { label: '장소 (~에서)', desc: '카페에서 마시다, 학교에서 공부하다' },
      { label: '수단 (~로)', desc: '전철로 가다, 젓가락으로 먹다, 일본어로 말하다' }
    ],
    tip: 'に는 정적인 위치·도착, で는 실제로 움직이고 활동하는 장소라고 기억하면 헷갈리지 않습니다.',
    examples: [
      { jp: 'カフェで コーヒーを のみます。', romaji: 'kafe de koohii o nomimasu.', meaning: '카페에서 커피를 마십니다.' },
      { jp: 'でんしゃで かいしゃへ いきます。', romaji: 'densha de kaisha e ikimasu.', meaning: '전철로 회사에 갑니다.' },
      { jp: 'はしで ごはんを たべます。', romaji: 'hashi de gohan o tabemasu.', meaning: '젓가락으로 밥을 먹습니다.' }
    ]
  },
  {
    id: 'g_pt_e',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'へ (~로 / ~에) — 이동 방향',
    formula: '장소 + へ + いきます / きます / かえります',
    summary: '가다(行く), 오다(来る), 돌아가다(帰る) 같은 이동 동사와 함께 방향을 나타냅니다. 조사로 쓸 때는 "에(e)"로 읽습니다.',
    compare: [
      { label: '읽는 법', desc: '단어 속에서는 "헤", 조사로 쓸 때는 "에(e)"' },
      { label: 'に vs へ', desc: '도착 결과에 초점은 に, 향하는 방향에 초점은 へ (일상에서는 둘 다 자주 씀)' }
    ],
    tip: '이동하는 방향을 말할 때 に와 へ는 대부분 바꿔 써도 자연스럽습니다.',
    examples: [
      { jp: 'にほんへ いきます。', romaji: 'nihon e ikimasu.', meaning: '일본에(일본으로) 갑니다.' },
      { jp: 'いえへ かえります。', romaji: 'ie e kaerimasu.', meaning: '집으로 돌아갑니다.' },
      { jp: 'がっこうへ きます。', romaji: 'gakkou e kimasu.', meaning: '학교에 옵니다.' }
    ]
  },
  {
    id: 'g_pt_to',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'と (~와/과 / ~하고) — 나열·동반',
    formula: '명사 + と + 명사  |  사람 + と + 동사',
    summary: '두 개 이상의 명사를 빠짐없이 이어 말할 때(~와/과), 또는 어떤 행동을 같이 하는 사람(~와 함께)을 나타냅니다.',
    compare: [
      { label: '명사 나열', desc: 'りんごと バナナ (사과와 바나나 — 언급한 것 전부)' },
      { label: '함께 하기', desc: 'ともだちと いきました (친구와 함께 갔습니다)' }
    ],
    tip: '나열하는 물건 뒤에 いっしょに(함께)를 붙이면 "함께"라는 뜻이 더 분명해집니다.',
    examples: [
      { jp: 'パンと たまごを たべます。', romaji: 'pan to tamago o tabemasu.', meaning: '빵과 달걀을 먹습니다.' },
      { jp: 'ともだちと えいがを みます。', romaji: 'tomodachi to eiga o mimasu.', meaning: '친구와 영화를 봅니다.' },
      { jp: 'かぞくと りょこうに いきます。', romaji: 'kazoku to ryokou ni ikimasu.', meaning: '가족과 여행을 갑니다.' }
    ]
  },
  {
    id: 'g_pt_ya',
    category: 'grammar',
    group: 'particle',
    related: ['noun'],
    title: 'や (~이나 / ~랑 … 등) — 예시 나열',
    formula: '명사 + や + 명사 (など)',
    summary: '여러 가지 중 일부만 예로 들어 나열할 때 씁니다. "이것 말고도 다른 게 더 있다"는 뉘앙스입니다.',
    compare: [
      { label: 'と vs や', desc: 'と는 있는 그대로 전부 나열, や는 대표 예시 몇 개만 들 때' },
      { label: '짝꿍 표현', desc: '뒤에 など(등)를 붙여서 "~や ~など"로 자주 씁니다.' }
    ],
    tip: '가게에 있는 물건이나 취미 몇 가지를 가볍게 말할 때 아주 자연스럽습니다.',
    examples: [
      { jp: 'かばんの なかに ほんや ペンが あります。', romaji: 'kaban no naka ni hon ya pen ga arimasu.', meaning: '가방 안에 책이나 펜 등이 있습니다.' },
      { jp: 'りんごや みかんを かいました。', romaji: 'ringo ya mikan o kaimashita.', meaning: '사과나 귤 같은 것을 샀습니다.' },
      { jp: 'すしや ラーメンなどが すきです。', romaji: 'sushi ya raamen nado ga suki desu.', meaning: '초밥이나 라멘 등을 좋아합니다.' }
    ]
  },
  {
    id: 'g_pt_kara_made',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'から / まで (~부터 / ~까지)',
    formula: '시작 + から  |  끝 + まで',
    summary: '시간이나 장소의 시작점(から)과 끝점(まで)을 나타냅니다. 둘이 세트로 아주 자주 쓰입니다.',
    compare: [
      { label: '시간 범위', desc: '9じから 5じまで (9시부터 5시까지)' },
      { label: '장소 범위', desc: 'ソウルから とうきょうまで (서울에서 도쿄까지)' }
    ],
    tip: 'から만 쓰거나 まで만 따로 써도 됩니다 (예: あしたから = 내일부터).',
    examples: [
      { jp: 'くじから ごじまで はたらきます。', romaji: 'kuji kara goji made hatarakimasu.', meaning: '9시부터 5시까지 일합니다.' },
      { jp: 'いえから えきまで あるきます。', romaji: 'ie kara eki made arukimasu.', meaning: '집에서 역까지 걸어갑니다.' },
      { jp: 'ひるやすみは じゅうにじからです。', romaji: 'hiruyasumi wa juuniji kara desu.', meaning: '점심시간은 12시부터입니다.' }
    ]
  },
  {
    id: 'g_pt_ne_yo',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'ね / よ (~네요 / ~예요!) — 종조사',
    formula: '문장 끝 + ね / よ',
    summary: '문장 맨 끝에 붙여 말하는 사람의 느낌을 더합니다. ね는 공감·확인, よ는 새로운 정보를 알려주거나 강조할 때 씁니다.',
    compare: [
      { label: 'ね (공감·확인)', desc: '"그렇죠?", "~네요"처럼 상대의 동의를 구하거나 맞장구칠 때' },
      { label: 'よ (전달·강조)', desc: '상대가 모를 만한 정보를 알려주거나 자기 생각을 살짝 강조할 때' }
    ],
    tip: '둘을 합친 よね(~죠? / ~이지요?)도 일상 회화에서 아주 자주 쓰입니다.',
    examples: [
      { jp: 'きょうは さむいですね。', romaji: 'kyou wa samui desu ne.', meaning: '오늘은 춥네요.' },
      { jp: 'この ケーキは おいしいですよ。', romaji: 'kono keeki wa oishii desu yo.', meaning: '이 케이크 정말 맛있어요!' },
      { jp: 'あしたは やすみですね。', romaji: 'ashita wa yasumi desu ne.', meaning: '내일은 휴일이죠.' }
    ]
  },

  // ==================== 2. 같은 조사의 다른 뜻 (심화 용법 9개) ====================
  {
    id: 'g_pt_ni_purpose',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'に (~하러) — 이동의 목적',
    formula: '동사 ます형(어간) + に + いきます / きます / かえります',
    summary: '장소나 시간의 に와 달리, 동사 뒤에 붙어 "무엇을 하러 가다/오다"라는 이동의 목적을 나타냅니다.',
    compare: [
      { label: '동사 연결', desc: 'たべます → たべに いきます (먹으러 갑니다)' },
      { label: '명사 연결', desc: 'かいものに いきます (쇼핑하러 갑니다)' }
    ],
    tip: '"〜しに いきます(하러 갑니다)"처럼 동작성 명사(べんきょう, さんぽ 등)에도 바로 に를 붙일 수 있습니다.',
    examples: [
      { jp: 'ひるごはんを たべに いきます。', romaji: 'hirugohan o tabe ni ikimasu.', meaning: '점심밥을 먹으러 갑니다.' },
      { jp: 'にほんへ りょこうに きました。', romaji: 'nihon e ryokou ni kimashita.', meaning: '일본에 여행하러 왔습니다.' },
      { jp: 'ともだちと えいがを みに いきます。', romaji: 'tomodachi to eiga o mi ni ikimasu.', meaning: '친구와 영화를 보러 갑니다.' }
    ]
  },
  {
    id: 'g_pt_ni_rate_change',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'に (~당 / ~로) — 비율·변화 결과',
    formula: '기간 + に + 횟수  |  명사/な형용사 + に なります',
    summary: '시간당 횟수(일주일에 두 번)를 말하거나, 어떤 상태나 직업으로 바뀌었다(변화 결과)는 뜻을 나타냅니다.',
    compare: [
      { label: '비율·빈도', desc: 'いっしゅうかんに いっかい (일주일에 한 번)' },
      { label: '변화 결과', desc: 'いしゃに なります (의사가 됩니다), しずかに なります (조용해집니다)' }
    ],
    tip: 'い형용사가 변할 때는 に 대신 く를 씁니다 (예: あつく なります = 더워집니다).',
    examples: [
      { jp: 'いっしゅうかんに にかい ジムへ いきます。', romaji: 'isshuukan ni nikai jimu e ikimasu.', meaning: '일주일에 두 번 헬스장에 갑니다.' },
      { jp: 'しょうらい いしゃに なりたいです。', romaji: 'shourai isha ni naritai desu.', meaning: '장래에 의사가 되고 싶습니다.' },
      { jp: 'へやが きれいに なりました。', romaji: 'heya ga kirei ni narimashita.', meaning: '방이 깨끗해졌습니다.' }
    ]
  },
  {
    id: 'g_pt_de_cause',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'で (~때문에 / ~로) — 원인·이유',
    formula: '명사(사건·증상·날씨 등) + で',
    summary: '장소나 수단 외에, 비·태풍·감기·사고 같은 원인으로 어떤 결과가 생겼을 때 씁니다.',
    compare: [
      { label: '수단 vs 원인', desc: 'でんしゃで いく(수단) / かぜで やすむ(원인)' },
      { label: '쓰는 상황', desc: '주로 뒤에 자연스러운 결과나 안 좋은 일이 올 때 자주 쓰임' }
    ],
    tip: '한국어로 "~로" 또는 "~때문에"로 자연스럽게 해석됩니다.',
    examples: [
      { jp: 'かぜで がっこうを やすみました。', romaji: 'kaze de gakkou o yasumimashita.', meaning: '감기 때문에 학교를 쉬었습니다.' },
      { jp: 'たいふうで ひこうきが おくれました。', romaji: 'taifuu de hikouki ga okuremashita.', meaning: '태풍 때문에 비행기가 연착되었습니다.' },
      { jp: 'しごとで とうきょうへ いきます。', romaji: 'shigoto de toukyou e ikimasu.', meaning: '일 때문에 도쿄에 갑니다.' }
    ]
  },
  {
    id: 'g_pt_de_limit',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'で (~만에 / ~로) — 시간·금액·인원 범위',
    formula: '시간/금액/인원 + で',
    summary: '어떤 일을 끝내는 데 걸리는 시간, 총금액, 함께하는 인원수·범위의 한계를 나타냅니다.',
    compare: [
      { label: '시간 (~만에/만에)', desc: '10ぷんで おわります (10분 만에 끝납니다)' },
      { label: '금액·인원', desc: 'ぜんぶで 1000えんです (전부 합쳐 1000엔입니다), ひとりで いきます (혼자 갑니다)' }
    ],
    tip: '가게 계산할 때 "ぜんぶで いくらですか(전부 얼마예요?)"는 필수 표현입니다.',
    examples: [
      { jp: 'ぜんぶで にせんえんです。', romaji: 'zenbu de nisenen desu.', meaning: '전부 합쳐서 2,000엔입니다.' },
      { jp: 'えきまで あるいて じゅっぷんで つきます。', romaji: 'eki made aruite juppun de tsukimasu.', meaning: '역까지 걸어서 10분이면 도착합니다.' },
      { jp: 'ひとりでも だいじょうぶです。', romaji: 'hitori demo daijoubu desu.', meaning: '혼자라도 괜찮습니다.' }
    ]
  },
  {
    id: 'g_pt_o_space',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'を (~을/를 지나서·에서) — 통과·이탈 장소',
    formula: '장소 + を + 이동동사(あるく, わたる, でる, おりる 등)',
    summary: '목적어 외에, 길·공원·하늘처럼 거쳐 지나가는 공간이나 집·전철처럼 빠져나오는 출발점을 나타냅니다.',
    compare: [
      { label: '통과 장소', desc: 'こうえんを さんぽします (공원을 산책합니다), はしを わたります (다리를 건넙니다)' },
      { label: '이탈 장소', desc: 'いえを でます (집을 나옵니다), でんしゃを おります (전철에서 내립니다)' }
    ],
    tip: '한국어에서는 "전철에서 내리다"처럼 "에서"를 쓰지만 일본어에서는 で가 아니라 を를 씁니다.',
    examples: [
      { jp: 'つぎの えきで でんしゃを おります。', romaji: 'tsugi no eki de densha o orimasu.', meaning: '다음 역에서 전철에서 내립니다.' },
      { jp: 'まいあさ こうえんを さんぽします。', romaji: 'maiasa kouen o sanpo shimasu.', meaning: '매일 아침 공원을 산책합니다.' },
      { jp: 'しちじに いえを でます。', romaji: 'shichiji ni ie o demasu.', meaning: '7시에 집을 나섭니다.' }
    ]
  },
  {
    id: 'g_pt_no_pronoun',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'の (~것) — 명사 대용·명사화',
    formula: '형용사/동사 보통형 + の  |  명사 + の',
    summary: '앞에 나온 명사를 반복하지 않고 "것"으로 대신하거나, 동사·형용사를 명사처럼 묶어 주어/목적어로 만듭니다.',
    compare: [
      { label: '명사 대신', desc: 'あかい のが すきです (빨간 것이 좋습니다)' },
      { label: '동사 명사화', desc: 'およぐ のが じょうずです (수영하는 것을 잘합니다)' }
    ],
    tip: '회화에서 물건을 가리키며 "もっと おおきい の(더 큰 거)"처럼 아주 많이 쓰입니다.',
    examples: [
      { jp: 'この くろい のを ください。', romaji: 'kono kuroi no o kudasai.', meaning: '이 검은색 거(것) 주세요.' },
      { jp: 'りょうりを つくる のが すきです。', romaji: 'ryouri o tsukuru no ga suki desu.', meaning: '요리를 만드는 것을 좋아합니다.' },
      { jp: 'わすれる のが はやいです。', romaji: 'wasureru no ga hayai desu.', meaning: '잊어버리는 게 빠릅니다.' }
    ]
  },
  {
    id: 'g_pt_ga_but',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'が (~지만 / ~는데) — 역접·배경 연결',
    formula: '문장1 + が、문장2',
    summary: '주격 조사 が와 달리, 두 문장을 이어주며 "그렇지만(~지만)"이라는 대조나 자연스럽게 다음 말을 꺼내는 배경(~는데)을 만듭니다.',
    compare: [
      { label: '역접 (~지만)', desc: 'おいしいですが、たかいです (맛있지만 비쌉니다)' },
      { label: '말 꺼내기 (~는데)', desc: 'すみませんが… (죄송한데요…)' }
    ],
    tip: '부드럽게 부탁하거나 말을 시작할 때 문장 끝에 が를 붙이는 습관이 아주 자연스럽습니다.',
    examples: [
      { jp: 'この みせは やすいですが、おいしいです。', romaji: 'kono mise wa yasui desu ga, oishii desu.', meaning: '이 가게는 싸지만 맛있습니다.' },
      { jp: 'にほんごは むずかしいですが、おもしろいです。', romaji: 'nihongo wa muzukashii desu ga, omoshiroi desu.', meaning: '일본어는 어렵지만 재미있습니다.' },
      { jp: 'すみませんが、えきは どこですか。', romaji: 'sumimasen ga, eki wa doko desu ka.', meaning: '죄송한데요, 역이 어디인가요?' }
    ]
  },
  {
    id: 'g_pt_to_quote',
    category: 'grammar',
    group: 'particle',
    related: ['verb', 'noun'],
    title: 'と (~라고) — 인용·생각',
    formula: '내용(보통형) + と いいます / おもいます / かいて あります',
    summary: '누가 말한 내용, 자기의 생각, 적혀 있는 문구 등을 그대로 옮겨 전달할 때 씁니다.',
    compare: [
      { label: '말하기', desc: '〜と いいます (~라고 말합니다)' },
      { label: '생각하기', desc: '〜と おもいます (~라고 생각합니다)' }
    ],
    tip: '한국어 "~라고/다고 생각하다"의 "라고/다고" 자리에 と가 들어간다고 보면 됩니다.',
    examples: [
      { jp: 'あしたは あめが ふると おもいます。', romaji: 'ashita wa ame ga furu to omoimasu.', meaning: '내일은 비가 올 거라고 생각합니다.' },
      { jp: 'にほんごで「ありがとう」と いいます。', romaji: 'nihongo de "arigatou" to iimasu.', meaning: '일본어로 "아리가토"라고 합니다.' },
      { jp: 'ここに「いりぐち」と かいて あります。', romaji: 'koko ni "iriguchi" to kaite arimasu.', meaning: '여기에 "입구"라고 적혀 있습니다.' }
    ]
  },
  {
    id: 'g_pt_to_cond',
    category: 'grammar',
    group: 'particle',
    related: ['verb', 'i_adj'],
    title: 'と (~하면 바로) — 조건·자동 결과',
    formula: '동사 사전형 / ない형 + と、결과',
    summary: '앞의 행동을 하면 어김없이 뒤의 결과가 자연스럽게 이어질 때(길 안내, 기계 조작, 습관) 씁니다.',
    compare: [
      { label: '자연·기계 결과', desc: '버튼을 누르면 물이 나온다, 봄이 오면 따뜻해진다' },
      { label: '주의점', desc: '뒷문장에 명령(~하세요)이나 의지(~하자) 표현은 보통 쓰지 않음' }
    ],
    tip: '일본 여행에서 길 안내를 들을 때 "まっすぐ いくと(쭉 가면)..." 형태로 정말 자주 듣게 됩니다.',
    examples: [
      { jp: 'この ボタンを おすと、おつりが でます。', romaji: 'kono botan o osu to, otsuri ga demasu.', meaning: '이 버튼을 누르면 거스름돈이 나옵니다.' },
      { jp: 'みぎに まがると、えきが あります。', romaji: 'migi ni magaru to, eki ga arimasu.', meaning: '오른쪽으로 돌면 역이 있습니다.' },
      { jp: 'はるに なると、さくらが さきます。', romaji: 'haru ni naru to, sakura ga sakimasu.', meaning: '봄이 되면 벚꽃이 핍니다.' }
    ]
  },

  // ==================== 3. 단계를 높인 추가 필수 조사 (11개) ====================
  {
    id: 'g_pt_ka_or',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'か (~이나 / ~또는) — 선택·불확실',
    formula: '명사 + か + 명사  |  의문사 + か',
    summary: '문장 끝 의문형(~입니까?) 말고도, 둘 중 하나를 고를 때(~또는)나 의문사 뒤에 붙어 "무언가/누군가"를 만듭니다.',
    compare: [
      { label: '선택', desc: 'コーヒーか おちゃ (커피나 차)' },
      { label: '의문사 + か', desc: 'だれか(누군가), なにか(무언가), いつか(언젠가)' }
    ],
    tip: '의문사 + か는 질문이 아니라 "어떤 하나"를 가리키는 편리한 단어처럼 외우면 쉽습니다.',
    examples: [
      { jp: 'コーヒーか こうちゃを ください。', romaji: 'koohii ka koucha o kudasai.', meaning: '커피나 홍차를 주세요.' },
      { jp: 'なにか のみたい ものが ありますか。', romaji: 'nanika nomitai mono ga arimasu ka.', meaning: '무언가 마시고 싶은 것이 있나요?' },
      { jp: 'いつか にほんへ いきたいです。', romaji: 'itsuka nihon e ikitai desu.', meaning: '언젠가 일본에 가고 싶습니다.' }
    ]
  },
  {
    id: 'g_pt_yori',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj'],
    title: 'より (~보다) — 비교 기준',
    formula: 'Aは Bより + 형용사  |  Bより Aの ほうが ~',
    summary: '두 가지를 비교할 때 기준이 되는 대상(~보다) 뒤에 붙입니다.',
    compare: [
      { label: '기본형', desc: 'きのうより あついです (어제보다 덥습니다)' },
      { label: '더 강조하기', desc: 'バスより でんしゃの ほうが はやいです (버스보다 전철 쪽이 빠릅니다)' }
    ],
    tip: '"〜の ほうが(~쪽이)"와 세트로 쓰면 가장 자연스러운 비교 문장이 됩니다.',
    examples: [
      { jp: 'きょうは きのうより すずしいです。', romaji: 'kyou wa kinou yori suzushii desu.', meaning: '오늘은 어제보다 시원합니다.' },
      { jp: 'バスより でんしゃの ほうが はやいです。', romaji: 'basu yori densha no hou ga hayai desu.', meaning: '버스보다 전철이 더 빠릅니다.' },
      { jp: 'おもったより やすかったです。', romaji: 'omotta yori yasukatta desu.', meaning: '생각보다 저렴했습니다.' }
    ]
  },
  {
    id: 'g_pt_hodo',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'ほど (~만큼 / ~정도) — 정도·비교',
    formula: '명사/동사 + ほど  |  Aは Bほど + 부정형',
    summary: '어느 정도인지를 나타내거나, 부정형과 함께 "B만큼은 ~하지 않다"라고 비교할 때 씁니다.',
    compare: [
      { label: '정도 (~만큼)', desc: 'なく ほど うれしい (울 만큼 기쁘다)' },
      { label: '비교 + 부정', desc: 'きょうは きのうほど さむくないです (오늘은 어제만큼 춥지 않습니다)' }
    ],
    tip: '긍정 문장에서는 주로 비유나 강조, 부정 문장에서는 "~만큼 ~아니다"로 쓰입니다.',
    examples: [
      { jp: 'きょうは きのうほど さむくないです。', romaji: 'kyou wa kinou hodo samukunai desu.', meaning: '오늘은 어제만큼 춥지 않습니다.' },
      { jp: 'ことしは 去年に くらべて たいふうが 多い。', romaji: 'kotoshi wa kyonen ni kurabete taifuu ga ooi.', meaning: '올해는 작년에 비해 태풍이 많습니다.' },
      { jp: 'いそがしくて ねる じかんも ない ほどです。', romaji: 'isogashikute neru jikan mo nai hodo desu.', meaning: '바빠서 잘 시간도 없을 정도입니다.' }
    ]
  },
  {
    id: 'g_pt_dake',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'だけ (~만 / ~뿐) — 한정 (긍정·부정)',
    formula: '명사 + だけ  |  동사 보통형 + だけ',
    summary: '다른 것은 제외하고 그것만 해당한다는 한정의 뜻입니다. 긍정문·부정문 모두 쓸 수 있으며 중립적인 느낌입니다.',
    compare: [
      { label: 'だけ vs しか', desc: 'だけ는 긍정문과 쓰고 사실만 말함, しか는 부정문과 쓰며 "고작 ~밖에" 느낌' },
      { label: '명사 수식', desc: 'みる だけです (보기만 합니다)' }
    ],
    tip: '쇼핑할 때 "みる だけです(구경만 하는 거예요)"라고 하면 아주 유용합니다.',
    examples: [
      { jp: 'みずだけ のみました。', romaji: 'mizu dake nomimashita.', meaning: '물만 마셨습니다.' },
      { jp: 'いちじかんだけ やすみます。', romaji: 'ichijikan dake yasumimasu.', meaning: '한 시간만 쉽니다.' },
      { jp: 'ちょっと みる だけです。', romaji: 'chotto miru dake desu.', meaning: '잠깐 보기만 할게요.' }
    ]
  },
  {
    id: 'g_pt_shika',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'しか (~밖에 … 않다) — 한정 (부정 필수)',
    formula: '명사 + しか + 부정형(〜ません / 〜ない)',
    summary: '항상 뒤에 부정 표현이 따라오며, 기대보다 적다는 아쉬움이나 강조의 뉘앙스로 "~밖에 없다/않다"를 뜻합니다.',
    compare: [
      { label: '만들기', desc: '500えんしか ありません (500엔밖에 없습니다)' },
      { label: '주의점', desc: 'しか 뒤에는 긍정형(あります)이 올 수 없음' }
    ],
    tip: '"〜しかない(어쩔 수 없이 ~할 수밖에 없다)" 형태로도 자주 쓰입니다.',
    examples: [
      { jp: 'おかねが せんえんしか ありません。', romaji: 'okane ga senen shika arimasen.', meaning: '돈이 1,000엔밖에 없습니다.' },
      { jp: 'まだ ひらがなしか よめません。', romaji: 'mada hiragana shika yomemasen.', meaning: '아직 히라가나밖에 못 읽습니다.' },
      { jp: 'あと ごふんしか ありません。', romaji: 'ato gofun shika arimasen.', meaning: '이제 5분밖에 안 남았습니다.' }
    ]
  },
  {
    id: 'g_pt_bakari',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'verb'],
    title: 'ばかり (~만 / ~기만) — 편중·반복',
    formula: '명사 + ばかり  |  동사 て형 + ばかり いる',
    summary: '다른 건 안 하고 같은 것만 계속 반복하거나 한쪽으로 치우쳐 있을 때 씁니다. 살짝 불만이나 놀람이 담기는 경우가 많습니다.',
    compare: [
      { label: '명사 뒤', desc: 'あまい ものばかり たべます (단 것만 먹습니다)' },
      { label: '동사 뒤', desc: 'ねて ばかり います (잠만 자고 있습니다)' }
    ],
    tip: '동사 た형 뒤에 붙으면 "방금 ~했다"는 다른 뜻(たばかり)이 됩니다.',
    examples: [
      { jp: 'まいにち あめばかり ふっています。', romaji: 'mainichi ame bakari futte imasu.', meaning: '매일 비만 내리고 있습니다.' },
      { jp: 'スマホを みて ばかり いないで ください。', romaji: 'sumaho o mite bakari inaide kudasai.', meaning: '스마트폰만 보고 있지 마세요.' },
      { jp: 'あまい ものばかり たべると よくないです。', romaji: 'amai mono bakari taberu to yokunai desu.', meaning: '단 것만 먹으면 좋지 않습니다.' }
    ]
  },
  {
    id: 'g_pt_demo',
    category: 'grammar',
    group: 'particle',
    related: ['noun'],
    title: 'でも (~라도 / ~이나) — 예시 제안·양보',
    formula: '명사 + でも',
    summary: '가볍게 예시를 들어 제안할 때("커피라도 마실래요?")나 "그것마저도/이더라도"라는 양보를 나타냅니다.',
    compare: [
      { label: '제안·예시', desc: 'コーヒーでも のみませんか (커피라도 한잔 안 하실래요?)' },
      { label: '양보 (~라도)', desc: 'こどもでも わかります (아이라도 압니다)' }
    ],
    tip: '相手에게 부담을 주지 않고 부드럽게 권할 때 でも가 최고의 표현입니다.',
    examples: [
      { jp: 'コーヒーでも のみませんか。', romaji: 'koohii demo nomimasen ka.', meaning: '커피라도 마시지 않을래요?' },
      { jp: 'これは こどもでも できます。', romaji: 'kore wa kodomo demo dekimasu.', meaning: '이것은 아이라도 할 수 있습니다.' },
      { jp: 'いつでも れんらくして ください。', romaji: 'itsudemo renraku shite kudasai.', meaning: '언제라도 연락해 주세요.' }
    ]
  },
  {
    id: 'g_pt_kara_reason',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'から (~니까 / ~기 때문에) — 이유·근거',
    formula: '문장(정중형/보통형) + から、결과',
    summary: '시작점(~부터)의 から가 문장 뒤에 붙으면 "그러니까/왜냐하면"이라는 이유·근거가 됩니다.',
    compare: [
      { label: 'から vs ので', desc: 'から는 내 생각·판단·권유와 잘 어울림, ので는 객관적이고 정중한 이유' },
      { label: '말투', desc: 'あついから まどを あけましょう (더우니까 창문을 엽시다)' }
    ],
    tip: '뒤에 부탁(~하세요), 제안(~합시다)을 말할 때는 ので보다 から가 더 자연스럽습니다.',
    examples: [
      { jp: 'あついから、エアコンを つけましょう。', romaji: 'atsui kara, eakon o tsukemashou.', meaning: '더우니까 에어컨을 켭시다.' },
      { jp: 'じかんが ありませんから、いそぎましょう。', romaji: 'jikan ga arimasen kara, isogimashou.', meaning: '시간이 없으니까 서두릅시다.' },
      { jp: 'あめが ふるから、かさを もって いきます。', romaji: 'ame ga furu kara, kasa o motte ikimasu.', meaning: '비가 오니까 우산을 가져갑니다.' }
    ]
  },
  {
    id: 'g_pt_node',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'ので (~이므로 / ~해서) — 객관적 이유',
    formula: '동사/い형용사 보통형 + ので  |  명사/な형용사 + なので',
    summary: 'から보다 부드럽고 객관적으로 이유나 사정을 설명할 때 씁니다. 명사·な형용사 뒤에는 꼭 な가 붙어 なので가 됩니다.',
    compare: [
      { label: '접속 주의', desc: 'あめ(명사) → あめなので / しずか(な형용사) → しずかなので' },
      { label: '뉘앙스', desc: '사과하거나 정중하게 양해를 구할 때 ので가 훨씬 부드러움' }
    ],
    tip: '결석·지각 이유를 말할 때 "かぜなので やすみます"처럼 쓰면 예의 바르게 들립니다.',
    examples: [
      { jp: 'あしたは しけんなので、はやく ねます。', romaji: 'ashita wa shiken nanode, hayaku nemasu.', meaning: '내일은 시험이라서 일찍 잡니다.' },
      { jp: 'こんで いるので、つぎの でんしゃに のります。', romaji: 'konde iru node, tsugi no densha ni norimasu.', meaning: '붐비기 때문에 다음 전철을 탑니다.' },
      { jp: 'あめが ふって いるので、タクシーで かえります。', romaji: 'ame ga futte iru node, takushii de kaerimasu.', meaning: '비가 내리고 있어서 택시로 돌아갑니다.' }
    ]
  },
  {
    id: 'g_pt_noni',
    category: 'grammar',
    group: 'particle',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: 'のに (~인데도 / ~했는데) — 의외·아쉬움',
    formula: '동사/い형용사 보통형 + のに  |  명사/な형용사 + なのに',
    summary: '예상과 다른 결과가 나왔을 때의 놀라움, 불만, 아쉬움을 담아 "~인데도 불구하고"라고 말합니다.',
    compare: [
      { label: '접속 주의', desc: '명사·な형용사 뒤에는 꼭 な가 들어가 なのに가 됨' },
      { label: 'が vs のに', desc: 'が는 담백한 대조, のに는 "아쉽다/의외다"라는 감정이 실림' }
    ],
    tip: '노력했는데 결과가 안 좋을 때("べんきょうしたのに") 아주 자주 쓰이는 표현입니다.',
    examples: [
      { jp: 'べんきょうしたのに、テストが むずかしかったです。', romaji: 'benkyou shita noni, tesuto ga muzukashikatta desu.', meaning: '공부했는데도 시험이 어려웠습니다.' },
      { jp: 'きょうは やすみなのに、しごとが あります。', romaji: 'kyou wa yasumi nanoni, shigoto ga arimasu.', meaning: '오늘은 휴일인데도 일이 있습니다.' },
      { jp: 'やくそくしたのに、きませんでした。', romaji: 'yakusoku shita noni, kimasen deshita.', meaning: '약속했는데 오지 않았습니다.' }
    ]
  },
  {
    id: 'g_pt_nagara',
    category: 'grammar',
    group: 'particle',
    related: ['verb'],
    title: 'ながら (~하면서) — 동시 동작',
    formula: '동사 ます형(어간) + ながら + 메인 동작',
    summary: '같은 사람이 두 가지 행동을 동시에 할 때 씁니다. 뒤에 오는 동작이 더 중심이 되는 메인 행동입니다.',
    compare: [
      { label: '만들기', desc: 'ききます → ききながら (들으면서)' },
      { label: '어순 포인트', desc: 'メイン 동작이 문장 맨 뒤로 감 (음악을 들으면서 공부하다 = 音楽を聞きながら勉強する)' }
    ],
    tip: '동사 외에도 "〜ながらも(~하면서도)"처럼 역접 느낌으로 쓸 수도 있습니다.',
    examples: [
      { jp: 'おんがくを ききながら べんきょうします。', romaji: 'ongaku o kikinagara benkyou shimasu.', meaning: '음악을 들으면서 공부합니다.' },
      { jp: 'コーヒーを のみながら はなしましょう。', romaji: 'koohii o nominagara hanashimashou.', meaning: '커피를 마시면서 이야기합시다.' },
      { jp: 'テレビを みながら ごはんを たべます。', romaji: 'terebi o minagara gohan o tabemasu.', meaning: 'TV를 보면서 밥을 먹습니다.' }
    ]
  }
];
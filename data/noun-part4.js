// 명사 DB Part 4 (301 ~ 400) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_4 = [
    // ==================== 1레벨 (301 ~ 320) ====================
    {
      id: 'n_301', category: 'noun', jp: 'ちち', kanji: '父', romaji: 'chichi', meaning: '아버지 (나의 아버지)', emoji: '👨',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '父(아버지 부) — 남의 아버지는 おとうさん',
      collocations: [{ jp: 'ちちと はは', meaning: '아버지와 어머니' }, { jp: 'ちちの しごと', meaning: '아버지의 일' }],
      examples: [
        { jp: 'ちちは かいしゃいんです。', romaji: 'chichi wa kaishain desu.', meaning: '아버지는 회사원입니다.' },
        { jp: 'ちちは つりが だいすきです。', romaji: 'chichi wa tsuri ga daisuki desu.', meaning: '아버지는 낚시를 매우 좋아합니다.' },
        { jp: 'らいしゅう ちちと いっしょに りょこうします。', romaji: 'raishuu chichi to issho ni ryokou shimasu.', meaning: '다음 주에 아버지와 함께 여행합니다.' }
      ]
    },
    {
      id: 'n_302', category: 'noun', jp: 'はは', kanji: '母', romaji: 'haha', meaning: '어머니 (나의 어머니)', emoji: '👩',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '母(어머니 모) — 남의 어머니는 おかあさん',
      collocations: [{ jp: 'ははの りょうり', meaning: '어머니의 요리' }, { jp: 'ははの ひ', meaning: '어머니날' }],
      examples: [
        { jp: 'ははは りょうりが とても じょうずです。', romaji: 'haha wa ryouri ga totemo jouzu desu.', meaning: '어머니는 요리를 매우 잘하십니다.' },
        { jp: 'きのう ははに でんわを しました。', romaji: 'kinou haha ni denwa o shimashita.', meaning: '어제 어머니께 전화를 드렸습니다.' },
        { jp: 'ははに おみやげの スカーフを かいました。', romaji: 'haha ni omiyage no sukaafu o kaimashita.', meaning: '어머니께 드릴 선물로 스카프를 샀습니다.' }
      ]
    },
    {
      id: 'n_303', category: 'noun', jp: 'こども', kanji: '子供', romaji: 'kodomo', meaning: '아이 / 어린이', emoji: '🧒',
      situation: ['일상대화', '식당·카페', '지하철에서'], level: 1,
      kanjiNote: '子(아들 자) + 供(이바지할 공)',
      collocations: [{ jp: 'ちいさい こども', meaning: '어린아이' }, { jp: 'こどもりょうきん', meaning: '어린이 요금' }],
      examples: [
        { jp: 'こうえんで こどもたちが あそんで います。', romaji: 'kouen de kodomotachi ga asonde imasu.', meaning: '공원에서 아이들이 놀고 있습니다.' },
        { jp: 'こどもようの いすは ありますか。', romaji: 'kodomoyou no isu wa arimasu ka.', meaning: '어린이용 의자가 있나요?' },
        { jp: 'こどもは ろくさい みまん むりょうです。', romaji: 'kodomo wa rokusai miman muryou desu.', meaning: '어린이는 6세 미만 무료입니다.' }
      ]
    },
    {
      id: 'n_304', category: 'noun', jp: 'おとこ', kanji: '男', romaji: 'otoko', meaning: '남자', emoji: '👨',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '男(사내 남) — 정중하게는 おとこの ひと',
      collocations: [{ jp: 'おとこの ひと', meaning: '남자분' }, { jp: 'おとこの こ', meaning: '남자아이' }],
      examples: [
        { jp: 'あの おとこの ひとは だれですか。', romaji: 'ano otoko no hito wa dare desu ka.', meaning: '저 남자분은 누구인가요?' },
        { jp: 'おとこの こが げんきに はしって います。', romaji: 'otoko no ko ga genki ni hashitte imasu.', meaning: '남자아이가 활기차게 달리고 있습니다.' },
        { jp: 'おとこの ともだちと サッカーを します。', romaji: 'otoko no tomodachi to sakkaa o shimasu.', meaning: '남자 친구들과 축구를 합니다.' }
      ]
    },
    {
      id: 'n_305', category: 'noun', jp: 'おんな', kanji: '女', romaji: 'onna', meaning: '여자', emoji: '👩',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '女(계집 녀) — 정중하게는 おんなの ひと',
      collocations: [{ jp: 'おんなの ひと', meaning: '여자분' }, { jp: 'おんなの こ', meaning: '여자아이' }],
      examples: [
        { jp: 'あそこに いる おんなの ひとは せんせいです。', romaji: 'asoko ni iru onna no hito wa sensei desu.', meaning: '저기에 있는 여자분은 선생님입니다.' },
        { jp: 'かわいい おんなの こが わらって います。', romaji: 'kawaii onna no ko ga waratte imasu.', meaning: '귀여운 여자아이가 웃고 있습니다.' },
        { jp: 'おんなの ともだちと カフェへ いきます。', romaji: 'onna no tomodachi to kafe e ikimasu.', meaning: '여자 친구들과 카페에 갑니다.' }
      ]
    },
    {
      id: 'n_306', category: 'noun', jp: 'ふく', kanji: '服', romaji: 'fuku', meaning: '옷 / 의복', emoji: '👕',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '服(옷 복) — 양복은 ようふく',
      collocations: [{ jp: 'ふくを かう', meaning: '옷을 사다' }, { jp: 'あたらしい ふく', meaning: '새 옷' }],
      examples: [
        { jp: 'デパートで あたらしい ふくを かいました。', romaji: 'depaato de atarashii fuku o kaimashita.', meaning: '백화점에서 새 옷을 샀습니다.' },
        { jp: 'きょうは あたたかい ふくを きて います。', romaji: 'kyou wa atatakai fuku o kite imasu.', meaning: '오늘은 따뜻한 옷을 입고 있습니다.' },
        { jp: 'りょこうの ために ふくを じゅんびします。', romaji: 'ryokou no tame ni fuku o junbi shimasu.', meaning: '여행을 위해 옷을 준비합니다.' }
      ]
    },
    {
      id: 'n_307', category: 'noun', jp: 'めがね', kanji: '眼鏡', romaji: 'megane', meaning: '안경', emoji: '👓',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '眼(눈 안) + 鏡(거울 경)',
      collocations: [{ jp: 'めがねを かける', meaning: '안경을 쓰다' }, { jp: 'めがねや', meaning: '안경점' }],
      examples: [
        { jp: 'ほんを よむ ときは めがねを かけます。', romaji: 'hon o yomu toki wa megane o kakemasu.', meaning: '책을 읽을 때는 안경을 씁니다.' },
        { jp: 'その めがね とても にあって いますね。', romaji: 'sono megane totemo niatte imasu ne.', meaning: '그 안경 매우 잘 어울리네요.' },
        { jp: 'めがねを わすれて よく みえません。', romaji: 'megane o wasurete yoku miemasen.', meaning: '안경을 잊고 와서 잘 보이지 않습니다.' }
      ]
    },
    {
      id: 'n_308', category: 'noun', jp: 'とけい', kanji: '時計', romaji: 'tokei', meaning: '시계', emoji: '⌚',
      situation: ['일상대화', '쇼핑·편의점', '공항'], level: 1,
      kanjiNote: '時(때 시) + 計(셈 계)',
      collocations: [{ jp: 'とけいを みる', meaning: '시계를 보다' }, { jp: 'うでどけい', meaning: '손목시계' }],
      examples: [
        { jp: 'えきの おおきい とけいを みます。', romaji: 'eki no ookii tokei o mimasu.', meaning: '역의 큰 시계를 봅니다.' },
        { jp: 'この とけいは じゅうぷん すすんで います。', romaji: 'kono tokei wa juppun susunde imasu.', meaning: '이 시계는 10분 앞서 있습니다.' },
        { jp: 'たんじょうびに うでどけいを もらいました。', romaji: 'tanjoubi ni udedokei o moraimashita.', meaning: '생일에 손목시계를 선물 받았습니다.' }
      ]
    },
    {
      id: 'n_309', category: 'noun', jp: 'かぎ', kanji: '鍵', romaji: 'kagi', meaning: '열쇠 / 잠금장치', emoji: '🔑',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '鍵(열쇠 건) — 보통 히라가나 표기',
      collocations: [{ jp: 'かぎを かける', meaning: '문을 잠그다' }, { jp: 'へやの かぎ', meaning: '방 열쇠' }],
      examples: [
        { jp: 'でかける ときは かぎを わすれないで ください。', romaji: 'dekakeru toki wa kagi o wasurenaide kudasai.', meaning: '외출할 때는 열쇠를 잊지 마세요.' },
        { jp: 'ホテルの フロントに へやの かぎを あずけます。', romaji: 'hoteru no furonto ni heya no kagi o azukemasu.', meaning: '호텔 프런트에 방 열쇠를 맡깁니다.' },
        { jp: 'かばんの なかから かぎを さがします。', romaji: 'kaban no naka kara kagi o sagashimasu.', meaning: '가방 안에서 열쇠를 찾습니다.' }
      ]
    },
    {
      id: 'n_310', category: 'noun', jp: 'てがみ', kanji: '手紙', romaji: 'tegami', meaning: '편지', emoji: '✉️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '手(손 수) + 紙(종이 지)',
      collocations: [{ jp: 'てがみを かく', meaning: '편지를 쓰다' }, { jp: 'てがみを だす', meaning: '편지를 부치다' }],
      examples: [
        { jp: 'ともだちに にほんごで てがみを かきました。', romaji: 'tomodachi ni nihongo de tegami o kakimashita.', meaning: '친구에게 일본어로 편지를 썼습니다.' },
        { jp: 'そぼから てがみが とどきました。', romaji: 'sobo kara tegami ga todokimashita.', meaning: '할머니에게서 편지가 도착했습니다.' },
        { jp: 'ポストに てがみを いれます。', romaji: 'posuto ni tegami o iremasu.', meaning: '우체통에 편지를 넣습니다.' }
      ]
    },
    {
      id: 'n_311', category: 'noun', jp: 'しんぶん', kanji: '新聞', romaji: 'shinbun', meaning: '신문', emoji: '📰',
      situation: ['일상대화', '지하철에서'], level: 1,
      kanjiNote: '新(새 신) + 聞(들을 문)',
      collocations: [{ jp: 'しんぶんを よむ', meaning: '신문을 읽다' }, { jp: 'けさの しんぶん', meaning: '오늘 아침 신문' }],
      examples: [
        { jp: 'ちちは まいあさ しんぶんを よみます。', romaji: 'chichi wa maiasa shinbun o yomimasu.', meaning: '아버지는 매일 아침 신문을 읽으십니다.' },
        { jp: 'でんしゃの なかで しんぶんを よんで いる ひとが います。', romaji: 'densha no naka de shinbun o yonde iru hito ga imasu.', meaning: '전철 안에서 신문을 읽고 있는 사람이 있습니다.' },
        { jp: 'コンビニで しんぶんと コーヒーを かいました。', romaji: 'konbini de shinbun to koohii o kaimashita.', meaning: '편의점에서 신문과 커피를 샀습니다.' }
      ]
    },
    {
      id: 'n_312', category: 'noun', jp: 'テレビ', kanji: null, romaji: 'terebi', meaning: '텔레비전 (TV)', emoji: '📺',
      situation: ['일상대화'], level: 1,
      kanjiNote: 'テレビジョン(Television)의 줄임말',
      collocations: [{ jp: 'テレビを みる', meaning: 'TV를 보다' }, { jp: 'テレビの ニュース', meaning: 'TV 뉴스' }],
      examples: [
        { jp: 'よるは かぞくと テレビを みます。', romaji: 'yoru wa kazoku to terebi o mimasu.', meaning: '밤에는 가족과 TV를 봅니다.' },
        { jp: 'にほんの テレビばんぐみは おもしろいです。', romaji: 'nihon no terebi bangumi wa omoshiroi desu.', meaning: '일본 TV 프로그램은 재미있습니다.' },
        { jp: 'ホテルの へやで テレビを つけました。', romaji: 'hoteru no heya de terebi o tsukemashita.', meaning: '호텔 방에서 TV를 켰습니다.' }
      ]
    },
    {
      id: 'n_313', category: 'noun', jp: 'あめ', kanji: '雨', romaji: 'ame', meaning: '비', emoji: '🌧️',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '雨(비 우)',
      collocations: [{ jp: 'あめが ふる', meaning: '비가 내리다' }, { jp: 'おおあめ', meaning: '폭우' }],
      examples: [
        { jp: 'そとは あめが ふって います。', romaji: 'soto wa ame ga futte imasu.', meaning: '밖에는 비가 내리고 있습니다.' },
        { jp: 'ごごから あめに なる そうです。', romaji: 'gogo kara ame ni naru sou desu.', meaning: '오후부터 비가 온다고 합니다.' },
        { jp: 'あめの ひは でんしゃが こみます。', romaji: 'ame no hi wa densha ga komimasu.', meaning: '비 오는 날은 전철이 붐빕니다.' }
      ]
    },
    {
      id: 'n_314', category: 'noun', jp: 'ゆき', kanji: '雪', romaji: 'yuki', meaning: '눈 (겨울 눈)', emoji: '❄️',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '雪(눈 설)',
      collocations: [{ jp: 'ゆきが ふる', meaning: '눈이 내리다' }, { jp: 'しろい ゆき', meaning: '하얀 눈' }],
      examples: [
        { jp: 'さっぽろは ふゆに ゆきが たくさん ふります。', romaji: 'sapporo wa fuyu ni yuki ga takusan furimasu.', meaning: '삿포로는 겨울에 눈이 많이 내립니다.' },
        { jp: 'きのうの よるから ゆきが つもりました。', romaji: 'kinou no yoru kara yuki ga tsumorimashita.', meaning: '어젯밤부터 눈이 쌓였습니다.' },
        { jp: 'ゆきが ふる なか おんせんに はいりました。', romaji: 'yuki ga furu naka onsen ni hairimashita.', meaning: '눈이 내리는 가운데 온천에 들어갔습니다.' }
      ]
    },
    {
      id: 'n_315', category: 'noun', jp: 'そら', kanji: '空', romaji: 'sora', meaning: '하늘', emoji: '🌤️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '空(빌/하늘 공)',
      collocations: [{ jp: 'あおい そら', meaning: '푸른 하늘' }, { jp: 'そらを みあげる', meaning: '하늘을 올려다보다' }],
      examples: [
        { jp: 'きょうは そらが とても あおいです。', romaji: 'kyou wa sora ga totemo aoi desu.', meaning: '오늘은 하늘이 매우 파랗습니다.' },
        { jp: 'ゆうがたの そらが きれいに あかく なりました。', romaji: 'yuugata no sora ga kirei ni akaku narimashita.', meaning: '저녁 하늘이 예쁘게 붉어졌습니다.' },
        { jp: 'そらを とりが とんで います。', romaji: 'sora o tori ga tonde imasu.', meaning: '하늘을 새가 날고 있습니다.' }
      ]
    },
    {
      id: 'n_316', category: 'noun', jp: 'はる', kanji: '春', romaji: 'haru', meaning: '봄', emoji: '🌸',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '春(봄 춘)',
      collocations: [{ jp: 'はるやすみ', meaning: '봄방학' }, { jp: 'はるの さくら', meaning: '봄 벚꽃' }],
      examples: [
        { jp: 'にほんの はるは さくらが とても きれいです。', romaji: 'nihon no haru wa sakura ga totemo kirei desu.', meaning: '일본의 봄은 벚꽃이 매우 아름답습니다.' },
        { jp: 'しがつから はるに なります。', romaji: 'shigatsu kara haru ni narimasu.', meaning: '4월부터 봄이 됩니다.' },
        { jp: 'わたしは しいきせつの なかで はるが いちばん すきです。', romaji: 'watashi wa shikisetsu no naka de haru ga ichiban suki desu.', meaning: '저는 사계절 중에서 봄을 가장 좋아합니다.' }
      ]
    },
    {
      id: 'n_317', category: 'noun', jp: 'なつ', kanji: '夏', romaji: 'natsu', meaning: '여름', emoji: '🌻',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '夏(여름 하)',
      collocations: [{ jp: 'なつやすみ', meaning: '여름방학/여름휴가' }, { jp: 'なつまつり', meaning: '여름 축제' }],
      examples: [
        { jp: 'にほんの なつは むしあついですね。', romaji: 'nihon no natsu wa mushiatsui desu ne.', meaning: '일본의 여름은 무덥네요.' },
        { jp: 'なつやすみに かぞくと うみへ いきます。', romaji: 'natsuyasumi ni kazoku to umi e ikimasu.', meaning: '여름휴가 때 가족과 바다에 갑니다.' },
        { jp: 'なつは つめたい ビールが おいしいです。', romaji: 'natsu wa tsumetai biiru ga oishii desu.', meaning: '여름에는 시원한 맥주가 맛있습니다.' }
      ]
    },
    {
      id: 'n_318', category: 'noun', jp: 'あき', kanji: '秋', romaji: 'aki', meaning: '가을', emoji: '🍁',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '秋(가을 추)',
      collocations: [{ jp: 'あきの もみじ', meaning: '가을 단풍' }, { jp: 'あきばれ', meaning: '쾌청한 가을 날씨' }],
      examples: [
        { jp: 'あきは すずしくて りょこうに ぴったりの きせつです。', romaji: 'aki wa suzushikute ryokou ni pittari no kisetsu desu.', meaning: '가을은 선선해서 여행하기 딱 좋은 계절입니다.' },
        { jp: 'あきに きょうとへ もみじを みに いきます。', romaji: 'aki ni kyouto e momiji o mi ni ikimasu.', meaning: '가을에 교토로 단풍을 보러 갑니다.' },
        { jp: 'あきは おいしい たべものが たくさん あります。', romaji: 'aki wa oishii tabemono ga takusan arimasu.', meaning: '가을에는 맛있는 음식이 많이 있습니다.' }
      ]
    },
    {
      id: 'n_319', category: 'noun', jp: 'ふゆ', kanji: '冬', romaji: 'fuyu', meaning: '겨울', emoji: '⛄',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '冬(겨울 동)',
      collocations: [{ jp: 'ふゆやすみ', meaning: '겨울방학' }, { jp: 'さむい ふゆ', meaning: '추운 겨울' }],
      examples: [
        { jp: 'ふゆは おんせんと なべりょうりが たのしみです。', romaji: 'fuyu wa onsen to nabe ryouri ga tanoshimi desu.', meaning: '겨울은 온천과 전골 요리가 기대됩니다.' },
        { jp: 'ふゆやすみに ほっかいどうへ いきます。', romaji: 'fuyuyasumi ni hokkaidou e ikimasu.', meaning: '겨울방학에 홋카이도에 갑니다.' },
        { jp: 'ふゆは ひが みじかくて すぐ くらく なります。', romaji: 'fuyu wa hi ga mijikakute sugu kuraku narimasu.', meaning: '겨울은 해가 짧아서 금방 어두워집니다.' }
      ]
    },
    {
      id: 'n_320', category: 'noun', jp: 'うえ', kanji: '上', romaji: 'ue', meaning: '위 / 위쪽', emoji: '⬆️',
      situation: ['일상대화', '지하철에서', '쇼핑·편의점'], level: 1,
      kanjiNote: '上(위 상)',
      collocations: [{ jp: 'つくえの うえ', meaning: '책상 위' }, { jp: 'うえの かい', meaning: '위층' }],
      examples: [
        { jp: 'テーブルの うえに メニューが あります。', romaji: 'teeburu no ue ni menyuu ga arimasu.', meaning: '테이블 위에 메뉴판이 있습니다.' },
        { jp: 'にもつを うえの たなに のせます。', romaji: 'nimotsu o ue no tana ni nosemasu.', meaning: '짐을 위 선반에 올립니다.' },
        { jp: 'うえの かいへ エスカレーターで あがります。', romaji: 'ue no kai e esukareetaa de agarimasu.', meaning: '위층으로 에스컬레이터를 타고 올라갑니다.' }
      ]
    },

    // ==================== 2레벨 (321 ~ 340) ====================
    {
      id: 'n_321', category: 'noun', jp: 'した', kanji: '下', romaji: 'shita', meaning: '아래 / 밑', emoji: '⬇️',
      situation: ['일상대화', '지하철에서', '쇼핑·편의점'], level: 2,
      kanjiNote: '下(아래 하)',
      collocations: [{ jp: 'いすの した', meaning: '의자 밑' }, { jp: 'ちか', meaning: '지하' }],
      examples: [
        { jp: 'かばんは いすの したに おいて ください。', romaji: 'kaban wa isu no shita ni oite kudasai.', meaning: '가방은 의자 밑에 두세요.' },
        { jp: 'えきの したに ひろい ショッピングモールが あります。', romaji: 'eki no shita ni hiroi shoppingu mooru ga arimasu.', meaning: '역 아래에 넓은 쇼핑몰이 있습니다.' },
        { jp: 'したの ほうを みて ください。', romaji: 'shita no hou o mite kudasai.', meaning: '아래쪽을 봐 주세요.' }
      ]
    },
    {
      id: 'n_322', category: 'noun', jp: 'となり', kanji: '隣', romaji: 'tonari', meaning: '옆 / 이웃', emoji: '↔️',
      situation: ['일상대화', '지하철에서', '식당·카페'], level: 2,
      kanjiNote: '隣(이웃 린)',
      collocations: [{ jp: 'となりの せき', meaning: '옆자리' }, { jp: 'えきの となり', meaning: '역 바로 옆' }],
      examples: [
        { jp: 'ホテルの となりに コンビニが あります。', romaji: 'hoteru no tonari ni konbini ga arimasu.', meaning: '호텔 옆에 편의점이 있습니다.' },
        { jp: 'となりの せきに すわっても いいですか。', romaji: 'tonari no seki ni suwatte mo ii desu ka.', meaning: '옆자리에 앉아도 될까요?' },
        { jp: 'つぎの えきは となりの えきです。', romaji: 'tsugi no eki wa tonari no eki desu.', meaning: '다음 역은 바로 옆 역입니다.' }
      ]
    },
    {
      id: 'n_323', category: 'noun', jp: 'ちかく', kanji: '近く', romaji: 'chikaku', meaning: '근처 / 부근', emoji: '📍',
      situation: ['일상대화', '지하철에서', '식당·카페'], level: 2,
      kanjiNote: '近(가까울 근)',
      collocations: [{ jp: 'えきの ちかく', meaning: '역 근처' }, { jp: 'この ちかくに', meaning: '이 근처에' }],
      examples: [
        { jp: 'この ちかくに おいしい ラーメンやは ありますか。', romaji: 'kono chikaku ni oishii raamenya wa arimasu ka.', meaning: '이 근처에 맛있는 라멘 가게가 있나요?' },
        { jp: 'えきの ちかくで ともだちと まちあわせします。', romaji: 'eki no chikaku de tomodachi to machiawase shimasu.', meaning: '역 근처에서 친구와 만납니다.' },
        { jp: 'くうこうの ちかくの ホテルに とまりました。', romaji: 'kuukou no chikaku no hoteru ni tomarimashita.', meaning: '공항 근처 호텔에 묵었습니다.' }
      ]
    },
    {
      id: 'n_324', category: 'noun', jp: 'ばしょ', kanji: '場所', romaji: 'basho', meaning: '장소 / 위치', emoji: '🗺️',
      situation: ['일상대화', '지하철에서', '식당·카페'], level: 2,
      kanjiNote: '場(마당 장) + 所(곳 소)',
      collocations: [{ jp: 'まちあわせの ばしょ', meaning: '만나는 장소' }, { jp: 'ばしょが わかる', meaning: '위치를 알다' }],
      examples: [
        { jp: 'おみせの ばしょを スマホで しらべます。', romaji: 'omise no basho o sumaho de shirabemasu.', meaning: '가게 위치를 스마트폰으로 찾아봅니다.' },
        { jp: 'しずかな ばしょで おちゃを のみたいです。', romaji: 'shizukana basho de ocha o nomitai desu.', meaning: '조용한 장소에서 차를 마시고 싶습니다.' },
        { jp: 'しゅうごうの ばしょを メールで おくりました。', romaji: 'shuugou no basho o meeru de okurimashita.', meaning: '집합 장소를 이메일로 보냈습니다.' }
      ]
    },
    {
      id: 'n_325', category: 'noun', jp: 'くすり', kanji: '薬', romaji: 'kusuri', meaning: '약', emoji: '💊',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '薬(약 약) — 약국은 やっきょく / ドラッグストア',
      collocations: [{ jp: 'くすりを のむ', meaning: '약을 먹다' }, { jp: 'かぜぐすり', meaning: '감기약' }],
      examples: [
        { jp: 'ドラッグストアで かぜぐすりを かいました。', romaji: 'doraggusutoa de kazegusuri o kaimashita.', meaning: '드럭스토어에서 감기약을 샀습니다.' },
        { jp: 'ごはんを たべた あとで くすりを のみます。', romaji: 'gohan o tabeta ato de kusuri o nomimasu.', meaning: '밥을 먹은 뒤에 약을 먹습니다.' },
        { jp: 'りょこうの ときは いつも くすりを もって いきます。', romaji: 'ryokou no toki wa itsumo kusuri o motte ikimasu.', meaning: '여행할 때는 항상 상비약을 챙겨 갑니다.' }
      ]
    },
    {
      id: 'n_326', category: 'noun', jp: 'おかし', kanji: 'お菓子', romaji: 'okashi', meaning: '과자 / 간식', emoji: '🍪',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 2,
      kanjiNote: 'お + 菓(과실/과자 과) + 子(아들 자)',
      collocations: [{ jp: 'にほんの おかし', meaning: '일본 과자' }, { jp: 'おかしを かう', meaning: '과자를 사다' }],
      examples: [
        { jp: 'コンビニで にんきの おかしを たくさん かいました。', romaji: 'konbini de ninki no okashi o takusan kaimashita.', meaning: '편의점에서 인기 과자를 많이 샀습니다.' },
        { jp: 'かいしゃの ひとたちに おみやげの おかしを くばります。', romaji: 'kaisha no hitotachi ni omiyage no okashi o kubarimasu.', meaning: '회사 사람들에게 선물용 과자를 나누어 줍니다.' },
        { jp: 'まっちゃあじの おかしが だいすきです。', romaji: 'macchaaji no okashi ga daisuki desu.', meaning: '말차 맛 과자를 매우 좋아합니다.' }
      ]
    },
    {
      id: 'n_327', category: 'noun', jp: 'アイス', kanji: null, romaji: 'aisu', meaning: '아이스크림', emoji: '🍦',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: 'アイスクリーム(Ice Cream)의 줄임말',
      collocations: [{ jp: 'コンビニの アイス', meaning: '편의점 아이스크림' }, { jp: 'ソフトクリーム', meaning: '소프트아이스크림' }],
      examples: [
        { jp: 'おふろの あとで アイスを たべるのが だいすきです。', romaji: 'ofuro no ato de aisu o taberu no ga daisuki desu.', meaning: '목욕 후에 아이스크림 먹는 것을 매우 좋아합니다.' },
        { jp: 'コンビニで まっちゃアイスを かいました。', romaji: 'konbini de maccha aisu o kaimashita.', meaning: '편의점에서 말차 아이스크림을 샀습니다.' },
        { jp: 'あつい ひは つめたい アイスが おいしいです。', romaji: 'atsui hi wa tsumetai aisu ga oishii desu.', meaning: '더운 날에는 시원한 아이스크림이 맛있습니다.' }
      ]
    },
    {
      id: 'n_328', category: 'noun', jp: 'てんぷら', kanji: '天ぷら', romaji: 'tenpura', meaning: '튀김 (일본식 튀김 요리)', emoji: '🍤',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '天(하늘 천) + ぷら',
      collocations: [{ jp: 'えびの てんぷら', meaning: '새우튀김' }, { jp: 'てんぷらていしょく', meaning: '튀김 정식' }],
      examples: [
        { jp: 'えびと やさいの てんぷらを たべました。', romaji: 'ebi to yasai no tenpura o tabemashita.', meaning: '새우와 채소 튀김을 먹었습니다.' },
        { jp: 'あげたての てんぷらは サクサクして おいしいです。', romaji: 'agetate no tenpura wa sakusaku shite oishii desu.', meaning: '갓 튀긴 덴푸라는 바삭바삭해서 맛있습니다.' },
        { jp: 'そばと いっしょに てんぷらを たのみます。', romaji: 'soba to issho ni tenpura o tanomimasu.', meaning: '소바와 함께 튀김을 시킵니다.' }
      ]
    },
    {
      id: 'n_329', category: 'noun', jp: 'とんかつ', kanji: '豚カツ', romaji: 'tonkatsu', meaning: '돈가스', emoji: '🍖',
      situation: ['식당·카페'], level: 2,
      kanjiNote: '豚(돼지 돈) + カツ(커틀릿)',
      collocations: [{ jp: 'とんかつていしょく', meaning: '돈가스 정식' }, { jp: 'カツどん', meaning: '가츠동(돈가스 덮밥)' }],
      examples: [
        { jp: 'ひるごはんに とんかつていしょくを たべました。', romaji: 'hirugohan ni tonkatsu teishoku o tabemashita.', meaning: '점심밥으로 돈가스 정식을 먹었습니다.' },
        { jp: 'ソースを たっぷり かけて とんかつを たべます。', romaji: 'soosu o tappuri kakete tonkatsu o tabemasu.', meaning: '소스를 듬뿍 뿌려서 돈가스를 먹습니다.' },
        { jp: 'この みせの とんかつは にくが あつくて ジューシーです。', romaji: 'kono mise no tonkatsu wa niku ga atsukute juushii desu.', meaning: '이 가게 돈가스는 고기가 두툼하고 육즙이 풍부합니다.' }
      ]
    },
    {
      id: 'n_330', category: 'noun', jp: 'ぎゅうどん', kanji: '牛丼', romaji: 'gyuudon', meaning: '소고기 덮밥 (규동)', emoji: '🥩',
      situation: ['식당·카페'], level: 2,
      kanjiNote: '牛(소 우) + 丼(덮밥 동)',
      collocations: [{ jp: 'ぎゅうどんや', meaning: '규동 전문점' }, { jp: 'ぎゅうどん なみもり', meaning: '규동 보통 사이즈' }],
      examples: [
        { jp: 'ぎゅうどんは はやくて やすいので べんりです。', romaji: 'gyuudon wa hayakute yasui node benri desu.', meaning: '규동은 빨리 나오고 싸기 때문에 편리합니다.' },
        { jp: 'ぎゅうどんに たまごを のせて たべます。', romaji: 'gyuudon ni tamago o nosete tabemasu.', meaning: '규동에 달걀을 얹어서 먹습니다.' },
        { jp: 'えきの まえの ぎゅうどんやは にじゅうよじかん あいて います。', romaji: 'eki no mae no gyuudonya wa nijuuyojikan aite imasu.', meaning: '역 앞 규동 가게는 24시간 열려 있습니다.' }
      ]
    },
    {
      id: 'n_331', category: 'noun', jp: 'さけ / にほんしゅ', kanji: '日本酒', romaji: 'nihonshu', meaning: '사케 (일본 청주)', emoji: '🍶',
      situation: ['이자카야', '쇼핑·편의점'], level: 2,
      kanjiNote: '日(해 일) + 本(근본 본) + 酒(술 주)',
      collocations: [{ jp: '冷酒(れいしゅ)', meaning: '차가운 사케' }, { jp: 'あつかん', meaning: '따뜻하게 데운 사케' }],
      examples: [
        { jp: 'おいしい にほんしゅを おすすめして ください。', romaji: 'oishii nihonshu o osusume shite kudasai.', meaning: '맛있는 사케를 추천해 주세요.' },
        { jp: 'ふゆは あたたかい にほんしゅが のみたいです。', romaji: 'fuyu wa atatakai nihonshu ga nomitai desu.', meaning: '겨울에는 따뜻한 사케가 마시고 싶습니다.' },
        { jp: 'おみやげに にほんしゅを いっぽん かいました。', romaji: 'omiyage ni nihonshu o ippon kaimashita.', meaning: '선물로 사케 한 병을 샀습니다.' }
      ]
    },
    {
      id: 'n_332', category: 'noun', jp: 'サラダ', kanji: null, romaji: 'sarada', meaning: '샐러드', emoji: '🥗',
      situation: ['이자카야', '식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Salad)',
      collocations: [{ jp: 'ポテトサラダ', meaning: '감자 샐러드' }, { jp: 'シーザーサラダ', meaning: '시저 샐러드' }],
      examples: [
        { jp: 'いざかやで ポテトサラダを たのみました。', romaji: 'izakaya de poteto sarada o tanomimashita.', meaning: '이자카야에서 감자 샐러드를 시켰습니다.' },
        { jp: 'にくを たべる まえに サラダを たべます。', romaji: 'niku o taberu mae ni sarada o tabemasu.', meaning: '고기를 먹기 전에 샐러드를 먹습니다.' },
        { jp: 'ドレッシングは べつに して ください。', romaji: 'doresshingu wa betsu ni shite kudasai.', meaning: '드레싱은 따로 담아 주세요.' }
      ]
    },
    {
      id: 'n_333', category: 'noun', jp: 'スプーン', kanji: null, romaji: 'supuun', meaning: '숟가락 (스푼)', emoji: '🥄',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Spoon)',
      collocations: [{ jp: 'スプーンを ください', meaning: '숟가락 주세요' }, { jp: 'ティースプーン', meaning: '티스푼' }],
      examples: [
        { jp: 'すみません、スプーンを ひとつ ください。', romaji: 'sumimasen, supuun o hitotsu kudasai.', meaning: '실례합니다, 숟가락 하나 주세요.' },
        { jp: 'カレーは スプーンで たべます。', romaji: 'karee wa supuun de tabemasu.', meaning: '카레는 숟가락으로 먹습니다.' },
        { jp: 'プリンを かったので スプーンを つけて ください。', romaji: 'purin o katta node supuun o tsukete kudasai.', meaning: '푸딩을 샀으니 숟가락을 넣어 주세요.' }
      ]
    },
    {
      id: 'n_334', category: 'noun', jp: 'フォーク', kanji: null, romaji: 'fooku', meaning: '포크', emoji: '🍴',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Fork)',
      collocations: [{ jp: 'ナイフと フォーク', meaning: '나이프와 포크' }, { jp: 'フォークで たべる', meaning: '포크로 먹다' }],
      examples: [
        { jp: 'ケーキを たべる ので フォークを おねがいします。', romaji: 'keeki o taberu node fooku o onegaishimasu.', meaning: '케이크를 먹을 거라서 포크 부탁드립니다.' },
        { jp: 'パスタは フォークで まいて たべます。', romaji: 'pasuta wa fooku de maite tabemasu.', meaning: '파스타는 포크로 돌돌 말아 먹습니다.' },
        { jp: 'フォークを おとしたので あたらしいのを もらいました。', romaji: 'fooku o otoshita node atarashii no o moraimashita.', meaning: '포크를 떨어뜨려서 새것을 받았습니다.' }
      ]
    },
    {
      id: 'n_335', category: 'noun', jp: 'コップ', kanji: null, romaji: 'koppu', meaning: '컵 / 물잔', emoji: '🥤',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '네덜란드어 Kop에서 유래한 외래어',
      collocations: [{ jp: 'コップに みずを いれる', meaning: '컵에 물을 따르다' }, { jp: 'かみコップ', meaning: '종이컵' }],
      examples: [
        { jp: 'コップに つめたい おちゃを いれました。', romaji: 'koppu ni tsumetai ocha o iremashita.', meaning: '컵에 차가운 차를 따랐습니다.' },
        { jp: 'じぶんで コップに みずを つぎます。', romaji: 'jibun de koppu ni mizu o tsugimasu.', meaning: '셀프로 컵에 물을 따릅니다.' },
        { jp: 'ガラスの コップが われて しまいました。', romaji: 'garasu no koppu ga warete shimaimashita.', meaning: '유리컵이 깨져 버렸습니다.' }
      ]
    },
    {
      id: 'n_336', category: 'noun', jp: 'かぞく / そふぼ', kanji: '祖父母', romaji: 'sofubo', meaning: '조부모님 (할아버지·할머니)', emoji: '👴👵',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '祖(조상 조) + 父(아버지 부) + 母(어머니 모)',
      collocations: [{ jp: 'そふぼの いえ', meaning: '조부모님 댁' }, { jp: 'げんきな そふぼ', meaning: '건강하신 조부모님' }],
      examples: [
        { jp: 'やすみには いなかの そふぼに あいに いきます。', romaji: 'yasumi ni wa inaka no sofubo ni ai ni ikimasu.', meaning: '휴일에는 시골에 계신 조부모님을 뵈러 갑니다.' },
        { jp: 'そふぼは まいあさ こうえんを さんぽして います。', romaji: 'sofubo wa maiasa kouen o sanpo shite imasu.', meaning: '조부모님은 매일 아침 공원을 산책하십니다.' },
        { jp: 'そふぼに おみやげの おかしを おくりました。', romaji: 'sofubo ni omiyage no okashi o okurimashita.', meaning: '조부모님께 선물용 과자를 보내 드렸습니다.' }
      ]
    },
    {
      id: 'n_337', category: 'noun', jp: 'うた', kanji: '歌', romaji: 'uta', meaning: '노래', emoji: '🎤',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '歌(노래 가)',
      collocations: [{ jp: 'うたを うたう', meaning: '노래를 부르다' }, { jp: 'にほんの うた', meaning: '일본 노래' }],
      examples: [
        { jp: 'カラオケで にほんの うたを うたいました。', romaji: 'karaoke de nihon no uta o utaimashita.', meaning: '노래방에서 일본 노래를 불렀습니다.' },
        { jp: 'この うたは メロディーが とても きれいです。', romaji: 'kono uta wa merodii ga totemo kirei desu.', meaning: '이 노래는 멜로디가 매우 아름답습니다.' },
        { jp: 'しゅみは うたを きく ことです。', romaji: 'shumi wa uta o kiku koto desu.', meaning: '취미는 노래를 듣는 것입니다.' }
      ]
    },
    {
      id: 'n_338', category: 'noun', jp: 'スポーツ', kanji: null, romaji: 'supootsu', meaning: '스포츠 / 운동', emoji: '⚽',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '가타카나 외래어 (Sports)',
      collocations: [{ jp: 'スポーツを する', meaning: '운동을 하다' }, { jp: 'すきな スポーツ', meaning: '좋아하는 스포츠' }],
      examples: [
        { jp: 'なにか スポーツを して いますか。', romaji: 'nanika supootsu o shite imasu ka.', meaning: '무슨 운동을 하고 계신가요?' },
        { jp: 'やきゅうと サッカー、どちらの スポーツが すきですか。', romaji: 'yakyuu to sakkaa, dochira no supootsu ga suki desu ka.', meaning: '야구와 축구 중 어느 스포츠를 좋아하나요?' },
        { jp: 'しゅうまつは ともだちと スポーツを して あせを かきます。', romaji: 'shuumatsu wa tomodachi to supootsu o shite ase o kakimasu.', meaning: '주말에는 친구와 스포츠를 하며 땀을 흘립니다.' }
      ]
    },
    {
      id: 'n_339', category: 'noun', jp: 'カード', kanji: null, romaji: 'kaado', meaning: '카드 (신용카드·교통카드)', emoji: '💳',
      situation: ['쇼핑·편의점', '지하철에서', '식당·카페'], level: 2,
      kanjiNote: '가타카나 외래어 (Card)',
      collocations: [{ jp: 'カードで はらう', meaning: '카드로 결제하다' }, { jp: 'ICカード', meaning: '교통카드' }],
      examples: [
        { jp: 'クレジットカードは つかえますか。', romaji: 'kurejitto kaado wa tsukaemasu ka.', meaning: '신용카드를 사용할 수 있나요?' },
        { jp: 'カードで いっかつばらいに します。', romaji: 'kaado de ikkatsubarai ni shimasu.', meaning: '카드로 일시불 결제하겠습니다.' },
        { jp: 'ICカードが あると でんしゃも コンビニも べんりです。', romaji: 'aishii kaado ga aru to densha mo konbini mo benri desu.', meaning: '교통카드가 있으면 전철도 편의점도 편리합니다.' }
      ]
    },
    {
      id: 'n_340', category: 'noun', jp: 'Wi-Fi / ワイファイ', kanji: null, romaji: 'waifai', meaning: '와이파이 (무선 인터넷)', emoji: '📶',
      situation: ['공항', '식당·카페', '지하철에서'], level: 2,
      kanjiNote: '가타카나 외래어 (Wi-Fi)',
      collocations: [{ jp: 'Wi-Fiに つなぐ', meaning: '와이파이에 연결하다' }, { jp: 'Wi-Fiの パスワード', meaning: '와이파이 비밀번호' }],
      examples: [
        { jp: 'この カフェに Wi-Fiは ありますか。', romaji: 'kono kafe ni waifai wa arimasu ka.', meaning: '이 카페에 와이파이가 있나요?' },
        { jp: 'Wi-Fiの パスワードを おしえて ください。', romaji: 'waifai no pasuwaado o oshiete kudasai.', meaning: '와이파이 비밀번호를 알려 주세요.' },
        { jp: 'くうこうで ポケットWi-Fiを かりました。', romaji: 'kuukou de poketto waifai o karimashita.', meaning: '공항에서 포켓 와이파이를 빌렸습니다.' }
      ]
    },

    // ==================== 3레벨 (341 ~ 360) ====================
    {
      id: 'n_341', category: 'noun', jp: 'せいかつ', kanji: '生活', romaji: 'seikatsu', meaning: '생활', emoji: '🏡',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '生(살 생) + 活(살 활)',
      collocations: [{ jp: 'にほんの せいかつ', meaning: '일본 생활' }, { jp: 'ひとりぐらしの せいかつ', meaning: '자취 생활' }],
      examples: [
        { jp: 'にほんでの せいかつには もう なれましたか。', romaji: 'nihon de no seikatsu ni wa mou naremashita ka.', meaning: '일본 생활에는 벌써 익숙해졌나요?' },
        { jp: 'まいにち 規則ただしい せいかつを こころがけて います。', romaji: 'mainichi kisokutadashii seikatsu o kokorogakete imasu.', meaning: '매일 규칙적인 생활을 하려고 노력하고 있습니다.' },
        { jp: 'あたらしい まちでの せいかつが たのしみです。', romaji: 'atarashii machi de no seikatsu ga tanoshimi desu.', meaning: '새로운 도시에서의 생활이 기대됩니다.' }
      ]
    },
    {
      id: 'n_342', category: 'noun', jp: 'アルバイト', kanji: null, romaji: 'arubaito', meaning: '아르바이트', emoji: '🧑‍🍳',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '독일어 Arbeit(노동)에서 유래한 외래어',
      collocations: [{ jp: 'アルバイトを する', meaning: '아르바이트를 하다' }, { jp: 'コンビニの アルバイト', meaning: '편의점 아르바이트' }],
      examples: [
        { jp: 'だいがくせいの ときは カフェで アルバイトを していました。', romaji: 'daigakusei no toki wa kafe de arubaito o shite imashita.', meaning: '대학생 때는 카페에서 아르바이트를 했습니다.' },
        { jp: 'しゅうに さんかい アルバイトに いって います。', romaji: 'shuu ni sankai arubaito ni itte imasu.', meaning: '일주일에 세 번 아르바이트하러 갑니다.' },
        { jp: 'アルバイトの おかねで りょこうに いきます。', romaji: 'arubaito no okane de ryokou ni ikimasu.', meaning: '아르바이트로 번 돈으로 여행을 갑니다.' }
      ]
    },
    {
      id: 'n_343', category: 'noun', jp: 'きょうみ', kanji: '興味', romaji: 'kyoumi', meaning: '흥미 / 관심', emoji: '✨',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '興(일 흥) + 味(맛 미)',
      collocations: [{ jp: 'きょうみが ある', meaning: '흥미가 있다' }, { jp: 'きょうみを もつ', meaning: '관심을 가지다' }],
      examples: [
        { jp: 'にほんの ぶんかと れきしに きょうみが あります。', romaji: 'nihon no bunka to rekishi ni kyoumi ga arimasu.', meaning: '일본 문화와 역사에 흥미가 있습니다.' },
        { jp: 'おなじ ことに きょうみが ある ひとと はなしたいです。', romaji: 'onaji koto ni kyoumi ga aru hito to hanashitai desu.', meaning: '같은 것에 흥미가 있는 사람과 이야기하고 싶습니다.' },
        { jp: 'さいきん りょうりに きょうみを もちはじめました。', romaji: 'saikin ryouri ni kyoumi o mochihajimashita.', meaning: '최근 요리에 관심을 가지기 시작했습니다.' }
      ]
    },
    {
      id: 'n_344', category: 'noun', jp: 'りゆう', kanji: '理由', romaji: 'riyuu', meaning: '이유 / 까닭', emoji: '💡',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '理(다스릴 리) + 由(말미암을 유)',
      collocations: [{ jp: 'りゆうを せつめいする', meaning: '이유를 설명하다' }, { jp: 'にんきの りゆう', meaning: '인기 비결(이유)' }],
      examples: [
        { jp: 'にほんごを べんきょうする りゆうは なんですか。', romaji: 'nihongo o benkyou suru riyuu wa nan desu ka.', meaning: '일본어를 공부하는 이유는 무엇인가요?' },
        { jp: 'この おみせが にんきの りゆうが よく わかりました。', romaji: 'kono omise ga ninki no riyuu ga yoku wakarimashita.', meaning: '이 가게가 인기 있는 이유를 잘 알았습니다.' },
        { jp: 'おくれた りゆうを せんせいに つたえました。', romaji: 'okureta riyuu o sensei ni tsutaemashita.', meaning: '늦은 이유를 선생님께 말씀드렸습니다.' }
      ]
    },
    {
      id: 'n_345', category: 'noun', jp: 'きもち', kanji: '気持ち', romaji: 'kimochi', meaning: '기분 / 마음', emoji: '💖',
      situation: ['일상대화'], level: 3,
      kanjiNote: '気(기운 기) + 持(가질 지)',
      collocations: [{ jp: 'きもちが いい', meaning: '기분이 좋다/상쾌하다' }, { jp: 'かんしゃの きもち', meaning: '감사의 마음' }],
      examples: [
        { jp: 'あさの こうえんを あるくと とても きもちが いいです。', romaji: 'asa no kouen o aruku to totemo kimochi ga ii desu.', meaning: '아침 공원을 걸으면 매우 기분이 상쾌합니다.' },
        { jp: 'ありがとうという きもちを ことばで つたえます。', romaji: 'arigatou to iu kimochi o kotoba de tsutaemasu.', meaning: '고맙다는 마음을 말로 전합니다.' },
        { jp: 'おんせんに はいって きもちよく なりました。', romaji: 'onsen ni haitte kimochiyoku narimashita.', meaning: '온천에 들어가서 기분이 좋아졌습니다.' }
      ]
    },
    {
      id: 'n_346', category: 'noun', jp: 'うめしゅ', kanji: '梅酒', romaji: 'umeshu', meaning: '매실주 (우메슈)', emoji: '🍸',
      situation: ['이자카야'], level: 3,
      kanjiNote: '梅(매화 매) + 酒(술 주)',
      collocations: [{ jp: 'うめしゅロック', meaning: '매실주 온더락' }, { jp: 'うめしゅソーダわり', meaning: '매실주 소다 하이볼' }],
      examples: [
        { jp: 'あまい おさけが すきなので うめしゅを たのみます。', romaji: 'amai osake ga suki nanode umeshu o tanomimasu.', meaning: '달콤한 술을 좋아해서 매실주를 시킵니다.' },
        { jp: 'うめしゅの ソーダわりを ひとつ おねがいします。', romaji: 'umeshu no soodawari o hitotsu onegaishimasu.', meaning: '매실주 탄산수 믹스 한 잔 부탁드립니다.' },
        { jp: 'うめしゅは のみやすくて じょせいにも にんきです。', romaji: 'umeshu wa nomiyasukute josei ni mo ninki desu.', meaning: '매실주는 마시기 편해서 여성에게도 인기입니다.' }
      ]
    },
    {
      id: 'n_347', category: 'noun', jp: 'おちゃづけ', kanji: 'お茶漬け', romaji: 'ochazuke', meaning: '오차즈케 (차·육수를 말아 먹는 밥)', emoji: '🍵',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: 'お + 茶(차 다) + 漬(담글 지)',
      collocations: [{ jp: 'しゃけ おちゃづけ', meaning: '연어 오차즈케' }, { jp: 'しめの おちゃづけ', meaning: '술자리 마무리 오차즈케' }],
      examples: [
        { jp: 'いざかやの さいごに しゃけのおちゃづけを たべました。', romaji: 'izakaya no saigo ni shake no ochazuke o tabemashita.', meaning: '이자카야 마지막 메뉴로 연어 오차즈케를 먹었습니다.' },
        { jp: 'おちゃづけは さらさらと たべられて おいしいです。', romaji: 'ochazuke wa sarasara to taberarete oishii desu.', meaning: '오차즈케는 술술 넘어가서 맛있습니다.' },
        { jp: 'うめぼしの おちゃづけは さっぱりして います。', romaji: 'umeboshi no ochazuke wa sappari shite imasu.', meaning: '매실장아찌 오차즈케는 깔끔합니다.' }
      ]
    },
    {
      id: 'n_348', category: 'noun', jp: 'ぎょうざ', kanji: '餃子', romaji: 'gyouza', meaning: '군만두 / 교자', emoji: '🥟',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '餃(교자 교) + 子(아들 자)',
      collocations: [{ jp: 'やきぎょうざ', meaning: '군만두' }, { jp: 'ラーメンと ぎょうざ', meaning: '라멘과 교자' }],
      examples: [
        { jp: 'ラーメンと やきぎょうざの セットを たのみました。', romaji: 'raamen to yakigyouza no setto o tanomimashita.', meaning: '라멘과 군만두 세트를 시켰습니다.' },
        { jp: 'ビールに ぎょうざは まちがいない くみあわせです。', romaji: 'biiru ni gyouza wa machigainai kumiawase desu.', meaning: '맥주에 교자는 틀림없는 조합입니다.' },
        { jp: 'この みせの ぎょうざは にんにくが きいて います。', romaji: 'kono mise no gyouza wa ninniku ga kiite imasu.', meaning: '이 가게 교자는 마늘 풍미가 잘 살아 있습니다.' }
      ]
    },
    {
      id: 'n_349', category: 'noun', jp: 'ランチ', kanji: null, romaji: 'ranchi', meaning: '런치 / 점심 특선', emoji: '🍽️',
      situation: ['식당·카페'], level: 3,
      kanjiNote: '가타카나 외래어 (Lunch)',
      collocations: [{ jp: 'ランチメニュー', meaning: '점심 메뉴' }, { jp: 'ランチタイム', meaning: '점심시간' }],
      examples: [
        { jp: 'ランチタイムは じゅういちじから にじまでです。', romaji: 'ranchitaimu wa juuichiji kara niji made desu.', meaning: '점심 특선 시간은 11시부터 2시까지입니다.' },
        { jp: 'ランチメニューは ドリンクが ついて せんえんです。', romaji: 'ranchi menyuu wa dorinku ga tsuite senen desu.', meaning: '런치 메뉴는 음료가 포함되어 1,000엔입니다.' },
        { jp: 'ともだちと おいしい ランチを たべに いきました。', romaji: 'tomodachi to oishii ranchi o tabe ni ikimashita.', meaning: '친구와 맛있는 점심을 먹으러 갔습니다.' }
      ]
    },
    {
      id: 'n_350', category: 'noun', jp: 'てんない', kanji: '店内', romaji: 'tennai', meaning: '매장 안 / 점내', emoji: '🏪',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '店(가게 점) + 内(안 내)',
      collocations: [{ jp: 'てんないで めしあがる', meaning: '매장에서 드시다' }, { jp: 'てんないいんしょく', meaning: '매장 내 취식' }],
      examples: [
        { jp: 'てんないで おめしあがりですか。', romaji: 'tennai de omeshiagari desu ka.', meaning: '매장에서 드시고 가시나요?' },
        { jp: 'てんないは 禁煙に なって おります。', romaji: 'tennai wa kinen ni natte orimasu.', meaning: '매장 내부는 금연입니다.' },
        { jp: 'てんないで さつえいしても いいですか。', romaji: 'tennai de satsuei shite mo ii desu ka.', meaning: '매장 안에서 사진을 찍어도 될까요?' }
      ]
    },
    {
      id: 'n_351', category: 'noun', jp: 'おてあらい', kanji: 'お手洗い', romaji: 'otearai', meaning: '화장실 (정중한 표현)', emoji: '🚻',
      situation: ['식당·카페', '이자카야', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: 'お + 手(손 수) + 洗(씻을 세) — 식당·백화점에서 쓰기 좋은 완곡어',
      collocations: [{ jp: 'おてあらいを かりる', meaning: '화장실을 쓰다' }, { jp: 'おてあらいは どちら', meaning: '화장실은 어느 쪽' }],
      examples: [
        { jp: 'すみません、おてあらいは どちらですか。', romaji: 'sumimasen, otearai wa dochira desu ka.', meaning: '실례합니다, 화장실은 어느 쪽인가요?' },
        { jp: 'おてあらいは にかいの エレベーターの よこに ございます。', romaji: 'otearai wa nikai no erebeetaa no yoko ni gozaimasu.', meaning: '화장실은 2층 엘리베이터 옆에 있습니다.' },
        { jp: 'ちょっと おてあらいに いって まいります。', romaji: 'chotto otearai ni itte mairimasu.', meaning: '잠깐 화장실에 다녀오겠습니다.' }
      ]
    },
    {
      id: 'n_352', category: 'noun', jp: 'ざんだか', kanji: '残高', romaji: 'zandaka', meaning: '잔액 / 잔고', emoji: '💳',
      situation: ['지하철에서', '쇼핑·편의점'], level: 3,
      kanjiNote: '残(남을 잔) + 高(높을/수량 고)',
      collocations: [{ jp: 'ざんだかかくにん', meaning: '잔액 확인' }, { jp: 'ざんだかぶそく', meaning: '잔액 부족' }],
      examples: [
        { jp: 'かいさつで ICカードの ざんだかを かくにんします。', romaji: 'kaisatsu de aishii kaado no zandaka o kakunin shimasu.', meaning: '개찰구에서 교통카드 잔액을 확인합니다.' },
        { jp: 'ざんだかぶそくで かいさつが とおれませんでした。', romaji: 'zandaka busoku de kaisatsu ga tooremasen deshita.', meaning: '잔액 부족으로 개찰구를 통과하지 못했습니다.' },
        { jp: 'アプリで いつでも カードの ざんだかが みられます。', romaji: 'apuri de itsudemo kaado no zandaka ga miraremasu.', meaning: '앱으로 언제든지 카드 잔액을 볼 수 있습니다.' }
      ]
    },
    {
      id: 'n_353', category: 'noun', jp: 'いっせいほうそう / しゃないほうそう', kanji: '車内放送', romaji: 'shanai housou', meaning: '차내 안내 방송', emoji: '🔊',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '車(수레 차) + 内(안 내) + 放(놓을 방) + 送(보낼 송)',
      collocations: [{ jp: 'えいごの しゃないほうそう', meaning: '영어 차내 방송' }, { jp: 'しゃないほうそうを きく', meaning: '차내 방송을 듣다' }],
      examples: [
        { jp: 'しゃないほうそうで つぎの えきを たしかめます。', romaji: 'shanai housou de tsugi no eki o tashikamemasu.', meaning: '차내 방송으로 다음 역을 확인합니다.' },
        { jp: 'しんかんせんでは しゃないほうそうが よんかこくごで ながれます。', romaji: 'shinkansen de wa shanai housou ga yonkakokugo de nagaremasu.', meaning: '신칸센에서는 차내 방송이 4개 국어로 나옵니다.' },
        { jp: 'しゃないほうそうが きこえなかったので でんこうけいじばんを みます。', romaji: 'shanai housou ga kikoenakatta node denkou keijiban o mimasu.', meaning: '차내 방송이 들리지 않아서 전광판을 봅니다.' }
      ]
    },
    {
      id: 'n_354', category: 'noun', jp: 'あんないばん', kanji: '案内板', romaji: 'annaiban', meaning: '안내판 / 표지판', emoji: '🪧',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: '案(책상 안) + 内(안 내) + 板(널빤지 판)',
      collocations: [{ jp: 'えきの あんないばん', meaning: '역 안내판' }, { jp: 'あんないばんを みる', meaning: '표지판을 보다' }],
      examples: [
        { jp: 'うえの あんないばんを みながら きたぐちへ むかいます。', romaji: 'ue no annaiban o minagara kitaguchi e mukaimasu.', meaning: '위쪽 안내판을 보면서 북쪽 출구로 향합니다.' },
        { jp: 'くうこうの あんないばんは とても わかりやすいです。', romaji: 'kuukou no annaiban wa totemo wakariyasui desu.', meaning: '공항 안내판은 매우 알기 쉽습니다.' },
        { jp: 'あんないばんに かんこくごも かいて あります。', romaji: 'annaiban ni kankokugo mo kaite arimasu.', meaning: '안내판에 한국어도 적혀 있습니다.' }
      ]
    },
    {
      id: 'n_355', category: 'noun', jp: 'ターミナル', kanji: null, romaji: 'taaminaru', meaning: '터미널', emoji: '🏢',
      situation: ['공항', '지하철에서'], level: 3,
      kanjiNote: '가타카나 외래어 (Terminal)',
      collocations: [{ jp: 'だいいちターミナル', meaning: '제1터미널' }, { jp: 'バスターミナル', meaning: '버스터미널' }],
      examples: [
        { jp: 'ひこうきが どの ターミナルから でるか かくにんします。', romaji: 'hikouki ga dono taaminaru kara deru ka kakunin shimasu.', meaning: '비행기가 어느 터미널에서 출발하는지 확인합니다.' },
        { jp: 'だいいちターミナルと だいにターミナルを まちがえないで ください。', romaji: 'daiichi taaminaru to daini taaminaru o machigaenaide kudasai.', meaning: '제1터미널과 제2터미널을 헷갈리지 마세요.' },
        { jp: 'しんじゅくの バスターミナルから バスに のります。', romaji: 'shinjuku no basu taaminaru kara basu ni norimasu.', meaning: '신주쿠 버스터미널에서 버스를 탑니다.' }
      ]
    },
    {
      id: 'n_356', category: 'noun', jp: 'カウンター', kanji: null, romaji: 'kauntaa', meaning: '카운터 / 접수 창구 / 바 좌석', emoji: '🛎️',
      situation: ['공항', '식당·카페', '이자카야'], level: 3,
      kanjiNote: '가타카나 외래어 (Counter)',
      collocations: [{ jp: 'チェックインカウンター', meaning: '체크인 카운터' }, { jp: 'カウンターせき', meaning: '바(카운터) 좌석' }],
      examples: [
        { jp: 'こうくうがいしゃの カウンターで にもつを あずけます。', romaji: 'koukuugaisha no kauntaa de nimotsu o azukemasu.', meaning: '항공사 카운터에서 짐을 부칩니다.' },
        { jp: 'ひとりなので カウンターせきで だいじょうぶです。', romaji: 'hitori nanode kauntaa seki de daijoubu desu.', meaning: '혼자라서 카운터 좌석으로 괜찮습니다.' },
        { jp: 'インフォメーションカウンターで べびーかーを かります。', romaji: 'infomeeshon kauntaa de bebiikaa o karimasu.', meaning: '안내 카운터에서 유모차를 빌립니다.' }
      ]
    },
    {
      id: 'n_357', category: 'noun', jp: 'かご', kanji: '籠', romaji: 'kago', meaning: '장바구니', emoji: '🧺',
      situation: ['쇼핑·편의점'], level: 3,
      kanjiNote: '籠(대바구니 롱) — 보통 히라가나 표기',
      collocations: [{ jp: 'かいものかご', meaning: '쇼핑 바구니' }, { jp: 'かごに いれる', meaning: '바구니에 담다' }],
      examples: [
        { jp: 'しょうひんを かいものかごに いれます。', romaji: 'shouhin o kaimonokago ni iremasu.', meaning: '상품을 장바구니에 넣습니다.' },
        { jp: 'レジの まえに かごを おいて ください。', romaji: 'reji no mae ni kago o oite kudasai.', meaning: '계산대 앞에 바구니를 놓아 주세요.' },
        { jp: 'かごが いっぱいに なるまで おかしを かいました。', romaji: 'kago ga ippai ni naru made okashi o kaimashita.', meaning: '장바구니가 가득 찰 때까지 과자를 샀습니다.' }
      ]
    },
    {
      id: 'n_358', category: 'noun', jp: 'ねふだ', kanji: '値札', romaji: 'nefuda', meaning: '가격표 (택)', emoji: '🏷️',
      situation: ['쇼핑·편의점'], level: 3,
      kanjiNote: '値(값 치) + 札(패 찰)',
      collocations: [{ jp: 'ねふだを みる', meaning: '가격표를 보다' }, { jp: 'ねふだを とる', meaning: '가격표를 떼다' }],
      examples: [
        { jp: 'この ふくの ねふだを みて みましょう。', romaji: 'kono fuku no nefuda o mite mimashou.', meaning: '이 옷의 가격표를 봅시다.' },
        { jp: 'プレゼントように ねふだを はずして ください。', romaji: 'purezentoyou ni nefuda o hazushite kudasai.', meaning: '선물용이라서 가격표를 떼어 주세요.' },
        { jp: 'ねふだに ぜいこみかかくが かいて あります。', romaji: 'nefuda ni zeikomi kakaku ga kaite arimasu.', meaning: '가격표에 세금 포함 가격이 적혀 있습니다.' }
      ]
    },
    {
      id: 'n_359', category: 'noun', jp: 'クーポン', kanji: null, romaji: 'kuupon', meaning: '쿠폰 / 할인권', emoji: '🎟️',
      situation: ['쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: '가타카나 외래어 (Coupon)',
      collocations: [{ jp: 'わりびきクーポン', meaning: '할인 쿠폰' }, { jp: 'クーポンを つかう', meaning: '쿠폰을 쓰다' }],
      examples: [
        { jp: 'アプリの クーポンを みせると じゅっぱーせんと やすくなります。', romaji: 'apuri no kuupon o miseru to juppaasento yasukunarimasu.', meaning: '앱 쿠폰을 보여주면 10% 저렴해집니다.' },
        { jp: 'おかいけいの まえに クーポンを だして ください。', romaji: 'okaikei no mae ni kuupon o dashite kudasai.', meaning: '계산하기 전에 쿠폰을 제시해 주세요.' },
        { jp: 'コンビニの レシートに むりょうクーポンが ついて いました。', romaji: 'konbini no reshiito ni muryou kuupon ga tsuite imashita.', meaning: '편의점 영수증에 무료 쿠폰이 붙어 있었습니다.' }
      ]
    },
    {
      id: 'n_360', category: 'noun', jp: 'こぜに', kanji: '小銭', romaji: 'kozeni', meaning: '잔돈 / 동전', emoji: '🪙',
      situation: ['쇼핑·편의점', '지하철에서', '일상대화'], level: 3,
      kanjiNote: '小(작을 소) + 銭(돈 전)',
      collocations: [{ jp: 'こぜにを つかう', meaning: '잔돈을 쓰다' }, { jp: 'こぜにいれ', meaning: '동전지갑' }],
      examples: [
        { jp: 'じどうはんばいきで のみものを かって こぜにを つくります。', romaji: 'jidou hanbaiki de nomimono o katte kozeni o tsukurimasu.', meaning: '자판기에서 음료를 사서 잔돈을 만듭니다.' },
        { jp: 'さいふが こぜにで おもく なりました。', romaji: 'saifu ga kozeni de omoku narimashita.', meaning: '지갑이 동전 때문에 무거워졌습니다.' },
        { jp: 'こぜにいれを もって いると とても べんりです。', romaji: 'kozeniire o motte iru to totemo benri desu.', meaning: '동전지갑을 가지고 있으면 매우 편리합니다.' }
      ]
    },

    // ==================== 4레벨 (361 ~ 380) ====================
    {
      id: 'n_361', category: 'noun', jp: 'こうりゅうかい', kanji: '交流会', romaji: 'kouryūkai', meaning: '교류회 / 친목 모임', emoji: '🌏',
      situation: ['새로운 만남·자기소개', '이자카야'], level: 4,
      kanjiNote: '交(사귈 교) + 流(흐를 류) + 会(모일 회)',
      collocations: [{ jp: 'こくさいこうりゅうかい', meaning: '국제 교류회' }, { jp: 'こうりゅうかいに さんかする', meaning: '교류회에 참가하다' }],
      examples: [
        { jp: 'しゅうまつに にっかんこうりゅうかいに さんかします。', romaji: 'shuumatsu ni nikkan kouryūkai ni sanka shimasu.', meaning: '주말에 한일 교류회에 참가합니다.' },
        { jp: 'こうりゅうかいで にほんじんの ともだちが たくさん できました。', romaji: 'kouryūkai de nihonjin no tomodachi ga takusan dekimashita.', meaning: '교류회에서 일본인 친구가 많이 생겼습니다.' },
        { jp: 'つぎの こうりゅうかいは らいげつの よていです。', romaji: 'tsugi no kouryūkai wa raigetsu no yotei desu.', meaning: '다음 교류회는 다음 달 예정입니다.' }
      ]
    },
    {
      id: 'n_362', category: 'noun', jp: 'きょうつうご', kanji: '共通語', romaji: 'kyoutsuugo', meaning: '공통어 / 표준어', emoji: '🗣️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '共(함께 공) + 通(통할 통) + 語(말씀 어)',
      collocations: [{ jp: 'きょうつうごで はなす', meaning: '공통어로 말하다' }, { jp: 'ほうげんと きょうつうご', meaning: '사투리와 표준어' }],
      examples: [
        { jp: 'えいごは せかいじゅうの きょうつうごとして つかわれて います。', romaji: 'eigo wa sekaijuu no kyoutsuugo to shite tsukawarete imasu.', meaning: '영어는 전 세계의 공통어로 사용되고 있습니다.' },
        { jp: 'ちほうの ひととも きょうつうごなら つうじます。', romaji: 'chihou no hito to mo kyoutsuugo nara tsuujimasu.', meaning: '지방 사람과도 표준어라면 말이 통합니다.' },
        { jp: 'テレビの アナウンサーは きれいな きょうつうごを はなします。', romaji: 'terebi no anaunsaa wa kireina kyoutsuugo o hanashimasu.', meaning: 'TV 아나운서는 깔끔한 표준어를 구사합니다.' }
      ]
    },
    {
      id: 'n_363', category: 'noun', jp: 'しゅっせき', kanji: '出席', romaji: 'shusseki', meaning: '출석 / 참석', emoji: '🙋‍♀️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '出(날 출) + 席(자리 석)',
      collocations: [{ jp: 'かいぎに しゅっせきする', meaning: '회의에 참석하다' }, { jp: 'しゅっせきしゃ', meaning: '참석자' }],
      examples: [
        { jp: 'あしたの かんげいかいには ぜんいん しゅっせきします。', romaji: 'ashita no kangeikai ni wa zennin shusseki shimasu.', meaning: '내일 환영회에는 전원 참석합니다.' },
        { jp: 'つごうが わるくて けっこんしきに しゅっせき できませんでした。', romaji: 'tsugou ga warukute kekkonshiki ni shusseki dekimasen deshita.', meaning: '사정이 안 되어서 결혼식에 참석하지 못했습니다.' },
        { jp: 'じゅぎょうの しゅっせきりつが たかいです。', romaji: 'jugyou no shussekiritsu ga takai desu.', meaning: '수업 출석률이 높습니다.' }
      ]
    },
    {
      id: 'n_364', category: 'noun', jp: 'つごう', kanji: '都合', romaji: 'tsugou', meaning: '사정 / 형편 / 일정상 편의', emoji: '📆',
      situation: ['일상대화'], level: 4,
      kanjiNote: '都(도읍/모두 도) + 合(합할 합)',
      collocations: [{ jp: 'つごうが いい', meaning: '시간·사정이 괜찮다' }, { jp: 'つごうが わるい', meaning: '사정이 안 되다' }],
      examples: [
        { jp: 'らいしゅうの どようびは ごつごう いかがですか。', romaji: 'raishuu no doyoubi wa gotsugou ikaga desu ka.', meaning: '다음 주 토요일은 일정이 어떠신가요?' },
        { jp: 'すみません、その ひは すこし つごうが わるいです。', romaji: 'sumimasen, sono hi wa sukoshi tsugou ga warui desu.', meaning: '죄송합니다, 그날은 조금 사정이 안 됩니다.' },
        { jp: 'おたがいの つごうが いい ひに あいましょう。', romaji: 'otagai no tsugou ga ii hi ni aimashou.', meaning: '서로 시간이 맞는 날에 만납시다.' }
      ]
    },
    {
      id: 'n_365', category: 'noun', jp: 'きょか', kanji: '許可', romaji: 'kyoka', meaning: '허가 / 승인', emoji: '🆗',
      situation: ['일상대화', '공항', '쇼핑·편의점'], level: 4,
      kanjiNote: '許(허락할 허) + 可(옳을 가)',
      collocations: [{ jp: 'きょかを もらう', meaning: '허가를 받다' }, { jp: 'さつえいきょか', meaning: '촬영 허가' }],
      examples: [
        { jp: 'てんいんさんの きょかを もらって しゃしんを とりました。', romaji: 'teninsan no kyoka o moratte shashin o torimashita.', meaning: '점원분의 허락을 받고 사진을 찍었습니다.' },
        { jp: 'ここは きょかなく はいってはいけない ばしょです。', romaji: 'koko wa kyoka naku haitte wa ikenai basho desu.', meaning: '이곳은 허가 없이 들어가서는 안 되는 장소입니다.' },
        { jp: 'たいざいきょかの スタンプを パスポートに おしてもらいました。', romaji: 'taizai kyoka no sutanpu o pasupooto ni oshite moraimashita.', meaning: '체류 허가 도장을 여권에 받았습니다.' }
      ]
    },
    {
      id: 'n_366', category: 'noun', jp: 'こくばん / ほんじつのおすすめ', kanji: '本日のおすすめ', romaji: 'honjitsu no osusume', meaning: '오늘의 추천 메뉴', emoji: '📋',
      situation: ['이자카야', '식당·카페'], level: 4,
      kanjiNote: '本(근본 본) + 日(날 일) + お勧め(권할 권)',
      collocations: [{ jp: 'ほんじつのおすすめメニュー', meaning: '오늘의 추천 메뉴' }, { jp: 'てんちょうのおすすめ', meaning: '점장 추천' }],
      examples: [
        { jp: 'ほんじつのおすすめは こちらの こくばんに かいて あります。', romaji: 'honjitsu no osusume wa kochira no kokuban ni kaite arimasu.', meaning: '오늘의 추천 메뉴는 이쪽 칠판에 적혀 있습니다.' },
        { jp: 'ほんじつのおすすめの さしみを ひとつ おねがいします。', romaji: 'honjitsu no osusume no sashimi o hitotsu onegaishimasu.', meaning: '오늘의 추천 생선회 하나 부탁드립니다.' },
        { jp: 'まいにち ほんじつのおすすめが かわるので たのしみです。', romaji: 'mainichi honjitsu no osusume ga kawaru node tanoshimi desu.', meaning: '매일 오늘의 추천 메뉴가 바뀌기 때문에 기대됩니다.' }
      ]
    },
    {
      id: 'n_367', category: 'noun', jp: 'お通しだい / せきりょう', kanji: '席料', romaji: 'sekiryou', meaning: '자릿세 / 테이블 요금', emoji: '🪑',
      situation: ['이자카야'], level: 4,
      kanjiNote: '席(자리 석) + 料(헤아릴 료)',
      collocations: [{ jp: 'せきりょうが かかる', meaning: '자릿세가 부과되다' }, { jp: 'せきりょう なし', meaning: '자릿세 없음' }],
      examples: [
        { jp: 'この いざかやは おひとりさま さんびゃくえんの せきりょうが かかります。', romaji: 'kono izakaya wa ohitorisama sanbyakuen no sekiryou ga kakarimasu.', meaning: '이 이자카야는 1인당 300엔의 자릿세가 듭니다.' },
        { jp: 'せきりょうの かわりに おとおしが でて きます。', romaji: 'sekiryou no kawari ni otooshi ga dete kimasu.', meaning: '자릿세 대신 기본 안주가 나옵니다.' },
        { jp: 'ここは せきりょうが ないので 気軽に はいれます。', romaji: 'koko wa sekiryou ga nai node kigaru ni hairemasu.', meaning: '여기는 자릿세가 없어서 부담 없이 들어갈 수 있습니다.' }
      ]
    },
    {
      id: 'n_368', category: 'noun', jp: 'ちゅうもんばんごう', kanji: '注文番号', romaji: 'chuumon bangou', meaning: '주문 번호', emoji: '🔢',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '注(부을 주) + 文(글월 문) + 番(차례 번) + 号(번호 호)',
      collocations: [{ jp: 'ちゅうもんばんごうを よぶ', meaning: '주문 번호를 부르다' }, { jp: 'ちゅうもんばんごうの レシート', meaning: '주문 번호 영수증' }],
      examples: [
        { jp: 'ちゅうもんばんごう ひゃくにばんの おきゃくさま、おまちどおさまでした。', romaji: 'chuumon bangou hyakuniban no okyakusama, omachidoosama deshita.', meaning: '주문 번호 102번 손님, 오래 기다리셨습니다.' },
        { jp: 'がめんに じぶんの ちゅうもんばんごうが でたら とりに いきます。', romaji: 'gamen ni jibun no chuumon bangou ga detara tori ni ikimasu.', meaning: '화면에 자신의 주문 번호가 뜨면 받으러 갑니다.' },
        { jp: 'ちゅうもんばんごうが かかれた レシートを なくさないで ください。', romaji: 'chuumon bangou ga kakareta reshiito o nakusanaide kudasai.', meaning: '주문 번호가 적힌 영수증을 잃어버리지 마세요.' }
      ]
    },
    {
      id: 'n_369', category: 'noun', jp: 'まんせき', kanji: '満席', romaji: 'manseki', meaning: '만석 (빈자리가 없음)', emoji: '🚫',
      situation: ['식당·카페', '이자카야', '지하철에서'], level: 4,
      kanjiNote: '満(찰 만) + 席(자리 석)',
      collocations: [{ jp: 'ただいま まんせきです', meaning: '지금 만석입니다' }, { jp: 'まんせきに なる', meaning: '자리가 다 차다' }],
      examples: [
        { jp: 'もうしわけありません、ただいま まんせきに なって おります。', romaji: 'moushiwake arimasen, tadaima manseki ni natte orimasu.', meaning: '죄송합니다, 지금 만석입니다.' },
        { jp: 'にんきてんなので じゅうにじには もう まんせきでした。', romaji: 'ninkiten nanode juuniji ni wa mou manseki deshita.', meaning: '인기 가게라서 12시에는 이미 만석이었습니다.' },
        { jp: 'しんかんせんの していせきが まんせきで じゆうせきに のりました。', romaji: 'shinkansen no shiteiseki ga manseki de jiyuuseki ni norimashita.', meaning: '신칸센 지정석이 매진이라 자유석을 탔습니다.' }
      ]
    },
    {
      id: 'n_370', category: 'noun', jp: 'くうせき', kanji: '空席', romaji: 'kuuseki', meaning: '빈자리 / 공석', emoji: '💺',
      situation: ['식당·카페', '공항', '지하철에서'], level: 4,
      kanjiNote: '空(빌 공) + 席(자리 석)',
      collocations: [{ jp: 'くうせきが ある', meaning: '빈자리가 있다' }, { jp: 'くうせきじょうきょう', meaning: '좌석 현황' }],
      examples: [
        { jp: 'すみません、よにんの くうせきは ありますか。', romaji: 'sumimasen, yonin no kuuseki wa arimasu ka.', meaning: '실례합니다, 4명 앉을 빈자리가 있나요?' },
        { jp: 'でんこうけいじばんで くうせきじょうきょうを かくにんします。', romaji: 'denkou keijiban de kuuseki joukyou o kakunin shimasu.', meaning: '전광판에서 빈자리 현황을 확인합니다.' },
        { jp: 'へいじつの ごごは カフェに くうせきが おおいです。', romaji: 'heijitsu no gogo wa kafe ni kuuseki ga ooi desu.', meaning: '평일 오후에는 카페에 빈자리가 많습니다.' }
      ]
    },
    {
      id: 'n_371', category: 'noun', jp: 'じゆうせき', kanji: '自由席', romaji: 'jiyuuseki', meaning: '자유석 (비지정석)', emoji: '🚃',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '自(스스로 자) + 由(말미암을 유) + 席(자리 석)',
      collocations: [{ jp: 'じゆうせきに のる', meaning: '자유석에 타다' }, { jp: 'じゆうせきしゃりょう', meaning: '자유석 차량' }],
      examples: [
        { jp: 'じゆうせきは いちごうしゃから さんごうしゃまでです。', romaji: 'jiyuuseki wa ichigousha kara sangousha made desu.', meaning: '자유석은 1호차부터 3호차까지입니다.' },
        { jp: 'じゆうせきは していせきより すこし ねだんが やすいです。', romaji: 'jiyuuseki wa shiteiseki yori sukoshi nedan ga yasui desu.', meaning: '자유석은 지정석보다 조금 가격이 쌉니다.' },
        { jp: 'じゆうせきで すわる ために はやめに ホームへ いきます。', romaji: 'jiyuuseki de suwaru tame ni hayame ni hoomu e ikimasu.', meaning: '자유석에 앉기 위해 일찍 승강장으로 갑니다.' }
      ]
    },
    {
      id: 'n_372', category: 'noun', jp: 'していせき', kanji: '指定席', romaji: 'shiteiseki', meaning: '지정석', emoji: '🎫',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '指(가리킬 지) + 定(정할 정) + 席(자리 석)',
      collocations: [{ jp: 'していせきを よやくする', meaning: '지정석을 예약하다' }, { jp: 'していせきけん', meaning: '지정석권' }],
      examples: [
        { jp: 'にもつが おおいので していせきを よやくしました。', romaji: 'nimotsu ga ooi node shiteiseki o yoyaku shimashita.', meaning: '짐이 많아서 지정석을 예약했습니다.' },
        { jp: 'していせきなら かならず すわれるので あんしんです。', romaji: 'shiteiseki nara kanarazu suwareru node anshin desu.', meaning: '지정석이라면 반드시 앉을 수 있어서 안심됩니다.' },
        { jp: 'きっぷに かいて ある していせきの ばんごうを さがします。', romaji: 'kippu ni kaite aru shiteiseki no bangou o sagashimasu.', meaning: '표에 적혀 있는 지정석 번호를 찾습니다.' }
      ]
    },
    {
      id: 'n_373', category: 'noun', jp: 'しはつ', kanji: '始発', romaji: 'shihatsu', meaning: '첫차', emoji: '🌅',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '始(비로소 시) + 発(필 발)',
      collocations: [{ jp: 'しはつでんしゃ', meaning: '첫 전철' }, { jp: 'しはつえき', meaning: '출발역(기점)' }],
      examples: [
        { jp: 'あさ はやい ひこうきに のる ため しはつで くうこうへ いきます。', romaji: 'asa hayai hikouki ni noru tame shihatsu de kuukou e ikimasu.', meaning: '이른 아침 비행기를 타기 위해 첫차로 공항에 갑니다.' },
        { jp: 'しはつえきから のると かならず すわれます。', romaji: 'shihatsueki kara noru to kanarazu suwaremasu.', meaning: '출발역(기점)에서 타면 반드시 앉을 수 있습니다.' },
        { jp: 'しはつは ごぜん ごじに しゅっぱつします。', romaji: 'shihatsu wa gozen goji ni shuppatsu shimasu.', meaning: '첫차는 오전 5시에 출발합니다.' }
      ]
    },
    {
      id: 'n_374', category: 'noun', jp: 'じゅんばん', kanji: '順番', romaji: 'junban', meaning: '순서 / 차례', emoji: '🔢',
      situation: ['식당·카페', '공항', '쇼핑·편의점'], level: 4,
      kanjiNote: '順(순할 순) + 番(차례 번)',
      collocations: [{ jp: 'じゅんばんを まつ', meaning: '차례를 기다리다' }, { jp: 'じゅんばんに ならぶ', meaning: '순서대로 줄 서다' }],
      examples: [
        { jp: 'いりぐちの かみに なまえを かいて じゅんばんを まちます。', romaji: 'iriguchi no kami ni namae o kaite junban o machimasu.', meaning: '입구 종이에 이름을 적고 차례를 기다립니다.' },
        { jp: 'じゅんばんに ごあんない いたしますので おまち ください。', romaji: 'junban ni goannai itashimasu node omachi kudasai.', meaning: '순서대로 안내해 드리겠사오니 기다려 주세요.' },
        { jp: 'つぎは わたしたちの じゅんばんです。', romaji: 'tsugi wa watashitachi no junban desu.', meaning: '다음은 우리 차례입니다.' }
      ]
    },
    {
      id: 'n_375', category: 'noun', jp: 'しゅっこく', kanji: '出国', romaji: 'shukkoku', meaning: '출국', emoji: '🛫',
      situation: ['공항'], level: 4,
      kanjiNote: '出(날 출) + 国(나라 국)',
      collocations: [{ jp: 'しゅっこくしんさ', meaning: '출국 심사' }, { jp: 'しゅっこくゲート', meaning: '출국 게이트' }],
      examples: [
        { jp: 'しゅっこくしんさの あとに めんぜいてんが あります。', romaji: 'shukkoku shinsa no ato ni menzeiten ga arimasu.', meaning: '출국 심사 뒤에 면세점이 있습니다.' },
        { jp: 'じどうかで しゅっこくの てつづきが はやく おわりました。', romaji: 'jidouka de shukkoku no tetsuzuki ga hayaku owarimashita.', meaning: '자동화 덕분에 출국 절차가 빨리 끝났습니다.' },
        { jp: 'しゅっこくの まえに ポケットWi-Fiを へんきゃくします。', romaji: 'shukkoku no mae ni poketto waifai o henkyaku shimasu.', meaning: '출국하기 전에 포켓 와이파이를 반납합니다.' }
      ]
    },
    {
      id: 'n_376', category: 'noun', jp: 'あずけにもつ / きたくにもつ', kanji: '受託手荷物', romaji: 'jutaku tenimotsu', meaning: '위탁 수하물 (부치는 짐)', emoji: '🧳',
      situation: ['공항'], level: 4,
      kanjiNote: '受(받을 수) + 託(부탁할 탁) + 手(손 수) + 荷(짐 하) + 物(물건 물)',
      collocations: [{ jp: 'じゅたくてにもつカウンター', meaning: '수하물 위탁 카운터' }, { jp: 'じゅたくてにもつの じゅうりょう', meaning: '위탁 수하물 무게' }],
      examples: [
        { jp: 'じゅたくてにもつは にじゅうさんキロまで むりょうです。', romaji: 'jutaku tenimotsu wa nijuusankiro made muryou desu.', meaning: '위탁 수하물은 23kg까지 무료입니다.' },
        { jp: 'こわれやすい ものは じゅたくてにもつに いれないで ください。', romaji: 'kowareyasui mono wa jutaku tenimotsu ni irenaide kudasai.', meaning: '깨지기 쉬운 물건은 위탁 수하물에 넣지 마세요.' },
        { jp: 'じゅたくてにもつの ひきかえけんを たいせつに 保管します。', romaji: 'jutaku tenimotsu no hikikaeken o taisetsu ni hokan shimasu.', meaning: '수하물 보관증을 소중히 보관합니다.' }
      ]
    },
    {
      id: 'n_377', category: 'noun', jp: 'けっさい', kanji: '決済', romaji: 'kessai', meaning: '결제', emoji: '📲',
      situation: ['쇼핑·편의점', '식당·카페'], level: 4,
      kanjiNote: '決(결단할 결) + 済(건널/마칠 제)',
      collocations: [{ jp: 'スマホけっさい', meaning: '스마트폰 간편결제' }, { jp: 'QRコードけっさい', meaning: 'QR코드 결제' }],
      examples: [
        { jp: 'この おみせは QRコードけっさいに たいおうして います。', romaji: 'kono omise wa kyuuāru koodo kessai ni taiou shite imasu.', meaning: '이 가게는 QR코드 결제를 지원합니다.' },
        { jp: 'タッチけっさいで 一瞬で しはらいが おわりました。', romaji: 'tacchi kessai de isshun de shiharai ga owarimashita.', meaning: '터치 결제로 순식간에 지불이 끝났습니다.' },
        { jp: 'かいがいけっさい してすうりょうを かくにんします。', romaji: 'kaigai kessai tesuuryou o kakunin shimasu.', meaning: '해외 결제 수수료를 확인합니다.' }
      ]
    },
    {
      id: 'n_378', category: 'noun', jp: 'てすうりょう', kanji: '手数料', romaji: 'tesuuryou', meaning: '수수료', emoji: '💸',
      situation: ['공항', '쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '手(손 수) + 数(셈 수) + 料(헤아릴 료)',
      collocations: [{ jp: 'てすうりょう むりょう', meaning: '수수료 무료' }, { jp: 'りょうがえてすうりょう', meaning: '환전 수수료' }],
      examples: [
        { jp: 'この ATMは ひるまなら てすうりょうが むりょうです。', romaji: 'kono eetiiemu wa hiruma nara tesuuryou ga muryou desu.', meaning: '이 ATM은 낮 시간이라면 수수료가 무료입니다.' },
        { jp: 'りょうがえの てすうりょうが いくらか かくにんします。', romaji: 'ryougae no tesuuryou ga ikura ka kakunin shimasu.', meaning: '환전 수수료가 얼마인지 확인합니다.' },
        { jp: 'キャンセルには てすうりょうが かかる ばあいが あります。', romaji: 'kyanseru ni wa tesuuryou ga kakaru baai ga arimasu.', meaning: '취소에는 수수료가 발생하는 경우가 있습니다.' }
      ]
    },
    {
      id: 'n_379', category: 'noun', jp: 'せいげん', kanji: '制限', romaji: 'seigen', meaning: '제한', emoji: '🚧',
      situation: ['공항', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '制(절제할 제) + 限(한정할 한)',
      collocations: [{ jp: 'じかんせいげん', meaning: '시간 제한' }, { jp: 'にんずうせいげん', meaning: '인원 제한' }],
      examples: [
        { jp: 'この プランは じかんせいげんが ないので ゆっくり できます。', romaji: 'kono puran wa jikan seigen ga nai node yukkuri dekimasu.', meaning: '이 플랜은 시간 제한이 없어서 느긋하게 있을 수 있습니다.' },
        { jp: 'ひこうきの えきたいもちこみには きびしい せいげんが あります。', romaji: 'hikouki no ekitai mochikomi ni wa kibishii seigen ga arimasu.', meaning: '비행기 액체류 반입에는 엄격한 제한이 있습니다.' },
        { jp: 'おひとりさま いっこまでの こうにゅうせいげんが あります。', romaji: 'ohitorisama ikko made no kounyuu seigen ga arimasu.', meaning: '1인당 1개까지의 구매 제한이 있습니다.' }
      ]
    },
    {
      id: 'n_380', category: 'noun', jp: 'よさん', kanji: '予算', romaji: 'yosan', meaning: '예산', emoji: '📊',
      situation: ['쇼핑·편의점', '이자카야', '일상대화'], level: 4,
      kanjiNote: '予(미리 예) + 算(셈 산)',
      collocations: [{ jp: 'よさんを きめる', meaning: '예산을 정하다' }, { jp: 'よさんない', meaning: '예산 내' }],
      examples: [
        { jp: 'ひとり ぜんぶで よんせんえんくらいの よさんで おみせを さがします。', romaji: 'hitori zenbu de yonsenen kurai no yosan de omise o sagashimasu.', meaning: '1인당 전부 4천 엔 정도의 예산으로 가게를 찾습니다.' },
        { jp: 'よさんを オーバーして しまいましたが まんぞくです。', romaji: 'yosan o oobaa shite shimaimashita ga manzoku desu.', meaning: '예산을 초과해 버렸지만 만족합니다.' },
        { jp: 'りょこうの よさんに あわせて ホテルを えらびます。', romaji: 'ryokou no yosan ni awasete hoteru o erabimasu.', meaning: '여행 예산에 맞추어 호텔을 고릅니다.' }
      ]
    },

    // ==================== 5레벨 (381 ~ 400) ====================
    {
      id: 'n_381', category: 'noun', jp: 'いごこち', kanji: '居心地', romaji: 'igokochi', meaning: '머무르는 기분 / 쾌적함', emoji: '🛋️',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 5,
      kanjiNote: '居(살 거) + 心(마음 심) + 地(땅 지)',
      collocations: [{ jp: 'いごこちが いい', meaning: '분위기가 편하고 좋다' }, { jp: 'いごこちの いい カフェ', meaning: '오래 머물고 싶은 카페' }],
      examples: [
        { jp: 'この カフェは いごこちが よくて つい ながいして しまいます。', romaji: 'kono kafe wa igokochi ga yokute tsui nagai shite shimaimasu.', meaning: '이 카페는 머무르는 기분이 좋아서 무심코 오래 있게 됩니다.' },
        { jp: 'いごこちの いい くうかんを つくる ことが だいじです。', romaji: 'igokochi no ii kuukan o tsukuru koto ga daiji desu.', meaning: '편안한 공간을 만드는 것이 중요합니다.' },
        { jp: 'はじめて きたのに とても いごこちが いい おみせですね。', romaji: 'hajimete kita noni totemo igokochi ga ii omise desu ne.', meaning: '처음 왔는데도 매우 편안한 가게네요.' }
      ]
    },
    {
      id: 'n_382', category: 'noun', jp: 'くちコミ', kanji: '口コミ', romaji: 'kuchikomi', meaning: '입소문 / 후기 리뷰', emoji: '💬',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 5,
      kanjiNote: '口(입 구) + コミ(커뮤니케이션)',
      collocations: [{ jp: 'くちコミを みる', meaning: '후기를 보다' }, { jp: 'くちコミで ひろがる', meaning: '입소문으로 퍼지다' }],
      examples: [
        { jp: 'グルメサイトの くちコミを みて この おみせに きめました。', romaji: 'gurume saito no kuchikomi o mite kono omise ni kimemashita.', meaning: '맛집 사이트의 후기를 보고 이 가게로 정했습니다.' },
        { jp: 'くちコミの ひょうかが たかい ホテルを よやくしました。', romaji: 'kuchikomi no hyouka ga takai hoteru o yoyaku shimashita.', meaning: '리뷰 평점이 높은 호텔을 예약했습니다.' },
        { jp: 'じっさいに いって みて くちコミどおりの おいしさでした。', romaji: 'jissai ni itte mite kuchikomi doori no oishisa deshita.', meaning: '실제로 가 보니 후기 그대로의 맛이었습니다.' }
      ]
    },
    {
      id: 'n_383', category: 'noun', jp: 'かくしあじ', kanji: '隠し味', romaji: 'kakushiaji', meaning: '비법 양념 (겉으로 드러나지 않게 맛을 살리는 재료)', emoji: '👨‍🍳',
      situation: ['식당·카페', '이자카야'], level: 5,
      kanjiNote: '隠(숨길 은) + 味(맛 미)',
      collocations: [{ jp: 'かくしあじに つかう', meaning: '비법 재료로 쓰다' }, { jp: 'かくしあじが きく', meaning: '감칠맛이 살아나다' }],
      examples: [
        { jp: 'この カレーの かくしあじは チョコレートと コーヒーです。', romaji: 'kono karee no kakushiaji wa chokoreeto to koohii desu.', meaning: '이 카레의 비법 양념은 초콜릿과 커피입니다.' },
        { jp: 'すこし しょうゆを いれると いい かくしあじに なります。', romaji: 'sukoshi shouyu o ireru to ii kakushiaji ni narimasu.', meaning: '간장을 조금 넣으면 훌륭한 감칠맛 비법이 됩니다.' },
        { jp: 'シェフだけの ひみつの かくしあじが あります。', romaji: 'shefu dake no himitsu no kakushiaji ga arimasu.', meaning: '셰프만의 비밀 비법 양념이 있습니다.' }
      ]
    },
    {
      id: 'n_384', category: 'noun', jp: 'しゅん', kanji: '旬', romaji: 'shun', meaning: '제철 (음식·재료가 가장 맛있는 시기)', emoji: '🍑',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 5,
      kanjiNote: '旬(열흘/제철 순)',
      collocations: [{ jp: 'しゅんの さかな', meaning: '제철 생선' }, { jp: 'しゅんの しょくざい', meaning: '제철 식재료' }],
      examples: [
        { jp: 'いまが しゅんの いちごは とても あまくて みずみずしいです。', romaji: 'ima ga shun no ichigo wa totemo amakute mizumizushii desu.', meaning: '지금이 제철인 딸기는 매우 달콤하고 싱싱합니다.' },
        { jp: 'この いざかやでは しゅんの さかなを つかった りょうりが たべられます。', romaji: 'kono izakaya de wa shun no sakana o tsukatta ryouri ga taberaremasu.', meaning: '이 이자카야에서는 제철 생선을 사용한 요리를 먹을 수 있습니다.' },
        { jp: 'しゅんの ものを たべると からだに いいと いわれて います。', romaji: 'shun no mono o taberu to karada ni ii to iwarete imasu.', meaning: '제철 음식을 먹으면 몸에 좋다고 알려져 있습니다.' }
      ]
    },
    {
      id: 'n_385', category: 'noun', jp: 'のんべえ', kanji: '飲んべえ', romaji: 'nonbee', meaning: '애주가 / 술꾼', emoji: '🍻',
      situation: ['이자카야', '일상대화'], level: 5,
      kanjiNote: '飲(마실 음) + べえ(사람 접미어)',
      collocations: [{ jp: 'のんべえに たまらない', meaning: '애주가에게 최고인' }, { jp: 'のんべえよこちょう', meaning: '술집 골목' }],
      examples: [
        { jp: 'かれは まいばん のみに いく ほどの のんべえです。', romaji: 'kare wa maiban nomi ni iku hodo no nonbee desu.', meaning: '그는 매일 밤 마시러 갈 정도의 애주가입니다.' },
        { jp: 'ここは のんべえには たまらない おつまみが そろって います。', romaji: 'koko wa nonbee ni wa tamaranai otsumami ga sorotte imasu.', meaning: '여기는 애주가들이 반할 만한 안주가 갖추어져 있습니다.' },
        { jp: 'しぶやの のんべえよこちょうを あるいて みました。', romaji: 'shibuya no nonbee yokochou o aruite mimashita.', meaning: '시부야의 선술집 골목을 걸어 보았습니다.' }
      ]
    },
    {
      id: 'n_386', category: 'noun', jp: 'はしござけ', kanji: 'はしご酒', romaji: 'hashigozake', meaning: '술집 순례 (1차·2차·3차 옮겨 다니며 마시기)', emoji: '🏮',
      situation: ['이자카야'], level: 5,
      kanjiNote: '梯子(사다리) + 酒(술 주) — 사다리 칸을 오르듯 여러 가게를 옮겨 다님',
      collocations: [{ jp: 'はしござけを する', meaning: '1차·2차 술집을 옮겨 마시다' }, { jp: 'はしござけツアー', meaning: '이자카야 투어' }],
      examples: [
        { jp: 'きんようびの よるは ともだちと さんけん はしござけを しました。', romaji: 'kinyoubi no yoru wa tomodachi to sanken hashigozake o shimashita.', meaning: '금요일 밤에는 친구와 세 군데 술집을 옮겨 다니며 마셨습니다.' },
        { jp: 'いっけんめは やきとり、にけんめは ラーメンで はしござけを たのしみます。', romaji: 'ikkenme wa yakitori, nikenme wa raamen de hashigozake o tanoshimimasu.', meaning: '1차는 닭꼬치, 2차는 라멘으로 이자카야 투어를 즐깁니다.' },
        { jp: 'はしござけを する ときは それぞれの みせで かるく のみます。', romaji: 'hashigozake o suru toki wa sorezore no mise de karuku nomimasu.', meaning: '여러 가게를 옮겨 마실 때는 각 가게에서 가볍게 마십니다.' }
      ]
    },
    {
      id: 'n_387', category: 'noun', jp: 'しこう / このみ', kanji: '好み', romaji: 'konomi', meaning: '취향 / 기호', emoji: '🎯',
      situation: ['새로운 만남·자기소개', '식당·카페', '일상대화'], level: 5,
      kanjiNote: '好(좋을 호)',
      collocations: [{ jp: 'このみに あう', meaning: '취향에 맞다' }, { jp: 'めんの かたさの このみ', meaning: '면 익힘 정도 취향' }],
      examples: [
        { jp: 'ラーメンは めんの かたさや あじの こさを このみで えらべます。', romaji: 'raamen wa men no katasa ya aji no kosa o konomi de erabemasu.', meaning: '라멘은 면의 익힘 정도나 국물 진하기를 취향대로 고를 수 있습니다.' },
        { jp: 'たべものの このみが にている ひととは すぐに なかよくなれます。', romaji: 'tabemono no konomi ga nite iru hito to wa sugu ni nakayoku naremasu.', meaning: '음식 취향이 비슷한 사람과는 금방 친해질 수 있습니다.' },
        { jp: 'それぞれの このみを そんちょうします。', romaji: 'sorezore no konomi o sonchou shimasu.', meaning: '각자의 취향을 존중합니다.' }
      ]
    },
    {
      id: 'n_388', category: 'noun', jp: 'うわさ', kanji: '噂', romaji: 'uwasa', meaning: '소문', emoji: '🗣️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '噂(수군거릴 준) — 보통 히라가나 표기',
      collocations: [{ jp: 'うわさを きく', meaning: '소문을 듣다' }, { jp: 'うわさの おみせ', meaning: '소문난 가게' }],
      examples: [
        { jp: 'うわさを すれば かげが さす。', romaji: 'uwasa o sureba kage ga sasu.', meaning: '호랑이도 제 말 하면 온다(소문을 내면 당사자가 나타난다).' },
        { jp: 'おいしいと うわさの パンやに いって みました。', romaji: 'oishii to uwasa no panya ni itte mimashita.', meaning: '맛있다고 소문난 빵집에 가 보았습니다.' },
        { jp: 'うわさだけでなく じぶんの めで たしかめます。', romaji: 'uwasa dake de naku jibun no me de tashikamemasu.', meaning: '소문뿐만 아니라 제 눈으로 직접 확인합니다.' }
      ]
    },
    {
      id: 'n_389', category: 'noun', jp: 'ていねい / きくばり / おれい', kanji: 'お礼', romaji: 'orei', meaning: '감사 인사 / 답례', emoji: '🙇',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: 'お + 礼(예도 례)',
      collocations: [{ jp: 'おれいを いう', meaning: '감사 인사를 하다' }, { jp: 'おれいの メール', meaning: '감사 이메일' }],
      examples: [
        { jp: 'たすけて もらった おれいに コーヒーを ごちそうしました。', romaji: 'tasukete moratta orei ni koohii o gochisou shimashita.', meaning: '도움을 받은 답례로 커피를 대접했습니다.' },
        { jp: 'きのうの おれいを いいたくて でんわしました。', romaji: 'kinou no orei o iitakute denwa shimashita.', meaning: '어제 일에 대한 감사 인사를 전하고 싶어서 전화했습니다.' },
        { jp: 'こころからの おれいを もうしあげます。', romaji: 'kokoro kara no orei o moushiagemasu.', meaning: '진심으로 감사의 말씀을 드립니다.' }
      ]
    },
    {
      id: 'n_390', category: 'noun', jp: 'わび / おわび', kanji: 'お詫び', romaji: 'owabi', meaning: '사과 / 사죄', emoji: '🙇‍♂️',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: 'お + 詫(사죄할 차)',
      collocations: [{ jp: 'おわびを する', meaning: '사과하다' }, { jp: 'こころより おわびもうしあげます', meaning: '진심으로 사과드립니다' }],
      examples: [
        { jp: 'ごめいわくを おかけして もうしわけありません。おわび いたします。', romaji: 'gomeiwaku o okake shite moushiwake arimasen. owabi itashimasu.', meaning: '폐를 끼쳐 죄송합니다. 사과드립니다.' },
        { jp: 'ちこくした おわびに ランチを おごりました。', romaji: 'chikoku shita owabi ni ranchi o ogorimashita.', meaning: '지각한 사과로 점심을 샀습니다.' },
        { jp: 'ミスが あった ときは すぐに おわびを つたえます。', romaji: 'misu ga atta toki wa sugu ni owabi o tsutaemasu.', meaning: '실수가 있었을 때는 즉시 사과를 전합니다.' }
      ]
    },
    {
      id: 'n_391', category: 'noun', jp: 'かいさつぐち', kanji: '改札口', romaji: 'kaisatsuguchi', meaning: '개찰구 출입구', emoji: '🚉',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '改(고칠 개) + 札(패 찰) + 口(입 구)',
      collocations: [{ jp: 'みなみかいさつぐち', meaning: '남쪽 개찰구' }, { jp: 'かいさつぐちを でる', meaning: '개찰구를 나오다' }],
      examples: [
        { jp: 'この えきは かいさつぐちが いつつも あります。', romaji: 'kono eki wa kaisatsuguchi ga itsutsu mo arimasu.', meaning: '이 역은 개찰구가 다섯 개나 있습니다.' },
        { jp: 'ひがしかいさつぐちの まえで まちあわせしましょう。', romaji: 'higashi kaisatsuguchi no mae de machiawase shimashou.', meaning: '동쪽 개찰구 앞에서 만납시다.' },
        { jp: 'まちがえて べつの かいさつぐちから でて しまいました。', romaji: 'machigaete betsu no kaisatsuguchi kara dete shimaimashita.', meaning: '실수해서 다른 개찰구로 나와 버렸습니다.' }
      ]
    },
    {
      id: 'n_392', category: 'noun', jp: 'のりこし', kanji: '乗り越し', romaji: 'norikoshi', meaning: '구간 초과 탑승 (표 구간보다 더 멀리 감)', emoji: '🎫',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '乗(탈 승) + 越(넘을 월)',
      collocations: [{ jp: 'のりこしりょうきん', meaning: '초과 구간 운임' }, { jp: 'のりこしせいさん', meaning: '초과 구간 정산' }],
      examples: [
        { jp: 'きっぷを かった えきより とおくまで いったので のりこしせいさんを します。', romaji: 'kippu o katta eki yori tooku made itta node norikoshi seisan o shimasu.', meaning: '표를 산 역보다 멀리 갔기 때문에 초과 구간 정산을 합니다.' },
        { jp: 'のりこしりょうきんは にひゃくえん でした。', romaji: 'norikoshi ryoukin wa nihyakuen deshita.', meaning: '초과 구간 요금은 200엔이었습니다.' },
        { jp: 'ICカードを つかえば のりこしの てまが かかりません。', romaji: 'aishii kaado o tsukaeba norikoshi no tema ga kakarimasen.', meaning: '교통카드를 쓰면 구간 초과 정산 번거로움이 없습니다.' }
      ]
    },
    {
      id: 'n_393', category: 'noun', jp: 'じょせいせんようしゃりょう', kanji: '女性専用車両', romaji: 'josei senyou sharyou', meaning: '여성 전용 칸', emoji: '🚺',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '女(계집 녀) + 性(성품 성) + 専(오로지 전) + 用(쓸 용) + 車(수레 차) + 両(두 량)',
      collocations: [{ jp: 'あさの じょせいせんようしゃりょう', meaning: '출근 시간 여성 전용 칸' }, { jp: 'じょせいせんようしゃりょうの ひょうじ', meaning: '여성 전용 칸 안내 표시' }],
      examples: [
        { jp: 'へいじつの あさは じょせいせんようしゃりょうが あります。', romaji: 'heijitsu no asa wa josei senyou sharyou ga arimasu.', meaning: '평일 아침에는 여성 전용 칸이 있습니다.' },
        { jp: 'ホームの あしもとに じょせいせんようしゃりょうの あんないが かいて あります。', romaji: 'hoomu no ashimoto ni josei senyou sharyou no annai ga kaite arimasu.', meaning: '승강장 바닥에 여성 전용 칸 안내가 적혀 있습니다.' },
        { jp: 'じかんたいに よっては だんせいも のる ことが できます。', romaji: 'jikantai ni yotte wa dansei mo noru koto ga dekimasu.', meaning: '시간대에 따라서는 남성도 탈 수 있습니다.' }
      ]
    },
    {
      id: 'n_394', category: 'noun', jp: 'ていきけん', kanji: '定期券', romaji: 'teikiken', meaning: '정기권 (통근·통학 패스)', emoji: '💳',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '定(정할 정) + 期(기약할 기) + 券(문서 권)',
      collocations: [{ jp: 'つうきんていきけん', meaning: '통근 정기권' }, { jp: 'ていきけんを こうしんする', meaning: '정기권을 갱신하다' }],
      examples: [
        { jp: 'だいがくまでの つうがくていきけんを かいました。', romaji: 'daigaku made no tsuugaku teikiken o kaimashita.', meaning: '대학까지의 통학 정기권을 샀습니다.' },
        { jp: 'ていきけんの くかんなら なんかいでも のりおり じゆうです。', romaji: 'teikiken no kukan nara nankai de mo noriori jiyuu desu.', meaning: '정기권 구간 내라면 몇 번이든 승하차가 자유롭습니다.' },
        { jp: 'スマホに モバイルていきけんを いれて います。', romaji: 'sumaho ni mobairu teikiken o irete imasu.', meaning: '스마트폰에 모바일 정기권을 등록해 두었습니다.' }
      ]
    },
    {
      id: 'n_395', category: 'noun', jp: 'けっこう / けっこうです', kanji: '欠航', romaji: 'kekkou', meaning: '결항 (비행기·배 운항 취소)', emoji: '⛈️',
      situation: ['공항'], level: 5,
      kanjiNote: '欠(이지러질 결) + 航(배 항)',
      collocations: [{ jp: 'たいふうで けっこうに なる', meaning: '태풍으로 결항되다' }, { jp: 'けっこうじょうほう', meaning: '결항 정보' }],
      examples: [
        { jp: 'おおゆきの ため ほんじつの びんは けっこうに なりました。', romaji: 'ooyuki no tame honjitsu no bin wa kekkou ni narimashita.', meaning: '폭설로 인해 오늘 항공편은 결항되었습니다.' },
        { jp: 'けっこうに なった ばあいは むりょうで へんこう できます。', romaji: 'kekkou ni natta baai wa muryou de henkou dekimasu.', meaning: '결항된 경우에는 무료로 변경할 수 있습니다.' },
        { jp: 'こうくうがいしゃの サイトで けっこうじょうほうを かくにんします。', romaji: 'koukuugaisha no saito de kekkou jouhou o kakunin shimasu.', meaning: '항공사 사이트에서 결항 정보를 확인합니다.' }
      ]
    },
    {
      id: 'n_396', category: 'noun', jp: 'ふんしつ / ロストバゲージ', kanji: '紛失', romaji: 'funshitsu', meaning: '분실 (물건·수하물을 잃어버림)', emoji: '🔍',
      situation: ['공항', '지하철에서', '일상대화'], level: 5,
      kanjiNote: '紛(어지러울 분) + 失(잃을 실)',
      collocations: [{ jp: 'パスポートの ふんしつ', meaning: '여권 분실' }, { jp: 'ふんしつとどけ', meaning: '분실 신고서' }],
      examples: [
        { jp: 'パスポートを ふんしつした ときは すぐに たいしかんへ れんらくします。', romaji: 'pasupooto o funshitsu shita toki wa sugu ni taishikan e renraku shimasu.', meaning: '여권을 분실했을 때는 즉시 대사관에 연락합니다.' },
        { jp: 'くうこうで にもつの ふんしつとどけを だしました。', romaji: 'kuukou de nimotsu no funshitsu todoke o dashimashita.', meaning: '공항에서 수하물 분실 신고서를 제출했습니다.' },
        { jp: 'きちょうひんの ふんしつには じゅうぶん ごちゅうい ください。', romaji: 'kichouhin no funshitsu ni wa juubun gochuui kudasai.', meaning: '귀중품 분실에 각별히 주의해 주세요.' }
      ]
    },
    {
      id: 'n_397', category: 'noun', jp: 'しんこくしょ', kanji: '申告書', romaji: 'shinkokusho', meaning: '신고서 (세관·입국 신고서)', emoji: '📝',
      situation: ['공항'], level: 5,
      kanjiNote: '申(아뢸 신) + 告(고할 곡) + 書(글 서)',
      collocations: [{ jp: 'ぜいかんしんこくしょ', meaning: '세관 신고서' }, { jp: 'しんこくしょを きにゅうする', meaning: '신고서를 작성하다' }],
      examples: [
        { jp: 'ひこうきの なかで ぜいかんしんこくしょを かいて おきます。', romaji: 'hikouki no naka de zeikan shinkokusho o kaite okimasu.', meaning: '비행기 안에서 세관 신고서를 미리 작성해 둡니다.' },
        { jp: 'かぞく ひとりにつき いちまい しんこくしょが ひつようです。', romaji: 'kazoku hitori ni tsuki ichimai shinkokusho ga hitsuyou desu.', meaning: '가족 한 명당 한 장씩 신고서가 필요합니다.' },
        { jp: 'オンラインで しんこくしょの とうろくを すませました。', romaji: 'onrain de shinkokusho no touroku o sumasemashita.', meaning: '온라인으로 신고서 등록을 마쳤습니다.' }
      ]
    },
    {
      id: 'n_398', category: 'noun', jp: 'めんぜいてつづき', kanji: '免税手続き', romaji: 'menzei tetsuzuki', meaning: '면세 수속 (택스 리펀 절차)', emoji: '🧾',
      situation: ['쇼핑·편의점', '공항'], level: 5,
      kanjiNote: '免(면할 면) + 税(세금 세) + 手(손 수) + 続(이을 속)',
      collocations: [{ jp: 'めんぜいてつづきを する', meaning: '면세 수속을 하다' }, { jp: 'めんぜいてつづきカウンター', meaning: '면세 수속 창구' }],
      examples: [
        { jp: 'かいものの あとで めんぜいてつづきカウンターへ いきます。', romaji: 'kaimono no ato de menzei tetsuzuki kauntaa e ikimasu.', meaning: '쇼핑한 뒤에 면세 수속 창구로 갑니다.' },
        { jp: 'めんぜいてつづきには ほんにんの パスポートが ひつようです。', romaji: 'menzei tetsuzuki ni wa honnin no pasupooto ga hitsuyou desu.', meaning: '면세 수속에는 본인 여권이 필요합니다.' },
        { jp: 'しょうもうひんは めんぜいてつづきの あと ふくろを あけられません。', romaji: 'shoumouhin wa menzei tetsuzuki no ato fukuro o akeraremasen.', meaning: '소모품은 면세 수속 후 봉투를 뜯을 수 없습니다.' }
      ]
    },
    {
      id: 'n_399', category: 'noun', jp: 'つりせんぎれ / りょうがえき', kanji: '両替機', romaji: 'ryougaeki', meaning: '동전 교환기 / 지폐 환전기', emoji: '🏧',
      situation: ['지하철에서', '쇼핑·편의점'], level: 5,
      kanjiNote: '両(두 량) + 替(바꿀 체) + 機(틀 기)',
      collocations: [{ jp: 'りょうがえきで こぜにに する', meaning: '교환기로 잔돈을 만들다' }, { jp: 'せんえんさつを くずす', meaning: '천 엔짜리를 잔돈으로 바꾸다' }],
      examples: [
        { jp: 'バスの なかの りょうがえきで せんえんさつを こぜにに します。', romaji: 'basu no naka no ryougaeki de senensatsu o kozeni ni shimasu.', meaning: '버스 안 동전 교환기로 천 엔 지폐를 잔돈으로 바꿉니다.' },
        { jp: 'ゲームセンターの りょうがえきで ひゃくえんだまに かえます。', romaji: 'geemu sentaa no ryougaeki de hyakuendama ni kaemasu.', meaning: '오락실 동전 교환기로 100엔 동전으로 바꿉니다.' },
        { jp: 'りょうがえきは ごせんえんさつに たいおうして いない ことが あります。', romaji: 'ryougaeki wa gosenensatsu ni taiou shite inai koto ga arimasu.', meaning: '교환기는 5천 엔권이 지원되지 않는 경우가 있습니다.' }
      ]
    },
    {
      id: 'n_400', category: 'noun', jp: 'おかいあげ / こうにゅう', kanji: '購入', romaji: 'kounyuu', meaning: '구매 / 구입', emoji: '🛍️',
      situation: ['쇼핑·편의점', '공항'], level: 5,
      kanjiNote: '購(살 구) + 入(들 입)',
      collocations: [{ jp: 'しょうひんを こうにゅうする', meaning: '상품을 구매하다' }, { jp: 'こうにゅうりれき', meaning: '구매 내역' }],
      examples: [
        { jp: 'ごせんえん いじょう こうにゅうすると めんぜいに なります。', romaji: 'gosenen ijou kounyuu suru to menzei ni narimasu.', meaning: '5천 엔 이상 구매하면 면세가 됩니다.' },
        { jp: 'インターネットで しんかんせんの きっぷを こうにゅうしました。', romaji: 'intaanetto de shinkansen no kippu o kounyuu shimashita.', meaning: '인터넷으로 신칸센 승차권을 구입했습니다.' },
        { jp: 'ほんじつは ごこうにゅう いただき まことに ありがとうございます。', romaji: 'honjitsu wa gokounyuu itadaki makoto ni arigatou gozaimasu.', meaning: '오늘 구매해 주셔서 대단히 감사합니다.' }
      ]
    }
  ];

  global.NOUN_DATA = (global.NOUN_DATA || []).concat(PART_4);
})(window);
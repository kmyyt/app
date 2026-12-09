// い형용사 DB Part 1 (001 ~ 100) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const I_ADJ_SITUATIONS = [
    '새로운 만남·자기소개',
    '일상대화',
    '이자카야',
    '식당·카페',
    '지하철에서',
    '공항',
    '쇼핑·편의점'
  ];

  const I_ADJ_LEVELS = {
    1: { level: 1, short: '1레벨', label: '1레벨 (가장 쉽고 간단한 초급)', desc: '기초 묘사·감각 등 필수 입문 い형용사' },
    2: { level: 2, short: '2레벨', label: '2레벨 (간단하고 유용한)', desc: '여행·일상 회화에서 바로 쓰는 기본 い형용사' },
    3: { level: 3, short: '3레벨 (유용한)', desc: '상황별 감정·상태 표현을 넓히는 실용 い형용사' },
    4: { level: 4, short: '4레벨 (어렵지만 자주 쓰는)', desc: '뉘앙스·정도 표현에 현지 빈도가 높은 い형용사' },
    5: { level: 5, short: '5레벨 (때때로 쓰지만 어려운, 하지만 알면 좋은)', desc: '섬세한 감정·묘사를 살려주는 고급 い형용사' }
  };

  const PART_1 = [
    // ==================== 1레벨 (001 ~ 020) ====================
    {
      id: 'ia_001', category: 'i_adj', jp: 'おいしい', kanji: '美味しい', romaji: 'oishii', meaning: '맛있다', emoji: '😋',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 1,
      kanjiNote: '美(아름다울 미) + 味(맛 미) — 보통 히라가나로 표기',
      collocations: [{ jp: 'おいしい りょうり', meaning: '맛있는 요리' }, { jp: 'とても おいしいです', meaning: '매우 맛있습니다' }],
      examples: [
        { jp: 'この ラーメンは とても おいしいです。', romaji: 'kono raamen wa totemo oishii desu.', meaning: '이 라멘은 매우 맛있습니다.' },
        { jp: 'おいしい おみせを しょうかいして ください。', romaji: 'oishii omise o shoukai shite kudasai.', meaning: '맛있는 가게를 소개해 주세요.' },
        { jp: 'にほんの おかしは どれも おいしいですね。', romaji: 'nihon no okashi wa dore mo oishii desu ne.', meaning: '일본 과자는 어느 것이나 맛있네요.' }
      ]
    },
    {
      id: 'ia_002', category: 'i_adj', jp: 'おおきい', kanji: '大きい', romaji: 'ookii', meaning: '크다', emoji: '🐘',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 1,
      kanjiNote: '大(큰 대) — 명사를 꾸밀 때는 おおきな도 자주 씀',
      collocations: [{ jp: 'おおきい サイズ', meaning: '큰 사이즈' }, { jp: 'おおきい こえ', meaning: '큰 목소리' }],
      examples: [
        { jp: 'もう少し おおきい サイズは ありますか。', romaji: 'mou sukoshi ookii saizu wa arimasu ka.', meaning: '조금 더 큰 사이즈가 있나요?' },
        { jp: 'おおきい スーツケースを ふたつ もっています。', romaji: 'ookii suutsukeesu o futatsu motte imasu.', meaning: '큰 캐리어를 두 개 가지고 있습니다.' },
        { jp: 'とうきょうえきは とても おおきいです。', romaji: 'toukyou eki wa totemo ookii desu.', meaning: '도쿄역은 매우 큽니다.' }
      ]
    },
    {
      id: 'ia_003', category: 'i_adj', jp: 'ちいさい', kanji: '小さい', romaji: 'chiisai', meaning: '작다', emoji: '🐣',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: '小(작을 소) — 명사를 꾸밀 때는 ちいさな도 자주 씀',
      collocations: [{ jp: 'ちいさい かばん', meaning: '작은 가방' }, { jp: 'ちいさい ふくろ', meaning: '작은 봉투' }],
      examples: [
        { jp: 'ちいさい ふくろを ひとつ ください。', romaji: 'chiisai fukuro o hitotsu kudasai.', meaning: '작은 봉투 하나 주세요.' },
        { jp: 'この くつは わたしには すこし ちいさいです。', romaji: 'kono kutsu wa watashi ni wa sukoshi chiisai desu.', meaning: '이 신발은 저에게는 조금 작습니다.' },
        { jp: 'えきの まえに ちいさい カフェが あります。', romaji: 'eki no mae ni chiisai kafe ga arimasu.', meaning: '역 앞에 작은 카페가 있습니다.' }
      ]
    },
    {
      id: 'ia_004', category: 'i_adj', jp: 'たかい', kanji: '高い', romaji: 'takai', meaning: '비싸다 / 높다', emoji: '💸',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: '高(높을 고) — 가격에는 "비싸다", 위치·키에는 "높다"',
      collocations: [{ jp: 'ねだんが たかい', meaning: '가격이 비싸다' }, { jp: 'せが たかい', meaning: '키가 크다' }],
      examples: [
        { jp: 'この バッグは ちょっと たかいです。', romaji: 'kono baggu wa chotto takai desu.', meaning: '이 가방은 조금 비쌉니다.' },
        { jp: 'くうこうの レストランは ねだんが たかいです。', romaji: 'kuukou no resutoran wa nedan ga takai desu.', meaning: '공항 레스토랑은 가격이 비쌉니다.' },
        { jp: 'かれは せが とても たかいです。', romaji: 'kare wa se ga totemo takai desu.', meaning: '그는 키가 매우 큽니다.' }
      ]
    },
    {
      id: 'ia_005', category: 'i_adj', jp: 'やすい', kanji: '安い', romaji: 'yasui', meaning: '싸다 (저렴하다)', emoji: '🏷️',
      situation: ['쇼핑·편의점', '이자카야', '식당·카페'], level: 1,
      kanjiNote: '安(편안 안/쌀 안) — 가격이 저렴하다는 뜻',
      collocations: [{ jp: 'やすくて おいしい', meaning: '싸고 맛있다' }, { jp: 'ねだんが やすい', meaning: '가격이 싸다' }],
      examples: [
        { jp: 'この いざかやは やすくて おいしいです。', romaji: 'kono izakaya wa yasukute oishii desu.', meaning: '이 이자카야는 싸고 맛있습니다.' },
        { jp: 'スーパーの ほうが コンビニより やすいです。', romaji: 'suupaa no hou ga konbini yori yasui desu.', meaning: '슈퍼 쪽이 편의점보다 쌉니다.' },
        { jp: 'もっと やすい ものは ありませんか。', romaji: 'motto yasui mono wa arimasen ka.', meaning: '더 저렴한 물건은 없나요?' }
      ]
    },
    {
      id: 'ia_006', category: 'i_adj', jp: 'あたらしい', kanji: '新しい', romaji: 'atarashii', meaning: '새롭다 / 새것이다', emoji: '✨',
      situation: ['새로운 만남·자기소개', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '新(새 신)',
      collocations: [{ jp: 'あたらしい ともだち', meaning: '새 친구' }, { jp: 'あたらしい スマホ', meaning: '새 스마트폰' }],
      examples: [
        { jp: 'あたらしい ともだちが たくさん できました。', romaji: 'atarashii tomodachi ga takusan dekimashita.', meaning: '새 친구가 많이 생겼습니다.' },
        { jp: 'えきの まえに あたらしい ホテルが できました。', romaji: 'eki no mae ni atarashii hoteru ga dekimashita.', meaning: '역 앞에 새 호텔이 생겼습니다.' },
        { jp: 'あたらしい くつを かいました。', romaji: 'atarashii kutsu o kaimashita.', meaning: '새 신발을 샀습니다.' }
      ]
    },
    {
      id: 'ia_007', category: 'i_adj', jp: 'ふるい', kanji: '古い', romaji: 'furui', meaning: '오래되다 / 낡다', emoji: '🏛️',
      situation: ['일상대화', '지하철에서'], level: 1,
      kanjiNote: '古(옛 고) — 사람 나이에는 쓰지 않고 사물·건물에 사용',
      collocations: [{ jp: 'ふるい おてら', meaning: '오래된 절' }, { jp: 'ふるい たてもの', meaning: '오래된 건물' }],
      examples: [
        { jp: 'きょうとには ふるい おてらが たくさん あります。', romaji: 'kyouto ni wa furui otera ga takusan arimasu.', meaning: '교토에는 오래된 절이 많이 있습니다.' },
        { jp: 'この えきは とても ふるいです。', romaji: 'kono eki wa totemo furui desu.', meaning: '이 역은 매우 오래되었습니다.' },
        { jp: 'ふるい しゃしんを みて いました。', romaji: 'furui shashin o mite imashita.', meaning: '오래된 사진을 보고 있었습니다.' }
      ]
    },
    {
      id: 'ia_008', category: 'i_adj', jp: 'いい', kanji: '良い', romaji: 'ii', meaning: '좋다', emoji: '👍',
      situation: ['일상대화', '새로운 만남·자기소개', '쇼핑·편의점'], level: 1,
      kanjiNote: '良(어질 량/좋을 량) — 활용 시 よくない, よかった로 변함',
      collocations: [{ jp: 'いい てんき', meaning: '좋은 날씨' }, { jp: 'ちょうど いい', meaning: '딱 좋다' }],
      examples: [
        { jp: 'きょうは とても いい てんきですね。', romaji: 'kyou wa totemo ii tenki desu ne.', meaning: '오늘은 매우 좋은 날씨네요.' },
        { jp: 'この サイズが ちょうど いいです。', romaji: 'kono saizu ga choudo ii desu.', meaning: '이 사이즈가 딱 좋습니다.' },
        { jp: 'いい おみせを しって いますか。', romaji: 'ii omise o shitte imasu ka.', meaning: '좋은 가게를 알고 계신가요?' }
      ]
    },
    {
      id: 'ia_009', category: 'i_adj', jp: 'わるい', kanji: '悪い', romaji: 'warui', meaning: '나쁘다 / 미안하다', emoji: '👎',
      situation: ['일상대화', '지하철에서'], level: 1,
      kanjiNote: '悪(악할 악) — 컨디션·날씨·사과("미안해")에도 쓰임',
      collocations: [{ jp: 'てんきが わるい', meaning: '날씨가 나쁘다' }, { jp: 'きぶんが わるい', meaning: '속이 안 좋다' }],
      examples: [
        { jp: 'きょうは てんきが わるいですね。', romaji: 'kyou wa tenki ga warui desu ne.', meaning: '오늘은 날씨가 안 좋네요.' },
        { jp: 'おくれて わるいですね。', romaji: 'okurete warui desu ne.', meaning: '늦어서 미안해요.' },
        { jp: 'ここは でんぱが わるいです。', romaji: 'koko wa denpa ga warui desu.', meaning: '여기는 전파가 잘 안 터집니다.' }
      ]
    },
    {
      id: 'ia_010', category: 'i_adj', jp: 'あつい', kanji: '暑い', romaji: 'atsui', meaning: '덥다 (날씨·기온)', emoji: '🥵',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '暑(더울 서) — 날씨나 방 안 공기가 더울 때 사용',
      collocations: [{ jp: 'あつい ひ', meaning: '더운 날' }, { jp: 'むしあつい', meaning: '무덥다' }],
      examples: [
        { jp: 'きょうは ほんとうに あついですね。', romaji: 'kyou wa hontou ni atsui desu ne.', meaning: '오늘은 정말 덥네요.' },
        { jp: 'にほんの なつは とても あついです。', romaji: 'nihon no natsu wa totemo atsui desu.', meaning: '일본의 여름은 매우 덥습니다.' },
        { jp: 'あついので つめたい ビールが のみたいです。', romaji: 'atsui node tsumetai biiru ga nomitai desu.', meaning: '더우니까 시원한 맥주가 마시고 싶습니다.' }
      ]
    },
    {
      id: 'ia_011', category: 'i_adj', jp: 'さむい', kanji: '寒い', romaji: 'samui', meaning: '춥다 (날씨·기온)', emoji: '🥶',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '寒(찰 한) — 날씨나 몸이 추울 때 사용',
      collocations: [{ jp: 'さむい ふゆ', meaning: '추운 겨울' }, { jp: 'さむくなる', meaning: '추워지다' }],
      examples: [
        { jp: 'きょうは きのうより さむいです。', romaji: 'kyou wa kinou yori samui desu.', meaning: '오늘은 어제보다 춥습니다.' },
        { jp: 'よるは さむくなるので コートを もって いきます。', romaji: 'yoru wa samuku naru node kooto o motte ikimasu.', meaning: '밤에는 추워지니까 코트를 가져갑니다.' },
        { jp: 'さむい ときは あたたかい おちゃが いちばんです。', romaji: 'samui toki wa atatakai ocha ga ichiban desu.', meaning: '추울 때는 따뜻한 차가 최고입니다.' }
      ]
    },
    {
      id: 'ia_012', category: 'i_adj', jp: 'あつい', kanji: '熱い', romaji: 'atsui', meaning: '뜨겁다 (음식·물체)', emoji: '🔥',
      situation: ['식당·카페', '이자카야'], level: 1,
      kanjiNote: '熱(더울 열) — 음식·음료·물건이 뜨거울 때 사용',
      collocations: [{ jp: 'あつい コーヒー', meaning: '뜨거운 커피' }, { jp: 'あつい おゆ', meaning: '뜨거운 물' }],
      examples: [
        { jp: 'スープが とても あついので きを つけて ください。', romaji: 'suupu ga totemo atsui node ki o tsukete kudasai.', meaning: '수프가 매우 뜨거우니 조심하세요.' },
        { jp: 'あつい おちゃを ふうふう して のみます。', romaji: 'atsui ocha o fuufuu shite nomimasu.', meaning: '뜨거운 차를 호호 불어서 마십니다.' },
        { jp: 'できたてで まだ あついです。', romaji: 'dekitate de mada atsui desu.', meaning: '갓 만들어서 아직 뜨겁습니다.' }
      ]
    },
    {
      id: 'ia_013', category: 'i_adj', jp: 'つめたい', kanji: '冷たい', romaji: 'tsumetai', meaning: '차갑다', emoji: '🧊',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 1,
      kanjiNote: '冷(찰 랭) — 음료·물건이 차가울 때 (태도가 냉정할 때도 사용)',
      collocations: [{ jp: 'つめたい みず', meaning: '차가운 물' }, { jp: 'つめたい ドリンク', meaning: '차가운 음료' }],
      examples: [
        { jp: 'つめたい おみずを ください。', romaji: 'tsumetai omizu o kudasai.', meaning: '차가운 물 좀 주세요.' },
        { jp: 'コンビニで つめたい おちゃを かいました。', romaji: 'konbini de tsumetai ocha o kaimashita.', meaning: '편의점에서 차가운 차를 샀습니다.' },
        { jp: 'きょうは かぜが つめたいですね。', romaji: 'kyou wa kaze ga tsumetai desu ne.', meaning: '오늘은 바람이 차갑네요.' }
      ]
    },
    {
      id: 'ia_014', category: 'i_adj', jp: 'おおい', kanji: '多い', romaji: 'ooi', meaning: '많다', emoji: '👨‍👩‍👧‍👦',
      situation: ['지하철에서', '식당·카페', '공항'], level: 1,
      kanjiNote: '多(많을 다) — 명사 바로 앞에서는 おおくの 형태로 씀',
      collocations: [{ jp: 'ひとが おおい', meaning: '사람이 많다' }, { jp: 'にもつが おおい', meaning: '짐이 많다' }],
      examples: [
        { jp: 'あさの えきは ひとが おおいです。', romaji: 'asa no eki wa hito ga ooi desu.', meaning: '아침 역은 사람이 많습니다.' },
        { jp: 'この みせは メニューの しゅるいが おおいです。', romaji: 'kono mise wa menyuu no shurui ga ooi desu.', meaning: '이 가게는 메뉴 종류가 많습니다.' },
        { jp: 'にもつが おおいので タクシーで いきます。', romaji: 'nimotsu ga ooi node takushii de ikimasu.', meaning: '짐이 많아서 택시로 갑니다.' }
      ]
    },
    {
      id: 'ia_015', category: 'i_adj', jp: 'すくない', kanji: '少ない', romaji: 'sukunai', meaning: '적다', emoji: '🤏',
      situation: ['일상대화', '지하철에서', '식당·카페'], level: 1,
      kanjiNote: '少(적을 소)',
      collocations: [{ jp: 'ひとが すくない', meaning: '사람이 적다' }, { jp: 'じかんが すくない', meaning: '시간이 적다' }],
      examples: [
        { jp: 'この じかんは でんしゃの ひとが すくないです。', romaji: 'kono jikan wa densha no hito ga sukunai desu.', meaning: '이 시간에는 전철에 사람이 적습니다.' },
        { jp: 'りょうが すこし すくないですね。', romaji: 'ryou ga sukoshi sukunai desu ne.', meaning: '양이 조금 적네요.' },
        { jp: 'やすみの ひが すくないです。', romaji: 'yasumi no hi ga sukunai desu.', meaning: '쉬는 날이 적습니다.' }
      ]
    },
    {
      id: 'ia_016', category: 'i_adj', jp: 'とおい', kanji: '遠い', romaji: 'tooi', meaning: '멀다', emoji: '🔭',
      situation: ['지하철에서', '공항', '일상대화'], level: 1,
      kanjiNote: '遠(멀 원)',
      collocations: [{ jp: 'えきから とおい', meaning: '역에서 멀다' }, { jp: 'くうこうまで とおい', meaning: '공항까지 멀다' }],
      examples: [
        { jp: 'ホテルは えきから すこし とおいです。', romaji: 'hoteru wa eki kara sukoshi tooi desu.', meaning: '호텔은 역에서 조금 멉니다.' },
        { jp: 'くうこうは しないから とおいですか。', romaji: 'kuukou wa shinai kara tooi desu ka.', meaning: '공항은 시내에서 먼가요?' },
        { jp: 'あるくには とおいので バスに のりましょう。', romaji: 'aruku ni wa tooi node basu ni norimashou.', meaning: '걸어가기에는 머니까 버스를 탑시다.' }
      ]
    },
    {
      id: 'ia_017', category: 'i_adj', jp: 'ちかい', kanji: '近い', romaji: 'chikai', meaning: '가깝다', emoji: '📍',
      situation: ['지하철에서', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '近(가까울 근)',
      collocations: [{ jp: 'えきから ちかい', meaning: '역에서 가깝다' }, { jp: 'ちかい みち', meaning: '가까운 길' }],
      examples: [
        { jp: 'この ホテルは えきから とても ちかいです。', romaji: 'kono hoteru wa eki kara totemo chikai desu.', meaning: '이 호텔은 역에서 매우 가깝습니다.' },
        { jp: 'ここから ちかい コンビニは どこですか。', romaji: 'koko kara chikai konbini wa doko desu ka.', meaning: '여기서 가까운 편의점은 어디인가요?' },
        { jp: 'かんこくと にほんは とても ちかいです。', romaji: 'kankoku to nihon wa totemo chikai desu.', meaning: '한국과 일본은 매우 가깝습니다.' }
      ]
    },
    {
      id: 'ia_018', category: 'i_adj', jp: 'はやい', kanji: '早い', romaji: 'hayai', meaning: '이르다 / 빠르다 (시간)', emoji: '🌅',
      situation: ['공항', '지하철에서', '일상대화'], level: 1,
      kanjiNote: '早(이를 조) — 시각이 이르거나 소요 시간이 짧을 때 사용',
      collocations: [{ jp: 'あさ はやい', meaning: '아침 일찍이다' }, { jp: 'まだ はやい', meaning: '아직 이르다' }],
      examples: [
        { jp: 'あしたは ひこうきが はやいので はやく ねます。', romaji: 'ashita wa hikouki ga hayai node hayaku nemasu.', meaning: '내일은 비행기가 일러서 일찍 잡니다.' },
        { jp: 'かいしゃに いくのが いつも はやいですね。', romaji: 'kaisha ni iku no ga itsumo hayai desu ne.', meaning: '회사에 가는 시간이 언제나 이르네요.' },
        { jp: 'でんしゃの ほうが バスより はやいです。', romaji: 'densha no hou ga basu yori hayai desu.', meaning: '전철 쪽이 버스보다 빠릅니다.' }
      ]
    },
    {
      id: 'ia_019', category: 'i_adj', jp: 'おそい', kanji: '遅い', romaji: 'osoi', meaning: '늦다 / 느리다', emoji: '🐢',
      situation: ['지하철에서', '이자카야', '일상대화'], level: 1,
      kanjiNote: '遅(늦을 지) — 시간·속도 모두 사용',
      collocations: [{ jp: 'よる おそい', meaning: '밤늦다' }, { jp: 'かえりが おそい', meaning: '귀가가 늦다' }],
      examples: [
        { jp: 'よる おそくまで おみせが あいて います。', romaji: 'yoru osoku made omise ga aite imasu.', meaning: '밤늦게까지 가게가 열려 있습니다.' },
        { jp: 'きょうは でんしゃが すこし おそいです。', romaji: 'kyou wa densha ga sukoshi osoi desu.', meaning: '오늘은 전철이 조금 느립니다.' },
        { jp: 'おそく なって すみません。', romaji: 'osoku natte sumimasen.', meaning: '늦어져서 죄송합니다.' }
      ]
    },
    {
      id: 'ia_020', category: 'i_adj', jp: 'たのしい', kanji: '楽しい', romaji: 'tanoshii', meaning: '즐겁다', emoji: '🥳',
      situation: ['새로운 만남·자기소개', '이자카야', '일상대화'], level: 1,
      kanjiNote: '楽(즐길 락)',
      collocations: [{ jp: 'たのしい じかん', meaning: '즐거운 시간' }, { jp: 'たのしい りょこう', meaning: '즐거운 여행' }],
      examples: [
        { jp: 'きょうは ほんとうに たのしかったです。', romaji: 'kyou wa hontou ni tanoshikatta desu.', meaning: '오늘은 정말 즐거웠습니다.' },
        { jp: 'ともだちと はなすのは とても たのしいです。', romaji: 'tomodachi to hanasu no wa totemo tanoshii desu.', meaning: '친구와 이야기하는 것은 매우 즐겁습니다.' },
        { jp: 'たのしい にほんりょこうに なりました。', romaji: 'tanoshii nihon ryokou ni narimashita.', meaning: '즐거운 일본 여행이 되었습니다.' }
      ]
    },

    // ==================== 2레벨 (021 ~ 040) ====================
    {
      id: 'ia_021', category: 'i_adj', jp: 'うれしい', kanji: '嬉しい', romaji: 'ureshii', meaning: '기쁘다', emoji: '😄',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '嬉(기쁠 희) — 주로 자기 자신의 기쁨을 표현',
      collocations: [{ jp: 'おあいできて うれしい', meaning: '만나 뵙게 되어 기쁘다' }, { jp: 'とても うれしい', meaning: '매우 기쁘다' }],
      examples: [
        { jp: 'おあいできて とても うれしいです。', romaji: 'oaidekite totemo ureshii desu.', meaning: '만나 뵙게 되어 매우 기쁩니다.' },
        { jp: 'プレゼントを もらって うれしかったです。', romaji: 'purezento o moratte ureshikatta desu.', meaning: '선물을 받아서 기뻤습니다.' },
        { jp: 'そう いって もらえると うれしいです。', romaji: 'sou itte moraeru to ureshii desu.', meaning: '그렇게 말씀해 주시니 기쁩니다.' }
      ]
    },
    {
      id: 'ia_022', category: 'i_adj', jp: 'かなしい', kanji: '悲しい', romaji: 'kanashii', meaning: '슬프다', emoji: '😢',
      situation: ['일상대화'], level: 2,
      kanjiNote: '悲(슬플 비)',
      collocations: [{ jp: 'かなしい えいが', meaning: '슬픈 영화' }, { jp: 'かなしい きもち', meaning: '슬픈 마음' }],
      examples: [
        { jp: 'きのう みた えいがは とても かなしかったです。', romaji: 'kinou mita eiga wa totemo kanashikatta desu.', meaning: '어제 본 영화는 매우 슬펐습니다.' },
        { jp: 'ともだちと わかれるのは かなしいです。', romaji: 'tomodachi to wakareru no wa kanashii desu.', meaning: '친구와 헤어지는 것은 슬픕니다.' },
        { jp: 'そんな かなしい かおを しないで ください。', romaji: 'sonna kanashii kao o shinaide kudasai.', meaning: '그런 슬픈 표정 짓지 마세요.' }
      ]
    },
    {
      id: 'ia_023', category: 'i_adj', jp: 'いそがしい', kanji: '忙しい', romaji: 'isogashii', meaning: '바쁘다', emoji: '🏃',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '忙(바쁠 망)',
      collocations: [{ jp: 'しごとが いそがしい', meaning: '일이 바쁘다' }, { jp: 'いそがしい まいにち', meaning: '바쁜 매일' }],
      examples: [
        { jp: 'さいきん しごとが とても いそがしいです。', romaji: 'saikin shigoto ga totemo isogashii desu.', meaning: '요즘 일이 매우 바쁩니다.' },
        { jp: 'おいそがしい ところ ありがとうございます。', romaji: 'oisogashii tokoro arigatou gozaimasu.', meaning: '바쁘신 와중에 감사합니다.' },
        { jp: 'しゅうまつは あまり いそがしくないです。', romaji: 'shuumatsu wa amari isogashikunai desu.', meaning: '주말에는 별로 바쁘지 않습니다.' }
      ]
    },
    {
      id: 'ia_024', category: 'i_adj', jp: 'むずかしい', kanji: '難しい', romaji: 'muzukashii', meaning: '어렵다', emoji: '🤯',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '難(어려울 난)',
      collocations: [{ jp: 'かんじが むずかしい', meaning: '한자가 어렵다' }, { jp: 'むずかしい しつもん', meaning: '어려운 질문' }],
      examples: [
        { jp: 'にほんごの かんじは すこし むずかしいです。', romaji: 'nihongo no kanji wa sukoshi muzukashii desu.', meaning: '일본어 한자는 조금 어렵습니다.' },
        { jp: 'のりがえが ふくざつで むずかしかったです。', romaji: 'norikae ga fukuzatsu de muzukashikatta desu.', meaning: '환승이 복잡해서 어려웠습니다.' },
        { jp: 'これは そんなに むずかしくないですよ。', romaji: 'kore wa sonna ni muzukashikunai desu yo.', meaning: '이것은 그렇게 어렵지 않아요.' }
      ]
    },
    {
      id: 'ia_025', category: 'i_adj', jp: 'やさしい', kanji: '易しい', romaji: 'yasashii', meaning: '쉽다', emoji: '👌',
      situation: ['일상대화'], level: 2,
      kanjiNote: '易(쉬울 이) — "상냥하다(優しい)"와 발음이 같음',
      collocations: [{ jp: 'やさしい にほんご', meaning: '쉬운 일본어' }, { jp: 'やさしい もんだい', meaning: '쉬운 문제' }],
      examples: [
        { jp: 'やさしい にほんごで はなして ください。', romaji: 'yasashii nihongo de hanashite kudasai.', meaning: '쉬운 일본어로 말씀해 주세요.' },
        { jp: 'きょうの テストは とても やさしかったです。', romaji: 'kyou no tesuto wa totemo yasashikatta desu.', meaning: '오늘 시험은 매우 쉬웠습니다.' },
        { jp: 'つかいほうが やさしくて べんりです。', romaji: 'tsukaikata ga yasashikute benri desu.', meaning: '사용법이 쉬워서 편리합니다.' }
      ]
    },
    {
      id: 'ia_026', category: 'i_adj', jp: 'やさしい', kanji: '優しい', romaji: 'yasashii', meaning: '상냥하다 / 친절하다', emoji: '🥰',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '優(넉넉할 우/상냥할 우) — 사람 성격·태도에 사용',
      collocations: [{ jp: 'やさしい ひと', meaning: '상냥한 사람' }, { jp: 'こえが やさしい', meaning: '목소리가 다정하다' }],
      examples: [
        { jp: 'にほんの ひとたちは みんな やさしいです。', romaji: 'nihon no hitotachi wa minna yasashii desu.', meaning: '일본 사람들은 모두 상냥합니다.' },
        { jp: 'えきいんさんが やさしく おしえて くれました。', romaji: 'ekiinsan ga yasashiku oshiete kuremashita.', meaning: '역무원분이 친절하게 알려 주셨습니다.' },
        { jp: 'かれは いつも やさしい えがおです。', romaji: 'kare wa itsumo yasashii egao desu.', meaning: '그는 언제나 다정한 미소를 짓습니다.' }
      ]
    },
    {
      id: 'ia_027', category: 'i_adj', jp: 'おもしろい', kanji: '面白い', romaji: 'omoshiroi', meaning: '재미있다 / 흥미롭다', emoji: '🤣',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '面(낯 면) + 白(흰 백) — 눈앞이 환해진다는 뜻에서 유래',
      collocations: [{ jp: 'おもしろい はなし', meaning: '재미있는 이야기' }, { jp: 'おもしろい ひと', meaning: '재미있는 사람' }],
      examples: [
        { jp: 'その はなしは とても おもしろいですね。', romaji: 'sono hanashi wa totemo omoshiroi desu ne.', meaning: '그 이야기는 매우 재미있네요.' },
        { jp: 'にほんの アニメは おもしろい ものが おおいです。', romaji: 'nihon no anime wa omoshiroi mono ga ooi desu.', meaning: '일본 애니메이션은 재미있는 작품이 많습니다.' },
        { jp: 'かれは じょうだんが うまくて おもしろい ひとです。', romaji: 'kare wa joudan ga umakute omoshiroi hito desu.', meaning: '그는 농담을 잘해서 재미있는 사람입니다.' }
      ]
    },
    {
      id: 'ia_028', category: 'i_adj', jp: 'つまらない', kanji: '詰まらない', romaji: 'tsumaranai', meaning: '재미없다 / 시시하다', emoji: '😑',
      situation: ['일상대화'], level: 2,
      kanjiNote: '詰(막힐 힐) — 보통 히라가나로 표기',
      collocations: [{ jp: 'つまらない えいが', meaning: '재미없는 영화' }, { jp: 'つまらない ものですが', meaning: '변변찮은 것입니다만' }],
      examples: [
        { jp: 'テレビが つまらないので けしました。', romaji: 'terebi ga tsumaranai node keshimashita.', meaning: 'TV가 재미없어서 껐습니다.' },
        { jp: 'つまらない ものですが、どうぞ。', romaji: 'tsumaranai mono desu ga, douzo.', meaning: '변변찮은 선물입니다만, 받으세요.' },
        { jp: 'ひとりだと すこし つまらないです。', romaji: 'hitori da to sukoshi tsumaranai desu.', meaning: '혼자라면 조금 심심합니다.' }
      ]
    },
    {
      id: 'ia_029', category: 'i_adj', jp: 'あまい', kanji: '甘い', romaji: 'amai', meaning: '달다', emoji: '🍰',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '甘(달 감)',
      collocations: [{ jp: 'あまい もの', meaning: '단 음식(디저트)' }, { jp: 'あまい おさけ', meaning: '달콤한 술' }],
      examples: [
        { jp: 'わたしは あまい ものが だいすきです。', romaji: 'watashi wa amai mono ga daisuki desu.', meaning: '저는 단 음식을 매우 좋아합니다.' },
        { jp: 'この ケーキは あまり あまくなくて おいしいです。', romaji: 'kono keeki wa amari amakunakute oishii desu.', meaning: '이 케이크는 별로 달지 않아서 맛있습니다.' },
        { jp: 'あまい カクテルを ひとつ おねがいします。', romaji: 'amai kakuteru o hitotsu onegaishimasu.', meaning: '달콤한 칵테일 한 잔 부탁드립니다.' }
      ]
    },
    {
      id: 'ia_030', category: 'i_adj', jp: 'からい', kanji: '辛い', romaji: 'karai', meaning: '맵다', emoji: '🌶️',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '辛(매울 신) — 술맛이 드라이할 때는 からくち(辛口)라고 함',
      collocations: [{ jp: 'からい りょうり', meaning: '매운 요리' }, { jp: 'からい ものが にがて', meaning: '매운 음식을 잘 못 먹음' }],
      examples: [
        { jp: 'この カレーは とても からいです。', romaji: 'kono karee wa totemo karai desu.', meaning: '이 카레는 매우 맵습니다.' },
        { jp: 'かんこくの ひとには あまり からくないかも しれません。', romaji: 'kankoku no hito ni wa amari karakunai kamo shiremasen.', meaning: '한국 사람에게는 별로 맵지 않을지도 모릅니다.' },
        { jp: 'からい ものは だいじょうぶですか。', romaji: 'karai mono wa daijoubu desu ka.', meaning: '매운 음식은 괜찮으신가요?' }
      ]
    },
    {
      id: 'ia_031', category: 'i_adj', jp: 'しょっぱい', kanji: '塩っぱい', romaji: 'shoppai', meaning: '짜다', emoji: '🧂',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '塩(소금 염) — 관서 지방에서는 からい라고도 함',
      collocations: [{ jp: 'あじが しょっぱい', meaning: '간이 짜다' }, { jp: 'しょっぱい おつまみ', meaning: '짭짤한 안주' }],
      examples: [
        { jp: 'この スープは すこし しょっぱいです。', romaji: 'kono suupu wa sukoshi shoppai desu.', meaning: '이 수프는 조금 짭니다.' },
        { jp: 'ビールの おつまみには しょっぱい ものが あいます。', romaji: 'biiru no otsumami ni wa shoppai mono ga aimasu.', meaning: '맥주 안주에는 짭짤한 음식이 잘 어울립니다.' },
        { jp: 'しょっぱすぎたら おゆを いれて ください。', romaji: 'shoppasugitara oyu o irete kudasai.', meaning: '너무 짜면 뜨거운 물을 넣어 주세요.' }
      ]
    },
    {
      id: 'ia_032', category: 'i_adj', jp: 'にがい', kanji: '苦い', romaji: 'nigai', meaning: '쓰다 (맛)', emoji: '☕',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '苦(쓸 고) — 맛이나 경험이 쓰다는 뜻',
      collocations: [{ jp: 'にがい コーヒー', meaning: '쓴 커피' }, { jp: 'にがい くすり', meaning: '쓴 약' }],
      examples: [
        { jp: 'ブラックコーヒーは すこし にがいです。', romaji: 'burakku koohii wa sukoshi nigai desu.', meaning: '블랙커피는 조금 씁니다.' },
        { jp: 'まっちゃは にがいですが かおりが いいです。', romaji: 'maccha wa nigai desu ga kaori ga ii desu.', meaning: '말차는 쓰지만 향이 좋습니다.' },
        { jp: 'にがい くすりを みずで のみました。', romaji: 'nigai kusuri o mizu de nomimashita.', meaning: '쓴 약을 물로 마셨습니다.' }
      ]
    },
    {
      id: 'ia_033', category: 'i_adj', jp: 'すっぱい', kanji: '酸っぱい', romaji: 'suppai', meaning: '시다 (맛)', emoji: '🍋',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '酸(실 산)',
      collocations: [{ jp: 'すっぱい レモン', meaning: '신 레몬' }, { jp: 'あまずっぱい', meaning: '새콤달콤하다' }],
      examples: [
        { jp: 'この レモンサワーは とても すっぱいです。', romaji: 'kono remonsawaa wa totemo suppai desu.', meaning: '이 레몬사와는 매우 십니다.' },
        { jp: 'うめぼしは すっぱくて しょっぱいです。', romaji: 'umeboshi wa suppakute shoppai desu.', meaning: '우메보시는 시고 짭니다.' },
        { jp: 'すっぱい フルーツが すきです。', romaji: 'suppai furuutsu ga suki desu.', meaning: '신맛 나는 과일을 좋아합니다.' }
      ]
    },
    {
      id: 'ia_034', category: 'i_adj', jp: 'おもい', kanji: '重い', romaji: 'omoi', meaning: '무겁다', emoji: '🏋️',
      situation: ['공항', '지하철에서', '쇼핑·편의점'], level: 2,
      kanjiNote: '重(무거울 중)',
      collocations: [{ jp: 'にもつが おもい', meaning: '짐이 무겁다' }, { jp: 'おもい スーツケース', meaning: '무거운 캐리어' }],
      examples: [
        { jp: 'おみやげを たくさん かって かばんが おもいです。', romaji: 'omiyage o takusan katte kaban ga omoi desu.', meaning: '기념품을 많이 사서 가방이 무겁습니다.' },
        { jp: 'この スーツケースは 20キロも あって おもいです。', romaji: 'kono suutsukeesu wa nijukkiro mo atte omoi desu.', meaning: '이 캐리어는 20킬로나 나가서 무겁습니다.' },
        { jp: 'おもい にもつを もって くれて ありがとう。', romaji: 'omoi nimotsu o motte kurete arigatou.', meaning: '무거운 짐을 들어 주어서 고마워요.' }
      ]
    },
    {
      id: 'ia_035', category: 'i_adj', jp: 'かるい', kanji: '軽い', romaji: 'karui', meaning: '가볍다', emoji: '🪶',
      situation: ['공항', '쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: '軽(가벼울 경) — 무게나 식사량이 가벼울 때 사용',
      collocations: [{ jp: 'かるい かばん', meaning: '가벼운 가방' }, { jp: 'かるい しょくじ', meaning: '가벼운 식사' }],
      examples: [
        { jp: 'この かばんは とても かるくて もちやすいです。', romaji: 'kono kaban wa totemo karukute mochiyasui desu.', meaning: '이 가방은 매우 가볍고 들기 편합니다.' },
        { jp: 'おひるは パンで かるく すませました。', romaji: 'ohiru wa pan de karuku sumasemashita.', meaning: '점심은 빵으로 가볍게 해결했습니다.' },
        { jp: 'かるい おつまみを なにか たのみましょう。', romaji: 'karui otsumami o nanika tanomimashou.', meaning: '가벼운 안주를 뭔가 시킵시다.' }
      ]
    },
    {
      id: 'ia_036', category: 'i_adj', jp: 'ながい', kanji: '長い', romaji: 'nagai', meaning: '길다', emoji: '📏',
      situation: ['공항', '지하철에서', '일상대화'], level: 2,
      kanjiNote: '長(길 장) — 거리·길이·시간이 길 때 모두 사용',
      collocations: [{ jp: 'ながい れつ', meaning: '긴 줄' }, { jp: 'かみが ながい', meaning: '머리가 길다' }],
      examples: [
        { jp: 'にゅうこくしんさの れつが とても ながいです。', romaji: 'nyuukoku shinsa no retsu ga totemo nagai desu.', meaning: '입국 심사 줄이 매우 깁니다.' },
        { jp: 'かのじょは かみが ながくて きれいです。', romaji: 'kanojo wa kami ga nagakute kirei desu.', meaning: '그녀는 머리가 길고 예쁩니다.' },
        { jp: 'ひこうきに のる じかんが ながいです。', romaji: 'hikouki ni noru jikan ga nagai desu.', meaning: '비행기 타는 시간이 깁니다.' }
      ]
    },
    {
      id: 'ia_037', category: 'i_adj', jp: 'みじかい', kanji: '短い', romaji: 'mijikai', meaning: '짧다', emoji: '✂️',
      situation: ['일상대화', '쇼핑·편의점'], level: 2,
      kanjiNote: '短(짧을 단)',
      collocations: [{ jp: 'みじかい じかん', meaning: '짧은 시간' }, { jp: 'かみが みじかい', meaning: '머리가 짧다' }],
      examples: [
        { jp: 'みじかい じかんでしたが たのしかったです。', romaji: 'mijikai jikan deshita ga tanoshikatta desu.', meaning: '짧은 시간이었지만 즐거웠습니다.' },
        { jp: 'ふゆは ひるが みじかくて よるが ながいです。', romaji: 'fuyu wa hiru ga mijikakute yoru ga nagai desu.', meaning: '겨울은 낮이 짧고 밤이 깁니다.' },
        { jp: 'もう少し みじかい ズボンを さがしています。', romaji: 'mou sukoshi mijikai zubon o sagashite imasu.', meaning: '조금 더 짧은 바지를 찾고 있습니다.' }
      ]
    },
    {
      id: 'ia_038', category: 'i_adj', jp: 'ひろい', kanji: '広い', romaji: 'hiroi', meaning: '넓다', emoji: '🏟️',
      situation: ['공항', '식당·카페', '일상대화'], level: 2,
      kanjiNote: '広(넓을 광)',
      collocations: [{ jp: 'ひろい へや', meaning: '넓은 방' }, { jp: 'ひろい くうこう', meaning: '넓은 공항' }],
      examples: [
        { jp: 'この くうこうは とても ひろいですね。', romaji: 'kono kuukou wa totemo hiroi desu ne.', meaning: '이 공항은 매우 넓네요.' },
        { jp: 'ひろい せきに すわることが できました。', romaji: 'hiroi seki ni suwaru koto ga dekimashita.', meaning: '넓은 자리에 앉을 수 있었습니다.' },
        { jp: 'とうきょうは ひろくて みちに まよいそうです。', romaji: 'toukyou wa hirokute michi ni mayoisou desu.', meaning: '도쿄는 넓어서 길을 잃을 것 같습니다.' }
      ]
    },
    {
      id: 'ia_039', category: 'i_adj', jp: 'せまい', kanji: '狭い', romaji: 'semai', meaning: '좁다', emoji: '🚪',
      situation: ['이자카야', '지하철에서', '일상대화'], level: 2,
      kanjiNote: '狭(좁을 협)',
      collocations: [{ jp: 'せまい みち', meaning: '좁은 길' }, { jp: 'せまい おみせ', meaning: '좁은 가게' }],
      examples: [
        { jp: 'この いざかやは せまいですが ふんいきが いいです。', romaji: 'kono izakaya wa semai desu ga funiki ga ii desu.', meaning: '이 이자카야는 좁지만 분위기가 좋습니다.' },
        { jp: 'えきの かいさつが すこし せまいです。', romaji: 'eki no kaisatsu ga sukoshi semai desu.', meaning: '역 개찰구가 조금 좁습니다.' },
        { jp: 'せまい へやですが ゆっくり して ください。', romaji: 'semai heya desu ga yukkuri shite kudasai.', meaning: '좁은 방이지만 편히 쉬세요.' }
      ]
    },
    {
      id: 'ia_040', category: 'i_adj', jp: 'はやい', kanji: '速い', romaji: 'hayai', meaning: '빠르다 (속도)', emoji: '🚄',
      situation: ['지하철에서', '공항', '일상대화'], level: 2,
      kanjiNote: '速(빠를 속) — 탈것이나 움직임의 속도가 빠를 때 사용',
      collocations: [{ jp: 'あしが はやい', meaning: '발이 빠르다' }, { jp: 'しんかんせんは はやい', meaning: '신칸센은 빠르다' }],
      examples: [
        { jp: 'しんかんせんは ほんとうに 速いですね。', romaji: 'shinkansen wa hontou ni hayai desu ne.', meaning: '신칸센은 정말 빠르네요.' },
        { jp: 'この Wi-Fiは とても 速くて べんりです。', romaji: 'kono waifai wa totemo hayakute benri desu.', meaning: '이 와이파이는 매우 빨라서 편리합니다.' },
        { jp: 'かれは はなす スピードが すこし 速いです。', romaji: 'kare wa hanasu supiido ga sukoshi hayai desu.', meaning: '그는 말하는 속도가 조금 빠릅니다.' }
      ]
    },

    // ==================== 3레벨 (041 ~ 060) ====================
    {
      id: 'ia_041', category: 'i_adj', jp: 'あたたかい', kanji: '暖かい', romaji: 'atatakai', meaning: '따뜻하다 (날씨·마음)', emoji: '☀️',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '暖(따뜻할 난) — 음식·음료가 따뜻할 때는 温かい로 표기',
      collocations: [{ jp: 'あたたかい てんき', meaning: '따뜻한 날씨' }, { jp: 'あたたかい 飲み物', meaning: '따뜻한 음료' }],
      examples: [
        { jp: 'はるに なって だんだん あたたかく なりました。', romaji: 'haru ni natte dandan atatakaku narimashita.', meaning: '봄이 되어 점점 따뜻해졌습니다.' },
        { jp: 'あたたかい コーヒーを おねがいします。', romaji: 'atatakai koohii o onegaishimasu.', meaning: '따뜻한 커피로 부탁드립니다.' },
        { jp: 'みなさんの あたたかい 言葉に かんしゃします。', romaji: 'minasan no atatakai kotoba ni kansha shimasu.', meaning: '여러분의 따뜻한 말씀에 감사드립니다.' }
      ]
    },
    {
      id: 'ia_042', category: 'i_adj', jp: 'すずしい', kanji: '涼しい', romaji: 'suzushii', meaning: '시원하다 / 선선하다', emoji: '🍃',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '涼(서늘할 량)',
      collocations: [{ jp: 'すずしい かぜ', meaning: '시원한 바람' }, { jp: 'すずしく なる', meaning: '선선해지다' }],
      examples: [
        { jp: 'よるに なると すずしい かぜが ふきます。', romaji: 'yoru ni naru to suzushii kaze ga fukimasu.', meaning: '밤이 되면 선선한 바람이 붑니다.' },
        { jp: 'でんしゃの なかは エアコンが きいていて すずしいです。', romaji: 'densha no naka wa eakon ga kiite ite suzushii desu.', meaning: '전철 안은 에어컨이 잘 나와서 시원합니다.' },
        { jp: 'あきは すずしくて りょこうに ぴったりです。', romaji: 'aki wa suzushikute ryokou ni pittari desu.', meaning: '가을은 선선해서 여행하기에 딱 좋습니다.' }
      ]
    },
    {
      id: 'ia_043', category: 'i_adj', jp: 'あかるい', kanji: '明るい', romaji: 'akarui', meaning: '밝다', emoji: '💡',
      situation: ['새로운 만남·자기소개', '일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '明(밝을 명) — 조명과 성격 모두에 사용',
      collocations: [{ jp: 'あかるい せいかく', meaning: '밝은 성격' }, { jp: 'あかるい いろ', meaning: '밝은 색깔' }],
      examples: [
        { jp: 'かのじょは いつも あかるくて げんきです。', romaji: 'kanojo wa itsumo akarukute genki desu.', meaning: '그녀는 언제나 밝고 활기찹니다.' },
        { jp: 'もう少し あかるい いろの ふくが ほしいです。', romaji: 'mou sukoshi akarui iro no fuku ga hoshii desu.', meaning: '조금 더 밝은 색깔 옷을 갖고 싶습니다.' },
        { jp: 'この カフェは まどが おおきくて あかるいです。', romaji: 'kono kafe wa mado ga ookikute akarui desu.', meaning: '이 카페는 창문이 커서 밝습니다.' }
      ]
    },
    {
      id: 'ia_044', category: 'i_adj', jp: 'くらい', kanji: '暗い', romaji: 'kurai', meaning: '어둡다', emoji: '🌑',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '暗(어두울 암)',
      collocations: [{ jp: 'くらい みち', meaning: '어두운 길' }, { jp: 'くらく なる', meaning: '어두워지다' }],
      examples: [
        { jp: 'もう そとが くらく なりましたね。', romaji: 'mou soto ga kuraku narimashita ne.', meaning: '벌써 밖이 어두워졌네요.' },
        { jp: 'よる くらい みちを ひとりで あるくのは あぶないです。', romaji: 'yoru kurai michi o hitori de aruku no wa abunai desu.', meaning: '밤에 어두운 길을 혼자 걷는 것은 위험합니다.' },
        { jp: 'この へやは すこし くらいので でんきを つけましょう。', romaji: 'kono heya wa sukoshi kurai node denki o tsukemashou.', meaning: '이 방은 조금 어두우니 불을 켭시다.' }
      ]
    },
    {
      id: 'ia_045', category: 'i_adj', jp: 'つよい', kanji: '強い', romaji: 'tsuyoi', meaning: '강하다 / 세다', emoji: '💪',
      situation: ['이자카야', '일상대화'], level: 3,
      kanjiNote: '強(강할 강) — 술이 세거나 바람·마음이 강할 때 사용',
      collocations: [{ jp: 'おさけに つよい', meaning: '술이 세다' }, { jp: 'かぜが つよい', meaning: '바람이 세다' }],
      examples: [
        { jp: 'かれは おさけに とても つよいです。', romaji: 'kare wa osake ni totemo tsuyoi desu.', meaning: '그는 술이 매우 셉니다.' },
        { jp: 'きょうは かぜが つよいので きを つけて ください。', romaji: 'kyou wa kaze ga tsuyoi node ki o tsukete kudasai.', meaning: '오늘은 바람이 세니까 조심하세요.' },
        { jp: 'あめが つよく ふって います。', romaji: 'ame ga tsuyoku futte imasu.', meaning: '비가 세차게 내리고 있습니다.' }
      ]
    },
    {
      id: 'ia_046', category: 'i_adj', jp: 'よわい', kanji: '弱い', romaji: 'yowai', meaning: '약하다', emoji: '🥀',
      situation: ['이자카야', '일상대화'], level: 3,
      kanjiNote: '弱(약할 약)',
      collocations: [{ jp: 'おさけに よわい', meaning: '술이 약하다' }, { jp: 'からだが よわい', meaning: '몸이 약하다' }],
      examples: [
        { jp: 'わたしは おさけに よわいので ノンアルコールに します。', romaji: 'watashi wa osake ni yowai node nonarukooru ni shimasu.', meaning: '저는 술이 약해서 무알코올로 하겠습니다.' },
        { jp: 'あさに よわくて なかなか おきられません。', romaji: 'asa ni yowakute nakanaka okiraremasen.', meaning: '아침잠이 많아서(아침에 약해서) 좀처럼 일어나지 못합니다.' },
        { jp: 'さむさに よわいので ふゆは にがてです。', romaji: 'samusa ni yowai node fuyu wa nigate desu.', meaning: '추위에 약해서 겨울은 힘들어합니다.' }
      ]
    },
    {
      id: 'ia_047', category: 'i_adj', jp: 'ほしい', kanji: '欲しい', romaji: 'hoshii', meaning: '갖고 싶다 / 원하다', emoji: '🤩',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '欲(하고자 할 욕) — 대상 앞에 조사 が를 씀 (~が ほしい)',
      collocations: [{ jp: 'おみやげが ほしい', meaning: '기념품을 갖고 싶다' }, { jp: 'じかんが ほしい', meaning: '시간이 필요하다' }],
      examples: [
        { jp: 'にほんの げんていひんが ほしいです。', romaji: 'nihon no genteihin ga hoshii desu.', meaning: '일본 한정판 상품을 갖고 싶습니다.' },
        { jp: 'いま いちばん ほしい ものは なんですか。', romaji: 'ima ichiban hoshii mono wa nan desu ka.', meaning: '지금 가장 갖고 싶은 물건은 무엇인가요?' },
        { jp: 'もう すこし やすむ じかんが ほしいです。', romaji: 'mou sukoshi yasumu jikan ga hoshii desu.', meaning: '조금 더 쉴 시간이 필요합니다.' }
      ]
    },
    {
      id: 'ia_048', category: 'i_adj', jp: 'ねむい', kanji: '眠い', romaji: 'nemui', meaning: '졸리다', emoji: '😴',
      situation: ['지하철에서', '공항', '일상대화'], level: 3,
      kanjiNote: '眠(잘 면)',
      collocations: [{ jp: 'すごく ねむい', meaning: '엄청 졸리다' }, { jp: 'ねむく なる', meaning: '졸려지다' }],
      examples: [
        { jp: 'あさ はやく おきたので とても ねむいです。', romaji: 'asa hayaku okita node totemo nemui desu.', meaning: '아침 일찍 일어나서 매우 졸립니다.' },
        { jp: 'ごはんを たべた あとは いつも ねむく なります。', romaji: 'gohan o tabeta ato wa itsumo nemuku narimasu.', meaning: '밥을 먹은 뒤에는 언제나 졸려집니다.' },
        { jp: 'でんしゃの なかで ねむくて うとうとしました。', romaji: 'densha no naka de nemukute utouto shimashita.', meaning: '전철 안에서 졸려서 꾸벅꾸벅 졸았습니다.' }
      ]
    },
    {
      id: 'ia_049', category: 'i_adj', jp: 'いたい', kanji: '痛い', romaji: 'itai', meaning: '아프다', emoji: '🤕',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '痛(아플 통) — 신체 부위 + が いたい 형태로 사용',
      collocations: [{ jp: 'あたまが いたい', meaning: '머리가 아프다' }, { jp: 'あしが いたい', meaning: '다리가 아프다' }],
      examples: [
        { jp: 'たくさん あるいたので あしが いたいです。', romaji: 'takusan aruita node ashi ga itai desu.', meaning: '많이 걸어서 다리가 아픕니다.' },
        { jp: 'のどが いたいので ドラッグストアで くすりを かいます。', romaji: 'nodo ga itai node doraggusutoa de kusuri o kaimasu.', meaning: '목이 아파서 드럭스토어에서 약을 삽니다.' },
        { jp: 'おなかが いたくて なにも たべられません。', romaji: 'onaka ga itakute nanimo taberaremasen.', meaning: '배가 아파서 아무것도 먹을 수 없습니다.' }
      ]
    },
    {
      id: 'ia_050', category: 'i_adj', jp: 'わかい', kanji: '若い', romaji: 'wakai', meaning: '젊다 / 어리다', emoji: '🧑',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '若(젊을 약)',
      collocations: [{ jp: 'わかい ひと', meaning: '젊은 사람' }, { jp: 'わかく みえる', meaning: '젊어 보이다' }],
      examples: [
        { jp: 'その おみせは わかい ひとに にんきが あります。', romaji: 'sono omise wa wakai hito ni ninki ga arimasu.', meaning: '그 가게는 젊은 사람들에게 인기가 있습니다.' },
        { jp: 'とても わかく みえますね。', romaji: 'totemo wakaku miemasu ne.', meaning: '매우 젊어 보이시네요.' },
        { jp: 'わかい うちに いろいろな くにへ いきたいです。', romaji: 'wakai uchi ni iroirona kuni e ikitai desu.', meaning: '젊을 때 여러 나라에 가고 싶습니다.' }
      ]
    },
    {
      id: 'ia_051', category: 'i_adj', jp: 'かわいい', kanji: '可愛い', romaji: 'kawaii', meaning: '귀엽다', emoji: '🧸',
      situation: ['쇼핑·편의점', '일상대화', '식당·카페'], level: 3,
      kanjiNote: '可(옳을 가) + 愛(사랑 애) — 보통 히라가나로 표기',
      collocations: [{ jp: 'かわいい ざっか', meaning: '귀여운 잡화' }, { jp: 'すごく かわいい', meaning: '엄청 귀엽다' }],
      examples: [
        { jp: 'この キーホルダー、とても かわいいですね。', romaji: 'kono kiihorudaa, totemo kawaii desu ne.', meaning: '이 열쇠고리, 매우 귀엽네요.' },
        { jp: 'かわいい カフェで しゃしんを とりました。', romaji: 'kawaii kafe de shashin o torimashita.', meaning: '귀여운 카페에서 사진을 찍었습니다.' },
        { jp: 'その いぬは ほんとうに かわいいです。', romaji: 'sono inu wa hontou ni kawaii desu.', meaning: '그 강아지는 정말 귀엽습니다.' }
      ]
    },
    {
      id: 'ia_052', category: 'i_adj', jp: 'かっこいい', kanji: '格好いい', romaji: 'kakkoii', meaning: '멋있다 / 잘생기다', emoji: '😎',
      situation: ['쇼핑·편의점', '새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '格(격식 격) + 好(좋을 호) — 활용 시 かっこよくない, かっこよかった',
      collocations: [{ jp: 'かっこいい ジャケット', meaning: '멋진 재킷' }, { jp: 'かっこいい ひと', meaning: '멋있는 사람' }],
      examples: [
        { jp: 'その ジャケット、とても かっこいいですね。', romaji: 'sono jaketto, totemo kakkoii desu ne.', meaning: '그 재킷, 매우 멋지네요.' },
        { jp: 'しんかんせんの デザインは かっこいいです。', romaji: 'shinkansen no dezain wa kakkoii desu.', meaning: '신칸센 디자인은 멋있습니다.' },
        { jp: 'にほんごが じょうずで かっこいいです。', romaji: 'nihongo ga jouzu de kakkoii desu.', meaning: '일본어를 잘해서 멋집니다.' }
      ]
    },
    {
      id: 'ia_053', category: 'i_adj', jp: 'すごい', kanji: '凄い', romaji: 'sugoi', meaning: '대단하다 / 굉장하다', emoji: '😲',
      situation: ['일상대화', '지하철에서', '식당·카페'], level: 3,
      kanjiNote: '凄(쓸쓸할 처/굉장할 처) — 구어체에서는 すっごく로 강조',
      collocations: [{ jp: 'すごい ひと', meaning: '대단한 사람' }, { jp: 'すごい ぎょうれつ', meaning: '엄청난 대기 줄' }],
      examples: [
        { jp: 'えきの まえに すごい ぎょうれつが できて います。', romaji: 'eki no mae ni sugoi gyouretsu ga dekite imasu.', meaning: '역 앞에 엄청난 대기 줄이 서 있습니다.' },
        { jp: 'にほんごが ぺらぺらで すごいですね。', romaji: 'nihongo ga perapera de sugoi desu ne.', meaning: '일본어가 유창해서 대단하시네요.' },
        { jp: 'きのうは あめが すごかったです。', romaji: 'kinou wa ame ga sugokatta desu.', meaning: '어제는 비가 엄청나게 왔습니다.' }
      ]
    },
    {
      id: 'ia_054', category: 'i_adj', jp: 'ひどい', kanji: '酷い', romaji: 'hidoi', meaning: '심하다 / 너무하다', emoji: '😫',
      situation: ['지하철에서', '일상대화'], level: 3,
      kanjiNote: '酷(혹독할 혹)',
      collocations: [{ jp: 'ひどい じゅうたい', meaning: '극심한 정체' }, { jp: 'ひどい あめ', meaning: '심한 비' }],
      examples: [
        { jp: 'あさの ラッシュが ひどくて うごけませんでした。', romaji: 'asa no rasshu ga hidokute ugokemasen deshita.', meaning: '아침 출근길 혼잡이 심해서 움직일 수 없었습니다.' },
        { jp: 'きのうは ひどい かぜを ひきました。', romaji: 'kinou wa hidoi kaze o hikimashita.', meaning: '어제는 심한 감기에 걸렸습니다.' },
        { jp: 'そんな いいかたは ひどいですよ。', romaji: 'sonna iikata wa hidoi desu yo.', meaning: '그런 말투는 너무해요.' }
      ]
    },
    {
      id: 'ia_055', category: 'i_adj', jp: 'うるさい', kanji: '五月蝿い', romaji: 'urusai', meaning: '시끄럽다', emoji: '🙉',
      situation: ['이자카야', '지하철에서', '일상대화'], level: 3,
      kanjiNote: '음력 5월의 파리처럼 성가시다는 뜻에서 유래 — 보통 히라가나 표기',
      collocations: [{ jp: 'こえが うるさい', meaning: '목소리가 시끄럽다' }, { jp: 'まわりの おとが うるさい', meaning: '주변 소리가 시끄럽다' }],
      examples: [
        { jp: 'ちかくの せきが すこし うるさいですね。', romaji: 'chikaku no seki ga sukoshi urusai desu ne.', meaning: '근처 자리가 조금 시끄럽네요.' },
        { jp: 'こうじの おとが うるさくて ねむれません。', romaji: 'kouji no oto ga urusakute nemuremasen.', meaning: '공사 소리가 시끄러워서 잠을 잘 수 없습니다.' },
        { jp: 'でんしゃの なかでは うるさく しないように します。', romaji: 'densha no naka de wa urusaku shinai you ni shimasu.', meaning: '전철 안에서는 시끄럽게 하지 않도록 합니다.' }
      ]
    },
    {
      id: 'ia_056', category: 'i_adj', jp: 'きたない', kanji: '汚い', romaji: 'kitanai', meaning: '더럽다', emoji: '🗑️',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '汚(더러울 오)',
      collocations: [{ jp: 'てが きたない', meaning: '손이 더럽다' }, { jp: 'じが きたない', meaning: '글씨가 악필이다' }],
      examples: [
        { jp: 'あめで くつが きたなく なりました。', romaji: 'ame de kutsu ga kitanaku narimashita.', meaning: '비 때문에 신발이 더러워졌습니다.' },
        { jp: 'てが きたないので あらって きます。', romaji: 'te ga kitanai node aratte kimasu.', meaning: '손이 더러우니까 씻고 오겠습니다.' },
        { jp: 'わたしは じが きたなくて はずかしいです。', romaji: 'watashi wa ji ga kitanakute hazukashii desu.', meaning: '저는 글씨가 못생겨서(악필이라) 부끄럽습니다.' }
      ]
    },
    {
      id: 'ia_057', category: 'i_adj', jp: 'うつくしい', kanji: '美しい', romaji: 'utsukushii', meaning: '아름답다', emoji: '🌸',
      situation: ['일상대화', '공항'], level: 3,
      kanjiNote: '美(아름다울 미) — きれい보다 격식 있고 감동적인 아름다움',
      collocations: [{ jp: 'うつくしい けしき', meaning: '아름다운 경치' }, { jp: 'うつくしい まち', meaning: '아름다운 도시' }],
      examples: [
        { jp: 'ひこうきから みた ふじさんは とても うつくしかったです。', romaji: 'hikouki kara mita fujisan wa totemo utsukushikatta desu.', meaning: '비행기에서 본 후지산은 매우 아름다웠습니다.' },
        { jp: 'さくらの きせつは まちが うつくしいです。', romaji: 'sakura no kisetsu wa machi ga utsukushii desu.', meaning: '벚꽃 계절에는 거리가 아름답습니다.' },
        { jp: 'うつくしい おんがくを きいて リラックスします。', romaji: 'utsukushii ongaku o kiite rirakkusu shimasu.', meaning: '아름다운 음악을 들으며 휴식합니다.' }
      ]
    },
    {
      id: 'ia_058', category: 'i_adj', jp: 'ただしい', kanji: '正しい', romaji: 'tadashii', meaning: '옳다 / 바르다 / 정확하다', emoji: '✅',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '正(바를 정)',
      collocations: [{ jp: 'ただしい こたえ', meaning: '정답' }, { jp: 'ただしい みち', meaning: '올바른 길' }],
      examples: [
        { jp: 'この ほーむで ただしいですか。', romaji: 'kono hoomu de tadashii desu ka.', meaning: '이 승강장이 맞나요(정확한가요)?' },
        { jp: 'ただしい にほんごの つかいかたを べんきょうします。', romaji: 'tadashii nihongo no tsukaikata o benkyou shimasu.', meaning: '올바른 일본어 사용법을 공부합니다.' },
        { jp: 'かれの いけんが ただしいと おもいます。', romaji: 'kare no iken ga tadashii to omoimasu.', meaning: '그의 의견이 옳다고 생각합니다.' }
      ]
    },
    {
      id: 'ia_059', category: 'i_adj', jp: 'あぶない', kanji: '危ない', romaji: 'abunai', meaning: '위험하다', emoji: '⚠️',
      situation: ['지하철에서', '일상대화'], level: 3,
      kanjiNote: '危(위태할 위)',
      collocations: [{ jp: 'あぶない ばしょ', meaning: '위험한 장소' }, { jp: 'あぶないですから', meaning: '위험하니까' }],
      examples: [
        { jp: 'あぶないですから きいろい せんの うちがわに さがって ください。', romaji: 'abunai desu kara kiiroi sen no uchigawa ni sagatte kudasai.', meaning: '위험하니까 노란 선 안쪽으로 물러나 주세요.' },
        { jp: 'あるきスマホは とても あぶないです。', romaji: 'arukisumaho wa totemo abunai desu.', meaning: '걸으면서 스마트폰을 보는 것은 매우 위험합니다.' },
        { jp: 'あめが ふって みちが すべりやすく あぶないです。', romaji: 'ame ga futte michi ga suberiyasuku abunai desu.', meaning: '비가 와서 길이 미끄러워 위험합니다.' }
      ]
    },
    {
      id: 'ia_060', category: 'i_adj', jp: 'めずらしい', kanji: '珍しい', romaji: 'mezurashii', meaning: '드물다 / 진귀하다 / 신기하다', emoji: '🦄',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 3,
      kanjiNote: '珍(보배 진)',
      collocations: [{ jp: 'めずらしい おみやげ', meaning: '특이한 기념품' }, { jp: 'めずらしい りょうり', meaning: '진귀한 요리' }],
      examples: [
        { jp: 'この ちいきだけの めずらしい おかしを かいました。', romaji: 'kono chiiki dake no mezurashii okashi o kaimashita.', meaning: '이 지역만의 특이한 과자를 샀습니다.' },
        { jp: 'きょうは めずらしく はやく おきましたね。', romaji: 'kyou wa mezurashiku hayaku okimashita ne.', meaning: '오늘은 드물게 일찍 일어났네요.' },
        { jp: 'めずらしい メニューが たくさん あります。', romaji: 'mezurashii menyuu ga takusan arimasu.', meaning: '신기한 메뉴가 많이 있습니다.' }
      ]
    },

    // ==================== 4레벨 (061 ~ 080) ====================
    {
      id: 'ia_061', category: 'i_adj', jp: 'すばらしい', kanji: '素晴らしい', romaji: 'subarashii', meaning: '훌륭하다 / 멋지다', emoji: '🌟',
      situation: ['일상대화', '새로운 만남·자기소개', '식당·카페'], level: 4,
      kanjiNote: '素(본디 소) + 晴(갤 청) — 칭찬·감탄할 때 자주 쓰는 표현',
      collocations: [{ jp: 'すばらしい けいけん', meaning: '훌륭한 경험' }, { jp: 'すばらしい サービス', meaning: '훌륭한 서비스' }],
      examples: [
        { jp: 'この レストランは りょうりも サービスも すばらしいです。', romaji: 'kono resutoran wa ryouri mo saabisu mo subarashii desu.', meaning: '이 레스토랑은 요리도 서비스도 훌륭합니다.' },
        { jp: 'すばらしい けしきに かんどうしました。', romaji: 'subarashii keshiki ni kandou shimashita.', meaning: '멋진 경치에 감동했습니다.' },
        { jp: 'すばらしい アイデアですね。', romaji: 'subarashii aidea desu ne.', meaning: '훌륭한 아이디어네요.' }
      ]
    },
    {
      id: 'ia_062', category: 'i_adj', jp: 'はずかしい', kanji: '恥ずかしい', romaji: 'hazukashii', meaning: '부끄럽다 / 창피하다', emoji: '😳',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '恥(부끄러울 치)',
      collocations: [{ jp: 'はずかしい けいけん', meaning: '창피한 경험' }, { jp: 'はずかしくて いえない', meaning: '부끄러워서 말 못 하다' }],
      examples: [
        { jp: 'ひとまえで はなすのは すこし はずかしいです。', romaji: 'hitomae de hanasu no wa sukoshi hazukashii desu.', meaning: '사람들 앞에서 말하는 것은 조금 부끄럽습니다.' },
        { jp: 'まちがえて しまって とても はずかしかったです。', romaji: 'machigaete shimatte totemo hazukashikatta desu.', meaning: '실수해 버려서 매우 창피했습니다.' },
        { jp: 'はずかしがらずに どんどん はなして ください。', romaji: 'hazukashigarazu ni dondon hanashite kudasai.', meaning: '부끄러워하지 말고 자꾸 말해 보세요.' }
      ]
    },
    {
      id: 'ia_063', category: 'i_adj', jp: 'うらやましい', kanji: '羨ましい', romaji: 'urayamashii', meaning: '부럽다', emoji: '🥹',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '羨(부러워할 선)',
      collocations: [{ jp: 'ほんとうに うらやましい', meaning: '정말 부럽다' }, { jp: 'うらやましく おもう', meaning: '부럽게 여기다' }],
      examples: [
        { jp: 'いっかげつも にほんに りょこうできるなんて うらやましいです。', romaji: 'ikkagetsu mo nihon ni ryokou dekiru nante urayamashii desu.', meaning: '한 달이나 일본을 여행할 수 있다니 부럽습니다.' },
        { jp: 'にほんごが じょうずで ほんとうに うらやましいです。', romaji: 'nihongo ga jouzu de hontou ni urayamashii desu.', meaning: '일본어를 잘해서 정말 부럽습니다.' },
        { jp: 'いつも げんきで うらやましいですね。', romaji: 'itsumo genki de urayamashii desu ne.', meaning: '언제나 활기차서 부럽네요.' }
      ]
    },
    {
      id: 'ia_064', category: 'i_adj', jp: 'なつかしい', kanji: '懐かしい', romaji: 'natsukashii', meaning: '그립다 (추억이 떠오르다)', emoji: '🎞️',
      situation: ['일상대화', '이자카야'], level: 4,
      kanjiNote: '懐(품을 회) — 옛날 물건·노래·장소를 보고 반가울 때 사용',
      collocations: [{ jp: 'なつかしい うた', meaning: '그리운 노래' }, { jp: 'なつかしい ばしょ', meaning: '그리운 장소' }],
      examples: [
        { jp: 'この うたを きくと がくせいじだいを おもいだして なつかしいです。', romaji: 'kono uta o kiku to gakusei jidai o omoidashite natsukashii desu.', meaning: '이 노래를 들으면 학창 시절이 떠올라 그립습니다.' },
        { jp: 'ごねんぶりに きて とても なつかしいです。', romaji: 'gonenburi ni kite totemo natsukashii desu.', meaning: '5년 만에 와서 매우 감회가 새롭습니다.' },
        { jp: 'なつかしい ともだちと いざかやで のみました。', romaji: 'natsukashii tomodachi to izakaya de nomimashita.', meaning: '그리운 친구와 이자카야에서 술을 마셨습니다.' }
      ]
    },
    {
      id: 'ia_065', category: 'i_adj', jp: 'さびしい', kanji: '寂しい', romaji: 'sabishii', meaning: '외롭다 / 쓸쓸하다', emoji: '🍂',
      situation: ['일상대화', '공항'], level: 4,
      kanjiNote: '寂(고요할 적) — さみしい라고 발음하기도 함',
      collocations: [{ jp: 'ひとりだと さびしい', meaning: '혼자라 외롭다' }, { jp: 'さびしく なる', meaning: '쓸쓸해지다' }],
      examples: [
        { jp: 'りょこうが おわって かえる ときは いつも さびしいです。', romaji: 'ryokou ga owatte kaeru toki wa itsumo sabishii desu.', meaning: '여행이 끝나고 돌아갈 때는 언제나 아쉽고 쓸쓸합니다.' },
        { jp: 'ともだちが いないと すこし さびしいです。', romaji: 'tomodachi ga inai to sukoshi sabishii desu.', meaning: '친구가 없으면 조금 외롭습니다.' },
        { jp: 'くうこうで みおくる ときは さびしく なります。', romaji: 'kuukou de miokuru toki wa sabishiku narimasu.', meaning: '공항에서 배웅할 때는 쓸쓸해집니다.' }
      ]
    },
    {
      id: 'ia_066', category: 'i_adj', jp: 'こわい', kanji: '怖い', romaji: 'kowai', meaning: '무섭다 / 두렵다', emoji: '😱',
      situation: ['공항', '일상대화'], level: 4,
      kanjiNote: '怖(두려워할 포)',
      collocations: [{ jp: 'ひこうきが こわい', meaning: '비행기가 무섭다' }, { jp: 'こわい えいが', meaning: '무서운 영화' }],
      examples: [
        { jp: 'ひこうきが ゆれると すこし こわいです。', romaji: 'hikouki ga yureru to sukoshi kowai desu.', meaning: '비행기가 흔들리면 조금 무섭습니다.' },
        { jp: 'しらない みちに ひとりで いくのは こわかったです。', romaji: 'shiranai michi ni hitori de iku no wa kowakatta desu.', meaning: '모르는 길에 혼자 가는 것은 무서웠습니다.' },
        { jp: 'こわい はなしは あまり とくいではありません。', romaji: 'kowai hanashi wa amari tokui de wa arimasen.', meaning: '무서운 이야기는 별로 좋아하지 않습니다.' }
      ]
    },
    {
      id: 'ia_067', category: 'i_adj', jp: 'くわしい', kanji: '詳しい', romaji: 'kuwashii', meaning: '자세하다 / 잘 알다', emoji: '🧐',
      situation: ['새로운 만남·자기소개', '일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: '詳(자세할 상) — ~に くわしい는 "~에 대해 잘 안다"',
      collocations: [{ jp: 'にほんに くわしい', meaning: '일본에 대해 잘 안다' }, { jp: 'くわしい せつめい', meaning: '자세한 설명' }],
      examples: [
        { jp: 'かれは とうきょうの おいしい おみせに とても くわしいです。', romaji: 'kare wa toukyou no oishii omise ni totemo kuwashii desu.', meaning: '그는 도쿄의 맛집에 대해 매우 잘 압니다.' },
        { jp: 'てんいんさんが くわしく せつめいして くれました。', romaji: 'teninsan ga kuwashiku setsumei shite kuremashita.', meaning: '점원분이 자세하게 설명해 주셨습니다.' },
        { jp: 'くわしい ことは ホームページを ごらん ください。', romaji: 'kuwashii koto wa hoomupeeji o goran kudasai.', meaning: '자세한 내용은 홈페이지를 봐 주세요.' }
      ]
    },
    {
      id: 'ia_068', category: 'i_adj', jp: 'きびしい', kanji: '厳しい', romaji: 'kibishii', meaning: '엄격하다 / 혹독하다 / 빠듯하다', emoji: '厳しい',
      situation: ['공항', '일상대화'], level: 4,
      kanjiNote: '厳(엄할 엄) — 규칙·날씨·일정 등이 빡빡할 때 사용',
      collocations: [{ jp: 'ルールが きびしい', meaning: '규칙이 엄격하다' }, { jp: 'じかんが きびしい', meaning: '시간이 빠듯하다' }],
      examples: [
        { jp: 'くうこうの にもつチェックは とても きびしいです。', romaji: 'kuukou no nimotsu chekku wa totemo kibishii desu.', meaning: '공항의 수하물 검사는 매우 엄격합니다.' },
        { jp: 'のりかえの じかんが 5ふんしか なくて きびしいです。', romaji: 'norikae no jikan ga gofun shika nakute kibishii desu.', meaning: '환승 시간이 5분밖에 없어서 빠듯합니다.' },
        { jp: 'きょうは さむさが きびしいですね。', romaji: 'kyou wa samusa ga kibishii desu ne.', meaning: '오늘은 추위가 매섭네요.' }
      ]
    },
    {
      id: 'ia_069', category: 'i_adj', jp: 'まずい', kanji: '不味い', romaji: 'mazui', meaning: '맛없다 / 곤란하다', emoji: '🤢',
      situation: ['식당·카페', '일상대화'], level: 4,
      kanjiNote: '不(아닐 부) + 味(맛 미) — 상황이 안 좋을 때 "큰일이다/곤란하다"로도 씀',
      collocations: [{ jp: 'あじが まずい', meaning: '맛이 없다' }, { jp: 'じょうきょうが まずい', meaning: '상황이 안 좋다' }],
      examples: [
        { jp: 'この くすりは とても まずいです。', romaji: 'kono kusuri wa totemo mazui desu.', meaning: '이 약은 매우 맛없습니다.' },
        { jp: 'しゅうでんに おくれそうで まずいです。', romaji: 'shuuden ni okuresou de mazui desu.', meaning: '막차에 늦을 것 같아서 큰일입니다.' },
        { jp: 'まずい ことを いって しまいました。', romaji: 'mazui koto o itte shimaimashita.', meaning: '곤란한 말을 해 버렸습니다.' }
      ]
    },
    {
      id: 'ia_070', category: 'i_adj', jp: 'うまい', kanji: '上手い', romaji: 'umai', meaning: '능숙하다 / 맛있다 (구어)', emoji: '👌',
      situation: ['이자카야', '일상대화'], level: 4,
      kanjiNote: '上(위 상) + 手(손 수) — 음식에는 旨い로 쓰며 "끝내주게 맛있다"는 뉘앙스',
      collocations: [{ jp: 'にほんごが うまい', meaning: '일본어를 잘한다' }, { jp: 'ビールが うまい', meaning: '맥주가 끝내준다' }],
      examples: [
        { jp: 'しごとの あとの なまビールは ほんとうに うまい！', romaji: 'shigoto no ato no namabiiru wa hontou ni umai!', meaning: '퇴근 후 생맥주는 정말 끝내준다!' },
        { jp: 'かれは おりょうりが とても うまいです。', romaji: 'kare wa oryouri ga totemo umai desu.', meaning: '그는 요리를 매우 잘합니다.' },
        { jp: 'うまい せつめいかたですね。', romaji: 'umai setsumeikata desu ne.', meaning: '능숙한 설명 방식이네요.' }
      ]
    },
    {
      id: 'ia_071', category: 'i_adj', jp: 'こい', kanji: '濃い', romaji: 'koi', meaning: '진하다 / 간이 세다', emoji: '☕',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: '濃(짙을 농) — 커피 농도·국물 간·색깔이 진할 때 사용',
      collocations: [{ jp: 'こい コーヒー', meaning: '진한 커피' }, { jp: 'あじが こい', meaning: '간이 세다' }],
      examples: [
        { jp: 'あさは こい コーヒーを のみます。', romaji: 'asa wa koi koohii o nomimasu.', meaning: '아침에는 진한 커피를 마십니다.' },
        { jp: 'この ラーメンは スープの あじが こいです。', romaji: 'kono raamen wa suupu no aji ga koi desu.', meaning: '이 라멘은 국물 맛이 진합니다.' },
        { jp: 'こい おちゃを いれて ください。', romaji: 'koi ocha o irete kudasai.', meaning: '진한 차를 우려 주세요.' }
      ]
    },
    {
      id: 'ia_072', category: 'i_adj', jp: 'うすい', kanji: '薄い', romaji: 'usui', meaning: '연하다 / 얇다 / 싱겁다', emoji: '📄',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '薄(엷을 박) — 맛·색이 연하거나 두께가 얇을 때 사용',
      collocations: [{ jp: 'あじが うすい', meaning: '간이 싱겁다' }, { jp: 'うすい コート', meaning: '얇은 코트' }],
      examples: [
        { jp: 'この コーヒーは すこし うすいですね。', romaji: 'kono koohii wa sukoshi usui desu ne.', meaning: '이 커피는 조금 연하네요.' },
        { jp: 'うすくて かるい ジャケットを さがしています。', romaji: 'usukute karui jaketto o sagashite imasu.', meaning: '얇고 가벼운 재킷을 찾고 있습니다.' },
        { jp: 'あじが うすい ときは しょうゆを 少したして ください。', romaji: 'aji ga usui toki wa shouyu o sukoshi tashite kudasai.', meaning: '간이 싱거울 때는 간장을 조금 더 넣어 주세요.' }
      ]
    },
    {
      id: 'ia_073', category: 'i_adj', jp: 'ふとい', kanji: '太い', romaji: 'futoi', meaning: '굵다 / 두껍다 (원통형)', emoji: '🪵',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '太(클 태/굵을 태) — 면발·펜·다리 등이 굵을 때 사용',
      collocations: [{ jp: 'ふとい めん', meaning: '굵은 면발' }, { jp: 'ふとい ペン', meaning: '굵은 펜' }],
      examples: [
        { jp: 'うどんは めんが ふとくて もちもちして います。', romaji: 'udon wa men ga futokute mochimochi shite imasu.', meaning: '우동은 면이 굵고 쫄깃쫄깃합니다.' },
        { jp: 'もう少し ふとい ペンで かいて ください。', romaji: 'mou sukoshi futoi pen de kaite kudasai.', meaning: '조금 더 굵은 펜으로 적어 주세요.' },
        { jp: 'ふとい ストローが ついて います。', romaji: 'futoi sutoroo ga tsuite imasu.', meaning: '굵은 빨대가 붙어 있습니다.' }
      ]
    },
    {
      id: 'ia_074', category: 'i_adj', jp: 'ほそい', kanji: '細い', romaji: 'hosoi', meaning: '가늘다 / 날씬하다', emoji: '🧵',
      situation: ['식당·카페', '지하철에서', '쇼핑·편의점'], level: 4,
      kanjiNote: '細(가늘 세) — 길·면·체형 등이 가늘 때 사용',
      collocations: [{ jp: 'ほそい みち', meaning: '좁고 가는 골목길' }, { jp: 'ほそい めん', meaning: '가는 면발' }],
      examples: [
        { jp: 'この ほそい みちを まっすぐ いくと おみせが あります。', romaji: 'kono hosoi michi o massugu iku to omise ga arimasu.', meaning: '이 좁은 골목길을 똑바로 가면 가게가 있습니다.' },
        { jp: 'とんこつラーメンは ほそい めんが おおいです。', romaji: 'tonkotsu raamen wa hosoi men ga ooi desu.', meaning: '돈코츠 라멘은 가는 면발이 많습니다.' },
        { jp: 'かのじょは とても ほそいですね。', romaji: 'kanojo wa totemo hosoi desu ne.', meaning: '그녀는 매우 날씬하네요.' }
      ]
    },
    {
      id: 'ia_075', category: 'i_adj', jp: 'かたい', kanji: '硬い', romaji: 'katai', meaning: '딱딱하다 / 굳다', emoji: '🪨',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '硬(굳을 경) — 음식 식감이나 물체가 딱딱할 때 (격식 차릴 때는 堅い)',
      collocations: [{ jp: 'かたい パン', meaning: '딱딱한 빵' }, { jp: 'めんが かたい', meaning: '면이 꼬들꼬들하다' }],
      examples: [
        { jp: 'ラーメンの めんは かたい ほうが すきです。', romaji: 'raamen no men wa katai hou ga suki desu.', meaning: '라멘 면은 꼬들꼬들한(단단한) 쪽을 좋아합니다.' },
        { jp: 'この パンは すこし かたいですね。', romaji: 'kono pan wa sukoshi katai desu ne.', meaning: '이 빵은 조금 딱딱하네요.' },
        { jp: 'いすが かたくて おしりが いたいです。', romaji: 'isu ga katakute oshiri ga itai desu.', meaning: '의자가 딱딱해서 엉덩이가 아픕니다.' }
      ]
    },
    {
      id: 'ia_076', category: 'i_adj', jp: 'やわらかい', kanji: '柔らかい', romaji: 'yawarakai', meaning: '부드럽다 / 연하다', emoji: '☁️',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '柔(부드러울 유) — 고기 육질·빵·촉감이 부드러울 때 사용',
      collocations: [{ jp: 'やわらかい おにく', meaning: '부드러운 고기' }, { jp: 'やわらかい タオル', meaning: '부드러운 수건' }],
      examples: [
        { jp: 'この おにくは 口の なかで とけるほど やわらかいです。', romaji: 'kono oniku wa kuchi no naka de tokeru hodo yawarakai desu.', meaning: '이 고기는 입안에서 녹을 정도로 부드럽습니다.' },
        { jp: 'やわらかい パンを かいました。', romaji: 'yawarakai pan o kaimashita.', meaning: '부드러운 빵을 샀습니다.' },
        { jp: 'かのじょは やわらかい ふんいきの ひとです。', romaji: 'kanojo wa yawarakai funiki no hito desu.', meaning: '그녀는 부드러운 분위기의 사람입니다.' }
      ]
    },
    {
      id: 'ia_077', category: 'i_adj', jp: 'ふかい', kanji: '深い', romaji: 'fukai', meaning: '깊다', emoji: '🌊',
      situation: ['일상대화', '식당·카페'], level: 4,
      kanjiNote: '深(깊을 심) — 물 깊이·맛·의미가 깊을 때 모두 사용',
      collocations: [{ jp: 'あじが ふかい', meaning: '맛이 깊다' }, { jp: 'いみが ふかい', meaning: '의미가 깊다' }],
      examples: [
        { jp: 'この スープは とても ふかい あじが します。', romaji: 'kono suupu wa totemo fukai aji ga shimasu.', meaning: '이 수프는 매우 깊은 맛이 납니다.' },
        { jp: 'きょうは とても いみふかい けいけんが できました。', romaji: 'kyou wa totemo imifukai keiken ga dekimashita.', meaning: '오늘은 매우 의미 깊은 경험을 할 수 있었습니다.' },
        { jp: 'ここは みずが ふかいので きを つけて ください。', romaji: 'koko wa mizu ga fukai node ki o tsukete kudasai.', meaning: '여기는 물이 깊으니 조심하세요.' }
      ]
    },
    {
      id: 'ia_078', category: 'i_adj', jp: 'あさい', kanji: '浅い', romaji: 'asai', meaning: '얕다 / 짧다 (경험·잠)', emoji: '🏖️',
      situation: ['일상대화'], level: 4,
      kanjiNote: '浅(얕을 천)',
      collocations: [{ jp: 'ねむりが あさい', meaning: '잠이 얕다' }, { jp: 'けいけんが あさい', meaning: '경험이 짧다' }],
      examples: [
        { jp: 'きのうは ねむりが あさくて つかれました。', romaji: 'kinou wa nemuri ga asakute tsukaremashita.', meaning: '어제는 잠을 깊게 못 자서(잠이 얕아서) 피곤했습니다.' },
        { jp: 'まだ にほんごの べんきょうを はじめて 日が あさいです。', romaji: 'mada nihongo no benkyou o hajimete hi ga asai desu.', meaning: '아직 일본어 공부를 시작한 지 얼마 안 되었습니다.' },
        { jp: 'この かわは とても あさいです。', romaji: 'kono kawa wa totemo asai desu.', meaning: '이 강은 매우 얕습니다.' }
      ]
    },
    {
      id: 'ia_079', category: 'i_adj', jp: 'あつい', kanji: '厚い', romaji: 'atsui', meaning: '두껍다', emoji: '📚',
      situation: ['쇼핑·편의점', '식당·카페'], level: 4,
      kanjiNote: '厚(두터울 후) — 책·옷·고기 두께가 두꺼울 때 사용',
      collocations: [{ jp: 'あつい ほん', meaning: '두꺼운 책' }, { jp: 'あつい コート', meaning: '두꺼운 코트' }],
      examples: [
        { jp: 'さむいので あつい セーターを きて いきます。', romaji: 'samui node atsui seetaa o kite ikimasu.', meaning: '추우니까 두꺼운 스웨터를 입고 갑니다.' },
        { jp: 'この とんかつは おにくが あつくて 食べごたえが あります。', romaji: 'kono tonkatsu wa oniku ga atsukute tabegotae ga arimasu.', meaning: '이 돈가스는 고기가 두꺼워서 먹는 보람이 있습니다.' },
        { jp: 'あつい じしょを かばんに いれました。', romaji: 'atsui jisho o kaban ni iremashita.', meaning: '두꺼운 사전을 가방에 넣었습니다.' }
      ]
    },
    {
      id: 'ia_080', category: 'i_adj', jp: 'ひくい', kanji: '低い', romaji: 'hikui', meaning: '낮다', emoji: '📉',
      situation: ['일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: '低(낮을 저) — 높이·기온·목소리가 낮을 때 사용',
      collocations: [{ jp: 'きおんが ひくい', meaning: '기온이 낮다' }, { jp: 'こえが ひくい', meaning: '목소리가 낮다' }],
      examples: [
        { jp: 'きょうは さいこうきおんが とても ひくいです。', romaji: 'kyou wa saikou kion ga totemo hikui desu.', meaning: '오늘은 최고 기온이 매우 낮습니다.' },
        { jp: 'かれは ひくくて いい こえを して います。', romaji: 'kare wa hikukute ii koe o shite imasu.', meaning: '그는 낮고 좋은 목소리를 가지고 있습니다.' },
        { jp: 'ひくい まくらの ほうが ねやすいです。', romaji: 'hikui makura no hou ga neyasui desu.', meaning: '낮은 베개 쪽이 잠자기 편합니다.' }
      ]
    },

    // ==================== 5레벨 (081 ~ 100) ====================
    {
      id: 'ia_081', category: 'i_adj', jp: 'すがすがしい', kanji: '清々しい', romaji: 'sugasugashii', meaning: '상쾌하다', emoji: '🌿',
      situation: ['일상대화'], level: 5,
      kanjiNote: '清(맑을 청) — 아침 공기나 기분이 맑고 상쾌할 때 사용',
      collocations: [{ jp: 'すがすがしい あさ', meaning: '상쾌한 아침' }, { jp: 'すがすがしい きぶん', meaning: '상쾌한 기분' }],
      examples: [
        { jp: 'あめあがりの あさは とても すがすがしいですね。', romaji: 'ameagari no asa wa totemo sugasugashii desu ne.', meaning: '비 온 뒤 아침은 매우 상쾌하네요.' },
        { jp: 'こうえんを さんぽして すがすがしい きぶんに なりました。', romaji: 'kouen o sanpo shite sugasugashii kibun ni narimashita.', meaning: '공원을 산책하고 상쾌한 기분이 되었습니다.' },
        { jp: 'すがすがしい えがおで あいさつして くれました。', romaji: 'sugasugashii egao de aisatsu shite kuremashita.', meaning: '상쾌한 미소로 인사해 주었습니다.' }
      ]
    },
    {
      id: 'ia_082', category: 'i_adj', jp: 'そうぞうしい', kanji: '騒々しい', romaji: 'souzoushii', meaning: '소란스럽다 / 시끌벅적하다', emoji: '📢',
      situation: ['이자카야', '지하철에서', '일상대화'], level: 5,
      kanjiNote: '騒(떠들 소) — 여러 소리가 뒤섞여 소란스러운 뉘앙스',
      collocations: [{ jp: 'そうぞうしい ばしょ', meaning: '소란스러운 장소' }, { jp: 'よのなかが そうぞうしい', meaning: '세상이 뒤숭숭하다' }],
      examples: [
        { jp: 'きんようびの よるの いざかやは とても そうぞうしいです。', romaji: 'kinyoubi no yoru no izakaya wa totemo souzoushii desu.', meaning: '금요일 밤의 이자카야는 매우 시끌벅적합니다.' },
        { jp: 'そうぞうしい ところより しずかな カフェで はなしましょう。', romaji: 'souzoushii tokoro yori shizukana kafe de hanashimashou.', meaning: '소란스러운 곳보다 조용한 카페에서 이야기합시다.' },
        { jp: 'えきの まえが なんだか そうぞうしいですね。', romaji: 'eki no mae ga nandaka souzoushii desu ne.', meaning: '역 앞이 왠지 소란스럽네요.' }
      ]
    },
    {
      id: 'ia_083', category: 'i_adj', jp: 'ほほえましい', kanji: '微笑ましい', romaji: 'hohoemashii', meaning: '흐뭇하다 / 미소 짓게 하다', emoji: '☺️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '微(작을 미) + 笑(웃음 소) — 보는 사람이 절로 미소 짓게 되는 따뜻한 장면',
      collocations: [{ jp: 'ほほえましい こうけい', meaning: '흐뭇한 광경' }, { jp: 'ほほえましく みまもる', meaning: '흐뭇하게 지켜보다' }],
      examples: [
        { jp: 'おやこが たのしそうに あるく すがたは ほほえましいです。', romaji: 'oyako ga tanoshisou ni aruku sugata wa hohoemashii desu.', meaning: '부모와 아이가 즐거워 보이며 걷는 모습은 흐뭇합니다.' },
        { jp: 'ふたりの やりとりを ほほえましく みて いました。', romaji: 'futari no yaritori o hohoemashiku mite imashita.', meaning: '두 사람이 주고받는 대화를 흐뭇하게 보고 있었습니다.' },
        { jp: 'とても ほほえましい エピソードですね。', romaji: 'totemo hohoemashii episoodo desu ne.', meaning: '매우 흐뭇한 일화네요.' }
      ]
    },
    {
      id: 'ia_084', category: 'i_adj', jp: 'たのもしい', kanji: '頼もしい', romaji: 'tanomoshii', meaning: '믿음직하다 / 든든하다', emoji: '🛡️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '頼(의지할 뢰) — 상대를 믿고 의지할 수 있을 만큼 든든할 때 사용',
      collocations: [{ jp: 'たのもしい そんざい', meaning: '믿음직한 존재' }, { jp: 'たのもしい ともだち', meaning: '든든한 친구' }],
      examples: [
        { jp: 'かれは どんな ときも おちついて いて たのもしいです。', romaji: 'kare wa donna toki mo ochitsuite ite tanomoshii desu.', meaning: '그는 어떤 때에도 침착해서 믿음직합니다.' },
        { jp: 'にほんごが じょうずな ともだちが いっしょで たのもしいです。', romaji: 'nihongo ga jouzuna tomodachi ga issho de tanomoshii desu.', meaning: '일본어를 잘하는 친구가 함께 있어서 든든합니다.' },
        { jp: 'こうはいが せいちょうして たのもしく なりました。', romaji: 'kouhai ga seichou shite tanomoshiku narimashita.', meaning: '후배가 성장해서 믿음직스러워졌습니다.' }
      ]
    },
    {
      id: 'ia_085', category: 'i_adj', jp: 'もったいない', kanji: '勿体ない', romaji: 'mottainai', meaning: '아깝다 / 과분하다', emoji: '♻️',
      situation: ['식당·카페', '쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '勿(말 물) + 体(몸 체) — 물건·시간·기회를 버리기 아까울 때 핵심 표현',
      collocations: [{ jp: 'のこすと もったいない', meaning: '남기면 아깝다' }, { jp: 'じかんが もったいない', meaning: '시간이 아깝다' }],
      examples: [
        { jp: 'せっかくの りょうりを のこすのは もったいないです。', romaji: 'sekkaku no ryouri o nokosu no wa mottainai desu.', meaning: '모처럼 시킨 요리를 남기는 것은 아깝습니다.' },
        { jp: 'クーポンを つかわないと もったいないですよ。', romaji: 'kuupon o tsukawanai to mottainai desu yo.', meaning: '쿠폰을 쓰지 않으면 아까워요.' },
        { jp: 'そんな もったいない おことばを いただき きょうしゅくです。', romaji: 'sonna mottainai okotoba o itadaki kyoushuku desu.', meaning: '그렇게 과분한 말씀을 주셔서 송구스럽습니다.' }
      ]
    },
    {
      id: 'ia_086', category: 'i_adj', jp: 'くやしい', kanji: '悔しい', romaji: 'kuyashii', meaning: '분하다 / 아쉽고 억울하다', emoji: '😣',
      situation: ['일상대화'], level: 5,
      kanjiNote: '悔(뉘우칠 회) — 패배나 실수로 마음이 분하고 원통할 때 사용',
      collocations: [{ jp: 'くやしい おもい', meaning: '분한 마음' }, { jp: 'あとすこしで くやしい', meaning: '조금 모자라서 아쉽다' }],
      examples: [
        { jp: 'あと いってんで まけて しまって ほんとうに くやしいです。', romaji: 'ato itten de makete shimatte hontou ni kuyashii desu.', meaning: '단 1점 차이로 져 버려서 정말 분합니다.' },
        { jp: 'じぶんの 気持ちが うまく つたえられなくて くやしかったです。', romaji: 'jibun no kimochi ga umaku tsutaerarenakute kuyashikatta desu.', meaning: '제 마음을 잘 전달하지 못해서 아쉬웠습니다.' },
        { jp: 'くやしい けいけんを バネにして がんばります。', romaji: 'kuyashii keiken o bane ni shite ganbarimasu.', meaning: '분했던 경험을 발판 삼아 열심히 하겠습니다.' }
      ]
    },
    {
      id: 'ia_087', category: 'i_adj', jp: 'せつない', kanji: '切ない', romaji: 'setsunai', meaning: '애틋하다 / 가슴 아프다', emoji: '💔',
      situation: ['일상대화'], level: 5,
      kanjiNote: '切(끊을 절) — 그리움·이별 등으로 가슴이 저미듯 안타까울 때 사용',
      collocations: [{ jp: 'せつない きもち', meaning: '애틋한 마음' }, { jp: 'せつない こい', meaning: '애절한 사랑' }],
      examples: [
        { jp: 'この えいがの ラストシーンは とても せつないです。', romaji: 'kono eiga no rasuto shiin wa totemo setsunai desu.', meaning: '이 영화의 마지막 장면은 매우 애틋합니다.' },
        { jp: 'ゆうぐれの そらを みると なぜか せつなく なります。', romaji: 'yuugure no sora o miru to nazeka setsunaku narimasu.', meaning: '해 질 녘 하늘을 보면 왠지 가슴이 먹먹해집니다.' },
        { jp: 'せつない メロディーが こころに のこります。', romaji: 'setsunai merodii ga kokoro ni nokorimasu.', meaning: '애절한 멜로디가 마음에 남습니다.' }
      ]
    },
    {
      id: 'ia_088', category: 'i_adj', jp: 'そっけない', kanji: '素っ気ない', romaji: 'sokkenai', meaning: '쌀쌀맞다 / 무뚝뚝하다', emoji: '😐',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '素(본디 소) + 気(기운 기) — 태도가 냉담하고 정이 없을 때 사용',
      collocations: [{ jp: 'そっけない たいど', meaning: '무뚝뚝한 태도' }, { jp: 'そっけない へんじ', meaning: '쌀쌀맞은 대답' }],
      examples: [
        { jp: 'かれは いつも そっけない へんじしか しません。', romaji: 'kare wa itsumo sokkenai henji shika shimasen.', meaning: '그는 언제나 무뚝뚝한 대답밖에 하지 않습니다.' },
        { jp: 'そっけない たいどに みえますが ほんとうは やさしい ひとです。', romaji: 'sokkenai taido ni miemasu ga hontou wa yasashii hito desu.', meaning: '무뚝뚝한 태도로 보이지만 사실은 상냥한 사람입니다.' },
        { jp: 'そんなに そっけない いいかたを しなくても いいのに。', romaji: 'sonna ni sokkenai iikata o shinakute mo ii noni.', meaning: '그렇게 쌀쌀맞게 말하지 않아도 될 텐데.' }
      ]
    },
    {
      id: 'ia_089', category: 'i_adj', jp: 'あつかましい', kanji: '厚かましい', romaji: 'atsukamashii', meaning: '뻔뻔하다 / 염치없다', emoji: '🙈',
      situation: ['일상대화'], level: 5,
      kanjiNote: '厚(두터울 후) — 얼굴 가죽이 두껍다는 뜻에서 유래',
      collocations: [{ jp: 'あつかましい おねがい', meaning: '염치없는 부탁' }, { jp: 'あつかましい ひと', meaning: '뻔뻔한 사람' }],
      examples: [
        { jp: 'あつかましい おねがいですが よろしく おねがいします。', romaji: 'atsukamashii onegai desu ga yoroshiku onegaishimasu.', meaning: '염치없는 부탁입니다만 잘 부탁드립니다.' },
        { jp: 'れつに わりこむ なんて あつかましいですね。', romaji: 'retsu ni warikomu nante atsukamashii desu ne.', meaning: '줄에 새치기하다니 뻔뻔하네요.' },
        { jp: 'あつかましくも おじゃまさせて いただきました。', romaji: 'atsukamashiku mo ojama sasete itadakimashita.', meaning: '염치 불고하고 실례를 무릅쓰고 찾아뵈었습니다.' }
      ]
    },
    {
      id: 'ia_090', category: 'i_adj', jp: 'おとなしい', kanji: '大人しい', romaji: 'otonashii', meaning: '얌전하다 / 온순하다', emoji: '🐇',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '大(큰 대) + 人(사람 인) — 어른스럽게 조용하고 차분하다는 뜻',
      collocations: [{ jp: 'おとなしい せいかく', meaning: '얌전한 성격' }, { jp: 'おとなしい いぬ', meaning: '온순한 강아지' }],
      examples: [
        { jp: 'いもうとは おとなしくて ほんを よむのが すきです。', romaji: 'imouto wa otonashikute hon o yomu no ga suki desu.', meaning: '여동생은 얌전해서 책 읽는 것을 좋아합니다.' },
        { jp: 'この ねこは とても おとなしいですね。', romaji: 'kono neko wa totemo otonashii desu ne.', meaning: '이 고양이는 매우 온순하네요.' },
        { jp: 'さいしょは おとなしく みえましたが じつは よく しゃべります。', romaji: 'saisho wa otonashiku miemashita ga jitsu wa yoku shaberimasu.', meaning: '처음에는 얌전해 보였지만 사실 말을 아주 잘합니다.' }
      ]
    },
    {
      id: 'ia_091', category: 'i_adj', jp: 'あやしい', kanji: '怪しい', romaji: 'ayashii', meaning: '수상하다 / 의심스럽다 / 불확실하다', emoji: '🕵️',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '怪(괴이할 괴) — 날씨·기억·사람 행동이 미심쩍을 때 사용',
      collocations: [{ jp: 'あやしい メール', meaning: '수상한 이메일' }, { jp: 'てんきが あやしい', meaning: '날씨가 심상치 않다' }],
      examples: [
        { jp: 'くもが ふえて きて てんきが あやしく なりました。', romaji: 'kumo ga fuete kite tenki ga ayashiku narimashita.', meaning: '구름이 많아져서 날씨가 심상치 않아졌습니다.' },
        { jp: 'あやしい リンクは おさないように して ください。', romaji: 'ayashii rinku wa osanai you ni shite kudasai.', meaning: '수상한 링크는 누르지 않도록 해 주세요.' },
        { jp: 'その じょうほうは すこし あやしいと おもいます。', romaji: 'sono jouhou wa sukoshi ayashii to omoimasu.', meaning: '그 정보는 조금 의심스럽다고 생각합니다.' }
      ]
    },
    {
      id: 'ia_092', category: 'i_adj', jp: 'まぶしい', kanji: '眩しい', romaji: 'mabushii', meaning: '눈부시다', emoji: '🕶️',
      situation: ['일상대화', '공항'], level: 5,
      kanjiNote: '眩(아찔할 현) — 햇빛이나 조명이 너무 밝아 눈이 부실 때 사용',
      collocations: [{ jp: 'ひざしが まぶしい', meaning: '햇살이 눈부시다' }, { jp: 'まぶしい たいよう', meaning: '눈부신 태양' }],
      examples: [
        { jp: 'あさひが まぶしくて カーテンを しめました。', romaji: 'asahi ga mabushikute kaaten o shimemashita.', meaning: '아침 햇살이 눈부셔서 커튼을 쳤습니다.' },
        { jp: 'ひざしが まぶしいので サングラスを かけます。', romaji: 'hizashi ga mabushii node sangurasu o kakemasu.', meaning: '햇살이 눈부셔서 선글라스를 씁니다.' },
        { jp: 'ライトが まぶしくて まえが みえにくいです。', romaji: 'raito ga mabushikute mae ga mienikui desu.', meaning: '조명이 눈부셔서 앞이 잘 안 보입니다.' }
      ]
    },
    {
      id: 'ia_093', category: 'i_adj', jp: 'こうばしい', kanji: '香ばしい', romaji: 'koubashii', meaning: '고소하다 / 구수하다', emoji: '🥐',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 5,
      kanjiNote: '香(향기 향) — 볶은 견과류·빵·구이 요리의 고소한 향과 맛',
      collocations: [{ jp: 'こうばしい かおり', meaning: '고소한 향기' }, { jp: 'こうばしく やく', meaning: '노릇하고 고소하게 굽다' }],
      examples: [
        { jp: 'やきたての パンの こうばしい かおりが します。', romaji: 'yakitateno pan no koubashii kaori ga shimasu.', meaning: '갓 구운 빵의 고소한 향기가 납니다.' },
        { jp: 'ほうじちゃは こうばしくて のみやすいです。', romaji: 'houjicha wa koubashikute nomiyasui desu.', meaning: '호지차는 구수해서 마시기 편합니다.' },
        { jp: 'ごまの こうばしい ふうみが 食欲を そそります。', romaji: 'goma no koubashii fuumi ga shokuyoku o sosorimasu.', meaning: '참깨의 고소한 풍미가 식욕을 돋웁니다.' }
      ]
    },
    {
      id: 'ia_094', category: 'i_adj', jp: 'ほろにがい', kanji: 'ほろ苦い', romaji: 'horonigai', meaning: '쌉싸름하다', emoji: '🍫',
      situation: ['식당·카페', '이자카야'], level: 5,
      kanjiNote: 'ほろ(살짝) + 苦(쓸 고) — 어른스러운 쌉싸름한 맛이나 추억',
      collocations: [{ jp: 'ほろにがい チョコ', meaning: '쌉싸름한 초콜릿' }, { jp: 'ほろにがい おもいで', meaning: '씁쓸한 추억' }],
      examples: [
        { jp: 'ほろにがい まっちゃスイーツが だいすきです。', romaji: 'horonigai maccha suiitsu ga daisuki desu.', meaning: '쌉싸름한 말차 디저트를 매우 좋아합니다.' },
        { jp: 'この クラフトビールは ほろにがくて おいしいです。', romaji: 'kono kurafuto biiru wa horonigakute oishii desu.', meaning: '이 수제 맥주는 쌉싸름해서 맛있습니다.' },
        { jp: 'ほろにがい せいしゅんの おもいでです。', romaji: 'horonigai seishun no omoide desu.', meaning: '씁쓸하면서도 아련한 청춘의 추억입니다.' }
      ]
    },
    {
      id: 'ia_095', category: 'i_adj', jp: 'あわただしい', kanji: '慌ただしい', romaji: 'awatadashii', meaning: '분주하다 / 어수선하다', emoji: '⏰',
      situation: ['공항', '지하철에서', '일상대화'], level: 5,
      kanjiNote: '慌(당황할 황) — 시간이 쫓겨 분주하고 정신없을 때 사용',
      collocations: [{ jp: 'あわただしい あさ', meaning: '분주한 아침' }, { jp: 'あわただしく すぎる', meaning: '정신없이 지나가다' }],
      examples: [
        { jp: 'しゅっぱつの まえは いつも あわただしいです。', romaji: 'shuppatsu no mae wa itsumo awatadashii desu.', meaning: '출발 전에는 언제나 분주합니다.' },
        { jp: 'ねんまつは まち ぜんたいが あわただしく なります。', romaji: 'nenmatsu wa machi zentai ga awatadashiku narimasu.', meaning: '연말에는 도시 전체가 분주해집니다.' },
        { jp: 'あわただしい まいにちの なかで ほっとする じかんです。', romaji: 'awatadashii mainichi no naka de hotto suru jikan desu.', meaning: '분주한 일상 속에서 한숨 돌리는 시간입니다.' }
      ]
    },
    {
      id: 'ia_096', category: 'i_adj', jp: 'こころづよい', kanji: '心強い', romaji: 'kokorozuyoi', meaning: '마음 든든하다', emoji: '🤝',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 5,
      kanjiNote: '心(마음 심) + 強(강할 강) — 연탁 현상으로 づよい로 발음',
      collocations: [{ jp: 'こころづよい 味方', meaning: '든든한 아군(조력자)' }, { jp: 'こころづよく おもう', meaning: '마음 든든하게 여기다' }],
      examples: [
        { jp: 'あなたが いっしょに いて くれると とても こころづよいです。', romaji: 'anata ga issho ni ite kureru to totemo kokorozuyoi desu.', meaning: '당신이 함께 있어 주면 매우 마음 든든합니다.' },
        { jp: 'くうこうに かんこくごの スタッフが いて こころづよかったです。', romaji: 'kuukou ni kankokugo no sutaffu ga ite kokorozuyokatta desu.', meaning: '공항에 한국어 직원이 있어서 마음 든든했습니다.' },
        { jp: 'こころづよい おうえんを ありがとうございます。', romaji: 'kokorozuyoi ouen o arigatou gozaimasu.', meaning: '든든한 응원에 감사드립니다.' }
      ]
    },
    {
      id: 'ia_097', category: 'i_adj', jp: 'けわしい', kanji: '険しい', romaji: 'kewashii', meaning: '험하다 / 험악하다', emoji: '⛰️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '険(험할 험) — 산길이나 표정·상황이 험난할 때 사용',
      collocations: [{ jp: 'けわしい やまみち', meaning: '험한 산길' }, { jp: 'けわしい ひょうじょう', meaning: '험악한 표정' }],
      examples: [
        { jp: 'ふじさんの とざんみちは かなり けわしいです。', romaji: 'fujisan no tozanmichi wa kanari kewashii desu.', meaning: '후지산 등산로는 꽤 험합니다.' },
        { jp: 'かれは けわしい かおで スマホを みて いました。', romaji: 'kare wa kewashii kao de sumaho o mite imasu.', meaning: '그는 심각한(험한) 표정으로 스마트폰을 보고 있었습니다.' },
        { jp: 'ゴールまでの みちのりは まだ けわしいです。', romaji: 'gooru made no michinori wa mada kewashii desu.', meaning: '목표까지의 여정은 아직 험난합니다.' }
      ]
    },
    {
      id: 'ia_098', category: 'i_adj', jp: 'ずうずうしい', kanji: '図々しい', romaji: 'zuuzuushii', meaning: '뻔뻔하다 / 철면피다', emoji: '😏',
      situation: ['일상대화'], level: 5,
      kanjiNote: '図(그림 도) — 남의 배려를 당연하게 여기는 태도',
      collocations: [{ jp: 'ずうずうしい おねがい', meaning: '뻔뻔한 부탁' }, { jp: 'ずうずうしい たいど', meaning: '뻔뻔한 태도' }],
      examples: [
        { jp: 'ずうずうしい おねがいとは おもいますが きいて いただけますか。', romaji: 'zuuzuushii onegai to wa omoimasu ga kiite itadakemasu ka.', meaning: '뻔뻔한 부탁이라고 생각합니다만 들어주실 수 있나요?' },
        { jp: 'ひとのおごりばかり あてに するのは ずうずうしいです。', romaji: 'hito no ogori bakari ate ni suru no wa zuuzuushii desu.', meaning: '남이 사주는 것만 기대하는 것은 뻔뻔합니다.' },
        { jp: 'じぶんで いうのも ずうずうしいですが 自信が あります。', romaji: 'jibun de iu no mo zuuzuushii desu ga jishin ga arimasu.', meaning: '제 입으로 말하기도 뻔뻔하지만 자신이 있습니다.' }
      ]
    },
    {
      id: 'ia_099', category: 'i_adj', jp: 'やかましい', kanji: '喧しい', romaji: 'yakamashii', meaning: '시끄럽다 / 잔소리가 심하다', emoji: '🗣️',
      situation: ['일상대화', '이자카야'], level: 5,
      kanjiNote: '喧(지껄일 훤) — 소리가 시끄럽거나 규칙·잔소리에 까다로울 때 사용',
      collocations: [{ jp: 'くちに やかましい', meaning: '잔소리가 심하다' }, { jp: 'せみが やかましい', meaning: '매미 소리가 요란하다' }],
      examples: [
        { jp: 'なつは せみの こえが やかましいですね。', romaji: 'natsu wa semi no koe ga yakamashii desu ne.', meaning: '여름에는 매미 소리가 요란하네요.' },
        { jp: 'うちの ぶちょうは じかんに とても やかましいです。', romaji: 'uchi no buchou wa jikan ni totemo yakamashii desu.', meaning: '우리 부장님은 시간에 매우 까다롭습니다.' },
        { jp: 'よっぱらって やかましく さわいで しまいました。', romaji: 'yopparatte yakamashiku sawaide shimaimashita.', meaning: '술에 취해 시끄럽게 떠들어 버렸습니다.' }
      ]
    },
    {
      id: 'ia_100', category: 'i_adj', jp: 'なやましい', kanji: '悩ましい', romaji: 'nayamashii', meaning: '고민스럽다 / 골치 아프다', emoji: '🤔',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 5,
      kanjiNote: '悩(괴로워할 뇌) — 선택지가 다 좋아서 행복한 고민일 때도 자주 씀',
      collocations: [{ jp: 'なやましい せんたく', meaning: '고민스러운 선택' }, { jp: 'あたまが なやましい', meaning: '골치가 아프다' }],
      examples: [
        { jp: 'メニューが どれも おいしそうで なやましいです。', romaji: 'menyuu ga dore mo oishisou de nayamashii desu.', meaning: '메뉴가 어느 것이나 맛있어 보여서 고르기 힘드네요(고민스럽네요).' },
        { jp: 'どちらの いろを かうか なやましい ところです。', romaji: 'dochira no iro o kau ka nayamashii tokoro desu.', meaning: '어느 색깔을 살지 고민스러운 대목입니다.' },
        { jp: 'よさんの もんだいは いつも なやましいですね。', romaji: 'yosan no mondai wa itsumo nayamashii desu ne.', meaning: '예산 문제는 언제나 골치 아프네요.' }
      ]
    }
  ];

  global.I_ADJ_SITUATIONS = I_ADJ_SITUATIONS;
  global.I_ADJ_LEVELS = I_ADJ_LEVELS;
  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(PART_1);
})(window);
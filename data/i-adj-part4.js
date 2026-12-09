// い형용사 DB Part 4 (301 ~ 400) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_4 = [
    // ==================== 1레벨 (301 ~ 320) ====================
    {
      id: 'ia_301', category: 'i_adj', jp: 'きにくい', kanji: '着にくい', romaji: 'kinikui', meaning: '입기 불편하다 / 입기 어렵다', emoji: '🧥',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '着(입을 착) + 難(어려울 난)',
      collocations: [{ jp: 'うごきにくくて きにくい', meaning: '움직이기 불편해 입기 어렵다' }, { jp: 'きにくい ふく', meaning: '입기 불편한 옷' }],
      examples: [
        { jp: 'この ジャケットは そでが ほそくて すこし きにくいです。', romaji: 'kono jaketto wa sode ga hosokute sukoshi kinikui desu.', meaning: '이 재킷은 소매가 좁아서 조금 입기 불편합니다.' },
        { jp: 'ボタンが おおくて きにくい シャツですね。', romaji: 'botan ga ookute kinikui shatsu desu ne.', meaning: '단추가 많아서 입기 번거로운 셔츠네요.' },
        { jp: 'りょこうの ときは きにくい ふくは さけます。', romaji: 'ryokou no toki wa kinikui fuku wa sakemasu.', meaning: '여행할 때는 입기 불편한 옷은 피합니다.' }
      ]
    },
    {
      id: 'ia_302', category: 'i_adj', jp: 'やりにくい', kanji: 'やりにくい', romaji: 'yarinikui', meaning: '하기 어렵다 / 불편하다', emoji: '🔧',
      situation: ['일상대화'], level: 1,
      kanjiNote: '동사 やる(하다)의 ます형 + にくい',
      collocations: [{ jp: 'さぎょうが やりにくい', meaning: '작업하기 불편하다' }, { jp: 'やりにくい ほうほう', meaning: '하기 어려운 방법' }],
      examples: [
        { jp: 'つくえが せまくて さぎょうが とても やりにくいです。', romaji: 'tsukue ga semakute sagyou ga totemo yarinikui desu.', meaning: '책상이 좁아서 작업하기 매우 불편합니다.' },
        { jp: 'ひとが みていると なんだか やりにくいですね。', romaji: 'hito ga mite iru to nandaka yarinikui desu ne.', meaning: '남이 보고 있으면 왠지 하기 불편하네요.' },
        { jp: 'やりにくい ところは じゅんばんを かえましょう。', romaji: 'yarinikui tokoro wa junban o kaemashou.', meaning: '하기 어려운 부분은 순서를 바꿉시다.' }
      ]
    },
    {
      id: 'ia_303', category: 'i_adj', jp: 'のりにくい', kanji: '乗りにくい', romaji: 'norinikui', meaning: '타기 불편하다 / 승차하기 어렵다', emoji: '🚌',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '乗(탈 승) + 難(어려울 난)',
      collocations: [{ jp: 'のりにくい バス', meaning: '타기 불편한 버스' }, { jp: 'にもつが おおくて のりにくい', meaning: '짐이 많아서 타기 어렵다' }],
      examples: [
        { jp: 'かいだんが たかくて おとしよりには のりにくい バスです。', romaji: 'kaidan ga takakute otoshiyori ni wa norinikui basu desu.', meaning: '계단이 높아서 어르신들께는 타기 불편한 버스입니다.' },
        { jp: 'おおきい スーツケースが あると まんいんでんしゃは のりにくいです。', romaji: 'ookii suutsukeesu ga aru to manin densha wa norinikui desu.', meaning: '큰 캐리어가 있으면 만원 전철은 타기 어렵습니다.' },
        { jp: 'この じてんしゃは サドルが たかすぎて のりにくいです。', romaji: 'kono jitensha wa sadoru ga takasugite norinikui desu.', meaning: '이 자전거는 안장이 너무 높아서 타기 불편합니다.' }
      ]
    },
    {
      id: 'ia_304', category: 'i_adj', jp: 'おりにくい', kanji: '降りにくい', romaji: 'orinikui', meaning: '내리기 불편하다 / 내리기 어렵다', emoji: '🚉',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '降(내릴 강) + 難(어려울 난)',
      collocations: [{ jp: 'こんで いて おりにくい', meaning: '붐벼서 내리기 어렵다' }, { jp: 'おりにくい せき', meaning: '내리기 불편한 자리' }],
      examples: [
        { jp: 'でんしゃが こんで いて つぎの えきで おりにくそうです。', romaji: 'densha ga konde ite tsugi no eki de orinikusou desu.', meaning: '전철이 붐벼서 다음 역에서 내리기 어려울 것 같습니다.' },
        { jp: 'おくの せきに すわると とちゅうで おりにくいです。', romaji: 'oku no seki ni suwaru to tochuu de orinikui desu.', meaning: '안쪽 자리에 앉으면 중간에 내리기 불편합니다.' },
        { jp: 'あめの ひは かいだんが すべって おりにくいです。', romaji: 'ame no hi wa kaidan ga subette orinikui desu.', meaning: '비 오는 날은 계단이 미끄러워서 내려가기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_305', category: 'i_adj', jp: 'すわりにくい', kanji: '座りにくい', romaji: 'suwarinikui', meaning: '앉기 불편하다', emoji: '🪑',
      situation: ['식당·카페', '지하철에서'], level: 1,
      kanjiNote: '座(자리 좌) + 難(어려울 난)',
      collocations: [{ jp: 'すわりにくい いす', meaning: '앉기 불편한 의자' }, { jp: 'せまくて すわりにくい', meaning: '좁아서 앉기 불편하다' }],
      examples: [
        { jp: 'この いすは かたくて ながくは すわりにくいです。', romaji: 'kono isu wa katakute nagaku wa suwarinikui desu.', meaning: '이 의자는 딱딱해서 오래는 앉아 있기 불편합니다.' },
        { jp: 'テーブルとの あいだが せまくて すわりにくいですね。', romaji: 'teeburu to no aida ga semakute suwarinikui desu ne.', meaning: '테이블과의 간격이 좁아서 앉기 불편하네요.' },
        { jp: 'まんなかの せきは ちょっと すわりにくいです。', romaji: 'mannaka no seki wa chotto suwarinikui desu.', meaning: '가운데 좌석은 좀 앉기 불편합니다.' }
      ]
    },
    {
      id: 'ia_306', category: 'i_adj', jp: 'ねにくい', kanji: '寝にくい', romaji: 'nenikui', meaning: '잠자기 불편하다 / 잠이 안 오다', emoji: '🛌',
      situation: ['공항', '일상대화'], level: 1,
      kanjiNote: '寝(잘 침) + 難(어려울 난)',
      collocations: [{ jp: 'まくらが たかくて ねにくい', meaning: '베개가 높아서 잠자기 불편하다' }, { jp: 'うるさくて ねにくい', meaning: '시끄러워서 잠들기 어렵다' }],
      examples: [
        { jp: 'まくらが かわると なかなか ねにくいです。', romaji: 'makura ga kawaru to nakanaka nenikui desu.', meaning: '베개가 바뀌면 좀처럼 잠들기 어렵습니다.' },
        { jp: 'ひこうきの なかは せまくて すこし ねにくいです。', romaji: 'hikouki no naka wa semakute sukoshi nenikui desu.', meaning: '비행기 안은 좁아서 조금 자기 불편합니다.' },
        { jp: 'へやが あかるすぎると ねにくいので でんきを けします。', romaji: 'heya ga akarusugiru to nenikui node denki o keshimasu.', meaning: '방이 너무 밝으면 잠자기 어려우니 불을 끕니다.' }
      ]
    },
    {
      id: 'ia_307', category: 'i_adj', jp: 'とけにくい', kanji: '溶けにくい', romaji: 'tokenikui', meaning: '잘 녹지 않다', emoji: '🧊',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '溶(녹을 용) + 難(어려울 난)',
      collocations: [{ jp: 'とけにくい こおり', meaning: '잘 녹지 않는 얼음' }, { jp: 'みずには とけにくい', meaning: '찬물에는 잘 안 녹다' }],
      examples: [
        { jp: 'おおきい こおりは とけにくくて ながもちします。', romaji: 'ookii koori wa tokenikukute nagamochi shimasu.', meaning: '큰 얼음은 잘 녹지 않아서 오래갑니다.' },
        { jp: 'この さとうは つめたい ぎゅうにゅうには とけにくいです。', romaji: 'kono satou wa tsumetai gyuunyuu ni wa tokenikui desu.', meaning: '이 설탕은 차가운 우유에는 잘 녹지 않습니다.' },
        { jp: 'とけにくい タイプの アイスを かいました。', romaji: 'tokenikui taipu no aisu o kaimashita.', meaning: '잘 녹지 않는 타입의 아이스크림을 샀습니다.' }
      ]
    },
    {
      id: 'ia_308', category: 'i_adj', jp: 'こわれにくい', kanji: '壊れにくい', romaji: 'kowarenikui', meaning: '잘 깨지지 않다 / 튼튼하다', emoji: '🛡️',
      situation: ['쇼핑·편의점', '공항'], level: 1,
      kanjiNote: '壊(무너질 괴) + 難(어려울 난)',
      collocations: [{ jp: 'こわれにくい スーツケース', meaning: '튼튼한 캐리어' }, { jp: 'こわれにくい おみやげ', meaning: '부서질 염려 없는 기념품' }],
      examples: [
        { jp: 'かるくて こわれにくい スーツケースを えらびました。', romaji: 'karukute kowarenikui suutsukeesu o erabimashita.', meaning: '가볍고 튼튼한 캐리어를 골랐습니다.' },
        { jp: 'プラスチックの コップは こわれにくくて あんしんです。', romaji: 'purasuchikku no koppu wa kowarenikukute anshin desu.', meaning: '플라스틱 컵은 깨지지 않아서 안심입니다.' },
        { jp: 'ひこうきに のせるので こわれにくい おかしに します。', romaji: 'hikouki ni noseru node kowarenikui okashi ni shimasu.', meaning: '비행기에 실을 거라서 부서지지 않는 과자로 하겠습니다.' }
      ]
    },
    {
      id: 'ia_309', category: 'i_adj', jp: 'よごれにくい', kanji: '汚れにくい', romaji: 'yogorenikui', meaning: '더러워지지 않다 / 때가 잘 안 타다', emoji: '🧥',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '汚(더러울 오) + 難(어려울 난)',
      collocations: [{ jp: 'よごれにくい いろ', meaning: '때가 잘 안 타는 색' }, { jp: 'よごれにくい そざい', meaning: '오염에 강한 소재' }],
      examples: [
        { jp: 'りょこうには よごれにくい くろい ズボンを はいて いきます。', romaji: 'ryokou ni wa yogorenikui kuroi zubon o haite ikimasu.', meaning: '여행에는 때가 잘 안 타는 검은 바지를 입고 갑니다.' },
        { jp: 'この テーブルは ふきやすくて よごれにくいです。', romaji: 'kono teeburu wa fukiyasukute yogorenikui desu.', meaning: '이 테이블은 닦기 쉽고 오염이 잘 안 됩니다.' },
        { jp: 'よごれにくい かこうが して ある バッグです。', romaji: 'yogorenikui kakou ga shite aru baggu desu.', meaning: '방오 가공이 되어 있는 가방입니다.' }
      ]
    },
    {
      id: 'ia_310', category: 'i_adj', jp: 'ぬれにくい', kanji: '濡れにくい', romaji: 'nurenikui', meaning: '잘 젖지 않다 / 방수가 되다', emoji: '🌂',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '濡(젖을 유) + 難(어려울 난)',
      collocations: [{ jp: 'あめに ぬれにくい', meaning: '비에 잘 젖지 않다' }, { jp: 'ぬれにくい くつ', meaning: '물이 잘 스며들지 않는 신발' }],
      examples: [
        { jp: 'おおきい かさなので かたが ぬれにくいです。', romaji: 'ookii kasa nanode kata ga nurenikui desu.', meaning: '큰 우산이라서 어깨가 잘 젖지 않습니다.' },
        { jp: 'あめの ひでも ぬれにくい スニーカーを かいました。', romaji: 'ame no hi demo nurenikui suniikaa o kaimashita.', meaning: '비 오는 날에도 잘 젖지 않는 운동화를 샀습니다.' },
        { jp: 'この コートは みずを はじいて ぬれにくいです。', romaji: 'kono kooto wa mizu o hajiite nurenikui desu.', meaning: '이 코트는 물을 튕겨내서 잘 젖지 않습니다.' }
      ]
    },
    {
      id: 'ia_311', category: 'i_adj', jp: 'かわきにくい', kanji: '乾きにくい', romaji: 'kawakinikui', meaning: '잘 마르지 않다', emoji: '💧',
      situation: ['일상대화'], level: 1,
      kanjiNote: '乾(마를 건) + 難(어려울 난)',
      collocations: [{ jp: 'せんたくものが かわきにくい', meaning: '빨래가 잘 안 마르다' }, { jp: 'あつくて かわきにくい', meaning: '두꺼워서 잘 안 마르다' }],
      examples: [
        { jp: 'あめの ひは せんたくものが とても かわきにくいです。', romaji: 'ame no hi wa sentakumono ga totemo kawakinikui desu.', meaning: '비 오는 날은 빨래가 매우 잘 마르지 않습니다.' },
        { jp: 'ジーンズは ぬのが あつくて かわきにくいです。', romaji: 'jiinzu wa nuno ga atsukute kawakinikui desu.', meaning: '청바지는 천이 두꺼워서 잘 안 마릅니다.' },
        { jp: 'しつどが たかいと かわきにくいですね。', romaji: 'shitsudo ga takai to kawakinikui desu ne.', meaning: '습도가 높으면 잘 마르지 않네요.' }
      ]
    },
    {
      id: 'ia_312', category: 'i_adj', jp: 'すべりにくい', kanji: '滑りにくい', romaji: 'suberinikui', meaning: '미끄러지지 않다', emoji: '🥾',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '滑(미끄러울 활) + 難(어려울 난)',
      collocations: [{ jp: 'すべりにくい くつ', meaning: '미끄러지지 않는 신발' }, { jp: 'すべりにくい ゆか', meaning: '미끄럽지 않은 바닥' }],
      examples: [
        { jp: 'ゆきみちでも すべりにくい ブーツを はきます。', romaji: 'yukimichi demo suberinikui buutsu o hakimasu.', meaning: '눈길에서도 미끄러지지 않는 부츠를 신습니다.' },
        { jp: 'ゴムの もちてが ついて いて すべりにくいです。', romaji: 'gomu no mochite ga tsuite ite suberinikui desu.', meaning: '고무 손잡이가 달려 있어서 미끄러지지 않습니다.' },
        { jp: 'おふろの ゆかは すべりにくい つくりに なっています。', romaji: 'ofuro no yuka wa suberinikui tsukuri ni natte imasu.', meaning: '욕실 바닥은 미끄러지지 않는 구조로 되어 있습니다.' }
      ]
    },
    {
      id: 'ia_313', category: 'i_adj', jp: 'かりやすい', kanji: '借りやすい', romaji: 'kariyasui', meaning: '빌리기 쉽다 / 대여하기 편하다', emoji: '🚲',
      situation: ['공항', '지하철에서', '일상대화'], level: 1,
      kanjiNote: '借(빌릴 차) + 易(쉬울 이)',
      collocations: [{ jp: 'かりやすい レンタサイクル', meaning: '빌리기 편한 공유 자전거' }, { jp: 'かりやすい ばしょ', meaning: '대여하기 좋은 위치' }],
      examples: [
        { jp: 'アプリで かんたんに かりやすい シェアサイクルです。', romaji: 'apuri de kantan ni kariyasui sheasaikuru desu.', meaning: '앱으로 간단히 빌리기 편한 공유 자전거입니다.' },
        { jp: 'くうこうの ロビーで ポケットWi-Fiが かりやすいです。', romaji: 'kuukou no robii de poketto waifai ga kariyasui desu.', meaning: '공항 로비에서 포켓 와이파이를 대여하기 편합니다.' },
        { jp: 'てつづきが 少なくて かりやすい おみせでした。', romaji: 'tetsuzuki ga sukunakute kariyasui omise deshita.', meaning: '절차가 간단해서 빌리기 편한 가게였습니다.' }
      ]
    },
    {
      id: 'ia_314', category: 'i_adj', jp: 'かえしやすい', kanji: '返しやすい', romaji: 'kaeshiyasui', meaning: '반납하기 편하다 / 돌려주기 쉽다', emoji: '🔄',
      situation: ['공항', '쇼핑·편의점'], level: 1,
      kanjiNote: '返(돌아올 반) + 易(쉬울 이)',
      collocations: [{ jp: 'くうこうで かえしやすい', meaning: '공항에서 반납하기 편하다' }, { jp: 'ポストで かえしやすい', meaning: '우체통으로 반납하기 편하다' }],
      examples: [
        { jp: 'かえる ときに くうこうの ボックスに いれるだけなので かえしやすいです。', romaji: 'kaeru toki ni kuukou no bokkusu ni ireru dake nanode kaeshiyasui desu.', meaning: '귀국할 때 공항 반납함에 넣기만 하면 돼서 반납하기 편합니다.' },
        { jp: 'えきの まえに ポートが あって じてんしゃを かえしやすいです。', romaji: 'eki no mae ni pooto ga atte jitensha o kaeshiyasui desu.', meaning: '역 앞에 거치대가 있어서 자전거를 반납하기 편합니다.' },
        { jp: '24じかん いつでも かえしやすい システムです。', romaji: 'nijuuyojikan itsudemo kaeshiyasui shisutemu desu.', meaning: '24시간 언제든 반납하기 편한 시스템입니다.' }
      ]
    },
    {
      id: 'ia_315', category: 'i_adj', jp: 'なおしやすい', kanji: '直しやすい', romaji: 'naoshiyasui', meaning: '고치기 쉽다 / 수정하기 편하다', emoji: '🩹',
      situation: ['일상대화'], level: 1,
      kanjiNote: '直(곧을 직/고칠 치) + 易(쉬울 이)',
      collocations: [{ jp: 'まちがいを なおしやすい', meaning: '실수를 고치기 쉽다' }, { jp: 'なおしやすい つくり', meaning: '수리하기 쉬운 구조' }],
      examples: [
        { jp: 'えんぴつで かくと けしゴムで なおしやすいです。', romaji: 'enpitsu de kaku to keshigomu de naoshiyasui desu.', meaning: '연필로 쓰면 지우개로 고치기 쉽습니다.' },
        { jp: 'データなら あとから でも なおしやすいですね。', romaji: 'deeta nara atokara demo naoshiyasui desu ne.', meaning: '데이터라면 나중에라도 수정하기 편하네요.' },
        { jp: 'かみがたが くずれても すぐ なおしやすいです。', romaji: 'kamigata ga kuzurete mo sugu naoshiyasui desu.', meaning: '머리 모양이 망가져도 금방 고치기 쉽습니다.' }
      ]
    },
    {
      id: 'ia_316', category: 'i_adj', jp: 'あらいやすい', kanji: '洗いやすい', romaji: 'araiyasui', meaning: '씻기 편하다 / 세척하기 쉽다', emoji: '🫧',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '洗(씻을 세) + 易(쉬울 이)',
      collocations: [{ jp: 'あらいやすい ボトル', meaning: '세척하기 편한 물병' }, { jp: 'なかまで あらいやすい', meaning: '안쪽까지 닦기 쉽다' }],
      examples: [
        { jp: 'くちが ひろい タンブラーは てが はいって あらいやすいです。', romaji: 'kuchi ga hiroi tanburaa wa te ga haitte araiyasui desu.', meaning: '입구가 넓은 텀블러는 손이 들어가서 씻기 편합니다.' },
        { jp: 'パーツが すくなくて あらいやすい おべんとうばこです。', romaji: 'paatsu ga sukunakute araiyasui obentoubako desu.', meaning: '부품이 적어서 설거지하기 편한 도시락통입니다.' },
        { jp: 'みずで ながすだけで あらいやすい おさらです。', romaji: 'mizu de nagasu dake de araiyasui osara desu.', meaning: '물로 헹구기만 해도 잘 씻기는 접시입니다.' }
      ]
    },
    {
      id: 'ia_317', category: 'i_adj', jp: 'きりやすい', kanji: '切りやすい', romaji: 'kiriyasui', meaning: '자르기 쉽다 / 잘 잘리다', emoji: '✂️',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '切(끊을 절) + 易(쉬울 이)',
      collocations: [{ jp: 'きりやすい ハサミ', meaning: '잘 잘리는 가위' }, { jp: 'ナイフで きりやすい', meaning: '나이프로 썰기 편하다' }],
      examples: [
        { jp: 'おにくが やわらかくて ナイフで とても きりやすいです。', romaji: 'oniku ga yawarakakute naifu de totemo kiriyasui desu.', meaning: '고기가 부드러워서 나이프로 매우 썰기 편합니다.' },
        { jp: 'この キッチンバサミは りょうりに つかいやすくて きりやすいです。', romaji: 'kono kicchinbasami wa ryouri ni tsukaiyasukute kiriyasui desu.', meaning: '이 주방 가위는 요리에 쓰기 편하고 잘 잘립니다.' },
        { jp: 'きりやすい ように せんが はいって います。', romaji: 'kiriyasui you ni sen ga haitte imasu.', meaning: '자르기 쉽도록 절취선이 들어가 있습니다.' }
      ]
    },
    {
      id: 'ia_318', category: 'i_adj', jp: 'つくりやすい', kanji: '作りやすい', romaji: 'tsukuriyasui', meaning: '만들기 쉽다', emoji: '🍳',
      situation: ['식당·카페', '일상대화'], level: 1,
      kanjiNote: '作(지을 작) + 易(쉬울 이)',
      collocations: [{ jp: 'つくりやすい りょうり', meaning: '만들기 쉬운 요리' }, { jp: 'かんたんで つくりやすい', meaning: '간단하고 만들기 쉽다' }],
      examples: [
        { jp: 'ざいりょうが すくなくて とても つくりやすい レシピです。', romaji: 'zairyou ga sukunakute totemo tsukuriyasui reshipi desu.', meaning: '재료가 적어서 매우 만들기 쉬운 레시피입니다.' },
        { jp: 'おゆを そそぐだけなので あさでも つくりやすいです。', romaji: 'oyu o sosogu dake nanode asa demo tsukuriyasui desu.', meaning: '뜨거운 물을 붓기만 하면 돼서 아침에도 만들기 쉽습니다.' },
        { jp: 'はじめてでも つくりやすい おりょうりを おしえて ください。', romaji: 'hajimete demo tsukuriyasui oryouri o oshiete kudasai.', meaning: '처음이라도 만들기 쉬운 요리를 알려 주세요.' }
      ]
    },
    {
      id: 'ia_319', category: 'i_adj', jp: 'かたづけやすい', kanji: '片付けやすい', romaji: 'katazukeyasui', meaning: '정리하기 쉽다 / 치우기 편하다', emoji: '🧹',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '片(조각 편) + 付(붙을 부) + 易(쉬울 이)',
      collocations: [{ jp: 'かたづけやすい へや', meaning: '정리하기 편한 방' }, { jp: 'すぐ かたづけやすい', meaning: '금방 치우기 쉽다' }],
      examples: [
        { jp: 'しゅうのうが おおくて かたづけやすい へやです。', romaji: 'shuunou ga ookute katazukeyasui heya desu.', meaning: '수납공간이 많아서 정리하기 편한 방입니다.' },
        { jp: 'おりたためるので つかった あとに かたづけやすいです。', romaji: 'oritatameru node tsukatta ato ni katazukeyasui desu.', meaning: '접을 수 있어서 사용한 뒤에 치우기 편합니다.' },
        { jp: 'ごみを ひとまとめに して かたづけやすく します。', romaji: 'gomi o hitomatome ni shite katazukeyasuku shimasu.', meaning: '쓰레기를 한곳에 모아서 치우기 쉽게 합니다.' }
      ]
    },
    {
      id: 'ia_320', category: 'i_adj', jp: 'みつけやすい', kanji: '見つけやすい', romaji: 'mitsukeyasui', meaning: '발견하기 쉽다 / 눈에 잘 띄다', emoji: '📍',
      situation: ['공항', '지하철에서', '쇼핑·편의점'], level: 1,
      kanjiNote: '見(볼 견) + 付(붙을 부) + 易(쉬울 이)',
      collocations: [{ jp: 'みつけやすい いろ', meaning: '눈에 잘 띄는 색' }, { jp: 'みつけやすい ばしょ', meaning: '찾아내기 쉬운 곳' }],
      examples: [
        { jp: 'あかい ベルトを つけると スーツケースが みつけやすいです。', romaji: 'akai beruto o tsukeru to suutsukeesu ga mitsukeyasui desu.', meaning: '빨간 벨트를 매 두면 캐리어를 찾기 쉽습니다.' },
        { jp: 'おおどおりに めんして いて みつけやすい おみせです。', romaji: 'oodoori ni menshite ite mitsukeyasui omise desu.', meaning: '큰길에 면해 있어서 찾기 쉬운 가게입니다.' },
        { jp: 'まどぎわの せきに いるので すぐ みつけやすいですよ。', romaji: 'madogiwa no seki ni iru node sugu mitsukeyasui desu yo.', meaning: '창가 자리에 있으니 바로 찾으실 수 있을 거예요.' }
      ]
    },

    // ==================== 2레벨 (321 ~ 340) ====================
    {
      id: 'ia_321', category: 'i_adj', jp: 'みづらい', kanji: '見づらい', romaji: 'mizurai', meaning: '보기에 눈이 피로하다 / 보기 괴롭다', emoji: '😣',
      situation: ['지하철에서', '일상대화'], level: 2,
      kanjiNote: '見(볼 견) + 辛い(괴로울 신) — ~にくい보다 신체적·심리적 부담 뉘앙스가 강함',
      collocations: [{ jp: 'まぶしくて みづらい', meaning: '눈부셔서 보기 힘들다' }, { jp: 'がめんが みづらい', meaning: '화면이 보기 피곤하다' }],
      examples: [
        { jp: 'ぎゃっこうで スマホの がめんが とても みづらいです。', romaji: 'gyakkou de sumaho no gamen ga totemo mizurai desu.', meaning: '역광 때문에 스마트폰 화면이 매우 보기 힘듭니다.' },
        { jp: 'もじが ちいさすぎて おとしよりには みづらいです。', romaji: 'moji ga chiisasugite otoshiyori ni wa mizurai desu.', meaning: '글자가 너무 작아서 어르신들께는 보시기 힘듭니다.' },
        { jp: 'しっぱいして おちこむ すがたは みづらいものです。', romaji: 'shippai shite ochikomu sugata wa mizurai mono desu.', meaning: '실패해서 낙담하는 모습은 보기에 안타깝고 괴로운 법입니다.' }
      ]
    },
    {
      id: 'ia_322', category: 'i_adj', jp: 'いきづらい', kanji: '生きづらい', romaji: 'ikizurai', meaning: '살아가기 힘들다 / 숨 막히다', emoji: '🌧️',
      situation: ['일상대화'], level: 2,
      kanjiNote: '生(살 생) + 辛い(괴로울 신)',
      collocations: [{ jp: 'いきづらい よのなか', meaning: '살아가기 팍팍한 세상' }, { jp: 'いきづらさを かんじる', meaning: '삶의 고단함을 느끼다' }],
      examples: [
        { jp: 'ルールが おおすぎると すこし いきづらく かんじます。', romaji: 'ruuru ga oosugiru to sukoshi ikizuraku kanjimasu.', meaning: '규칙이 너무 많으면 조금 살기 팍팍하게 느껴집니다.' },
        { jp: 'まわりの めを きに しすぎると いきづらく なります。', romaji: 'mawari no me o ki ni shisugiru to ikizuraku narimasu.', meaning: '주변 시선을 너무 신경 쓰면 살아가기 힘들어집니다.' },
        { jp: 'だれにとっても いきづらい しゃかいに しては いけません。', romaji: 'dare ni totte mo ikizurai shakai ni shite wa ikemasen.', meaning: '누구에게나 살기 힘든 사회로 만들어서는 안 됩니다.' }
      ]
    },
    {
      id: 'ia_323', category: 'i_adj', jp: 'あるきづらい', kanji: '歩きづらい', romaji: 'arukizurai', meaning: '걷기 괴롭다 / 발이 불편해 걷기 힘들다', emoji: '🩹',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '歩(걸음 보) + 辛い(괴로울 신)',
      collocations: [{ jp: 'くつずれで あるきづらい', meaning: '발이 까져서 걷기 괴롭다' }, { jp: 'ひとごみで あるきづらい', meaning: '인파 때문에 걷기 힘들다' }],
      examples: [
        { jp: 'くつずれが できて とても あるきづらいです。', romaji: 'kutsuzure ga dekite totemo arukizurai desu.', meaning: '발이 까져서 매우 걷기 괴롭습니다.' },
        { jp: 'にもつが おもすぎて まっすぐ あるきづらいです。', romaji: 'nimotsu ga omosugite massugu arukizurai desu.', meaning: '짐이 너무 무거워서 똑바로 걷기 힘듭니다.' },
        { jp: 'かぜが つよすぎて まえに あるきづらいです。', romaji: 'kaze ga tsuyosugite mae ni arukizurai desu.', meaning: '바람이 너무 세서 앞으로 걷기 힘듭니다.' }
      ]
    },
    {
      id: 'ia_324', category: 'i_adj', jp: 'はなしづらい', kanji: '話しづらい', romaji: 'hanashizurai', meaning: '말 꺼내기 거북하다 / 대하기 어렵다', emoji: '😶‍🌫️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '話(말씀 화) + 辛い(괴로울 신)',
      collocations: [{ jp: 'はなしづらい あいて', meaning: '말 붙이기 어려운 상대' }, { jp: 'はなしづらい そうだん', meaning: '털어놓기 힘든 상담' }],
      examples: [
        { jp: 'おかねの はなしは ともだちでも ちょっと はなしづらいです。', romaji: 'okane no hanashi wa tomodachi demo chotto hanashizurai desu.', meaning: '돈 이야기는 친구 사이라도 조금 꺼내기 거북합니다.' },
        { jp: 'いつも いそがしそうで はなしづらい ふんいきです。', romaji: 'itsumo isogashisou de hanashizurai funiki desu.', meaning: '언제나 바빠 보여서 말 걸기 어려운 분위기입니다.' },
        { jp: 'はなしづらい ことも ゆっくり きいて くれました。', romaji: 'hanashizurai koto mo yukkuri kiite kuremashita.', meaning: '털어놓기 힘든 이야기도 차분히 들어 주었습니다.' }
      ]
    },
    {
      id: 'ia_325', category: 'i_adj', jp: 'よみづらい', kanji: '読みづらい', romaji: 'yomizurai', meaning: '읽기 피곤하다 / 눈이 아파 읽기 힘들다', emoji: '😵‍💫',
      situation: ['일상대화', '식당·카페'], level: 2,
      kanjiNote: '読(읽을 독) + 辛い(괴로울 신)',
      collocations: [{ jp: 'もじが ちいさくて よみづらい', meaning: '글씨가 작아서 읽기 피곤하다' }, { jp: 'よみづらい ぶんしょう', meaning: '읽기 거북한 문장' }],
      examples: [
        { jp: 'かいぎょうが なくて ながい ぶんしょうは よみづらいです。', romaji: 'kaigyou ga nakute nagai bunshou wa yomizurai desu.', meaning: '줄 바꿈이 없어서 긴 문장은 읽기가 피곤합니다.' },
        { jp: 'くらい ところで ほんを よむと よみづらいです。', romaji: 'kurai tokoro de hon o yomu to yomizurai desu.', meaning: '어두운 곳에서 책을 읽으면 눈이 아파 읽기 힘듭니다.' },
        { jp: 'くせのある じで すこし よみづらいですね。', romaji: 'kuse no aru ji de sukoshi yomizurai desu ne.', meaning: '개성이 강한 글씨체라 조금 읽기 힘드네요.' }
      ]
    },
    {
      id: 'ia_326', category: 'i_adj', jp: 'かきづらい', kanji: '書きづらい', romaji: 'kakizurai', meaning: '쓰기 거북하다 / 펜이 잘 안 나가 쓰기 힘들다', emoji: '🖊️',
      situation: ['일상대화'], level: 2,
      kanjiNote: '書(쓸 서) + 辛い(괴로울 신)',
      collocations: [{ jp: 'かきづらい かみ', meaning: '글씨가 잘 안 써지는 종이' }, { jp: 'かきづらい ないよう', meaning: '글로 적기 조심스러운 내용' }],
      examples: [
        { jp: 'つるつるした かみには ボールペンが すべって かきづらいです。', romaji: 'tsurutsuru shita kami ni wa boorupen ga subette kakizurai desu.', meaning: '매끈거리는 종이에는 볼펜이 미끄러져서 쓰기 힘듭니다.' },
        { jp: 'ひざの うえでは ノートが うごいて かきづらいです。', romaji: 'hiza no ue de wa nooto ga ugoite kakizurai desu.', meaning: '무릎 위에서는 노트가 움직여서 쓰기 불편합니다.' },
        { jp: 'しょうじきな かんそうを かくのは すこし かきづらいです。', romaji: 'shoujikina kansou o kaku no wa sukoshi kakizurai desu.', meaning: '솔직한 소감을 적는 것은 조금 조심스럽습니다.' }
      ]
    },
    {
      id: 'ia_327', category: 'i_adj', jp: 'つかいづらい', kanji: '使いづらい', romaji: 'tsukaizurai', meaning: '쓰기 거북하다 / 눈치 보여 쓰기 힘들다', emoji: '💳',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '使(부릴 사) + 辛い(괴로울 신)',
      collocations: [{ jp: 'つかいづらい クーポン', meaning: '조건이 까다로워 쓰기 힘든 쿠폰' }, { jp: 'つかいづらい どうぐ', meaning: '손에 안 익어 쓰기 힘든 도구' }],
      examples: [
        { jp: 'じょうけんが おおくて つかいづらい クーポンですね。', romaji: 'jouken ga ookute tsukaizurai kuupon desu ne.', meaning: '조건이 많아서 쓰기 까다로운 쿠폰이네요.' },
        { jp: 'おもすぎて かたてでは つかいづらい フライパンです。', romaji: 'omosugite katate de wa tsukaizurai furaipan desu.', meaning: '너무 무거워서 한 손으로는 쓰기 힘든 프라이팬입니다.' },
        { jp: 'しずかな しゃないでは でんわが つかいづらいです。', romaji: 'shizukana shanai de wa denwa ga tsukaizurai desu.', meaning: '조용한 차 안에서는 전화 통화를 하기가 눈치 보입니다.' }
      ]
    },
    {
      id: 'ia_328', category: 'i_adj', jp: 'たべづらい', kanji: '食べづらい', romaji: 'tabezurai', meaning: '먹기 거북하다 / 눈치 보여 먹기 힘들다', emoji: '🍱',
      situation: ['식당·카페', '지하철에서'], level: 2,
      kanjiNote: '食(먹을 식) + 辛い(괴로울 신)',
      collocations: [{ jp: 'においが つよくて たべづらい', meaning: '냄새가 강해 먹기 눈치 보인다' }, { jp: 'たべづらい ばしょ', meaning: '먹기 불편한 장소' }],
      examples: [
        { jp: 'こみあった でんしゃの なかでは おにぎりも たべづらいです。', romaji: 'komiatta densha no naka de wa onigiri mo tabezurai desu.', meaning: '혼잡한 전철 안에서는 주먹밥도 먹기 눈치 보입니다.' },
        { jp: 'はが いたくて かたい ものは たべづらいです。', romaji: 'ha ga itakute katai mono wa tabezurai desu.', meaning: '이가 아파서 딱딱한 음식은 먹기 괴롭습니다.' },
        { jp: 'おとが でる おかしは かいぎちゅうには たべづらいです。', romaji: 'oto ga deru okashi wa kaigichuu ni wa tabezurai desu.', meaning: '소리가 나는 과자는 회의 중에는 먹기 거북합니다.' }
      ]
    },
    {
      id: 'ia_329', category: 'i_adj', jp: 'のみづらい', kanji: '飲みづらい', romaji: 'nomizurai', meaning: '마시기 거북하다 / 목이 아파 삼키기 힘들다', emoji: '🍵',
      situation: ['일상대화', '이자카야'], level: 2,
      kanjiNote: '飲(마실 음) + 辛い(괴로울 신)',
      collocations: [{ jp: 'のどが いたくて のみづらい', meaning: '목이 아파서 삼키기 힘들다' }, { jp: 'のみづらい おさけ', meaning: '독해서 마시기 힘든 술' }],
      examples: [
        { jp: 'のどが はれて いて つめたい みずも のみづらいです。', romaji: 'nodo ga harete ite tsumetai mizu mo nomizurai desu.', meaning: '목이 부어 있어서 찬물도 삼키기 괴롭습니다.' },
        { jp: 'アルコールどすうが たかくて すこし のみづらいです。', romaji: 'arukooru dosuu ga takakute sukoshi nomizurai desu.', meaning: '알코올 도수가 높아서 조금 마시기 힘듭니다.' },
        { jp: 'しぶみが つよくて ストレートでは のみづらい おちゃです。', romaji: 'shibumi ga tsuyokute sutoreeto de wa nomizurai ocha desu.', meaning: '떫은맛이 강해서 그냥 마시기에는 껄끄러운 차입니다.' }
      ]
    },
    {
      id: 'ia_330', category: 'i_adj', jp: 'もちづらい', kanji: '持ちづらい', romaji: 'mochizurai', meaning: '들기 괴롭다 / 손이 아파 들기 힘들다', emoji: '🧳',
      situation: ['공항', '쇼핑·편의점'], level: 2,
      kanjiNote: '持(가질 지) + 辛い(괴로울 신)',
      collocations: [{ jp: 'てが いたくて もちづらい', meaning: '손이 아파 들기 힘들다' }, { jp: 'もちづらい にもつ', meaning: '들기 거북한 짐' }],
      examples: [
        { jp: 'ビニールぶくろが てに くいこんで もちづらいです。', romaji: 'biniirubukuro ga te ni kuikonde mochizurai desu.', meaning: '비닐봉지가 손에 파고들어서 들기 괴롭습니다.' },
        { jp: 'あつすぎて カップが もちづらいので スリーブを つけます。', romaji: 'atsusugite kappu ga mochizurai node suriibu o tsukemasu.', meaning: '너무 뜨거워서 컵을 잡기 힘드니 컵홀더를 끼웁니다.' },
        { jp: 'かたちが いびつで もちづらい はこですね。', romaji: 'katachi ga ibitsu de mochizurai hako desu ne.', meaning: '모양이 울퉁불퉁해서 들기 불편한 상자네요.' }
      ]
    },
    {
      id: 'ia_331', category: 'i_adj', jp: 'すみづらい', kanji: '住みづらい', romaji: 'sumizurai', meaning: '살아가기 팍팍하다 / 거주하기 괴롭다', emoji: '🏙️',
      situation: ['일상대화'], level: 2,
      kanjiNote: '住(살 주) + 辛い(괴로울 신)',
      collocations: [{ jp: 'ぶっかが たかくて すみづらい', meaning: '물가가 비싸서 살기 힘들다' }, { jp: 'すみづらい まち', meaning: '살기 팍팍한 도시' }],
      examples: [
        { jp: 'やちんが たかすぎて とかいは すこし すみづらいです。', romaji: 'yachin ga takasugite tokai wa sukoshi sumizurai desu.', meaning: '집세가 너무 비싸서 대도시는 조금 살기 팍팍합니다.' },
        { jp: 'きんじょづきあいが きびしくて すみづらいと かんじます。', romaji: 'kinjozukiai ga kibishikute sumizurai to kanjimasu.', meaning: '이웃 교제가 까다로워서 지내기 힘들다고 느낍니다.' },
        { jp: 'おとが ひびく マンションは すみづらいですね。', romaji: 'oto ga hibiku manshon wa sumizurai desu ne.', meaning: '소음이 울리는 아파트는 살기 괴롭네요.' }
      ]
    },
    {
      id: 'ia_332', category: 'i_adj', jp: 'やりづらい', kanji: 'やりづらい', romaji: 'yarizurai', meaning: '하기 거북하다 / 눈치 보여 하기 힘들다', emoji: '😓',
      situation: ['일상대화'], level: 2,
      kanjiNote: '동사 やる + 辛い(괴로울 신)',
      collocations: [{ jp: 'めが きになって やりづらい', meaning: '시선이 신경 쓰여 하기 힘들다' }, { jp: 'やりづらい ばめん', meaning: '행동하기 거북한 상황' }],
      examples: [
        { jp: 'しずかな へやでは おとが たつ ことは やりづらいです。', romaji: 'shizukana heya de wa oto ga tatsu koto wa yarizurai desu.', meaning: '조용한 방에서는 소리가 나는 행동은 하기가 눈치 보입니다.' },
        { jp: 'ルールが はっきり していないと やりづらいですね。', romaji: 'ruuru ga hakkiri shite inai to yarizurai desu ne.', meaning: '규칙이 명확하지 않으면 진행하기가 거북하네요.' },
        { jp: 'ひとりだけ ちがう ことを するのは やりづらいです。', romaji: 'hitori dake chigau koto o suru no wa yarizurai desu.', meaning: '혼자만 다른 행동을 하는 것은 눈치가 보입니다.' }
      ]
    },
    {
      id: 'ia_333', category: 'i_adj', jp: 'わかりづらい', kanji: '分かりづらい', romaji: 'wakarizurai', meaning: '이해하기 난해하다 / 파악하기 힘들다', emoji: '🌀',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '分(나눌 분) + 辛い(괴로울 신)',
      collocations: [{ jp: 'いみが わかりづらい', meaning: '뜻이 모호해 이해하기 힘들다' }, { jp: 'わかりづらい ひょうげん', meaning: '난해한 표현' }],
      examples: [
        { jp: 'とおまわしな いいかたは がいこくじんには わかりづらいです。', romaji: 'toomawashina iikata wa gaikokujin ni wa wakarizurai desu.', meaning: '돌려 말하는 표현은 외국인에게는 파악하기 힘듭니다.' },
        { jp: 'ちずの むきが ぎゃくで とても わかりづらいです。', romaji: 'chizu no muki ga gyaku de totemo wakarizurai desu.', meaning: '지도 방향이 반대라서 매우 알아보기 힘듭니다.' },
        { jp: 'どこが たいせつか わかりづらい せつめいでした。', romaji: 'doko ga taisetsu ka wakarizurai setsumei deshita.', meaning: '어디가 중요한지 파악하기 힘든 설명이었습니다.' }
      ]
    },
    {
      id: 'ia_334', category: 'i_adj', jp: 'おぼえづらい', kanji: '覚えづらい', romaji: 'oboezurai', meaning: '암기하기 괴롭다 / 머리에 안 들어오다', emoji: '🤯',
      situation: ['일상대화'], level: 2,
      kanjiNote: '覚(깨달을 각) + 辛い(괴로울 신)',
      collocations: [{ jp: 'れいがいが おおくて おぼえづらい', meaning: '예외가 많아 외우기 힘들다' }, { jp: 'おぼえづらい かんじ', meaning: '머리에 안 들어오는 한자' }],
      examples: [
        { jp: 'かくすが おおい かんじは なかなか おぼえづらいです。', romaji: 'kakusuu ga ooi kanji wa nakanaka oboezurai desu.', meaning: '획수가 많은 한자는 좀처럼 머리에 잘 안 들어옵니다.' },
        { jp: 'いみが イメージできないと たんごは おぼえづらいです。', romaji: 'imi ga imeeji dekinai to tango wa oboezurai desu.', meaning: '의미가 연상되지 않으면 단어는 외우기 힘듭니다.' },
        { jp: 'ねむい ときは べんきょうしても おぼえづらいですね。', romaji: 'nemui toki wa benkyou shite mo oboezurai desu ne.', meaning: '졸릴 때는 공부해도 잘 안 외워지네요.' }
      ]
    },
    {
      id: 'ia_335', category: 'i_adj', jp: 'あけづらい', kanji: '開けづらい', romaji: 'akezurai', meaning: '열기 거북하다 / 힘주어 열기 괴롭다', emoji: '🥫',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '開(열 개) + 辛い(괴로울 신)',
      collocations: [{ jp: 'つめが ながくて あけづらい', meaning: '손톱이 길어 열기 힘들다' }, { jp: 'あけづらい カン', meaning: '따기 힘든 캔' }],
      examples: [
        { jp: 'つめを きった ばかりで カンの ふたが あけづらいです。', romaji: 'tsume o kitta bakari de kan no futa ga akezurai desu.', meaning: '손톱을 깎은 직후라 캔 뚜껑을 따기 힘듭니다.' },
        { jp: 'てが いたくて ビンの ふたが あけづらいです。', romaji: 'te ga itakute bin no futa ga akezurai desu.', meaning: '손이 아파서 병뚜껑을 돌리기 힘듭니다.' },
        { jp: 'しずかな へやでは おとが して ドアが あけづらいです。', romaji: 'shizukana heya de wa oto ga shite doa ga akezurai desu.', meaning: '조용한 방에서는 소리가 나서 문을 열기가 조심스럽습니다.' }
      ]
    },
    {
      id: 'ia_336', category: 'i_adj', jp: 'とりやすい', kanji: '取りやすい', romaji: 'toriyasui', meaning: '집기 편하다 / 예약·확보하기 쉽다', emoji: '🎫',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 2,
      kanjiNote: '取(취할 취) + 易(쉬울 이)',
      collocations: [{ jp: 'よやくが とりやすい', meaning: '예약하기 쉽다' }, { jp: 'てに とりやすい', meaning: '손에 집기 편하다' }],
      examples: [
        { jp: 'へいじつなら ホテルの よやくが とても とりやすいです。', romaji: 'heijitsu nara hoteru no yoyaku ga totemo toriyasui desu.', meaning: '평일이라면 호텔 예약이 매우 잡기 쉽습니다.' },
        { jp: 'めの たかさに ならんで いて しょうひんが とりやすいです。', romaji: 'me no takasa ni narande ite shouhin ga toriyasui desu.', meaning: '눈높이에 진열되어 있어서 상품을 집기 편합니다.' },
        { jp: '有給きゅうかが とりやすい かいしゃです。', romaji: 'yuukyuu kyuuka ga toriyasui kaisha desu.', meaning: '유급 휴가를 쓰기 편한 회사입니다.' }
      ]
    },
    {
      id: 'ia_337', category: 'i_adj', jp: 'とりにくい', kanji: '取りにくい', romaji: 'torinikui', meaning: '집기 어렵다 / 예약하기 힘들다', emoji: '🎟️',
      situation: ['공항', '식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '取(취할 취) + 難(어려울 난)',
      collocations: [{ jp: 'チケットが とりにくい', meaning: '티켓을 구하기 어렵다' }, { jp: 'よやくが とりにくい おみせ', meaning: '예약하기 힘든 가게' }],
      examples: [
        { jp: 'にんきの レストランなので よやくが とても とりにくいです。', romaji: 'ninki no resutoran nanode yoyaku ga totemo torinikui desu.', meaning: '인기 레스토랑이라서 예약하기 매우 어렵습니다.' },
        { jp: 'れんきゅうは ひこうきの チケットが とりにくいですね。', romaji: 'renkyuu wa hikouki no chiketto ga torinikui desu ne.', meaning: '연휴에는 비행기 표를 구하기 어렵네요.' },
        { jp: 'たかい ところに あって てが とどかず とりにくいです。', romaji: 'takai tokoro ni atte te ga todokazu torinikui desu.', meaning: '높은 곳에 있어서 손이 닿지 않아 집기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_338', category: 'i_adj', jp: 'おきやすい', kanji: '置きやすい', romaji: 'okiyasui', meaning: '놓기 편하다 / 두기 좋다', emoji: '📦',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '置(둘 치) + 易(쉬울 이)',
      collocations: [{ jp: 'テーブルに おきやすい', meaning: '테이블에 올려두기 좋다' }, { jp: 'おきやすい サイズ', meaning: '배치하기 좋은 크기' }],
      examples: [
        { jp: 'そこが たいらなので どこにでも おきやすい カップです。', romaji: 'soko ga taira nanode doko ni demo okiyasui kappu desu.', meaning: '바닥이 평평해서 어디에나 놓기 편한 컵입니다.' },
        { jp: 'スリムな かたちで げんかんに おきやすいです。', romaji: 'surimuna katachi de genkan ni okiyasui desu.', meaning: '슬림한 형태라서 현관에 두기 좋습니다.' },
        { jp: 'にもつを おきやすい ひろい スペースが あります。', romaji: 'nimotsu o okiyasui hiroi supeesu ga arimasu.', meaning: '짐을 놓기 편한 넓은 공간이 있습니다.' }
      ]
    },
    {
      id: 'ia_339', category: 'i_adj', jp: 'おきにくい', kanji: '置きにくい', romaji: 'okinikui', meaning: '놓기 불편하다 / 두기 어렵다', emoji: '⚖️',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '置(둘 치) + 難(어려울 난)',
      collocations: [{ jp: 'せまくて おきにくい', meaning: '좁아서 올려두기 어렵다' }, { jp: 'ころがりやすくて おきにくい', meaning: '잘 굴러가서 두기 불편하다' }],
      examples: [
        { jp: 'テーブルが ちいさくて おさらを ぜんぶ おきにくいです。', romaji: 'teeburu ga chiisakute osara o zenbu okinikui desu.', meaning: '테이블이 작아서 접시를 전부 올려놓기 불편합니다.' },
        { jp: 'まるい かたちなので そのままでは おきにくいです。', romaji: 'marui katachi nanode sono mama de wa okinikui desu.', meaning: '둥근 모양이라서 그대로는 세워 두기 어렵습니다.' },
        { jp: 'あしもとに にもつを おきにくい せきですね。', romaji: 'ashimoto ni nimotsu o okinikui seki desu ne.', meaning: '발밑에 짐을 두기 불편한 좌석이네요.' }
      ]
    },
    {
      id: 'ia_340', category: 'i_adj', jp: 'いれやすい', kanji: '入れやすい', romaji: 'ireyasui', meaning: '넣기 편하다 / 담기 좋다', emoji: '👜',
      situation: ['쇼핑·편의점', '공항'], level: 2,
      kanjiNote: '入(들 입) + 易(쉬울 이)',
      collocations: [{ jp: 'にもつが いれやすい', meaning: '짐을 넣기 편하다' }, { jp: 'おさつが いれやすい', meaning: '지폐를 넣기 편하다' }],
      examples: [
        { jp: 'くちが おおきく ひらくので にもつが いれやすい バッグです。', romaji: 'kuchi ga ookiku hiraku node nimotsu ga ireyasui baggu desu.', meaning: '입구가 크게 열려서 짐을 넣기 편한 가방입니다.' },
        { jp: 'おさつも カードも いれやすい さいふを かいました。', romaji: 'osatsu mo kaado mo ireyasui saifu o kaimashita.', meaning: '지폐도 카드도 넣기 편한 지갑을 샀습니다.' },
        { jp: 'こおりが いれやすい おおきめの グラスです。', romaji: 'koori ga ireyasui ookime no gurasu desu.', meaning: '얼음을 넣기 편한 큼직한 유리잔입니다.' }
      ]
    },

    // ==================== 3레벨 (341 ~ 360) ====================
    {
      id: 'ia_341', category: 'i_adj', jp: 'あおぐろい', kanji: '青黒い', romaji: 'aoguroi', meaning: '시퍼렇다 / 창백하고 거무스름하다', emoji: '🥶',
      situation: ['일상대화'], level: 3,
      kanjiNote: '青(푸를 청) + 黒(검을 흑)',
      collocations: [{ jp: 'あおぐろい かおいろ', meaning: '창백하게 질린 안색' }, { jp: 'あおぐろい あざ', meaning: '시퍼런 멍' }],
      examples: [
        { jp: 'かどに ぶつけて あしに あおぐろい あざが できました。', romaji: 'kado ni butsukete ashi ni aoguroi aza ga dekimashita.', meaning: '모서리에 부딪혀서 다리에 시퍼런 멍이 들었습니다.' },
        { jp: 'さむさで くちびるが あおぐろく なって いますよ。', romaji: 'samusa de kuchibiru ga aoguroku natte imasu yo.', meaning: '추위 때문에 입술이 시퍼렇게 변했어요.' },
        { jp: 'たいちょうが わるいのか あおぐろい かおを して います。', romaji: 'taichou ga warui no ka aoguroi kao o shite imasu.', meaning: '몸이 안 좋은지 창백하고 어두운 얼굴빛을 하고 있습니다.' }
      ]
    },
    {
      id: 'ia_342', category: 'i_adj', jp: 'あかぐろい', kanji: '赤黒い', romaji: 'akaguroi', meaning: '검붉다 / 짙은 붉은색이다', emoji: '🍷',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '赤(붉을 적) + 黒(검을 흑)',
      collocations: [{ jp: 'あかぐろい いろ', meaning: '검붉은 색' }, { jp: 'あかぐろく やける', meaning: '검붉게 그을리다' }],
      examples: [
        { jp: 'ひざしを あびて はだが あかぐろく やけました。', romaji: 'hizashi o abite hada ga akaguroku yakemashita.', meaning: '햇볕을 쬐어서 피부가 검붉게 그을렸습니다.' },
        { jp: 'あかぐろい くもが ゆうやけに そまって います。', romaji: 'akaguroi kumo ga yuuyake ni somatte imasu.', meaning: '검붉은 구름이 저녁노을에 물들어 있습니다.' },
        { jp: 'じゅくした あかぐろい チェリーを たべました。', romaji: 'jukushita akaguroi cherii o tabemashita.', meaning: '잘 익은 검붉은 체리를 먹었습니다.' }
      ]
    },
    {
      id: 'ia_343', category: 'i_adj', jp: 'うすぎたない', kanji: '薄汚い', romaji: 'usugitanai', meaning: '꾀죄죄하다 / 땟국이 흐르다 / 칙칙하다', emoji: '🧹',
      situation: ['일상대화'], level: 3,
      kanjiNote: '薄(엷을 박) + 汚(더러울 오)',
      collocations: [{ jp: 'うすぎたない かべ', meaning: '때가 낀 칙칙한 벽' }, { jp: 'うすぎたない くつ', meaning: '꼬질꼬질한 신발' }],
      examples: [
        { jp: 'ながねん つかって うすぎたなく なった タオルを かえます。', romaji: 'naganen tsukatte usugitanaku natta taoru o kaemasu.', meaning: '오래 써서 꼬질꼬질해진 수건을 새것으로 바꿉니다.' },
        { jp: 'あめざらしで かんばんが うすぎたなく なって います。', romaji: 'amezarashi de kanban ga usugitanaku natte imasu.', meaning: '비바람을 맞아 간판이 칙칙하게 더러워져 있습니다.' },
        { jp: 'うすぎたない ふくそうで おみせには はいりにくいです。', romaji: 'usugitanai fukusou de omise ni wa hairinikui desu.', meaning: '꾀죄죄한 차림으로는 가게에 들어가기 민망합니다.' }
      ]
    },
    {
      id: 'ia_344', category: 'i_adj', jp: 'まるっこい', kanji: '丸っこい', romaji: 'marukkoi', meaning: '동글동글하다 / 둥그스름하다', emoji: '🍡',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '丸(둥글 환) — まるい보다 귀엽고 부드러운 어감',
      collocations: [{ jp: 'まるっこい じ', meaning: '동글동글한 글씨체' }, { jp: 'まるっこい かたち', meaning: '둥그스름한 모양' }],
      examples: [
        { jp: 'まるっこい かたちの 急須が とても かわいいです。', romaji: 'marukkoi katachi no kyuusu ga totemo kawaii desu.', meaning: '동글동글한 모양의 찻주전자가 매우 귀엽습니다.' },
        { jp: 'かのじょは まるっこくて やさしい じを かきます。', romaji: 'kanojo wa marukkokute yasashii ji o kakimasu.', meaning: '그녀는 동글동글하고 다정한 글씨를 씁니다.' },
        { jp: 'まるっこい パンが ならんで います。', romaji: 'marukkoi pan ga narande imasu.', meaning: '동글동글한 빵들이 진열되어 있습니다.' }
      ]
    },
    {
      id: 'ia_345', category: 'i_adj', jp: 'ひらべったい', kanji: '平べったい', romaji: 'hirabettai', meaning: '납작하다 / 넓적하다', emoji: '🥞',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '平(평평할 평)',
      collocations: [{ jp: 'ひらべったい めん', meaning: '납작한 면발' }, { jp: 'ひらべったい いし', meaning: '납작한 돌' }],
      examples: [
        { jp: 'なごやの きしめんは ひらべったい めんが とくちょうです。', romaji: 'nagoya no kishimen wa hirabettai men ga tokuchou desu.', meaning: '나고야의 기시멘은 납작한 면발이 특징입니다.' },
        { jp: 'ひらべったい はこなので スーツケースに いれやすいです。', romaji: 'hirabettai hako nanode suutsukeesu ni ireyasui desu.', meaning: '납작한 상자라서 캐리어에 넣기 편합니다.' },
        { jp: 'ひらべったい おさらを まいすうぶん よういします。', romaji: 'hirabettai osara o maisuubun youi shimasu.', meaning: '납작한 접시를 인원수만큼 준비합니다.' }
      ]
    },
    {
      id: 'ia_346', category: 'i_adj', jp: 'ながぼそい', kanji: '長細い', romaji: 'nagabosoi', meaning: '길쭉하고 가늘다', emoji: '🥖',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '長(길 장) + 細(가늘 세)',
      collocations: [{ jp: 'ながぼそい つうろ', meaning: '길고 좁은 통로' }, { jp: 'ながぼそい ふくろ', meaning: '길쭉한 봉투' }],
      examples: [
        { jp: 'ながぼそい せんべいを ポリポリ たべます。', romaji: 'nagabosoi senbei o poripori tabemasu.', meaning: '길쭉한 전병을 오독오독 먹습니다.' },
        { jp: 'きょうとの まちやは おくに ながぼそい つくりです。', romaji: 'kyouto no machiya wa oku ni nagabosoi tsukuri desu.', meaning: '교토의 전통 가옥은 안쪽으로 길쭉한 구조입니다.' },
        { jp: 'ながぼそい カウンターせきだけの おみせです。', romaji: 'nagabosoi kauntaa seki dake no omise desu.', meaning: '길쭉한 바 테이블 좌석만 있는 가게입니다.' }
      ]
    },
    {
      id: 'ia_347', category: 'i_adj', jp: 'ちっこい', kanji: 'ちっこい', romaji: 'chikkoi', meaning: '조그맣다 / 쪼끄맣다 (구어)', emoji: '🐜',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: 'ちいさい의 친근한 구어체 표현',
      collocations: [{ jp: 'ちっこい ころ', meaning: '어릴 적(꼬마 시절)' }, { jp: 'ちっこい おかし', meaning: '쪼끄만 과자' }],
      examples: [
        { jp: '手のひらに のる くらい ちっこい フィギュアです。', romaji: 'tenohira ni noru kurai chikkoi figyua desu.', meaning: '손바닥에 올라갈 정도로 조그만 피규어입니다.' },
        { jp: 'ちっこい ころから にほんの アニメを みて いました。', romaji: 'chikkoi koro kara nihon no anime o mite imasu.', meaning: '아주 어릴 적부터 일본 애니메이션을 보았습니다.' },
        { jp: 'ちっこい もじで かいて あって よめません。', romaji: 'chikkoi moji de kaite atte yomemasen.', meaning: '쪼끄만 글씨로 적혀 있어서 읽을 수 없습니다.' }
      ]
    },
    {
      id: 'ia_348', category: 'i_adj', jp: 'でっかい', kanji: 'でっかい', romaji: 'dekkai', meaning: '엄청 크다 / 커다랗다 (구어)', emoji: '🦖',
      situation: ['일상대화', '식당·카페', '이자카야'], level: 3,
      kanjiNote: 'おおきい를 강조하는 생동감 있는 회화 표현',
      collocations: [{ jp: 'でっかい 声', meaning: '우렁찬 큰 목소리' }, { jp: 'でっかい ゆめ', meaning: '원대한 꿈' }],
      examples: [
        { jp: 'うわあ、この パフェ めっちゃ でっかいですね！', romaji: 'uwaa, kono pafe meccha dekkai desu ne!', meaning: '우와, 이 파르페 엄청나게 크네요!' },
        { jp: 'でっかい スーツケースを ひいて えきを あるきます。', romaji: 'dekkai suutsukeesu o hiite eki o arukimasu.', meaning: '커다란 캐리어를 끌고 역을 걷습니다.' },
        { jp: 'でっかい こえで わらう あかるい ひとです。', romaji: 'dekkai koe de warau akarui hito desu.', meaning: '호탕한 큰 소리로 웃는 밝은 사람입니다.' }
      ]
    },
    {
      id: 'ia_349', category: 'i_adj', jp: 'あまったるい', kanji: '甘ったるい', romaji: 'amattarui', meaning: '지나치게 달다 / 느끼할 정도로 달다', emoji: '🍭',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '甘(달 감) — 단맛이나 말투가 과해서 물릴 때 사용',
      collocations: [{ jp: 'あまったるい のみもの', meaning: '너무 달아 물리는 음료' }, { jp: 'あまったるい こえ', meaning: '애교 섞인 콧소리' }],
      examples: [
        { jp: 'あまったるい ジュースより さっぱりした おちゃが いいです。', romaji: 'amattarui juusu yori sappari shita ocha ga ii desu.', meaning: '너무 달아 물리는 주스보다 깔끔한 차가 좋습니다.' },
        { jp: 'この ケーキは あまったるくなくて たべやすいです。', romaji: 'kono keeki wa amattarukenakute tabeyasui desu.', meaning: '이 케이크는 지나치게 달지 않아서 먹기 편합니다.' },
        { jp: 'あまったるい においが へやじゅうに ひろがって います。', romaji: 'amattarui nioi ga heyajuu ni hirogatte imasu.', meaning: '달짝지근한 냄새가 방 안에 가득 퍼져 있습니다.' }
      ]
    },
    {
      id: 'ia_350', category: 'i_adj', jp: 'ほろしょっぱい', kanji: 'ほろ塩っぱい', romaji: 'horoshoppayi', meaning: '살짝 짭짤하다 / 은은하게 간이 배다', emoji: '🥨',
      situation: ['식당·카페', '이자카야'], level: 3,
      kanjiNote: 'ほろ(살짝) + 塩(소금 염)',
      collocations: [{ jp: 'ほろしょっぱい おかし', meaning: '은은하게 짭짤한 과자' }, { jp: 'あまくて ほろしょっぱい', meaning: '단짠단짠하다' }],
      examples: [
        { jp: 'しおキャラメルは あまくて ほろしょっぱい あじが くせに なります。', romaji: 'shio kyarameru wa amakute horoshoppayi aji ga kuse ni narimasu.', meaning: '소금 캐러멜은 달고 살짝 짭짤한 맛이 중독성 있습니다.' },
        { jp: 'ほろしょっぱい えだまめが ビールに よく あいます。', romaji: 'horoshoppayi edamame ga biiru ni yoku aimasu.', meaning: '은은하게 짭짤한 풋콩이 맥주와 잘 어울립니다.' },
        { jp: 'うみかぜが ほろしょっぱく かんじられます。', romaji: 'umikaze ga horoshoppaku kanjiraremasu.', meaning: '바닷바람이 살짝 짭조름하게 느껴집니다.' }
      ]
    },
    {
      id: 'ia_351', category: 'i_adj', jp: 'なまぐさい', kanji: '生臭い', romaji: 'namagusai', meaning: '비리다 / 비린내가 나다', emoji: '🐟',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 3,
      kanjiNote: '生(날 생) + 臭(냄새 취)',
      collocations: [{ jp: 'さかなが なまぐさい', meaning: '생선이 비리다' }, { jp: 'なまぐさい におい', meaning: '비린내' }],
      examples: [
        { jp: 'この さしみは しんせんなので ぜんぜん なまぐさくないです。', romaji: 'kono sashimi wa shinsen nanode zenzen namagusakunai desu.', meaning: '이 회는 신선해서 전혀 비리지 않습니다.' },
        { jp: 'しょうがを つかうと さかなの なまぐさい においが きえます。', romaji: 'shouga o tsukau to sakana no namagusai nioi ga kiemasu.', meaning: '생강을 사용하면 생선의 비린내가 사라집니다.' },
        { jp: 'てに ついた なまぐさい においを あらいます。', romaji: 'te ni tsuita namagusai nioi o araimasu.', meaning: '손에 묻은 비린내를 씻어 냅니다.' }
      ]
    },
    {
      id: 'ia_352', category: 'i_adj', jp: 'かびくさい', kanji: 'カビ臭い', romaji: 'kabikusai', meaning: '곰팡내 나다 / 퀴퀴하다', emoji: '🍄',
      situation: ['일상대화'], level: 3,
      kanjiNote: 'カビ(곰팡이) + 臭(냄새 취)',
      collocations: [{ jp: 'かびくさい へや', meaning: '곰팡내 나는 방' }, { jp: 'かびくさい におい', meaning: '퀴퀴한 냄새' }],
      examples: [
        { jp: 'ながく しめきって いた へやが すこし かびくさいです。', romaji: 'nagaku shimekitte ita heya ga sukoshi kabikusai desu.', meaning: '오랫동안 닫아 두었던 방에서 조금 곰팡내가 납니다.' },
        { jp: 'まどを あけて かんきすると かびくささが きえます。', romaji: 'mado o akete kanki suru to kabikusasa ga kiemasu.', meaning: '창문을 열고 환기하면 퀴퀴한 냄새가 사라집니다.' },
        { jp: 'ふるい ほんが かびくさくなって いました。', romaji: 'furui hon ga kabikusaku natte imashita.', meaning: '오래된 책에서 곰팡내가 나고 있었습니다.' }
      ]
    },
    {
      id: 'ia_353', category: 'i_adj', jp: 'あせくさい', kanji: '汗臭い', romaji: 'asekusai', meaning: '땀 냄새 나다', emoji: '💦',
      situation: ['지하철에서', '일상대화'], level: 3,
      kanjiNote: '汗(땀 한) + 臭(냄새 취)',
      collocations: [{ jp: 'ふくが あせくさい', meaning: '옷에서 땀 냄새가 나다' }, { jp: 'あせくさく なる', meaning: '땀 냄새가 배다' }],
      examples: [
        { jp: 'なつに いちにちじゅう あるくと シャツが あせくさく なります。', romaji: 'natsu ni ichinichijuu aruku to shatsu ga asekusaku narimasu.', meaning: '여름에 하루 종일 걸으면 셔츠에 땀 냄새가 뱁니다.' },
        { jp: 'シャワーを あびて あせくさい ふくを きがえます。', romaji: 'shawaa o abite asekusai fuku o kigaemasu.', meaning: '샤워를 하고 땀에 젖은 옷을 갈아입습니다.' },
        { jp: 'あせくさく ならない ように せいけつに します。', romaji: 'asekusaku naranai you ni seiketsu ni shimasu.', meaning: '땀 냄새가 나지 않도록 청결하게 유지합니다.' }
      ]
    },
    {
      id: 'ia_354', category: 'i_adj', jp: 'たばこくさい', kanji: 'タバコ臭い', romaji: 'tabakokusai', meaning: '담배 냄새 나다', emoji: '🚬',
      situation: ['이자카야', '일상대화'], level: 3,
      kanjiNote: 'タバコ(담배) + 臭(냄새 취)',
      collocations: [{ jp: 'たばこくさい へや', meaning: '담배 냄새 나는 방' }, { jp: 'ふくが たばこくさい', meaning: '옷에 담배 냄새가 배다' }],
      examples: [
        { jp: 'きつえんせきの ちかくは すこし たばこくさいです。', romaji: 'kitsuen seki no chikaku wa sukoshi tabakokusai desu.', meaning: '흡연석 근처는 조금 담배 냄새가 납니다.' },
        { jp: 'たばこくさいので きんえんルームに かえて もらいました。', romaji: 'tabakokusai node kinen ruumu ni kaete moraimashita.', meaning: '담배 냄새가 나서 금연 객실로 바꾸어 받았습니다.' },
        { jp: 'コートが たばこくさく なって しまいました。', romaji: 'kooto ga tabakokusaku natte shimaimashita.', meaning: '코트에 담배 냄새가 배어 버렸습니다.' }
      ]
    },
    {
      id: 'ia_355', category: 'i_adj', jp: 'さけくさい', kanji: '酒臭い', romaji: 'sakekusai', meaning: '술 냄새 나다', emoji: '🍶',
      situation: ['이자카야', '지하철에서'], level: 3,
      kanjiNote: '酒(술 주) + 臭(냄새 취)',
      collocations: [{ jp: 'いきが さけくさい', meaning: '입에서 술 냄새가 나다' }, { jp: 'さけくさい ひと', meaning: '술 냄새 풍기는 사람' }],
      examples: [
        { jp: 'よるの さいしゅうでんしゃは さけくさい ひとが おおいです。', romaji: 'yoru no saishuudensha wa sakekusai hito ga ooi desu.', meaning: '밤 막차에는 술 냄새 나는 사람이 많습니다.' },
        { jp: 'のみすぎて よくあさまで さけくさかったです。', romaji: 'nomisugite yokuaasa made sakekusakatta desu.', meaning: '과음해서 다음 날 아침까지 술 냄새가 났습니다.' },
        { jp: 'さけくさく ならない ように みずも たくさん のみます。', romaji: 'sakekusaku naranai you ni mizu mo takusan nomimasu.', meaning: '술 냄새가 나지 않도록 물도 많이 마십니다.' }
      ]
    },
    {
      id: 'ia_356', category: 'i_adj', jp: 'みずくさい', kanji: '水臭い', romaji: 'mizukusai', meaning: '서먹하다 / 남처럼 굴다 / 정 없다', emoji: '💧',
      situation: ['일상대화', '이자카야'], level: 3,
      kanjiNote: '水(물 수) + 臭(냄새 취) — 친한 사이인데 괜히 예의를 차리며 거리감을 둘 때 사용',
      collocations: [{ jp: 'みずくさい ことを いう', meaning: '섭섭하게 남 같은 소리를 하다' }, { jp: 'そんな みずくさい', meaning: '에이, 섭섭하게 왜 그래' }],
      examples: [
        { jp: 'ぼくたちの なかで えんりょする なんて みずくさいですよ。', romaji: 'bokutachi no naka de enryo suru nante mizukusai desu yo.', meaning: '우리 사이에 사양하다니 섭섭하네요.' },
        { jp: 'そんな みずくさい ことを いわないで なんでも そうだんして ください。', romaji: 'sonna mizukusai koto o iwanaide nandemo soudan shite kudasai.', meaning: '그렇게 남처럼 굴지 말고 뭐든지 상의해 주세요.' },
        { jp: '急に けいごを つかうと みずくさく かんじます。', romaji: 'kyuu ni keigo o tsukau to mizukusaku kanjimasu.', meaning: '갑자기 경어를 쓰면 거리감이 느껴집니다.' }
      ]
    },
    {
      id: 'ia_357', category: 'i_adj', jp: 'じれったい', kanji: 'じれったい', romaji: 'jirettai', meaning: '애타다 / 감질나다 / 속 터지다', emoji: '😖',
      situation: ['일상대화'], level: 3,
      kanjiNote: '일이 빨리 진전되지 않거나 상대가 뜸을 들여 속이 탈 때 사용',
      collocations: [{ jp: 'じれったい きもち', meaning: '애타는 마음' }, { jp: 'じれったく おもう', meaning: '답답하고 애타게 여기다' }],
      examples: [
        { jp: 'あと 少しで できそうなのに なかなか うまく いかなくて じれったいです。', romaji: 'ato sukoshi de dekisou nanoni nakanaka umaku ikanakute jirettai desu.', meaning: '조금만 더 하면 될 것 같은데 좀처럼 잘 안 돼서 애가 탑니다.' },
        { jp: 'かれの へんじが おそくて じれったく なりました。', romaji: 'kare no henji ga osokute jirettaku narimashita.', meaning: '그의 대답이 느려서 속이 탔습니다.' },
        { jp: 'じれったい おもいを しながら じゅんばんを まちます。', romaji: 'jirettai omoi o shinagara junban o machimasu.', meaning: '감질나는 마음을 안은 채 순서를 기다립니다.' }
      ]
    },
    {
      id: 'ia_358', category: 'i_adj', jp: 'むずがゆい', kanji: 'むず痒い', romaji: 'muzugayui', meaning: '근질근질하다 / 쑥스럽다', emoji: '🤭',
      situation: ['일상대화'], level: 3,
      kanjiNote: '痒(가려울 양) — 피부가 근질거리거나 칭찬을 받아 마음이 간지러울 때 사용',
      collocations: [{ jp: 'せなかが むずがゆい', meaning: '등이 근질근질하다' }, { jp: 'ほめられて むずがゆい', meaning: '칭찬받아 간지럽다' }],
      examples: [
        { jp: 'セーターの けが あたって くびもとが むずがゆいです。', romaji: 'seetaa no ke ga atatte kubimoto ga muzugayui desu.', meaning: '스웨터 털이 닿아서 목 부분이 근질근질합니다.' },
        { jp: 'そんなに ほめられると こころが むずがゆいです。', romaji: 'sonna ni homerareru to kokoro ga muzugayui desu.', meaning: '그렇게 칭찬받으면 마음이 간질간질합니다.' },
        { jp: 'かゆみどめを ぬったら むずがゆさが おさまりました。', romaji: 'kayumidome o nuttara muzugayusa ga osamarimashita.', meaning: '가려움 완화제를 발랐더니 근질거림이 가라앉았습니다.' }
      ]
    },
    {
      id: 'ia_359', category: 'i_adj', jp: 'よろこばしい', kanji: '喜ばしい', romaji: 'yorokobashii', meaning: '기쁘다 / 반갑다 / 경사스럽다', emoji: '🎊',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '喜(기쁠 희) — 개인적인 기쁨(うれしい)보다 객관적으로 축하하고 반길 만한 일에 사용',
      collocations: [{ jp: 'よろこばしい ニュース', meaning: '반가운 소식' }, { jp: 'よろこばしい かぎりだ', meaning: '기쁘기 그지없다' }],
      examples: [
        { jp: 'ともだちの ごうかくは わたしにとっても よろこばしい ニュースです。', romaji: 'tomodachi no goukaku wa watashi ni totte mo yorokobashii nyuusu desu.', meaning: '친구의 합격은 저에게도 정말 반가운 소식입니다.' },
        { jp: 'かんこうきゃくが ふえる のは まちにとって よろこばしい ことです。', romaji: 'kankoukyaku ga fueru no wa machi ni totte yorokobashii koto desu.', meaning: '관광객이 늘어나는 것은 도시에 반가운 일입니다.' },
        { jp: 'たいへん よろこばしい けっかに なりました。', romaji: 'taihen yorokobashii kekka ni narimashita.', meaning: '대단히 기쁜 결과가 되었습니다.' }
      ]
    },
    {
      id: 'ia_360', category: 'i_adj', jp: 'いたましい', kanji: '痛ましい', romaji: 'itamashii', meaning: '안타깝다 / 처참하다 / 가슴 아프다', emoji: '😢',
      situation: ['일상대화'], level: 3,
      kanjiNote: '痛(아플 통) — 사고나 불행한 일을 보고 마음이 아플 때 사용',
      collocations: [{ jp: 'いたましい じこ', meaning: '안타까운 사고' }, { jp: 'いたましい すがた', meaning: '처참한 모습' }],
      examples: [
        { jp: 'じしんの ひがいを みて ほんとうに いたましく おもいました。', romaji: 'jishin no higai o mite hontou ni itamashiku omoimashita.', meaning: '지진 피해를 보고 정말 가슴 아프게 생각했습니다.' },
        { jp: 'いたましい ニュースを きいて こころが いたみます。', romaji: 'itamashii nyuusu o kiite kokoro ga itamimasu.', meaning: '안타까운 뉴스를 듣고 마음이 아픕니다.' },
        { jp: 'けがをした こいぬの すがたが いたましかったです。', romaji: 'kega o shita koinu no sugata ga itamashikatta desu.', meaning: '다친 강아지의 모습이 안쓰러웠습니다.' }
      ]
    },

    // ==================== 4레벨 (361 ~ 380) ====================
    {
      id: 'ia_361', category: 'i_adj', jp: 'しんじがたい', kanji: '信じがたい', romaji: 'shinjigatai', meaning: '믿기 어렵다 / 도저히 믿을 수 없다', emoji: '😲',
      situation: ['일상대화'], level: 4,
      kanjiNote: '信(믿을 신) + 難(어려울 난) — ~がたい는 심리적·논리적으로 불가능에 가까움을 나타냄',
      collocations: [{ jp: 'しんじがたい ニュース', meaning: '믿기 어려운 뉴스' }, { jp: 'しんじがたい じじつ', meaning: '믿기 힘든 사실' }],
      examples: [
        { jp: 'それは ちょっと しんじがたい はなしですね。', romaji: 'sore wa chotto shinjigatai hanashi desu ne.', meaning: '그것은 좀 믿기 어려운 이야기네요.' },
        { jp: 'かれが そんな ことを する なんて しんじがたいです。', romaji: 'kare ga sonna koto o suru nante shinjigatai desu.', meaning: '그가 그런 일을 하다니 도저히 믿기 어렵습니다.' },
        { jp: 'しんじがたい ほどの うつくしい けしきでした。', romaji: 'shinjigatai hodo no utsukushii keshiki deshita.', meaning: '믿기 어려울 정도로 아름다운 풍경이었습니다.' }
      ]
    },
    {
      id: 'ia_362', category: 'i_adj', jp: 'ゆるしがたい', kanji: '許しがたい', romaji: 'yurushigatai', meaning: '용서하기 어렵다 / 용납할 수 없다', emoji: '😠',
      situation: ['일상대화'], level: 4,
      kanjiNote: '許(허락할 허) + 難(어려울 난)',
      collocations: [{ jp: 'ゆるしがたい こうい', meaning: '용납하기 어려운 행위' }, { jp: 'ゆるしがたい うそ', meaning: '용서할 수 없는 거짓말' }],
      examples: [
        { jp: 'ひとを だます ことは ゆるしがたい こういです。', romaji: 'hito o damasu koto wa yurushigatai koui desu.', meaning: '남을 속이는 것은 용서하기 어려운 행위입니다.' },
        { jp: 'やくそくを なんども やぶるのは ゆるしがたいです。', romaji: 'yakusoku o nando mo yaburu no wa yurushigatai desu.', meaning: '약속을 몇 번이나 어기는 것은 용납하기 어렵습니다.' },
        { jp: 'ゆるしがたい たいどに いかりを おぼえました。', romaji: 'yurushigatai taido ni ikari o oboemashita.', meaning: '용납할 수 없는 태도에 분노를 느꼈습니다.' }
      ]
    },
    {
      id: 'ia_363', category: 'i_adj', jp: 'わすれがたい', kanji: '忘れがたい', romaji: 'wasuregatai', meaning: '잊기 어렵다 / 잊히지 않다', emoji: '🌠',
      situation: ['일상대화'], level: 4,
      kanjiNote: '忘(잊을 망) + 難(어려울 난) — 깊은 감동이나 인상이 남아 잊을 수 없을 때 사용',
      collocations: [{ jp: 'わすれがたい おもいで', meaning: '잊지 못할 추억' }, { jp: 'わすれがたい けいけん', meaning: '잊기 어려운 경험' }],
      examples: [
        { jp: 'にほんりょこうは いっしょう わすれがたい おもいでに なりました。', romaji: 'nihon ryokou wa isshou wasuregatai omoide ni narimashita.', meaning: '일본 여행은 평생 잊지 못할 추억이 되었습니다.' },
        { jp: 'あの とき みた ふじさんの すがたは わすれがたいです。', romaji: 'ano toki mita fujisan no sugata wa wasuregatai desu.', meaning: '그때 본 후지산의 모습은 잊히지 않습니다.' },
        { jp: 'わすれがたい であいに かんしゃして います。', romaji: 'wasuregatai deai ni kansha shite imasu.', meaning: '잊지 못할 만남에 감사하고 있습니다.' }
      ]
    },
    {
      id: 'ia_364', category: 'i_adj', jp: 'たえがたい', kanji: '耐えがたい', romaji: 'taegatai', meaning: '견디기 어렵다 / 참기 힘들다', emoji: '😫',
      situation: ['일상대화'], level: 4,
      kanjiNote: '耐(견딜 내) + 難(어려울 난)',
      collocations: [{ jp: 'たえがたい いたみ', meaning: '참기 힘든 고통' }, { jp: 'たえがたい あつさ', meaning: '견디기 어려운 더위' }],
      examples: [
        { jp: 'まなつの たえがたい あつさが つづいて います。', romaji: 'manatsu no taegatai atsusa ga tsuzuite imasu.', meaning: '한여름의 견디기 힘든 더위가 계속되고 있습니다.' },
        { jp: 'はの いたみが たえがたくて びょういんへ いきました。', romaji: 'ha no itami ga taegatakute byouin e ikimashita.', meaning: '치통이 참기 힘들어서 병원에 갔습니다.' },
        { jp: 'たえがたい ほどの ざんねんな けっかでした。', romaji: 'taegatai hodo no zannenna kekka deshita.', meaning: '견디기 어려울 정도로 안타까운 결과였습니다.' }
      ]
    },
    {
      id: 'ia_365', category: 'i_adj', jp: 'うたがわしい', kanji: '疑わしい', romaji: 'utagawashii', meaning: '의심스럽다 / 미심쩍다', emoji: '🤨',
      situation: ['일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: '疑(의심할 의)',
      collocations: [{ jp: 'うたがわしい じょうほう', meaning: '의심스러운 정보' }, { jp: 'ほんとうか どうか うたがわしい', meaning: '사실인지 아닌지 미심쩍다' }],
      examples: [
        { jp: 'その サイトの じょうほうは ほんとうか どうか うたがわしいです。', romaji: 'sono saito no jouhou wa hontou ka dou ka utagawashii desu.', meaning: '그 사이트의 정보는 사실인지 아닌지 의심스럽습니다.' },
        { jp: 'やすすぎて ひんしつが うたがわしい しょうひんです。', romaji: 'yasusugite hinshitsu ga utagawashii shouhin desu.', meaning: '너무 싸서 품질이 의심스러운 상품입니다.' },
        { jp: 'うたがわしい てんが あれば すぐ そうだんして ください。', romaji: 'utagawashii ten ga areba sugu soudan shite kudasai.', meaning: '의심스러운 점이 있으면 바로 상담해 주세요.' }
      ]
    },
    {
      id: 'ia_366', category: 'i_adj', jp: 'このましい', kanji: '好ましい', romaji: 'konomashii', meaning: '바람직하다 / 호감이 가다', emoji: '👍',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '好(좋을 호)',
      collocations: [{ jp: 'このましい たいど', meaning: '바람직한 태도' }, { jp: 'このましい けっか', meaning: '바람직한 결과' }],
      examples: [
        { jp: 'れいぎただしく あいさつする すがたは とても このましいです。', romaji: 'reigitadashiku aisatsu suru sugata wa totemo konomashii desu.', meaning: '예의 바르게 인사하는 모습은 매우 호감이 갑니다.' },
        { jp: 'けんこうの ためには きそくただしい せいかつが このましいです。', romaji: 'kenkou no tame ni wa kisokutadashii seikatsu ga konomashii desu.', meaning: '건강을 위해서는 규칙적인 생활이 바람직합니다.' },
        { jp: 'このましくない じょうきょうを かいぜんします。', romaji: 'konomashikunai joukyou o kaizen shimasu.', meaning: '바람직하지 않은 상황을 개선합니다.' }
      ]
    },
    {
      id: 'ia_367', category: 'i_adj', jp: 'はなはだしい', kanji: '甚だしい', romaji: 'hanahadashii', meaning: '심하다 / 극심하다 / 터무니없다', emoji: '🌋',
      situation: ['일상대화'], level: 4,
      kanjiNote: '甚(심할 심) — 부정적인 정도가 지나치게 심할 때 쓰는 문어적 표현',
      collocations: [{ jp: 'ひがいが はなはだしい', meaning: '피해가 극심하다' }, { jp: 'ごかいも はなはだしい', meaning: '오해도 이만저만이 아니다' }],
      examples: [
        { jp: 'おおあめに よる ひがいが はなはだしい ちいきが あります。', romaji: 'ooame ni yoru higai ga hanahadashii chiiki ga arimasu.', meaning: '폭우로 인한 피해가 극심한 지역이 있습니다.' },
        { jp: 'それは じじつと ことなり、ごかいも はなはだしいです。', romaji: 'sore wa jijitsu to kotonari, gokai mo hanahadashii desu.', meaning: '그것은 사실과 다르며, 오해도 이만저만이 아닙니다.' },
        { jp: 'さいきんは たいりょくの おとろえが はなはだしいです。', romaji: 'saikin wa tairyoku no otoroe ga hanahadashii desu.', meaning: '최근에는 체력 저하가 심합니다.' }
      ]
    },
    {
      id: 'ia_368', category: 'i_adj', jp: 'むつまじい', kanji: '睦まじい', romaji: 'mutsumajii', meaning: '화목하다 / 사이좋다 / 다정하다', emoji: '💑',
      situation: ['일상대화'], level: 4,
      kanjiNote: '睦(화목할 목) — 부부·가족·형제 사이가 매우 다정하고 화목할 때 사용',
      collocations: [{ jp: 'むつまじい ふうふ', meaning: '금실 좋은 부부' }, { jp: 'むつまじく くらす', meaning: '화목하게 지내다' }],
      examples: [
        { jp: 'いつまでも むつまじい ふうふで いて ください。', romaji: 'itsumademo mutsumajii fuufu de ite kudasai.', meaning: '언제까지나 금실 좋은 부부로 지내세요.' },
        { jp: 'かぞく みんなで むつまじく しょくじを します。', romaji: 'kazoku minna de mutsumajiku shokuji o shimasu.', meaning: '가족 모두가 화목하게 식사를 합니다.' },
        { jp: 'きょうだいが とても むつまじいですね。', romaji: 'kyoudai ga totemo mutsumajii desu ne.', meaning: '형제자매가 매우 우애가 깊네요.' }
      ]
    },
    {
      id: 'ia_369', category: 'i_adj', jp: 'めまぐるしい', kanji: '目まぐるしい', romaji: 'memagurushii', meaning: '눈코 뜰 새 없다 / 현기증 날 만큼 빠르다', emoji: '🌀',
      situation: ['지하철에서', '일상대화'], level: 4,
      kanjiNote: '目(눈 목) — 변화나 움직임이 너무 빨라 정신이 어지러울 때 사용',
      collocations: [{ jp: 'めまぐるしい へんか', meaning: '눈부시고 급격한 변화' }, { jp: 'めまぐるしく かわる', meaning: '숨 가쁘게 변하다' }],
      examples: [
        { jp: 'とうきょうの まちは まいとし めまぐるしく かわって います。', romaji: 'toukyou no machi wa maitoshi memagurushiku kawatte imasu.', meaning: '도쿄의 거리는 매년 눈코 뜰 새 없이 변하고 있습니다.' },
        { jp: 'めまぐるしい いちにちが ようやく おわりました。', romaji: 'memagurushii ichinichi ga youyaku owarimashita.', meaning: '눈코 뜰 새 없던 하루가 드디어 끝났습니다.' },
        { jp: 'りゅうこうの へんかが めまぐるしいです。', romaji: 'ryuukou no henka ga memagurushii desu.', meaning: '유행의 변화가 숨 가쁘게 빠릅니다.' }
      ]
    },
    {
      id: 'ia_370', category: 'i_adj', jp: 'もろい', kanji: '脆い', romaji: 'moroi', meaning: '부서지기 쉽다 / 여리다 / 약하다', emoji: '🥀',
      situation: ['쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '脆(무를 취) — 물체가 쉽게 부서지거나, 눈물·정에 약할 때("なみだもろい") 사용',
      collocations: [{ jp: 'なみだもろい', meaning: '눈물이 많다(정에 약하다)' }, { jp: 'もろい ざいしつ', meaning: '깨지기 쉬운 재질' }],
      examples: [
        { jp: 'わたしは なみだもろくて えいがを みると すぐ なきます。', romaji: 'watashi wa namidamorokute eiga o miru to sugu nakimasu.', meaning: '저는 눈물이 많아서 영화를 보면 금방 웁니다.' },
        { jp: 'この クッキーは とても もろいので そっと もって ください。', romaji: 'kono kukkii wa totemo moroi node sotto motte kudasai.', meaning: '이 쿠키는 매우 부서지기 쉬우니 살살 들어 주세요.' },
        { jp: 'みためより もろい ところがあります。', romaji: 'mitame yori moroi tokoro ga arimasu.', meaning: '겉보기보다 여린 구석이 있습니다.' }
      ]
    },
    {
      id: 'ia_371', category: 'i_adj', jp: 'なだかい', kanji: '名高い', romaji: 'nadakai', meaning: '이름 높다 / 유명하다', emoji: '🏯',
      situation: ['식당·카페', '일상대화'], level: 4,
      kanjiNote: '名(이름 명) + 高(높을 고) — 전통이나 명성이 널리 알려진 곳에 사용',
      collocations: [{ jp: 'おんせんで なだかい', meaning: '온천으로 유명하다' }, { jp: 'せかいに なだかい', meaning: '세계적으로 이름 높다' }],
      examples: [
        { jp: 'ここは まつたけの さんちとして なだかい まちです。', romaji: 'koko wa matsutake no sanchi to shite nadakai machi desu.', meaning: '이곳은 송이버섯 산지로 이름 높은 고장입니다.' },
        { jp: 'しにせの なだかい わがしやさんで おみやげを かいました。', romaji: 'shinise no nadakai wagashiyasan de omiyage o kaimashita.', meaning: '오랜 전통의 유명한 화과자 가게에서 기념품을 샀습니다.' },
        { jp: 'うつくしい けしきで なだかい かんこうちです。', romaji: 'utsukushii keshiki de nadakai kankouchi desu.', meaning: '아름다운 경치로 이름 높은 관광지입니다.' }
      ]
    },
    {
      id: 'ia_372', category: 'i_adj', jp: 'ねづよい', kanji: '根強い', romaji: 'nezuyoi', meaning: '뿌리 깊다 / 꾸준히 인기가 있다', emoji: '🌳',
      situation: ['쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '根(뿌리 근) + 強(강할 강)',
      collocations: [{ jp: 'ねづよい にんき', meaning: '꾸준한 인기' }, { jp: 'ねづよい ファン', meaning: '열성적인 팬층' }],
      examples: [
        { jp: 'この おかしは むかしから ねづよい にんきが あります。', romaji: 'kono okashi wa mukashi kara nezuyoi ninki ga arimasu.', meaning: '이 과자는 옛날부터 꾸준한 인기가 있습니다.' },
        { jp: 'にほんの アニメは かいがいでも ねづよい ファンが おおいです。', romaji: 'nihon no anime wa kaigai demo nezuyoi fan ga ooi desu.', meaning: '일본 애니메이션은 해외에서도 골수팬이 많습니다.' },
        { jp: 'ねづよく どりょくを つづければ かならず みのります。', romaji: 'nezuyoku doryoku o tsuzukereba kanarazu minorimasu.', meaning: '끈기 있게 노력을 계속하면 반드시 결실을 맺습니다.' }
      ]
    },
    {
      id: 'ia_373', category: 'i_adj', jp: 'ここちよい', kanji: '心地よい', romaji: 'kokochiyoi', meaning: '기분 좋다 / 쾌적하다 / 포근하다', emoji: '🌿',
      situation: ['일상대화', '식당·카페', '공항'], level: 4,
      kanjiNote: '心(마음 심) + 地(땅 지) + 良い(좋을 량)',
      collocations: [{ jp: 'ここちよい かぜ', meaning: '기분 좋은 바람' }, { jp: 'ここちよい くうかん', meaning: '쾌적한 공간' }],
      examples: [
        { jp: 'そよかぜが ふいて とても ここちよい じかんです。', romaji: 'soyokaze ga fuite totemo kokochiyoi jikan desu.', meaning: '산들바람이 불어서 매우 쾌적한 시간입니다.' },
        { jp: 'ここちよい おんがくが ながれる カフェで どくしょします。', romaji: 'kokochiyoi ongaku ga nagareru kafe de dokusho shimasu.', meaning: '기분 좋은 음악이 흐르는 카페에서 독서를 합니다.' },
        { jp: 'ていねいな せっきゃくが ここちよかったです。', romaji: 'teineina sekkyaku ga kokochiyokatta desu.', meaning: '정중한 접객이 기분 좋았습니다.' }
      ]
    },
    {
      id: 'ia_374', category: 'i_adj', jp: 'いそがわしい', kanji: '忙しない', romaji: 'isogawashii', meaning: '바쁘고 어수선하다', emoji: '⏰',
      situation: ['일상대화', '지하철에서'], level: 4,
      kanjiNote: '忙(바쁠 망) — いそがしい보다 마음이 분주하고 여유가 없는 느낌',
      collocations: [{ jp: 'いそがわしい まいにち', meaning: '정신없이 바쁜 매일' }, { jp: 'いそがわしく すぎる', meaning: '분주하게 지나가다' }],
      examples: [
        { jp: 'ねんまつねんしは だれもが いそがわしく すごします。', romaji: 'nenmatsu nenshi wa dare mo ga isogawashiku sugoshimasu.', meaning: '연말연시에는 누구나 분주하게 보냅니다.' },
        { jp: 'いそがわしい ときの なかでも ほっとする ひとときです。', romaji: 'isogawashii toki no naka demo hotto suru hitotoki desu.', meaning: '바쁜 시간 속에서도 한숨 돌리는 한때입니다.' },
        { jp: 'ひっこしの じゅんびで いそがわしいです。', romaji: 'hikkoshi no junbi de isogawashii desu.', meaning: '이사 준비로 정신없이 바쁩니다.' }
      ]
    },
    {
      id: 'ia_375', category: 'i_adj', jp: 'うたがいぶかい', kanji: '疑い深い', romaji: 'utagaibukai', meaning: '의심이 많다', emoji: '🧐',
      situation: ['일상대화'], level: 4,
      kanjiNote: '疑(의심할 의) + 深(깊을 심)',
      collocations: [{ jp: 'うたがいぶかい せいかく', meaning: '의심이 많은 성격' }, { jp: 'うたがいぶかく みる', meaning: '의심스러운 눈초리로 보다' }],
      examples: [
        { jp: 'かれは なんでも すぐ しんじない うたがいぶかい ひとです。', romaji: 'kare wa nandemo sugu shinjinai utagaibukai hito desu.', meaning: '그는 무엇이든 바로 믿지 않는 의심이 많은 사람입니다.' },
        { jp: 'あまり うたがいぶかく なりすぎるのも つかれます。', romaji: 'amari utagaibukaku narisugiru no mo tsukaremasu.', meaning: '너무 의심이 많아지는 것도 피곤합니다.' },
        { jp: 'うたがいぶかい めつきで こちらを みて います。', romaji: 'utagaibukai metsuki de kochira o mite imasu.', meaning: '의심스러운 눈빛으로 이쪽을 보고 있습니다.' }
      ]
    },
    {
      id: 'ia_376', category: 'i_adj', jp: 'きょうみぶかい', kanji: '興味深い', romaji: 'kyoumibukai', meaning: '흥미롭다 / 매우 재미있다', emoji: '📚',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '興(일 흥) + 味(맛 미) + 深(깊을 심) — 지적 호기심을 자극하는 재미',
      collocations: [{ jp: 'きょうみぶかい はなし', meaning: '흥미로운 이야기' }, { jp: 'きょうみぶかい ぶんか', meaning: '흥미로운 문화' }],
      examples: [
        { jp: 'にほんの いざかやの ぶんかは とても きょうみぶかいです。', romaji: 'nihon no izakaya no bunka wa totemo kyoumibukai desu.', meaning: '일본 이자카야 문화는 매우 흥미롭습니다.' },
        { jp: 'とても きょうみぶかい けんきゅうけっかですね。', romaji: 'totemo kyoumibukai kenkyuu kekka desu ne.', meaning: '매우 흥미로운 연구 결과네요.' },
        { jp: 'かんこくと にほんの ちがいは きょうみぶかい テーマです。', romaji: 'kankoku to nihon no chigai wa kyoumibukai teema desu.', meaning: '한국과 일본의 차이는 흥미로운 주제입니다.' }
      ]
    },
    {
      id: 'ia_377', category: 'i_adj', jp: 'いみぶかい', kanji: '意味深い', romaji: 'imibukai', meaning: '의미심장하다 / 뜻깊다', emoji: '💭',
      situation: ['일상대화'], level: 4,
      kanjiNote: '意(뜻 의) + 味(맛 미) + 深(깊을 심)',
      collocations: [{ jp: 'いみぶかい ことば', meaning: '뜻깊은 말' }, { jp: 'いみぶかい けいけん', meaning: '의미 있는 경험' }],
      examples: [
        { jp: 'せんせいの さいごの ことばは とても いみぶかかったです。', romaji: 'sensei no saigo no kotoba wa totemo imibukakatta desu.', meaning: '선생님의 마지막 말씀은 매우 뜻깊었습니다.' },
        { jp: 'こんかいの りょこうは わたしにとって いみぶかい ものに なりました。', romaji: 'konkai no ryokou wa watashi ni totte imibukai mono ni narimashita.', meaning: '이번 여행은 저에게 매우 뜻깊은 시간이 되었습니다.' },
        { jp: 'いみぶかい えがおを うかべて いました。', romaji: 'imibukai egao o ukabete imashita.', meaning: '의미심장한 미소를 짓고 있었습니다.' }
      ]
    },
    {
      id: 'ia_378', category: 'i_adj', jp: 'おもいやりぶかい', kanji: '思いやり深い', romaji: 'omoiyaribukai', meaning: '배려심이 깊다 / 사려 깊다', emoji: '💝',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '思(생각 사) + 遣(보낼 견) + 深(깊을 심)',
      collocations: [{ jp: 'おもいやりぶかい ひと', meaning: '배려심이 깊은 사람' }, { jp: 'おもいやりぶかい こうどう', meaning: '사려 깊은 행동' }],
      examples: [
        { jp: 'かのじょは だれに たいしても おもいやりぶかい ひとです。', romaji: 'kanojo wa dare ni taishite mo omoiyaribukai hito desu.', meaning: '그녀는 누구에게나 배려심이 깊은 사람입니다.' },
        { jp: 'おもいやりぶかい ともだちに ささえられて います。', romaji: 'omoiyaribukai tomodachi ni sasaerarete imasu.', meaning: '사려 깊은 친구들에게 지지를 받고 있습니다.' },
        { jp: 'おもいやりぶかい たいおうに こころが あたたまりました。', romaji: 'omoiyaribukai taiou ni kokoro ga atatamarimashita.', meaning: '배려 깊은 응대에 마음이 따뜻해졌습니다.' }
      ]
    },
    {
      id: 'ia_379', category: 'i_adj', jp: 'しんぼうづよい', kanji: '辛抱強い', romaji: 'shinbouzuyoi', meaning: '인내심이 강하다 / 참을성이 많다', emoji: '🧘',
      situation: ['일상대화'], level: 4,
      kanjiNote: '辛(매울 신) + 抱(안을 포) + 強(강할 강)',
      collocations: [{ jp: 'しんぼうづよく まつ', meaning: '인내심 있게 기다리다' }, { jp: 'しんぼうづよい せいかく', meaning: '참을성 있는 성격' }],
      examples: [
        { jp: 'かれは とても しんぼうづよくて どんな ことも さいごまで やりとげます。', romaji: 'kare wa totemo shinbouzuyokute donna koto mo saigo made yaritogemasu.', meaning: '그는 매우 인내심이 강해서 어떤 일도 끝까지 해냅니다.' },
        { jp: 'しんぼうづよく れんしゅうすれば かならず じょうずに なります。', romaji: 'shinbouzuyoku renshuu sureba kanarazu jouzu ni narimasu.', meaning: '끈기 있게 연습하면 반드시 잘하게 됩니다.' },
        { jp: 'ながい ぎょうれつでも しんぼうづよく ならびました。', romaji: 'nagai gyouretsu demo shinbouzuyoku narabimashita.', meaning: '긴 줄에서도 참을성 있게 줄을 섰습니다.' }
      ]
    },
    {
      id: 'ia_380', category: 'i_adj', jp: 'がまんづよい', kanji: '我慢強い', romaji: 'gamanzuyoi', meaning: '참을성이 강하다 / 인내력이 있다', emoji: '💪',
      situation: ['일상대화'], level: 4,
      kanjiNote: '我(나 아) + 慢(거만할 만) + 強(강할 강)',
      collocations: [{ jp: 'がまんづよい ひと', meaning: '참을성이 강한 사람' }, { jp: 'がまんづよく たえる', meaning: '끈기 있게 견디다' }],
      examples: [
        { jp: 'あつさにも さむさにも がまんづよい たいしつです。', romaji: 'atsusa ni mo samusa ni mo gamanzuyoi taishitsu desu.', meaning: '더위에도 추위에도 잘 견디는 체질입니다.' },
        { jp: 'がまんづよく まって くれて ほんとうに ありがとう。', romaji: 'gamanzuyoku matte kurete hontou ni arigatou.', meaning: '참을성 있게 기다려 주어서 정말 고마워요.' },
        { jp: 'むりを して がまんづよく なりすぎるのも よくないです。', romaji: 'muri o shite gamanzuyoku narisugiru no mo yokunai desu.', meaning: '무리하면서 너무 참기만 하는 것도 좋지 않습니다.' }
      ]
    },

    // ==================== 5레벨 (381 ~ 400) ====================
    {
      id: 'ia_381', category: 'i_adj', jp: 'あどけない', kanji: 'あどけない', romaji: 'adokenai', meaning: '천진난만하다 / 순진무구하다 / 앳되다', emoji: '👶',
      situation: ['일상대화'], level: 5,
      kanjiNote: '어린아이처럼 꾸밈없고 순수한 표정·말투를 묘사하는 고급 어휘',
      collocations: [{ jp: 'あどけない えがお', meaning: '천진난만한 미소' }, { jp: 'あどけない ひょうじょう', meaning: '순수한 표정' }],
      examples: [
        { jp: 'こどもの あどけない えがおを みると こころが いやされます。', romaji: 'kodomo no adokenai egao o miru to kokoro ga iyasaremasu.', meaning: '아이의 천진난만한 미소를 보면 마음이 치유됩니다.' },
        { jp: 'かのじょには まだ あどけない ところが のこって います。', romaji: 'kanojo ni wa mada adokenai tokoro ga nokotte imasu.', meaning: '그녀에게는 아직 앳되고 순수한 면이 남아 있습니다.' },
        { jp: 'あどけない ねがおが とても かわいいです。', romaji: 'adokenai negao ga totemo kawaii desu.', meaning: '천진난만한 잠자는 얼굴이 매우 귀엽습니다.' }
      ]
    },
    {
      id: 'ia_382', category: 'i_adj', jp: 'いちじるしい', kanji: '著しい', romaji: 'ichijirushii', meaning: '현저하다 / 두드러지다 / 눈부시다', emoji: '📈',
      situation: ['일상대화'], level: 5,
      kanjiNote: '著(나타날 저) — 변화나 발전, 차이 등이 뚜렷하게 눈에 띌 때 쓰는 격식체',
      collocations: [{ jp: 'いちじるしい はってん', meaning: '눈부신 발전' }, { jp: 'いちじるしく へんかする', meaning: '현저하게 변화하다' }],
      examples: [
        { jp: 'さいきんは インバウンドの ぞうかが いちじるしいです。', romaji: 'saikin wa inbaundo no zouka ga ichijirushii desu.', meaning: '최근에는 외국인 관광객 증가가 현저합니다.' },
        { jp: 'かれの せいちょうは だれの めにも いちじるしい ものでした。', romaji: 'kare no seichou wa dare no me ni mo ichijirushii mono deshita.', meaning: '그의 성장은 누구의 눈에도 두드러진 것이었습니다.' },
        { jp: 'としの けしきが いちじるしく かわりました。', romaji: 'toshi no keshiki ga ichijirushiku kawarimashita.', meaning: '도시의 풍경이 현저하게 변했습니다.' }
      ]
    },
    {
      id: 'ia_383', category: 'i_adj', jp: 'いとわしい', kanji: '厭わしい', romaji: 'itowashii', meaning: '싫다 / 꺼림칙하다 / 진저리나다', emoji: '😒',
      situation: ['일상대화'], level: 5,
      kanjiNote: '厭(싫을 염) — 피하고 싶을 만큼 불쾌하거나 싫은 느낌의 문어적 표현',
      collocations: [{ jp: 'いとわしい そんざい', meaning: '꺼림칙한 존재' }, { jp: 'いとわしく おもう', meaning: '싫고 불쾌하게 여기다' }],
      examples: [
        { jp: 'あらそいごとは だれにとっても いとわしい ものです。', romaji: 'arasoigoto wa dare ni totte mo itowashii mono desu.', meaning: '다툼은 누구에게나 피하고 싶은 불쾌한 것입니다.' },
        { jp: 'うそを つく ことが いとわしく なりました。', romaji: 'uso o tsuku koto ga itowashiku narimashita.', meaning: '거짓말을 하는 것이 진저리가 나게 되었습니다.' },
        { jp: 'いとわしい きおくを たちきって まえへ すすみます。', romaji: 'itowashii kioku o tachikitte mae e susumimasu.', meaning: '불쾌한 기억을 끊어 내고 앞으로 나아갑니다.' }
      ]
    },
    {
      id: 'ia_384', category: 'i_adj', jp: 'おもはゆい', kanji: '面映ゆい', romaji: 'omohayui', meaning: '쑥스럽다 / 부끄럽다 / 간지럽다', emoji: '😊',
      situation: ['일상대화'], level: 5,
      kanjiNote: '面(낯 면) + 映(비칠 영) — 칭찬이나 애정 표현을 받아 쑥스럽고 부끄러운 심정',
      collocations: [{ jp: 'おもはゆい きもち', meaning: '쑥스러운 마음' }, { jp: 'ほめられて おもはゆい', meaning: '칭찬받아 부끄럽다' }],
      examples: [
        { jp: 'みんなの まえで ほめられて おもはゆい きもちに なりました。', romaji: 'minna no mae de homerarete omohayui kimochi ni narimashita.', meaning: '모두 앞에서 칭찬받아 쑥스러운 기분이 들었습니다.' },
        { jp: 'かんしゃの てがみを よんで すこし おもはゆかったです。', romaji: 'kansha no tegami o yonde sukoshi omohayukatta desu.', meaning: '감사 편지를 읽고 조금 쑥스러웠습니다.' },
        { jp: 'おもはゆそうに わらう ようすが いんしょうてきでした。', romaji: 'omohayusou ni warau yousu ga inshouteki deshita.', meaning: '쑥스러운 듯 웃는 모습이 인상적이었습니다.' }
      ]
    },
    {
      id: 'ia_385', category: 'i_adj', jp: 'かんばしくない', kanji: '芳しくない', romaji: 'kanbashikunai', meaning: '좋지 않다 / 만족스럽지 못하다', emoji: '📉',
      situation: ['일상대화'], level: 5,
      kanjiNote: '芳(꽃다울 방) — 성적·건강·평판 등이 기대에 못 미칠 때 쓰는 관용 표현',
      collocations: [{ jp: 'せいせきが かんばしくない', meaning: '성적이 좋지 않다' }, { jp: 'たいちょうが かんばしくない', meaning: '컨디션이 별로 좋지 않다' }],
      examples: [
        { jp: 'さいきん たいちょうが あまり かんばしくありません。', romaji: 'saikin taichou ga amari kanbashiku arimasen.', meaning: '최근 컨디션이 그리 좋지 않습니다.' },
        { jp: 'うりあげが かんばしくないので あたらしい けいかくを たてます。', romaji: 'uriage ga kanbashikunai node atarashii keikaku o tatemasu.', meaning: '매출이 좋지 않아서 새로운 계획을 세웁니다.' },
        { jp: 'けんさけっかが かんばしくなくて しんぱいです。', romaji: 'kensakekka ga kanbashikunakute shinpai desu.', meaning: '검사 결과가 좋지 않아서 걱정입니다.' }
      ]
    },
    {
      id: 'ia_386', category: 'i_adj', jp: 'けがらわしい', kanji: '汚らわしい', romaji: 'kegarawashii', meaning: '더럽다 / 불결하다 / 치사하고 불쾌하다', emoji: '🚫',
      situation: ['일상대화'], level: 5,
      kanjiNote: '汚(더러울 오)',
      collocations: [{ jp: 'けがらわしい こうい', meaning: '불결하고 비열한 행위' }, { jp: 'けがらわしく おもう', meaning: '역겹고 불쾌하게 여기다' }],
      examples: [
        { jp: 'ひきょうな やりかたは けがらわしいと かんじます。', romaji: 'hikyouna yarikata wa kegarawashii to kanjimasu.', meaning: '비겁한 수법은 더럽고 치사하다고 느낍니다.' },
        { jp: 'そんな けがらわしい うわさは しんじません。', romaji: 'sonna kegarawashii uwasa wa shinjimasen.', meaning: '그런 불쾌한 소문은 믿지 않습니다.' },
        { jp: 'けがらわしい ものには ちかづきたくないです。', romaji: 'kegarawashii mono ni wa chikazukitakunai desu.', meaning: '불결한 것에는 가까이 가고 싶지 않습니다.' }
      ]
    },
    {
      id: 'ia_387', category: 'i_adj', jp: 'なげかわしい', kanji: '嘆かわしい', romaji: 'nagekawashii', meaning: '한탄스럽다 / 개탄스럽다 / 안타깝다', emoji: '😞',
      situation: ['일상대화'], level: 5,
      kanjiNote: '嘆(탄식할 탄) — 도덕이나 상식이 무너진 현실을 보며 한숨이 나올 때 사용',
      collocations: [{ jp: 'なげかわしい げんじょう', meaning: '개탄스러운 현상황' }, { jp: 'なげかわしい じたい', meaning: '한탄스러운 사태' }],
      examples: [
        { jp: 'マナーを まもらない ひとが ふえて いるのは なげかわしいです。', romaji: 'manaa o mamoranai hito ga fuete iru no wa nagekawashii desu.', meaning: '예절을 지키지 않는 사람이 늘고 있는 것은 한탄스럽습니다.' },
        { jp: 'ゴミの ポイすてが おおいのは ほんとうに なげかわしい ことです。', romaji: 'gomi no poisute ga ooi no wa hontou ni nagekawashii koto desu.', meaning: '쓰레기 무단 투기가 많은 것은 정말 개탄스러운 일입니다.' },
        { jp: 'なげかわしい じょうきょうを かえる ために こうどうします。', romaji: 'nagekawashii joukyou o kaeru tame ni koudou shimasu.', meaning: '한탄스러운 상황을 바꾸기 위해 행동합니다.' }
      ]
    },
    {
      id: 'ia_388', category: 'i_adj', jp: 'ねばりづよい', kanji: '粘り強い', romaji: 'nebarizuyoi', meaning: '끈기 있다 / 인내심이 강하다', emoji: '🧗',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '粘(끈적일 점) + 強(강할 강) — 자기소개에서 장점을 어필할 때 매우 좋은 긍정적 표현',
      collocations: [{ jp: 'ねばりづよい せいかく', meaning: '끈기 있는 성격' }, { jp: 'ねばりづよく どりょくする', meaning: '끈기 있게 노력하다' }],
      examples: [
        { jp: 'わたしの ちょうしょは さいごまで あきらめない ねばりづよい ところです。', romaji: 'watashi no chousho wa saigo made akiramenai nebarizuyoi tokoro desu.', meaning: '제 장점은 끝까지 포기하지 않는 끈기 있는 면입니다.' },
        { jp: 'ねばりづよく こうしょうして ようやく ごういしました。', romaji: 'nebarizuyoku koushou shite youyaku goui shimashita.', meaning: '끈기 있게 협상해서 드디어 합의했습니다.' },
        { jp: 'ねばりづよい れんしゅうの せいかが でました。', romaji: 'nebarizuyoi renshuu no seika ga demashita.', meaning: '끈질긴 연습의 성과가 나타났습니다.' }
      ]
    },
    {
      id: 'ia_389', category: 'i_adj', jp: 'はばひろい', kanji: '幅広い', romaji: 'habahiroi', meaning: '폭넓다 / 광범위하다', emoji: '🌈',
      situation: ['새로운 만남·자기소개', '일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '幅(폭 폭) + 広(넓을 광) — 연령층·지식·취향 등의 스펙트럼이 넓을 때 사용',
      collocations: [{ jp: 'はばひろい ねんれいそう', meaning: '폭넓은 연령층' }, { jp: 'はばひろい ちしき', meaning: '폭넓은 지식' }],
      examples: [
        { jp: 'この おみせは こどもから おとしよりまで はばひろい ひとに にんきです。', romaji: 'kono omise wa kodomo kara otoshiyori made habahiroi hito ni ninki desu.', meaning: '이 가게는 어린이부터 어르신까지 폭넓은 사람들에게 인기입니다.' },
        { jp: 'はばひろい ぶんやに きょうみを もって います。', romaji: 'habahiroi bunya ni kyoumi o motte imasu.', meaning: '폭넓은 분야에 관심을 가지고 있습니다.' },
        { jp: 'はばひろく かつやくする はいゆうです。', romaji: 'habahiroku katsuyaku suru haiyuu desu.', meaning: '폭넓게 활약하는 배우입니다.' }
      ]
    },
    {
      id: 'ia_390', category: 'i_adj', jp: 'めめしい', kanji: '女々しい', romaji: 'memeshii', meaning: '나약하다 / 미련스럽다 / 줏대 없다', emoji: '🥀',
      situation: ['일상대화'], level: 5,
      kanjiNote: '女(계집 녀) — 결단력이 부족하고 과거에 집착하며 우물쭈물하는 태도 (いさぎよい의 반대)',
      collocations: [{ jp: 'めめしい たいど', meaning: '미련스러운 태도' }, { jp: 'いつまでも めめしい', meaning: '언제까지나 미련을 버리지 못하다' }],
      examples: [
        { jp: 'おわった ことを いつまでも なげくのは めめしいですよ。', romaji: 'owatta koto o itsumademo nageku no wa memeshii desu yo.', meaning: '이미 끝난 일을 언제까지나 한탄하는 것은 미련스러워요.' },
        { jp: 'めめしく いいわけを せず、つぎに むかって すすみましょう。', romaji: 'memeshiku iiwake o sezu, tsugi ni mukatte susumimashou.', meaning: '구차하게 변명하지 말고 다음을 향해 나아갑시다.' },
        { jp: 'そんな めめしい ことは いわないで げんきを だして ください。', romaji: 'sonna memeshii koto wa iwanaide genki o dashite kudasai.', meaning: '그런 나약한 소리 하지 말고 기운을 내세요.' }
      ]
    },
    {
      id: 'ia_391', category: 'i_adj', jp: 'おぞましい', kanji: '悍ましい', romaji: 'ozomashii', meaning: '끔찍하다 / 소름 끼치다 / 흉악하다', emoji: '😱',
      situation: ['일상대화'], level: 5,
      kanjiNote: '悍(사나울 한) — 뉴스나 사건 등을 접하고 몸서리쳐질 때 사용',
      collocations: [{ jp: 'おぞましい じけん', meaning: '끔찍한 사건' }, { jp: 'おぞましい こうけい', meaning: '소름 끼치는 광경' }],
      examples: [
        { jp: 'しんぶんで おぞましい じけんの ニュースを よみました。', romaji: 'shinbun de ozomashii jiken no nyuusu o yomimashita.', meaning: '신문에서 끔찍한 사건 뉴스를 읽었습니다.' },
        { jp: 'おもいだす だけでも おぞましい たいけんでした。', romaji: 'omoidasu dake demo ozomashii taiken deshita.', meaning: '떠올리기만 해도 소름 끼치는 경험이었습니다.' },
        { jp: 'おぞましい ゆめを みて とびおきました。', romaji: 'ozomashii yume o mite tobiokimashita.', meaning: '끔찍한 꿈을 꾸고 벌떡 일어났습니다.' }
      ]
    },
    {
      id: 'ia_392', category: 'i_adj', jp: 'かしましい', kanji: '姦しい', romaji: 'kashimashii', meaning: '시끌벅적하다 / 수다스럽다', emoji: '🗣️',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 5,
      kanjiNote: '姦(간사할 간) — 여러 사람이 모여 왁자지껄하게 수다 떠는 소리',
      collocations: [{ jp: 'かしましい おしゃべり', meaning: '왁자지껄한 수다' }, { jp: 'かしましく わらう', meaning: '까르르 웃다' }],
      examples: [
        { jp: 'カフェの せきで じょしたちの かしましい わらいごえが ひびきます。', romaji: 'kafe no seki de joshitachi no kashimashii waraigoe ga hibikimasu.', meaning: '카페 좌석에서 여성들의 까르르 웃는 소리가 울립니다.' },
        { jp: 'あさから スズメたちが かしましく ないて います。', romaji: 'asa kara suzumetachi ga kashimashiku naite imasu.', meaning: '아침부터 참새들이 재잘재잘 시끄럽게 울고 있습니다.' },
        { jp: 'かしましい ほど にぎやかな パーティーでした。', romaji: 'kashimashii hodo nigiyakana paatii deshita.', meaning: '귀가 따가울 정도로 흥겹고 시끌벅적한 파티였습니다.' }
      ]
    },
    {
      id: 'ia_393', category: 'i_adj', jp: 'かよわい', kanji: 'か弱い', romaji: 'kayowai', meaning: '가냘프다 / 연약하다', emoji: '🌷',
      situation: ['일상대화'], level: 5,
      kanjiNote: '弱(약할 약) — 힘이 약하고 보호가 필요해 보이는 모습',
      collocations: [{ jp: 'かよわい こえ', meaning: '가냘픈 목소리' }, { jp: 'かよわい そんざい', meaning: '연약한 존재' }],
      examples: [
        { jp: 'こねこが かよわい こえで ないて いました。', romaji: 'koneko ga kayowai koe de naite imashita.', meaning: '아기 고양이가 가냘픈 목소리로 울고 있었습니다.' },
        { jp: 'かよわく みえますが しんは とても つよい ひとです。', romaji: 'kayowaku miemasu ga shin wa totemo tsuyoi hito desu.', meaning: '연약해 보이지만 심지는 매우 강한 사람입니다.' },
        { jp: 'かよわい はなが かぜに ゆれて います。', romaji: 'kayowai hana ga kaze ni yurete imasu.', meaning: '가냘픈 꽃이 바람에 흔들리고 있습니다.' }
      ]
    },
    {
      id: 'ia_394', category: 'i_adj', jp: 'くちおしい', kanji: '口惜しい', romaji: 'kuchioshii', meaning: '원통하다 / 애석하다 / 분하다', emoji: '😫',
      situation: ['일상대화'], level: 5,
      kanjiNote: '口(입 구) + 惜(아낄 석) — くやしい의 격식 있고 문어적인 표현',
      collocations: [{ jp: 'くちおしい おもい', meaning: '원통한 심정' }, { jp: 'まことに くちおしい', meaning: '참으로 애석하다' }],
      examples: [
        { jp: 'あと いっぽの ところで のがして しまい くちおしいです。', romaji: 'ato ippo no tokoro de nogashite shimai kuchioshii desu.', meaning: '한 걸음 차이로 놓쳐 버려서 애석합니다.' },
        { jp: 'じぶんの ちからぶそくが くちおしくて たまりません。', romaji: 'jibun no chikarabusoku ga kuchioshikute tamarimasen.', meaning: '제 힘 부족이 원통해서 견딜 수가 없습니다.' },
        { jp: 'くちおしい けっかに おわりましたが つぎに いかします。', romaji: 'kuchioshii kekka ni owarimashita ga tsugi ni ikashimasu.', meaning: '아쉬운 결과로 끝났지만 다음 기회로 살리겠습니다.' }
      ]
    },
    {
      id: 'ia_395', category: 'i_adj', jp: 'こざかしい', kanji: '小賢しい', romaji: 'kozakashii', meaning: '잔꾀를 부리다 / 건방지게 영악하다', emoji: '🦊',
      situation: ['일상대화'], level: 5,
      kanjiNote: '小(작을 소) + 賢(어질 현) — 얕은 꾀를 써서 얄밉게 굴 때 사용',
      collocations: [{ jp: 'こざかしい まね', meaning: '잔꾀를 부리는 짓' }, { jp: 'こざかしい いいわけ', meaning: '영악한 변명' }],
      examples: [
        { jp: 'こざかしい いいわけを しても すぐ ばれますよ。', romaji: 'kozakashii iiwake o shite mo sugu baremasu yo.', meaning: '잔꾀 부리는 변명을 해 봐야 금방 들통나요.' },
        { jp: 'こざかしい まねは やめて しょうじきに はなしましょう。', romaji: 'kozakashii mane wa yamete shoujiki ni hanashimashou.', meaning: '잔머리 굴리는 짓은 그만두고 솔직하게 이야기합시다.' },
        { jp: 'こざかしい けいさんを するより せいじつさが いちばんです。', romaji: 'kozakashii keisan o suru yori seijitsusa ga ichiban desu.', meaning: '얄팍한 계산을 하는 것보다 성실함이 최고입니다.' }
      ]
    },
    {
      id: 'ia_396', category: 'i_adj', jp: 'しおらしい', kanji: 'しおらしい', romaji: 'shiorashii', meaning: '갸륵하다 / 순종적이다 / 애처롭고 귀엽다', emoji: '🥺',
      situation: ['일상대화'], level: 5,
      kanjiNote: '잘못을 뉘우치며 얌전하게 구는 모습이나 정성스러운 태도를 칭찬할 때 사용',
      collocations: [{ jp: 'しおらしい たいど', meaning: '순종적이고 기특한 태도' }, { jp: 'しおらしく あやまる', meaning: '공손히 사과하다' }],
      examples: [
        { jp: 'わるかったと しおらしく あやまる すがたを みて ゆるしました。', romaji: 'warukatta to shiorashiku ayamaru sugata o mite yurushimashita.', meaning: '잘못했다고 얌전히 사과하는 모습을 보고 용서했습니다.' },
        { jp: 'ふだんは げんきなのに びょうきの ときは しおらしいです。', romaji: 'fudan wa genki nanoni byouki no toki wa shiorashii desu.', meaning: '평소에는 활기찬데 아플 때는 얌전하고 가련합니다.' },
        { jp: 'しおらしい ことを いって くれますね。', romaji: 'shiorashii koto o itte kuremasu ne.', meaning: '기특한 말을 해 주네요.' }
      ]
    },
    {
      id: 'ia_397', category: 'i_adj', jp: 'そらぞらしい', kanji: '空々しい', romaji: 'sorazorashii', meaning: '시치미 떼다 / 뻔뻔스럽다 / 가식적이다', emoji: '🎭',
      situation: ['일상대화'], level: 5,
      kanjiNote: '空(빌 공) — 거짓인 줄 뻔히 아는데도 태연하게 꾸며대는 태도',
      collocations: [{ jp: 'そらぞらしい うそ', meaning: '뻔한 거짓말' }, { jp: 'そらぞらしい おせじ', meaning: '영혼 없는 아첨' }],
      examples: [
        { jp: 'そんな そらぞらしい おせじは いわなくて いいです。', romaji: 'sonna sorazorashii oseji wa iwanakute ii desu.', meaning: '그런 영혼 없는 빈말(아첨)은 하지 않아도 됩니다.' },
        { jp: 'しらない ふりを して そらぞらしい たいどでした。', romaji: 'shiranai furi o shite sorazorashii taido deshita.', meaning: '모르는 척 시치미를 떼는 태도였습니다.' },
        { jp: 'そらぞらしく わらって ごまかしました。', romaji: 'sorazorashiku waratte gomakashimashita.', meaning: '어색하게 웃으며 얼버무렸습니다.' }
      ]
    },
    {
      id: 'ia_398', category: 'i_adj', jp: 'たけだけしい', kanji: '猛々しい', romaji: 'takedakeshii', meaning: '사납다 / 맹렬하다 / 뻔뻔하게 굴다', emoji: '🐯',
      situation: ['일상대화'], level: 5,
      kanjiNote: '猛(사나울 맹)',
      collocations: [{ jp: 'たけだけしい すがた', meaning: '사나운 모습' }, { jp: 'たけだけしく ほえる', meaning: '사납게 짖다' }],
      examples: [
        { jp: 'やせいの ライオンは とても たけだけしいです。', romaji: 'yasei no raion wa totemo takedakeshii desu.', meaning: '야생 사자는 매우 사납습니다.' },
        { jp: 'まちがえたのに たけだけしい たいどで はんろんしました。', romaji: 'machigaeta noni takedakeshii taido de hanron shimashita.', meaning: '틀렸으면서도 적반하장으로 사납게 반론했습니다.' },
        { jp: 'たけだけしい なみが いわに うちつけます。', romaji: 'takedakeshii nami ga iwa ni uchitsukemasu.', meaning: '사나운 파도가 바위에 부딪힙니다.' }
      ]
    },
    {
      id: 'ia_399', category: 'i_adj', jp: 'なまめかしい', kanji: '艶めかしい', romaji: 'namamekashii', meaning: '요염하다 / 매혹적이다 / 고혹적이다', emoji: '💃',
      situation: ['일상대화'], level: 5,
      kanjiNote: '艶(고울 염)',
      collocations: [{ jp: 'なまめかしい すがた', meaning: '고혹적인 모습' }, { jp: 'なまめかしい ひかり', meaning: '매혹적인 빛' }],
      examples: [
        { jp: 'あかい ライトが なまめかしい ふんいきを つくって います。', romaji: 'akai raito ga namamekashii funiki o tsukutte imasu.', meaning: '붉은 조명이 매혹적인 분위기를 만들고 있습니다.' },
        { jp: 'きものすがたが とても なまめかしかったです。', romaji: 'kimono sugata ga totemo namamekashikatta desu.', meaning: '기모노 차림이 매우 고혹적이었습니다.' },
        { jp: 'なまめかしい まなざしに ドキッと しました。', romaji: 'namamekashii manazashi ni dokitto shimashita.', meaning: '매혹적인 눈빛에 가슴이 두근거렸습니다.' }
      ]
    },
    {
      id: 'ia_400', category: 'i_adj', jp: 'ふがいない', kanji: '腑甲斐ない', romaji: 'fugainai', meaning: '한심하다 / 변변치 못하다 / 무기력하다', emoji: '😞',
      situation: ['일상대화'], level: 5,
      kanjiNote: '腑(창자 부) + 甲(갑옷 갑) + 斐(문채 비) — 기대에 못 미쳐 스스로 실망스러울 때 사용',
      collocations: [{ jp: 'じぶんが ふがいない', meaning: '내 자신이 한심하다' }, { jp: 'ふがいない けっか', meaning: '변변치 못한 결과' }],
      examples: [
        { jp: 'ちゅうもんひとつ うまく できなくて じぶんが ふがいないです。', romaji: 'chuumon hitotsu umaku dekinakute jibun ga fugainai desu.', meaning: '주문 하나 제대로 못 해서 제 자신이 한심합니다.' },
        { jp: 'ふがいない けっかに おわって もうしわけありません。', romaji: 'fugainai kekka ni owatte moushiwake arimasen.', meaning: '변변치 못한 결과로 끝나서 죄송합니다.' },
        { jp: 'そんな ふがいない ことを いわないで ください。', romaji: 'sonna fugainai koto o iwanaide kudasai.', meaning: '그런 약하고 한심한 소리 하지 마세요.' }
      ]
    }
  ];

  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(PART_4);
})(window);
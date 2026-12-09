// い형용사 DB Part 3 (201 ~ 300) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_3 = [
    // ==================== 1레벨 (201 ~ 220) ====================
    {
      id: 'ia_201', category: 'i_adj', jp: 'ない', kanji: '無い', romaji: 'nai', meaning: '없다', emoji: '🚫',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: '無(없을 무) — ありません의 반말형이자 い형용사처럼 활용',
      collocations: [{ jp: 'おかねが ない', meaning: '돈이 없다' }, { jp: 'じかんが ない', meaning: '시간이 없다' }],
      examples: [
        { jp: 'すみません、いま こまかい おかねが ないです。', romaji: 'sumimasen, ima komakai okane ga nai desu.', meaning: '죄송합니다, 지금 잔돈이 없습니다.' },
        { jp: 'この みせには カレーが ないみたいです。', romaji: 'kono mise ni wa karee ga nai mitai desu.', meaning: '이 가게에는 카레가 없는 것 같습니다.' },
        { jp: 'あしたは よていが なにも ないです。', romaji: 'ashita wa yotei ga nanimo nai desu.', meaning: '내일은 일정이 아무것도 없습니다.' }
      ]
    },
    {
      id: 'ia_202', category: 'i_adj', jp: 'のりやすい', kanji: '乗りやすい', romaji: 'noriyasui', meaning: '타기 편하다 / 승차감이 좋다', emoji: '🚃',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '乗(탈 승) + 易(쉬울 이)',
      collocations: [{ jp: 'のりやすい でんしゃ', meaning: '타기 편한 전철' }, { jp: 'のりやすい バス', meaning: '타기 편한 버스' }],
      examples: [
        { jp: 'ノンステップバスは おおきい にもつが あっても のりやすいです。', romaji: 'nonsuteppu basu wa ookii nimotsu ga atte mo noriyasui desu.', meaning: '저상버스는 큰 짐이 있어도 타기 편합니다.' },
        { jp: 'しはつえきなので すわれて のりやすいです。', romaji: 'shihatsu eki nanode suwarete noriyasui desu.', meaning: '시발역이라서 앉아서 갈 수 있어 타기 편합니다.' },
        { jp: 'この じてんしゃは サドルが ひくくて のりやすいです。', romaji: 'kono jitensha wa sadoru ga hikukute noriyasui desu.', meaning: '이 자전거는 안장이 낮아서 타기 편합니다.' }
      ]
    },
    {
      id: 'ia_203', category: 'i_adj', jp: 'おりやすい', kanji: '降りやすい', romaji: 'oriyasui', meaning: '내리기 편하다', emoji: '🚪',
      situation: ['지하철에서', '공항'], level: 1,
      kanjiNote: '降(내릴 강) + 易(쉬울 이)',
      collocations: [{ jp: 'おりやすい ばしょ', meaning: '내리기 편한 위치' }, { jp: 'ドアの ちかくは おりやすい', meaning: '문 근처는 내리기 편하다' }],
      examples: [
        { jp: 'つぎの えきで すぐ おりるので ドアの ちかくが おりやすいです。', romaji: 'tsugi no eki de sugu oriru node doa no chikaku ga oriyasui desu.', meaning: '다음 역에서 바로 내리니까 문 근처가 내리기 편합니다.' },
        { jp: 'かいだんの まえの しゃりょうが おりやすいですよ。', romaji: 'kaidan no mae no sharyou ga oriyasui desu yo.', meaning: '계단 앞 칸이 내리기 편해요.' },
        { jp: 'ホテルの まえで とまるので おりやすいです。', romaji: 'hoteru no mae de tomaru node oriyasui desu.', meaning: '호텔 앞에 서기 때문에 내리기 편합니다.' }
      ]
    },
    {
      id: 'ia_204', category: 'i_adj', jp: 'さがしやすい', kanji: '探しやすい', romaji: 'sagashiyasui', meaning: '찾기 쉽다', emoji: '🔎',
      situation: ['쇼핑·편의점', '지하철에서', '공항'], level: 1,
      kanjiNote: '探(찾을 탐) + 易(쉬울 이)',
      collocations: [{ jp: 'さがしやすい ばしょ', meaning: '찾기 쉬운 장소' }, { jp: 'しょうひんが さがしやすい', meaning: '상품을 찾기 쉽다' }],
      examples: [
        { jp: 'めだつ かんばんが あって とても さがしやすい おみせです。', romaji: 'medatsu kanban ga atte totemo sagashiyasui omise desu.', meaning: '눈에 띄는 간판이 있어서 매우 찾기 쉬운 가게입니다.' },
        { jp: 'いろごとに ならんで いて さがしやすいです。', romaji: 'iro goto ni narande ite sagashiyasui desu.', meaning: '색깔별로 진열되어 있어서 찾기 쉽습니다.' },
        { jp: 'かいさつの すぐ よこなので さがしやすいです。', romaji: 'kaisatsu no sugu yoko nanode sagashiyasui desu.', meaning: '개찰구 바로 옆이라서 찾기 쉽습니다.' }
      ]
    },
    {
      id: 'ia_205', category: 'i_adj', jp: 'えらびやすい', kanji: '選びやすい', romaji: 'erabiyasui', meaning: '고르기 쉽다 / 선택하기 편하다', emoji: '🛍️',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '選(가릴 선) + 易(쉬울 이)',
      collocations: [{ jp: 'えらびやすい メニュー', meaning: '고르기 편한 메뉴' }, { jp: 'えらびやすい サイズ', meaning: '선택하기 쉬운 사이즈' }],
      examples: [
        { jp: 'にんきランキングが かいて あって えらびやすいです。', romaji: 'ninki rankingu ga kaite atte erabiyasui desu.', meaning: '인기 순위가 적혀 있어서 고르기 쉽습니다.' },
        { jp: 'セットメニューが あるので えらびやすいですね。', romaji: 'setto menyuu ga aru node erabiyasui desu ne.', meaning: '세트 메뉴가 있어서 선택하기 편하네요.' },
        { jp: 'みほんが おいて あって いろが えらびやすいです。', romaji: 'mihon ga oite atte iro ga erabiyasui desu.', meaning: '견본이 놓여 있어서 색깔을 고르기 쉽습니다.' }
      ]
    },
    {
      id: 'ia_206', category: 'i_adj', jp: 'はらいやすい', kanji: '払いやすい', romaji: 'haraiyasui', meaning: '결제하기 편하다 / 내기 쉽다', emoji: '💳',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 1,
      kanjiNote: '払(떨칠 불/지불할 불) + 易(쉬울 이)',
      collocations: [{ jp: 'カードで はらいやすい', meaning: '카드로 결제하기 편하다' }, { jp: 'はらいやすい ほうほう', meaning: '결제하기 편한 수단' }],
      examples: [
        { jp: 'スマホけっさいに たいおうして いて とても はらいやすいです。', romaji: 'sumaho kessai ni taiou shite ite totemo haraiyasui desu.', meaning: '스마트폰 결제를 지원해서 매우 결제하기 편합니다.' },
        { jp: 'テーブルで おかいけいが できて はらいやすいです。', romaji: 'teeburu de okaikei ga dekite haraiyasui desu.', meaning: '테이블에서 계산할 수 있어서 편합니다.' },
        { jp: 'きりよく せんえんなので はらいやすいですね。', romaji: 'kiri yoku senen nanode haraiyasui desu ne.', meaning: '딱 떨어지게 천 엔이라서 내기 편하네요.' }
      ]
    },
    {
      id: 'ia_207', category: 'i_adj', jp: 'よみやすい', kanji: '読みやすい', romaji: 'yomiyasui', meaning: '읽기 편하다 / 읽기 쉽다', emoji: '📖',
      situation: ['식당·카페', '지하철에서', '일상대화'], level: 1,
      kanjiNote: '読(읽을 독) + 易(쉬울 이)',
      collocations: [{ jp: 'よみやすい ほん', meaning: '읽기 쉬운 책' }, { jp: 'よみやすい じ', meaning: '읽기 편한 글씨' }],
      examples: [
        { jp: 'ふりがなが ついて いて とても よみやすいです。', romaji: 'furigana ga tsuite ite totemo yomiyasui desu.', meaning: '후리가나가 달려 있어서 매우 읽기 쉽습니다.' },
        { jp: 'この ガイドブックは しゃしんが おおくて よみやすいです。', romaji: 'kono gaidobukku wa shashin ga ookute yomiyasui desu.', meaning: '이 가이드북은 사진이 많아서 읽기 편합니다.' },
        { jp: 'ていねいな じで かいて あって よみやすいです。', romaji: 'teineina ji de kaite atte yomiyasui desu.', meaning: '정성스러운 글씨로 적혀 있어서 읽기 편합니다.' }
      ]
    },
    {
      id: 'ia_208', category: 'i_adj', jp: 'ききやすい', kanji: '聞きやすい', romaji: 'kikiyasui', meaning: '듣기 편하다 / 물어보기 편하다', emoji: '👂',
      situation: ['새로운 만남·자기소개', '일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '聞(들을 문) + 易(쉬울 이) — 목소리가 또렷하거나 질문하기 편한 분위기',
      collocations: [{ jp: 'ききやすい こえ', meaning: '듣기 좋은 목소리' }, { jp: 'しつもんを ききやすい', meaning: '질문하기 편하다' }],
      examples: [
        { jp: 'ゆっくり はっきりと はなして くれるので ききやすいです。', romaji: 'yukkuri hakkiri to hanashite kureru node kikiyasui desu.', meaning: '천천히 또박또박 말해 주셔서 듣기 편합니다.' },
        { jp: 'やさしい ふんいきの てんいんさんで ききやすかったです。', romaji: 'yasashii funiki no teninsan de kikiyasukatta desu.', meaning: '상냥한 분위기의 점원분이라 물어보기 편했습니다.' },
        { jp: 'アナウンスの こえが とても ききやすいです。', romaji: 'anaunsu no koe ga totemo kikiyasui desu.', meaning: '안내 방송 목소리가 매우 듣기 편합니다.' }
      ]
    },
    {
      id: 'ia_209', category: 'i_adj', jp: 'はなしやすい', kanji: '話しやすい', romaji: 'hanashiyasui', meaning: '말 걸기 편하다 / 대화하기 좋다', emoji: '💬',
      situation: ['새로운 만남·자기소개', '일상대화', '이자카야'], level: 1,
      kanjiNote: '話(말씀 화) + 易(쉬울 이)',
      collocations: [{ jp: 'はなしやすい ひと', meaning: '대화하기 편한 사람' }, { jp: 'はなしやすい ふんいき', meaning: '이야기하기 좋은 분위기' }],
      examples: [
        { jp: 'えがおで うなずいて くれるので とても はなしやすいです。', romaji: 'egao de unazuite kureru node totemo hanashiyasui desu.', meaning: '미소 지으며 고개를 끄덕여 주셔서 매우 대화하기 편합니다.' },
        { jp: 'かれは だれとでも すぐ なかよく なれる はなしやすい ひとです。', romaji: 'kare wa dare to demo sugu nakayoku nareru hanashiyasui hito desu.', meaning: '그는 누구와도 금방 친해질 수 있는 대화하기 편한 사람입니다.' },
        { jp: 'しずかで はなしやすい カフェを えらびました。', romaji: 'shizuka de hanashiyasui kafe o erabimashita.', meaning: '조용하고 이야기하기 편한 카페를 골랐습니다.' }
      ]
    },
    {
      id: 'ia_210', category: 'i_adj', jp: 'すわりやすい', kanji: '座りやすい', romaji: 'suwariyasui', meaning: '앉기 편하다', emoji: '💺',
      situation: ['식당·카페', '지하철에서', '공항'], level: 1,
      kanjiNote: '座(자리 좌) + 易(쉬울 이)',
      collocations: [{ jp: 'すわりやすい いす', meaning: '앉기 편한 의자' }, { jp: 'すわりやすい せき', meaning: '앉기 좋은 자리' }],
      examples: [
        { jp: 'この ソファは ふかふかで とても すわりやすいです。', romaji: 'kono sofa wa fukafuka de totemo suwariyasui desu.', meaning: '이 소파는 푹신푹신해서 매우 앉기 편합니다.' },
        { jp: 'あしもとが ひろくて すわりやすい せきですね。', romaji: 'ashimoto ga hirokute suwariyasui seki desu ne.', meaning: '다리 공간이 넓어서 앉기 편한 자리네요.' },
        { jp: 'ながい じかん すわっても つかれない すわりやすい いすです。', romaji: 'nagai jikan suwatte mo tsukarenai suwariyasui isu desu.', meaning: '오랜 시간 앉아 있어도 피곤하지 않은 편한 의자입니다.' }
      ]
    },
    {
      id: 'ia_211', category: 'i_adj', jp: 'ねやすい', kanji: '寝やすい', romaji: 'neyasui', meaning: '잠자기 편하다', emoji: '🛏️',
      situation: ['공항', '일상대화'], level: 1,
      kanjiNote: '寝(잘 침) + 易(쉬울 이)',
      collocations: [{ jp: 'ねやすい まくら', meaning: '잠자기 편한 베개' }, { jp: 'ねやすい おんど', meaning: '잠들기 좋은 온도' }],
      examples: [
        { jp: 'この ホテルの ベッドは とても ねやすかったです。', romaji: 'kono hoteru no beddo wa totemo neyasukatta desu.', meaning: '이 호텔 침대는 매우 잠자기 편했습니다.' },
        { jp: 'ネックピローが あると ひこうきの なかでも ねやすいです。', romaji: 'nekkupiroo ga aru to hikouki no naka demo neyasui desu.', meaning: '목베개가 있으면 비행기 안에서도 잠자기 편합니다.' },
        { jp: 'すずしくて ねやすい よるですね。', romaji: 'suzushikute neyasui yoru desu ne.', meaning: '선선해서 잠자기 좋은 밤이네요.' }
      ]
    },
    {
      id: 'ia_212', category: 'i_adj', jp: 'おぼえやすい', kanji: '覚えやすい', romaji: 'oboeyasui', meaning: '외우기 쉽다 / 기억하기 쉽다', emoji: '🧠',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '覚(깨달을 각) + 易(쉬울 이)',
      collocations: [{ jp: 'おぼえやすい なまえ', meaning: '외우기 쉬운 이름' }, { jp: 'おぼえやすい ことば', meaning: '기억하기 쉬운 단어' }],
      examples: [
        { jp: 'みじかくて とても おぼえやすい おなまえですね。', romaji: 'mijikakute totemo oboeyasui onamae desu ne.', meaning: '짧고 매우 기억하기 쉬운 성함이시네요.' },
        { jp: 'えと いっしょに みると たんごが おぼえやすいです。', romaji: 'e to issho ni miru to tango ga oboeyasui desu.', meaning: '그림과 함께 보면 단어가 외우기 쉽습니다.' },
        { jp: 'リズムに のせると かんたんに おぼえやすいです。', romaji: 'rizumu ni noseru to kantan ni oboeyasui desu.', meaning: '리듬에 맞추면 간단히 외우기 쉽습니다.' }
      ]
    },
    {
      id: 'ia_213', category: 'i_adj', jp: 'あけやすい', kanji: '開けやすい', romaji: 'akeyasui', meaning: '열기 쉽다 / 뜯기 편하다', emoji: '📦',
      situation: ['쇼핑·편의점', '식당·카페'], level: 1,
      kanjiNote: '開(열 개) + 易(쉬울 이)',
      collocations: [{ jp: 'あけやすい パッケージ', meaning: '뜯기 편한 포장' }, { jp: 'あけやすい ドア', meaning: '열기 쉬운 문' }],
      examples: [
        { jp: 'にほんの おかしは どこからでも あけやすいです。', romaji: 'nihon no okashi wa doko kara demo akeyasui desu.', meaning: '일본 과자는 어디서든 뜯기 편하게 되어 있습니다.' },
        { jp: 'じどうドアなので にもつを もって いても あけやすいです。', romaji: 'jidou doa nanode nimotsu o motte ite mo akeyasui desu.', meaning: '자동문이라서 짐을 들고 있어도 들어가기 편합니다.' },
        { jp: 'チャックが ついて いて あけやすい ふくろです。', romaji: 'chakku ga tsuite ite akeyasui fukuro desu.', meaning: '지퍼가 달려 있어서 열기 편한 봉지입니다.' }
      ]
    },
    {
      id: 'ia_214', category: 'i_adj', jp: 'かきやすい', kanji: '書きやすい', romaji: 'kakiyasui', meaning: '쓰기 편하다 / 잘 써지다', emoji: '🖊️',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '書(쓸 서) + 易(쉬울 이)',
      collocations: [{ jp: 'かきやすい ペン', meaning: '잘 써지는 펜' }, { jp: 'かきやすい ノート', meaning: '필기하기 좋은 노트' }],
      examples: [
        { jp: 'にほんの ボールペンは なめらかで とても かきやすいです。', romaji: 'nihon no boorupen wa nameraka de totemo kakiyasui desu.', meaning: '일본 볼펜은 부드러워서 매우 잘 써집니다.' },
        { jp: 'ますめが おおきくて ひらがなが かきやすい ノートです。', romaji: 'masume ga ookikute hiragana ga kakiyasui nooto desu.', meaning: '칸이 커서 히라가나를 쓰기 편한 노트입니다.' },
        { jp: 'この ペンは かきやすいので おみやげに たくさん かいました。', romaji: 'kono pen wa kakiyasui node omiyage ni takusan kaimashita.', meaning: '이 펜은 잘 써져서 기념품으로 많이 샀습니다.' }
      ]
    },
    {
      id: 'ia_215', category: 'i_adj', jp: 'もちかえりやすい', kanji: '持ち帰りやすい', romaji: 'mochikaeriyasui', meaning: '포장해 가기 편하다 / 들고 가기 좋다', emoji: '🥡',
      situation: ['식당·카페', '쇼핑·편의점', '공항'], level: 1,
      kanjiNote: '持(가질 지) + 帰(돌아갈 귀) + 易(쉬울 이)',
      collocations: [{ jp: 'もちかえりやすい パック', meaning: '들고 가기 편한 팩' }, { jp: 'もちかえりやすい おみやげ', meaning: '가져가기 편한 기념품' }],
      examples: [
        { jp: 'こぼれない ように ふたが しまっていて もちかえりやすいです。', romaji: 'koborenai you ni futa ga shimatte ite mochikaeriyasui desu.', meaning: '쏟아지지 않도록 뚜껑이 닫혀 있어서 포장해 가기 편합니다.' },
        { jp: 'こほうそうに なって いて もちかえりやすい おかしです。', romaji: 'kohousou ni natte ite mochikaeriyasui okashi desu.', meaning: '개별 포장이 되어 있어서 가져가기 편한 과자입니다.' },
        { jp: 'かるくて もちかえりやすい サイズを えらびました。', romaji: 'karukute mochikaeriyasui saizu o erabimashita.', meaning: '가볍고 들고 가기 편한 사이즈를 골랐습니다.' }
      ]
    },
    {
      id: 'ia_216', category: 'i_adj', jp: 'つかれやすい', kanji: '疲れやすい', romaji: 'tsukareyasui', meaning: '쉽게 피곤해지다 / 피로가 잘 쌓이다', emoji: '😫',
      situation: ['일상대화', '지하철에서', '공항'], level: 1,
      kanjiNote: '疲(피곤할 피) + 易(쉬울 이)',
      collocations: [{ jp: 'めが つかれやすい', meaning: '눈이 쉽게 피로해진다' }, { jp: 'あしが つかれやすい', meaning: '다리가 쉽게 피곤해진다' }],
      examples: [
        { jp: 'ひとごみの なかを あるくと とても つかれやすいです。', romaji: 'hitogomi no naka o aruku to totemo tsukareyasui desu.', meaning: '인파 속을 걸으면 매우 쉽게 피곤해집니다.' },
        { jp: 'ヒールが たかい くつは あしが つかれやすいです。', romaji: 'hiiru ga takai kutsu wa ashi ga tsukareyasui desu.', meaning: '굽이 높은 신발은 발이 쉽게 피곤해집니다.' },
        { jp: 'さいきん すぐ つかれやすく なりました。', romaji: 'saikin sugu tsukareyasuku narimashita.', meaning: '요즘 금방 피곤해지게 되었습니다.' }
      ]
    },
    {
      id: 'ia_217', category: 'i_adj', jp: 'こわれやすい', kanji: '壊れやすい', romaji: 'kowareyasui', meaning: '깨지기 쉽다 / 고장 나기 쉽다', emoji: '🍷',
      situation: ['공항', '쇼핑·편의점'], level: 1,
      kanjiNote: '壊(무너질 괴) + 易(쉬울 이) — 수하물 파손주의 안내에 필수',
      collocations: [{ jp: 'こわれやすい もの', meaning: '깨지기 쉬운 물건' }, { jp: 'こわれやすい おかし', meaning: '부서지기 쉬운 과자' }],
      examples: [
        { jp: 'こわれやすい ものが はいって いるので てにもつに します。', romaji: 'kowareyasui mono ga haitte iru node tenimotsu ni shimasu.', meaning: '깨지기 쉬운 물건이 들어 있어서 기내 수하물로 가져갑니다.' },
        { jp: 'ガラスの グラスは こわれやすいので ていねいに つつみます。', romaji: 'garasu no gurasu wa kowareyasui node teinei ni tsutsumimasu.', meaning: '유리잔은 깨지기 쉬우니 정성껏 포장합니다.' },
        { jp: 'こわれやすい おみやげは ようふくの あいだに いれます。', romaji: 'kowareyasui omiyage wa youfuku no aida ni iremasu.', meaning: '부서지기 쉬운 기념품은 옷 사이에 넣습니다.' }
      ]
    },
    {
      id: 'ia_218', category: 'i_adj', jp: 'すべりやすい', kanji: '滑りやすい', romaji: 'suberiyasui', meaning: '미끄럽다 / 미끄러지기 쉽다', emoji: '⚠️',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '滑(미끄러울 활) + 易(쉬울 이) — 비·눈 오는 날 역 계단 안내문 필수어',
      collocations: [{ jp: 'あしもとが すべりやすい', meaning: '발밑이 미끄럽다' }, { jp: 'すべりやすい ゆか', meaning: '미끄러운 바닥' }],
      examples: [
        { jp: 'あめの ひは えきの かいだんが すべりやすいので ごちゅうい ください。', romaji: 'ame no hi wa eki no kaidan ga suberiyasui node gochuui kudasai.', meaning: '비 오는 날은 역 계단이 미끄러우니 주의해 주세요.' },
        { jp: 'ゆかが ぬれて いて すべりやすく なって います。', romaji: 'yuka ga nurete ite suberiyasuku natte imasu.', meaning: '바닥이 젖어 있어서 미끄러워져 있습니다.' },
        { jp: 'すべりにくい くつぞこの スニーカーを はきます。', romaji: 'suberinikui kutsuzoko no suniikaa o hakimasu.', meaning: '미끄러지지 않는 밑창의 운동화를 신습니다.' }
      ]
    },
    {
      id: 'ia_219', category: 'i_adj', jp: 'まよいやすい', kanji: '迷いやすい', romaji: 'mayoiyasui', meaning: '길 잃기 쉽다 / 헤매기 쉽다', emoji: '🗺️',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 1,
      kanjiNote: '迷(미혹할 미) + 易(쉬울 이)',
      collocations: [{ jp: 'みちに まよいやすい', meaning: '길을 잃기 쉽다' }, { jp: 'えきの なかで まよいやすい', meaning: '역 안에서 헤매기 쉽다' }],
      examples: [
        { jp: 'しんじゅくえきは でぐちが おおくて とても まよいやすいです。', romaji: 'shinjuku eki wa deguchi ga ookute totemo mayoiyasui desu.', meaning: '신주쿠역은 출구가 많아서 매우 길을 잃기 쉽습니다.' },
        { jp: 'ほうこうおんちなので はじめての ばしょでは まよいやすいです。', romaji: 'houkouonchi nanode hajimete no basho de wa mayoiyasui desu.', meaning: '길치라서 처음 가는 곳에서는 헤매기 쉽습니다.' },
        { jp: 'まよいやすいので ちずアプリを みながら あるきます。', romaji: 'mayoiyasui node chizu apuri o minagara arukimasu.', meaning: '길 잃기 쉬우니 지도 앱을 보면서 걷습니다.' }
      ]
    },
    {
      id: 'ia_220', category: 'i_adj', jp: 'よろしい', kanji: '宜しい', romaji: 'yoroshii', meaning: '좋다 / 괜찮다 (いい의 정중·격식 표현)', emoji: '🎩',
      situation: ['식당·카페', '쇼핑·편의점', '공항'], level: 1,
      kanjiNote: '宜(마땅할 의) — 서비스업·비즈니스에서 いい의 존경·정중 표현으로 필수 ("~で よろしいでしょうか")',
      collocations: [{ jp: 'こちらで よろしいでしょうか', meaning: '이것으로 괜찮으시겠습니까?' }, { jp: 'ごつごうが よろしければ', meaning: '사정이 괜찮으시다면' }],
      examples: [
        { jp: 'ごちゅうもんは いじょうで よろしいでしょうか。', romaji: 'gochuumon wa ijou de yoroshii deshou ka.', meaning: '주문은 이상으로 괜찮으시겠습니까?' },
        { jp: 'おかいけいは ごいっしょで よろしいですか。', romaji: 'okaikei wa goissho de yoroshii desu ka.', meaning: '계산은 함께 하시면 될까요?' },
        { jp: 'おしゃしんを おとり しても よろしいでしょうか。', romaji: 'oshashin o otori shite mo yoroshii deshou ka.', meaning: '사진을 찍어 드려도 괜찮을까요?' }
      ]
    },

    // ==================== 2레벨 (221 ~ 240) ====================
    {
      id: 'ia_221', category: 'i_adj', jp: 'よみにくい', kanji: '読みにくい', romaji: 'yominikui', meaning: '읽기 어렵다 / 읽기 불편하다', emoji: '🧐',
      situation: ['식당·카페', '지하철에서', '일상대화'], level: 2,
      kanjiNote: '読(읽을 독) + 難(어려울 난)',
      collocations: [{ jp: 'かんじが よみにくい', meaning: '한자가 읽기 어렵다' }, { jp: 'じが よみにくい', meaning: '글씨가 알아보기 힘들다' }],
      examples: [
        { jp: 'てがきの メニューは かんじが よみにくいです。', romaji: 'tegaki no menyuu wa kanji ga yominikui desu.', meaning: '손글씨 메뉴판은 한자가 읽기 어렵습니다.' },
        { jp: 'ひかりが はんしゃして がめんが よみにくいです。', romaji: 'hikari ga hansha shite gamen ga yominikui desu.', meaning: '빛이 반사되어 화면이 잘 안 읽힙니다.' },
        { jp: 'こまかすぎて せつめいしょが よみにくいです。', romaji: 'komakasugite setsumeisho ga yominikui desu.', meaning: '너무 깨알 같아서 설명서가 읽기 힘듭니다.' }
      ]
    },
    {
      id: 'ia_222', category: 'i_adj', jp: 'ききとりにくい', kanji: '聞き取りにくい', romaji: 'kikitorinikui', meaning: '알아듣기 어렵다', emoji: '🎧',
      situation: ['지하철에서', '공항', '이자카야'], level: 2,
      kanjiNote: '聞(들을 문) + 取(취할 취) + 難(어려울 난)',
      collocations: [{ jp: 'はつおんが ききとりにくい', meaning: '발음을 알아듣기 어렵다' }, { jp: 'おとが ききとりにくい', meaning: '소리가 잘 안 들린다' }],
      examples: [
        { jp: 'でんしゃの おとで アナウンスが ききとりにくいです。', romaji: 'densha no oto de anaunsu ga kikitorinikui desu.', meaning: '전철 소리 때문에 안내 방송을 알아듣기 어렵습니다.' },
        { jp: 'はやぐちで はなされると すこし ききとりにくいです。', romaji: 'hayaguchi de hanasareru to sukoshi kikitorinikui desu.', meaning: '빠른 말투로 이야기하시면 조금 알아듣기 어렵습니다.' },
        { jp: 'でんわの おんせいが ききとりにくいです。', romaji: 'denwa no onsei ga kikitorinikui desu.', meaning: '전화 음성이 잘 안 들립니다.' }
      ]
    },
    {
      id: 'ia_223', category: 'i_adj', jp: 'はなしにくい', kanji: '話しにくい', romaji: 'hanashinikui', meaning: '말하기 불편하다 / 꺼내기 어렵다', emoji: '😶',
      situation: ['일상대화', '이자카야'], level: 2,
      kanjiNote: '話(말씀 화) + 難(어려울 난)',
      collocations: [{ jp: 'はなしにくい わだい', meaning: '말하기 곤란한 화제' }, { jp: 'うるさくて はなしにくい', meaning: '시끄러워서 대화하기 어렵다' }],
      examples: [
        { jp: 'まわりが うるさくて ちょっと はなしにくいですね。', romaji: 'mawari ga urusakute chotto hanashinikui desu ne.', meaning: '주변이 시끄러워서 좀 대화하기 어렵네요.' },
        { jp: 'しょたいめんの ひとには はなしにくい ことも あります。', romaji: 'shotaimen no hito ni wa hanashinikui koto mo arimasu.', meaning: '초면인 사람에게는 말하기 어려운 이야기도 있습니다.' },
        { jp: 'マスクを して いると こえが こもって はなしにくいです。', romaji: 'masuku o shite iru to koe ga komotte hanashinikui desu.', meaning: '마스크를 쓰고 있으면 목소리가 울려서 말하기 불편합니다.' }
      ]
    },
    {
      id: 'ia_224', category: 'i_adj', jp: 'おぼえにくい', kanji: '覚えにくい', romaji: 'oboenikui', meaning: '외우기 어렵다 / 잘 안 외워진다', emoji: '💦',
      situation: ['일상대화'], level: 2,
      kanjiNote: '覚(깨달을 각) + 難(어려울 난)',
      collocations: [{ jp: 'にた たんごは おぼえにくい', meaning: '비슷한 단어는 외우기 어렵다' }, { jp: 'ながくて おぼえにくい', meaning: '길어서 기억하기 어렵다' }],
      examples: [
        { jp: 'カタカナの ながい ことばは ちょっと おぼえにくいです。', romaji: 'katakana no nagai kotoba wa chotto oboenikui desu.', meaning: '가타카나로 된 긴 단어는 조금 외우기 어렵습니다.' },
        { jp: 'かたちが にて いる ひらがなは おぼえにくいですね。', romaji: 'katachi ga nite iru hiragana wa oboenikui desu ne.', meaning: '모양이 닮은 히라가나는 외우기 어렵네요.' },
        { jp: 'おぼえにくい たんごは なんども かいて れんしゅうします。', romaji: 'oboenikui tango wa nando mo kaite renshuu shimasu.', meaning: '잘 안 외워지는 단어는 몇 번이고 쓰면서 연습합니다.' }
      ]
    },
    {
      id: 'ia_225', category: 'i_adj', jp: 'あけにくい', kanji: '開けにくい', romaji: 'akenikui', meaning: '열기 어렵다 / 뻑뻑하다', emoji: '🔒',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '開(열 개) + 難(어려울 난)',
      collocations: [{ jp: 'ふたが あけにくい', meaning: '뚜껑이 잘 안 열린다' }, { jp: 'かぎが あけにくい', meaning: '열쇠가 잘 안 돌아간다' }],
      examples: [
        { jp: 'この ペットボトルの ふたは かたくて あけにくいです。', romaji: 'kono pettobotoru no futa wa katakute akenikui desu.', meaning: '이 페트병 뚜껑은 꽉 닫혀서 열기 어렵습니다.' },
        { jp: 'てが ぬれて いると ふくろが あけにくいです。', romaji: 'te ga nurete iru to fukuro ga akenikui desu.', meaning: '손이 젖어 있으면 봉지를 뜯기 어렵습니다.' },
        { jp: 'この ドアは すこし おもくて あけにくいですね。', romaji: 'kono doa wa sukoshi omokute akenikui desu ne.', meaning: '이 문은 조금 무거워서 열기 어렵네요.' }
      ]
    },
    {
      id: 'ia_226', category: 'i_adj', jp: 'かきにくい', kanji: '書きにくい', romaji: 'kakinikui', meaning: '쓰기 어렵다 / 불편하다', emoji: '✏️',
      situation: ['공항', '일상대화'], level: 2,
      kanjiNote: '書(쓸 서) + 難(어려울 난)',
      collocations: [{ jp: 'かんじが かきにくい', meaning: '한자 획순이 쓰기 어렵다' }, { jp: 'ばしょが せまくて かきにくい', meaning: '칸이 좁아서 적기 불편하다' }],
      examples: [
        { jp: 'しんこくしょの らんが ちいさくて じゅうしょが かきにくいです。', romaji: 'shinkokusho no ran ga chiisakute juusho ga kakinikui desu.', meaning: '신고서 칸이 작아서 주소를 적기 불편합니다.' },
        { jp: 'たったままでは じが かきにくいですね。', romaji: 'tatta mama de wa ji ga kakinikui desu ne.', meaning: '선 채로는 글씨를 쓰기 어렵네요.' },
        { jp: 'しんが おれて いて かきにくいです。', romaji: 'shin ga orete ite kakinikui desu.', meaning: '심이 부러져 있어서 쓰기 불편합니다.' }
      ]
    },
    {
      id: 'ia_227', category: 'i_adj', jp: 'たべにくい', kanji: '食べにくい', romaji: 'tabenikui', meaning: '먹기 불편하다 / 먹기 어렵다', emoji: '🦀',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '食(먹을 식) + 難(어려울 난)',
      collocations: [{ jp: 'ほねが おおくて たべにくい', meaning: '가시가 많아서 먹기 불편하다' }, { jp: 'おおきすぎて たべにくい', meaning: '너무 커서 먹기 어렵다' }],
      examples: [
        { jp: 'この さかなは こぼねが おおくて すこし たべにくいです。', romaji: 'kono sakana wa kobone ga ookute sukoshi tabenikui desu.', meaning: '이 생선은 잔가시가 많아서 조금 먹기 불편합니다.' },
        { jp: 'ハンバーガーが おおきすぎて ひとくちでは たべにくいです。', romaji: 'hanbaagaa ga ookisugite hitokuchi de wa tabenikui desu.', meaning: '햄버거가 너무 커서 한입에는 먹기 어렵습니다.' },
        { jp: 'スプーンが ないと たべにくい りょうりですね。', romaji: 'supuun ga nai to tabenikui ryouri desu ne.', meaning: '숟가락이 없으면 먹기 불편한 요리네요.' }
      ]
    },
    {
      id: 'ia_228', category: 'i_adj', jp: 'のみにくい', kanji: '飲みにくい', romaji: 'nominikui', meaning: '마시기 불편하다 / 넘기기 어렵다', emoji: '💊',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '飲(마실 음) + 難(어려울 난)',
      collocations: [{ jp: 'つぶが おおきくて のみにくい', meaning: '알약이 커서 삼키기 어렵다' }, { jp: 'あつすぎて のみにくい', meaning: '너무 뜨거워서 마시기 어렵다' }],
      examples: [
        { jp: 'この くすりは つぶが おおきくて すこし のみにくいです。', romaji: 'kono kusuri wa tsubu ga ookikute sukoshi nominikui desu.', meaning: '이 약은 알이 커서 조금 삼키기 어렵습니다.' },
        { jp: 'ストローが ないと こおりが じゃまで のみにくいです。', romaji: 'sutoroo ga nai to koori ga jama de nominikui desu.', meaning: '빨대가 없으면 얼음이 걸려서 마시기 불편합니다.' },
        { jp: 'にがくて こどもには のみにくい かもしれません。', romaji: 'nigakute kodomo ni wa nominikui kamo shiremasen.', meaning: '써서 아이에게는 마시기 어려울지도 모릅니다.' }
      ]
    },
    {
      id: 'ia_229', category: 'i_adj', jp: 'つかいにくい', kanji: '使いにくい', romaji: 'tsukainikui', meaning: '사용하기 불편하다', emoji: '🛠️',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '使(부릴 사) + 難(어려울 난)',
      collocations: [{ jp: 'つかいにくい さいふ', meaning: '쓰기 불편한 지갑' }, { jp: 'ボタンが ちいさくて つかいにくい', meaning: '버튼이 작아서 쓰기 불편하다' }],
      examples: [
        { jp: 'こぜにいれが せまくて すこし つかいにくい さいふです。', romaji: 'kozeniire ga semakute sukoshi tsukainikui saifu desu.', meaning: '동전 칸이 좁아서 조금 쓰기 불편한 지갑입니다.' },
        { jp: 'この はさみは ひだりききには つかいにくいです。', romaji: 'kono hasami wa hidarikiki ni wa tsukainikui desu.', meaning: '이 가위는 왼손잡이에게는 쓰기 불편합니다.' },
        { jp: 'せつめいが えいごだけで つかいにくいです。', romaji: 'setsumei ga eigo dake de tsukainikui desu.', meaning: '설명이 영어뿐이라 사용하기 불편합니다.' }
      ]
    },
    {
      id: 'ia_230', category: 'i_adj', jp: 'あるきにくい', kanji: '歩きにくい', romaji: 'arukinikui', meaning: '걷기 불편하다 / 걷기 어렵다', emoji: '👠',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '歩(걸음 보) + 難(어려울 난)',
      collocations: [{ jp: 'ヒールで あるきにくい', meaning: '구두라서 걷기 불편하다' }, { jp: 'ゆきみちは あるきにくい', meaning: '눈길은 걷기 어렵다' }],
      examples: [
        { jp: 'いしだたみの みちは ヒールだと あるきにくいです。', romaji: 'ishidatami no michi wa hiiru dato arukinikui desu.', meaning: '돌바닥 길은 하이힐을 신으면 걷기 불편합니다.' },
        { jp: 'ゆきが つもって いて とても あるきにくいです。', romaji: 'yuki ga tsumotte ite totemo arukinikui desu.', meaning: '눈이 쌓여 있어서 매우 걷기 어렵습니다.' },
        { jp: 'くつの サイズが あわなくて あるきにくいです。', romaji: 'kutsu no saizu ga awanakute arukinikui desu.', meaning: '신발 사이즈가 맞지 않아서 걷기 불편합니다.' }
      ]
    },
    {
      id: 'ia_231', category: 'i_adj', jp: 'もちにくい', kanji: '持ちにくい', romaji: 'mochinikui', meaning: '들기 불편하다 / 쥐기 어렵다', emoji: '🥢',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: '持(가질 지) + 難(어려울 난)',
      collocations: [{ jp: 'はこが おおきくて もちにくい', meaning: '상자가 커서 들기 불편하다' }, { jp: 'すべって もちにくい', meaning: '미끄러워서 쥐기 어렵다' }],
      examples: [
        { jp: 'はこが おおきすぎて ひとりでは もちにくいです。', romaji: 'hako ga ookisugite hitori de wa mochinikui desu.', meaning: '상자가 너무 커서 혼자서는 들기 불편합니다.' },
        { jp: 'つるつる して いて おはしが すこし もちにくいです。', romaji: 'tsurutsuru shite ite ohashi ga sukoshi mochinikui desu.', meaning: '매끈매끈해서 젓가락이 조금 쥐기 불편합니다.' },
        { jp: 'とってが ないので もちにくいですね。', romaji: 'totte ga nai node mochinikui desu ne.', meaning: '손잡이가 없어서 들기 불편하네요.' }
      ]
    },
    {
      id: 'ia_232', category: 'i_adj', jp: 'すみにくい', kanji: '住みにくい', romaji: 'suminikui', meaning: '살기 불편하다', emoji: '🏚️',
      situation: ['일상대화'], level: 2,
      kanjiNote: '住(살 주) + 難(어려울 난)',
      collocations: [{ jp: 'ふべんで すみにくい', meaning: '불편해서 살기 힘들다' }, { jp: 'うるさくて すみにくい', meaning: '시끄러워서 거주하기 불편하다' }],
      examples: [
        { jp: 'えきから とおすぎて すこし すみにくいです。', romaji: 'eki kara toosugite sukoshi suminikui desu.', meaning: '역에서 너무 멀어서 조금 살기 불편합니다.' },
        { jp: 'ふゆは さむすぎて すみにくいと かんじます。', romaji: 'fuyu wa samusugite suminikui to kanjimasu.', meaning: '겨울에는 너무 추워서 지내기 힘들다고 느낍니다.' },
        { jp: 'コンビニが ちかくに ないと すみにくいですね。', romaji: 'konbini ga chikaku ni nai to suminikui desu ne.', meaning: '편의점이 근처에 없으면 살기 불편하네요.' }
      ]
    },
    {
      id: 'ia_233', category: 'i_adj', jp: 'いきにくい', kanji: '行きにくい', romaji: 'ikinikui', meaning: '가기 어렵다 / 선뜻 가기 힘들다', emoji: '🚧',
      situation: ['지하철에서', '식당·카페', '일상대화'], level: 2,
      kanjiNote: '行(갈 행) + 難(어려울 난)',
      collocations: [{ jp: 'こうつうが ふべんで いきにくい', meaning: '교통이 불편해서 가기 어렵다' }, { jp: 'ひとりでは いきにくい', meaning: '혼자서는 가기 부담스럽다' }],
      examples: [
        { jp: 'バスが いちにちに さんぼんしか なくて いきにくい ばしょです。', romaji: 'basu ga ichinichi ni sanbon shika nakute ikinikui basho desu.', meaning: '버스가 하루에 세 대밖에 없어서 가기 어려운 곳입니다.' },
        { jp: 'こうきゅうな レストランは ひとりでは ちょっと いきにくいです。', romaji: 'koukyuuna resutoran wa hitori de wa chotto ikinikui desu.', meaning: '고급 레스토랑은 혼자서는 좀 가기 부담스럽습니다.' },
        { jp: 'あめの ひは さかみちが いきにくいですね。', romaji: 'ame no hi wa sakamichi ga ikinikui desu ne.', meaning: '비 오는 날은 언덕길이 가기 힘드네요.' }
      ]
    },
    {
      id: 'ia_234', category: 'i_adj', jp: 'さがしにくい', kanji: '探しにくい', romaji: 'sagashinikui', meaning: '찾기 어렵다', emoji: '🧭',
      situation: ['지하철에서', '쇼핑·편의점'], level: 2,
      kanjiNote: '探(찾을 탐) + 難(어려울 난)',
      collocations: [{ jp: 'ばしょが さがしにくい', meaning: '위치를 찾기 어렵다' }, { jp: 'ちいさくて さがしにくい', meaning: '작아서 찾기 어렵다' }],
      examples: [
        { jp: 'ろじの おくに あって すこし さがしにくいです。', romaji: 'roji no oku ni atte sukoshi sagashinikui desu.', meaning: '골목 안쪽에 있어서 조금 찾기 어렵습니다.' },
        { jp: 'かばんの なかが くらくて かぎが さがしにくいです。', romaji: 'kaban no naka ga kurakute kagi ga sagashinikui desu.', meaning: '가방 안이 어두워서 열쇠를 찾기 어렵습니다.' },
        { jp: 'かんばんが ちいさくて さがしにくかったです。', romaji: 'kanban ga chiisakute sagashinikukatta desu.', meaning: '간판이 작아서 찾기 어려웠습니다.' }
      ]
    },
    {
      id: 'ia_235', category: 'i_adj', jp: 'えらびにくい', kanji: '選びにくい', romaji: 'erabinikui', meaning: '고르기 어렵다', emoji: '🤔',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '選(가릴 선) + 難(어려울 난)',
      collocations: [{ jp: 'しゅるいが おおくて えらびにくい', meaning: '종류가 많아서 고르기 어렵다' }, { jp: 'しゃしんが なくて えらびにくい', meaning: '사진이 없어서 고르기 어렵다' }],
      examples: [
        { jp: 'メニューに しゃしんが なくて ちょっと えらびにくいです。', romaji: 'menyuu ni shashin ga nakute chotto erabinikui desu.', meaning: '메뉴판에 사진이 없어서 좀 고르기 어렵습니다.' },
        { jp: 'どれも すてきで ひとつだけ えらびにくいですね。', romaji: 'dore mo suteki de hitotsu dake erabinikui desu ne.', meaning: '어느 것이나 멋져서 하나만 고르기 어렵네요.' },
        { jp: 'ねふだが みえなくて えらびにくいです。', romaji: 'nefuda ga mienakute erabinikui desu.', meaning: '가격표가 안 보여서 고르기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_236', category: 'i_adj', jp: 'はらいにくい', kanji: '払いにくい', romaji: 'harainikui', meaning: '결제하기 불편하다', emoji: '💴',
      situation: ['쇼핑·편의점', '이자카야'], level: 2,
      kanjiNote: '払(지불할 불) + 難(어려울 난)',
      collocations: [{ jp: 'げんきんのみで はらいにくい', meaning: '현금만 되어서 내기 불편하다' }, { jp: 'こぜにが なくて はらいにくい', meaning: '동전이 없어서 내기 불편하다' }],
      examples: [
        { jp: 'いちまんえんさつしか なくて ちょっと はらいにくいです。', romaji: 'ichimanensatsu shika nakute chotto harainikui desu.', meaning: '1만 엔짜리 지폐밖에 없어서 좀 내기 불편합니다.' },
        { jp: 'カードが つかえない おみせは りょこうしゃには はらいにくいです。', romaji: 'kaado ga tsukaenai omise wa ryokousha ni wa harainikui desu.', meaning: '카드를 못 쓰는 가게는 여행자에게 결제하기 불편합니다.' },
        { jp: 'わりかんの とき はすうが あると はらいにくいです。', romaji: 'warikan no toki hasuu ga aru to harainikui desu.', meaning: '더치페이할 때 자투리 금액이 있으면 계산하기 불편합니다.' }
      ]
    },
    {
      id: 'ia_237', category: 'i_adj', jp: 'つかれにくい', kanji: '疲れにくい', romaji: 'tsukarenikui', meaning: '피곤하지 않다 / 피로가 덜하다', emoji: '👟',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '疲(피곤할 피) + 難(어려울 난)',
      collocations: [{ jp: 'つかれにくい くつ', meaning: '발이 편한 신발' }, { jp: 'つかれにくい いす', meaning: '피로가 덜한 의자' }],
      examples: [
        { jp: 'クッションが よくて ながく あるいても つかれにくい くつです。', romaji: 'kusshon ga yokute nagaku aruite mo tsukarenikui kutsu desu.', meaning: '쿠션감이 좋아서 오래 걸어도 발이 덜 피곤한 신발입니다.' },
        { jp: 'つかれにくい せきを よやくしました。', romaji: 'tsukarenikui seki o yoyaku shimashita.', meaning: '장시간 타도 덜 피곤한 좌석을 예약했습니다.' },
        { jp: 'こまめに きゅうけいすると つかれにくいです。', romaji: 'komame ni kyuukei suru to tsukarenikui desu.', meaning: '자주 휴식하면 덜 피곤합니다.' }
      ]
    },
    {
      id: 'ia_238', category: 'i_adj', jp: 'さめやすい', kanji: '冷めやすい', romaji: 'sameyasui', meaning: '식기 쉽다 / 금방 식다', emoji: '☕',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '冷(찰 랭) + 易(쉬울 이) — 음식·음료가 식거나 열정이 식을 때 사용',
      collocations: [{ jp: 'りょうりが さめやすい', meaning: '음식이 금방 식다' }, { jp: 'ねっしやすく さめやすい', meaning: '쉽게 달아오르고 쉽게 식다' }],
      examples: [
        { jp: 'ふゆは おさらが つめたいので りょうりが さめやすいです。', romaji: 'fuyu wa osara ga tsumetai node ryouri ga sameyasui desu.', meaning: '겨울에는 접시가 차가워서 음식이 금방 식습니다.' },
        { jp: 'さめやすいので はやめに たべて ください。', romaji: 'sameyasui node hayame ni tabete kudasai.', meaning: '금방 식으니까 일찍 드세요.' },
        { jp: 'かれは ねっしやすく さめやすい たいぷです。', romaji: 'kare wa nesshiyasuku sameyasui taipu desu.', meaning: '그는 쉽게 불타오르고 쉽게 식는 타입입니다.' }
      ]
    },
    {
      id: 'ia_239', category: 'i_adj', jp: 'さめにくい', kanji: '冷めにくい', romaji: 'samenikui', meaning: '잘 식지 않다 / 보온이 잘 되다', emoji: '🫖',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '冷(찰 랭) + 難(어려울 난)',
      collocations: [{ jp: 'さめにくい タンブラー', meaning: '보온이 잘 되는 텀블러' }, { jp: 'あつあつで さめにくい', meaning: '뜨끈뜨끈해서 잘 식지 않다' }],
      examples: [
        { jp: 'この タンブラーは あたたかい おちゃが さめにくいです。', romaji: 'kono tanburaa wa atatakai ocha ga samenikui desu.', meaning: '이 텀블러는 따뜻한 차가 잘 식지 않습니다.' },
        { jp: 'どなべで つくると スープが さめにくくて いいです。', romaji: 'donabe de tsukuru to suupu ga samenikukute ii desu.', meaning: '뚝배기(토기 냄비)로 끓이면 국물이 잘 식지 않아서 좋습니다.' },
        { jp: 'ふたを して おくと さめにくいですよ。', romaji: 'futa o shite oku to samenikui desu yo.', meaning: '뚜껑을 덮어 두면 잘 식지 않아요.' }
      ]
    },
    {
      id: 'ia_240', category: 'i_adj', jp: 'とけやすい', kanji: '溶けやすい', romaji: 'tokeyasui', meaning: '녹기 쉽다 / 잘 녹다', emoji: '🍦',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '溶(녹을 용) + 易(쉬울 이)',
      collocations: [{ jp: 'アイスが とけやすい', meaning: '아이스크림이 금방 녹다' }, { jp: 'みずにも とけやすい', meaning: '찬물에도 잘 녹다' }],
      examples: [
        { jp: 'なつは ソフトクリームが とても とけやすいです。', romaji: 'natsu wa sofuto kuriimu ga totemo tokeyasui desu.', meaning: '여름에는 소프트아이스크림이 매우 잘 녹습니다.' },
        { jp: 'この こなの おちゃは みずにも すぐ とけやすいです。', romaji: 'kono kona no ocha wa mizu ni mo sugu tokeyasui desu.', meaning: '이 가루 녹차는 찬물에도 금방 잘 녹습니다.' },
        { jp: 'チョコレートは あついと とけやすいので れいぞうこに いれます。', romaji: 'chokoreeto wa atsui to tokeyasui node reizouko ni iremasu.', meaning: '초콜릿은 더우면 녹기 쉬우니 냉장고에 넣습니다.' }
      ]
    },

    // ==================== 3레벨 (241 ~ 260) ====================
    {
      id: 'ia_241', category: 'i_adj', jp: 'あきらしい', kanji: '秋らしい', romaji: 'akirashii', meaning: '가을답다 / 가을 정취가 나다', emoji: '🍁',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '秋(가을 추) + らしい',
      collocations: [{ jp: 'あきらしい けしき', meaning: '가을다운 풍경' }, { jp: 'あきらしい そら', meaning: '가을 하늘다운 하늘' }],
      examples: [
        { jp: 'そらが たかくて あきらしい いい てんきですね。', romaji: 'sora ga takakute akirashii ii tenki desu ne.', meaning: '하늘이 높아서 가을다운 좋은 날씨네요.' },
        { jp: 'くりを つかった あきらしい ケーキを たべました。', romaji: 'kuri o tsukatta akirashii keeki o tabemashita.', meaning: '밤을 사용한 가을 느낌의 케이크를 먹었습니다.' },
        { jp: 'もみじが あかく なって あきらしく なりました。', romaji: 'momiji ga akaku natte akirashiku narimashita.', meaning: '단풍이 붉게 물들어 가을다워졌습니다.' }
      ]
    },
    {
      id: 'ia_242', category: 'i_adj', jp: 'ふゆらしい', kanji: '冬らしい', romaji: 'fuyurashii', meaning: '겨울답다 / 한겨울 같다', emoji: '❄️',
      situation: ['일상대화'], level: 3,
      kanjiNote: '冬(겨울 동) + らしい',
      collocations: [{ jp: 'ふゆらしい さむさ', meaning: '겨울다운 추위' }, { jp: 'ふゆらしい ふくそう', meaning: '겨울다운 옷차림' }],
      examples: [
        { jp: 'ようやく ふゆらしい さむさに なって きました。', romaji: 'youyaku fuyurashii samusa ni natte kimashita.', meaning: '드디어 겨울다운 추위가 찾아오기 시작했습니다.' },
        { jp: 'ゆきが ふって ふゆらしい けしきに なりました。', romaji: 'yuki ga futte fuyurashii keshiki ni narimashita.', meaning: '눈이 내려서 겨울다운 풍경이 되었습니다.' },
        { jp: 'ふゆらしい あたたかい なべりょうりを たべましょう。', romaji: 'fuyurashii atatakai naberyouri o tabemashou.', meaning: '겨울다운 따뜻한 전골 요리를 먹읍시다.' }
      ]
    },
    {
      id: 'ia_243', category: 'i_adj', jp: 'うすあまい', kanji: '薄甘い', romaji: 'usuamai', meaning: '은은하게 달다 / 살짝 달착지근하다', emoji: '🍡',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '薄(엷을 박) + 甘(달 감)',
      collocations: [{ jp: 'うすあまい おかし', meaning: '은은하게 단 과자' }, { jp: 'うすあまい あじ', meaning: '살짝 단맛' }],
      examples: [
        { jp: 'この まんじゅうは うすあまくて おちゃに よく あいます。', romaji: 'kono manjuu wa usuamakute ocha ni yoku aimasu.', meaning: '이 만주는 은은하게 달아서 차와 잘 어울립니다.' },
        { jp: 'あますぎず うすあまい ところが すきです。', romaji: 'amasugizu usuamai tokoro ga suki desu.', meaning: '너무 달지 않고 은은하게 단 점이 좋습니다.' },
        { jp: 'うすあまい とうにゅうを のみます。', romaji: 'usuamai tounyuu o nomimasu.', meaning: '살짝 달콤한 두유를 마십니다.' }
      ]
    },
    {
      id: 'ia_244', category: 'i_adj', jp: 'うすぐらい', kanji: '薄暗い', romaji: 'usugurai', meaning: '어둑어둑하다 / 어스름하다', emoji: '🌆',
      situation: ['이자카야', '일상대화'], level: 3,
      kanjiNote: '薄(엷을 박) + 暗(어두울 암) — 해 질 녘이나 은은한 조명 분위기 묘사',
      collocations: [{ jp: 'うすぐらい ろじ', meaning: '어둑어둑한 골목' }, { jp: 'うすぐらい しょうめい', meaning: '어스름한 조명' }],
      examples: [
        { jp: 'ゆうがたに なって そとが うすぐらく なってきました。', romaji: 'yuugata ni natte soto ga usuguraku natte kimashita.', meaning: '저녁 무렵이 되어 밖이 어둑어둑해지기 시작했습니다.' },
        { jp: 'うすぐらい しょうめいの おちついた バーで のみました。', romaji: 'usugurai shoumei no ochitsuita baa de nomimashita.', meaning: '은은하게 어두운 조명의 차분한 바에서 술을 마셨습니다.' },
        { jp: 'うすぐらい みちは ひとりで あるかない ほうが いいです。', romaji: 'usugurai michi wa hitori de arukanai hou ga ii desu.', meaning: '어둑한 길은 혼자 걷지 않는 편이 좋습니다.' }
      ]
    },
    {
      id: 'ia_245', category: 'i_adj', jp: 'ほのぐらい', kanji: '仄暗い', romaji: 'honogurai', meaning: '희미하게 어둡다 / 어슴푸레하다', emoji: '🕯️',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '仄(기울 측/희미할 측) + 暗(어두울 암)',
      collocations: [{ jp: 'ほのぐらい あかり', meaning: '희미한 불빛' }, { jp: 'ほのぐらい もりの なか', meaning: '어슴푸레한 숲속' }],
      examples: [
        { jp: 'キャンドルの ほのぐらい あかりが とても ロマンチックです。', romaji: 'kyandoru no honogurai akari ga totemo romanchikku desu.', meaning: '양초의 은은하고 어스름한 불빛이 매우 로맨틱합니다.' },
        { jp: 'よあけまえの ほのぐらい そらを ながめました。', romaji: 'yoake mae no honogurai sora o nagamemashita.', meaning: '동트기 전 어슴푸레한 하늘을 바라보았습니다.' },
        { jp: 'ほのぐらい ろうかを ゆっくり あるきます。', romaji: 'honogurai rouka o yukkuri arukimasu.', meaning: '어슴푸레한 복도를 천천히 걷습니다.' }
      ]
    },
    {
      id: 'ia_246', category: 'i_adj', jp: 'うすあかるい', kanji: '薄明るい', romaji: 'usuakarui', meaning: '희끄무레하게 밝다 / 어슴푸레 밝다', emoji: '🌅',
      situation: ['일상대화', '공항'], level: 3,
      kanjiNote: '薄(엷을 박) + 明(밝을 명)',
      collocations: [{ jp: 'うすあかるい あさ', meaning: '희끄무레하게 밝아오는 아침' }, { jp: 'うすあかるい そら', meaning: '어슴푸레 밝은 하늘' }],
      examples: [
        { jp: 'ごぜん ごじごろ そとが うすあかるく なりました。', romaji: 'gozen goji goro soto ga usuakaruku narimashita.', meaning: '오전 5시 무렵 밖이 희끄무레하게 밝아졌습니다.' },
        { jp: 'くうこうに ついた ころには もう うすあかるかったです。', romaji: 'kuukou ni tsuita koro ni wa mou usuakarukatta desu.', meaning: '공항에 도착했을 무렵에는 벌써 어슴푸레 밝았습니다.' },
        { jp: 'カーテンごしに うすあかるい ひかりが はいります。', romaji: 'kaatengoshi ni usuakarui hikari ga hairimasu.', meaning: '커튼 너머로 희미하고 밝은 빛이 들어옵니다.' }
      ]
    },
    {
      id: 'ia_247', category: 'i_adj', jp: 'あわい', kanji: '淡い', romaji: 'awai', meaning: '연하다 / 은은하다 / 아련하다', emoji: '🌸',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '淡(묽을 담) — 색깔·빛·추억 등이 은은하고 부드러울 때 사용',
      collocations: [{ jp: 'あわい いろ', meaning: '연한 색깔' }, { jp: 'あわい きおく', meaning: '아련한 기억' }],
      examples: [
        { jp: 'あわい さくらいろの きものが とても きれいです。', romaji: 'awai sakurairo no kimono ga totemo kirei desu.', meaning: '연한 벚꽃색 기모노가 매우 예쁩니다.' },
        { jp: 'あわい ひかりが まどから さしこみます。', romaji: 'awai hikari ga mado kara sashikomimasu.', meaning: '은은한 빛이 창문으로 비쳐 듭니다.' },
        { jp: 'こどもの ころの あわい きおくが のこって います。', romaji: 'kodomo no koro no awai kioku ga nokotte imasu.', meaning: '어린 시절의 아련한 기억이 남아 있습니다.' }
      ]
    },
    {
      id: 'ia_248', category: 'i_adj', jp: 'よごれやすい', kanji: '汚れやすい', romaji: 'yogoreyasui', meaning: '더러워지기 쉽다 / 때가 잘 타다', emoji: '👕',
      situation: ['쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: '汚(더러울 오) + 易(쉬울 이)',
      collocations: [{ jp: 'しろい ふくは よごれやすい', meaning: '흰옷은 때가 잘 탄다' }, { jp: 'よごれやすい いろ', meaning: '더러워지기 쉬운 색' }],
      examples: [
        { jp: 'しろい スニーカーは きれいですが よごれやすいです。', romaji: 'shiroi suniikaa wa kirei desu ga yogoreyasui desu.', meaning: '하얀 운동화는 예쁘지만 때가 잘 탑니다.' },
        { jp: 'カレーを たべる ときは ふくが よごれやすいので きを つけます。', romaji: 'karee o taberu toki wa fuku ga yogoreyasui node ki o tsukemasu.', meaning: '카레를 먹을 때는 옷이 더러워지기 쉬우니 조심합니다.' },
        { jp: 'よごれにくい そざいの バッグを えらびました。', romaji: 'yogorenikui sozai no baggu o erabimashita.', meaning: '오염이 잘 안 되는 소재의 가방을 골랐습니다.' }
      ]
    },
    {
      id: 'ia_249', category: 'i_adj', jp: 'ぬれやすい', kanji: '濡れやすい', romaji: 'nureyasui', meaning: '젖기 쉽다', emoji: '☔',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '濡(젖을 유) + 易(쉬울 이)',
      collocations: [{ jp: 'あめで ぬれやすい', meaning: '비에 젖기 쉽다' }, { jp: 'あしもとが ぬれやすい', meaning: '발밑이 젖기 쉽다' }],
      examples: [
        { jp: 'つよい あめの ひは ズボンの すそが ぬれやすいです。', romaji: 'tsuyoi ame no hi wa zubon no suso ga nureyasui desu.', meaning: '비가 많이 오는 날은 바지 밑단이 젖기 쉽습니다.' },
        { jp: 'かみの ふくろは あめに ぬれやすいので ビニールを かけます。', romaji: 'kami no fukuro wa ame ni nureyasui node biniiru o kakemasu.', meaning: '종이봉투는 비에 젖기 쉬우니 비닐을 씌웁니다.' },
        { jp: 'ぬれやすい にもつは ぼうすいバッグに いれます。', romaji: 'nureyasui nimotsu wa bousui baggu ni iremasu.', meaning: '젖기 쉬운 짐은 방수 가방에 넣습니다.' }
      ]
    },
    {
      id: 'ia_250', category: 'i_adj', jp: 'かわきやすい', kanji: '乾きやすい', romaji: 'kawakiyasui', meaning: '마르기 쉽다 / 잘 마르다', emoji: '🌬️',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '乾(마를 건) + 易(쉬울 이)',
      collocations: [{ jp: 'すぐ かわきやすい', meaning: '금방 잘 마르다' }, { jp: 'のどが かわきやすい', meaning: '목이 쉽게 마르다' }],
      examples: [
        { jp: 'りょこうようの タオルは うすくて かわきやすいです。', romaji: 'ryokouyou no taoru wa usukute kawakiyasui desu.', meaning: '여행용 수건은 얇아서 잘 마릅니다.' },
        { jp: 'くうきが かんそうして いて のどが かわきやすいです。', romaji: 'kuuki ga kansou shite ite nodo ga kawakiyasui desu.', meaning: '공기가 건조해서 목이 쉽게 마릅니다.' },
        { jp: 'よる あらっても あさには かわきやすい そざいです。', romaji: 'yoru aratte mo asa ni wa kawakiyasui sozai desu.', meaning: '밤에 빨아도 아침이면 잘 마르는 소재입니다.' }
      ]
    },
    {
      id: 'ia_251', category: 'i_adj', jp: 'うっとうしい', kanji: '鬱陶しい', romaji: 'uttoushii', meaning: '답답하다 / 우중충하다 / 성가시다', emoji: '🌧️',
      situation: ['일상대화'], level: 3,
      kanjiNote: '鬱(답답할 울) + 陶(질그릇 도) — 장맛비·긴 앞머리·잔소리 등이 답답할 때 사용',
      collocations: [{ jp: 'うっとうしい てんき', meaning: '우중충한 날씨' }, { jp: 'まえがみが うっとうしい', meaning: '앞머리가 거추장스럽다' }],
      examples: [
        { jp: 'あめばかり ふって うっとうしい てんきが つづきます。', romaji: 'ame bakari futte uttoushii tenki ga tsuzukimasu.', meaning: '비만 내려서 우중충한 날씨가 계속됩니다.' },
        { jp: 'まえがみが のびて うっとうしいので きりに いきます。', romaji: 'maegami ga nobite uttoushii node kiri ni ikimasu.', meaning: '앞머리가 길어서 거추장스러우니 자르러 갑니다.' },
        { jp: 'うっとうしい きぶんを はらす ために おんがくを ききます。', romaji: 'uttoushii kibun o harasu tame ni ongaku o kikimasu.', meaning: '답답한 기분을 풀기 위해 음악을 듣습니다.' }
      ]
    },
    {
      id: 'ia_252', category: 'i_adj', jp: 'さわがしい', kanji: '騒がしい', romaji: 'sawagashii', meaning: '소란스럽다 / 떠들썩하다', emoji: '📣',
      situation: ['이자카야', '지하철에서', '일상대화'], level: 3,
      kanjiNote: '騒(떠들 소) — 주변이 시끌벅적하거나 분위기가 어수선할 때 사용',
      collocations: [{ jp: 'さわがしい まち', meaning: '시끌벅적한 거리' }, { jp: 'まわりが さわがしい', meaning: '주변이 소란스럽다' }],
      examples: [
        { jp: 'えきの まえが なんだか さわがしいですね。', romaji: 'eki no mae ga nandaka sawagashii desu ne.', meaning: '역 앞이 왠지 소란스럽네요.' },
        { jp: 'さわがしい ばしょより おちついた おみせが すきです。', romaji: 'sawagashii basho yori ochitsuita omise ga suki desu.', meaning: '소란스러운 곳보다 차분한 가게를 좋아합니다.' },
        { jp: 'よる おそくに さわがしく しないで ください。', romaji: 'yoru osoku ni sawagashiku shinaide kudasai.', meaning: '밤늦게 시끄럽게 굴지 마세요.' }
      ]
    },
    {
      id: 'ia_253', category: 'i_adj', jp: 'ばかばかしい', kanji: '馬鹿馬鹿しい', romaji: 'bakabakashii', meaning: '터무니없다 / 바보스럽다 / 어이없다', emoji: '🙄',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '馬(말 마) + 鹿(사슴 록) — ばからしい보다 한층 강조된 표현',
      collocations: [{ jp: 'ばかばかしい はなし', meaning: '터무니없는 이야기' }, { jp: 'ばかばかしくて わらう', meaning: '어이가 없어서 웃다' }],
      examples: [
        { jp: 'そんな ばかばかしい ことに おかねを つかいたくないです。', romaji: 'sonna bakabakashii koto ni okane o tsukaitakunai desu.', meaning: '그런 터무니없는 일에 돈을 쓰고 싶지 않습니다.' },
        { jp: 'けんかの りゆうが ばかばかしすぎて わらって しまいました。', romaji: 'kenka no riyuu ga bakabakashisugite waratte shimaimashita.', meaning: '싸운 이유가 너무 어이없어서 웃어 버렸습니다.' },
        { jp: 'ばかばかしい と おもいながらも さいごまで みました。', romaji: 'bakabakashii to omoinagara mo saigo made mimashita.', meaning: '어이없다고 생각하면서도 끝까지 보았습니다.' }
      ]
    },
    {
      id: 'ia_254', category: 'i_adj', jp: 'こころやすい', kanji: '心安い', romaji: 'kokoroyasui', meaning: '허물없다 / 마음이 편하다 / 친하다', emoji: '🤗',
      situation: ['새로운 만남·자기소개', '이자카야', '일상대화'], level: 3,
      kanjiNote: '心(마음 심) + 安(편안 안) — 격식 없이 편하게 대할 수 있는 사이',
      collocations: [{ jp: 'こころやすい ともだち', meaning: '허물없는 친구' }, { jp: 'こころやすく はなす', meaning: '스스럼없이 이야기하다' }],
      examples: [
        { jp: 'かれは こころやすく はなせる たいせつな ともだちです。', romaji: 'kare wa kokoroyasuku hanaseru taisetsuna tomodachi desu.', meaning: '그는 허물없이 이야기할 수 있는 소중한 친구입니다.' },
        { jp: 'こころやすい なかだからこそ れいぎも わすれません。', romaji: 'kokoroyasui naka dakara koso reigi mo wasuremasen.', meaning: '허물없는 사이일수록 예의도 잊지 않습니다.' },
        { jp: 'こころやすい ひとたちと いざかやで もりあがりました。', romaji: 'kokoroyasui hitotachi to izakaya de moriagarimashita.', meaning: '편한 사람들과 이자카야에서 즐겁게 어울렸습니다.' }
      ]
    },
    {
      id: 'ia_255', category: 'i_adj', jp: 'きづよい', kanji: '気強い', romaji: 'kizuyoi', meaning: '마음이 강하다 / 꿋꿋하다 / 당차다', emoji: '🦁',
      situation: ['일상대화'], level: 3,
      kanjiNote: '気(기운 기) + 強(강할 강) — 어떤 일에도 쉽게 기죽지 않는 성격',
      collocations: [{ jp: 'きづよい せいかく', meaning: '꿋꿋한 성격' }, { jp: 'きづよく いきる', meaning: '강인하게 살아가다' }],
      examples: [
        { jp: 'かのじょは ひとりでも どこへでも いける きづよい ひとです。', romaji: 'kanojo wa hitori demo doko e demo ikeru kizuyoi hito desu.', meaning: '그녀는 혼자서도 어디든 갈 수 있는 당찬 사람입니다.' },
        { jp: 'しっぱいしても すぐ たちなおる きづよさが あります。', romaji: 'shippai shite mo sugu tachinaoru kizuyosa ga arimasu.', meaning: '실패해도 금방 다시 일어서는 강인함이 있습니다.' },
        { jp: 'きづよく まえを むいて あるいて いきます。', romaji: 'kizuyoku mae o muite aruite ikimasu.', meaning: '꿋꿋하게 앞을 보고 걸어갑니다.' }
      ]
    },
    {
      id: 'ia_256', category: 'i_adj', jp: 'きよわい', kanji: '気弱い', romaji: 'kiyowai', meaning: '마음이 약하다 / 소심하다', emoji: '🐭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '気(기운 기) + 弱(약할 약)',
      collocations: [{ jp: 'きよわい せいかく', meaning: '소심한 성격' }, { jp: 'きよわく なる', meaning: '마음이 약해지다' }],
      examples: [
        { jp: 'わたしは きよわいので はっきりと ことわるのが にがてです。', romaji: 'watashi wa kiyowai node hakkiri to kotowaru no ga nigate desu.', meaning: '저는 마음이 약해서 분명하게 거절하는 것을 잘 못합니다.' },
        { jp: 'そんな きよわい ことを いわないで じしんを もって ください。', romaji: 'sonna kiyowai koto o iwanaide jishin o motte kudasai.', meaning: '그런 약한 소리 하지 말고 자신감을 가지세요.' },
        { jp: 'びょうきの ときは だれでも きよわく なります。', romaji: 'byouki no toki wa dare demo kiyowaku narimasu.', meaning: '아플 때는 누구든 마음이 약해집니다.' }
      ]
    },
    {
      id: 'ia_257', category: 'i_adj', jp: 'きみじかい', kanji: '気短い', romaji: 'kimijikai', meaning: '성미가 급하다 / 참을성이 없다', emoji: '⏱️',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '気(기운 기) + 短(짧을 단) — たんき(短気)의 순일본어 표현',
      collocations: [{ jp: 'きみじかい ひと', meaning: '성격이 급한 사람' }, { jp: 'きみじかく おこる', meaning: '성급하게 화내다' }],
      examples: [
        { jp: 'かれは すこし きみじかい ところがあるので ゆっくり まちましょう。', romaji: 'kare wa sukoshi kimijikai tokoro ga aru node yukkuri machimashou.', meaning: '그는 조금 성미가 급한 면이 있으니 차분히 기다립시다.' },
        { jp: 'ぎょうれつに ならぶのは きみじかい ひとには たいへんです。', romaji: 'gyouretsu ni narabu no wa kimijikai hito ni wa taihen desu.', meaning: '줄을 서는 것은 성격이 급한 사람에게는 힘듭니다.' },
        { jp: 'きみじかく ならずに おちついて かんがえましょう。', romaji: 'kimijikaku narazu ni ochitsuite kangaemashou.', meaning: '성급해하지 말고 침착하게 생각합시다.' }
      ]
    },
    {
      id: 'ia_258', category: 'i_adj', jp: 'きながい', kanji: '気長い', romaji: 'kinagai', meaning: '느긋하다 / 참을성이 많다', emoji: '🐢',
      situation: ['일상대화'], level: 3,
      kanjiNote: '気(기운 기) + 長(길 장) — 주로 "きながに まつ(느긋하게 기다리다)" 형태로 자주 쓰임',
      collocations: [{ jp: 'きながに まつ', meaning: '느긋하게 기다리다' }, { jp: 'きながい せいかく', meaning: '느긋한 성격' }],
      examples: [
        { jp: 'ごがくの べんきょうは きながに つづける ことが だいじです。', romaji: 'gogaku no benkyou wa kinaga ni tsuzukeru koto ga daiji desu.', meaning: '어학 공부는 느긋하게 계속하는 것이 중요합니다.' },
        { jp: 'かれは とても きながい せいかくで めったに おこりません。', romaji: 'kare wa totemo kinagai seikaku de metta ni okorimasen.', meaning: '그는 매우 느긋한 성격이라 좀처럼 화를 내지 않습니다.' },
        { jp: 'へんじが くるまで きながに まちましょう。', romaji: 'henji ga kuru made kinaga ni machimashou.', meaning: '답장이 올 때까지 느긋하게 기다립시다.' }
      ]
    },
    {
      id: 'ia_259', category: 'i_adj', jp: 'きまずい', kanji: '気まずい', romaji: 'kimazui', meaning: '어색하다 / 서먹서먹하다 / 민망하다', emoji: '😬',
      situation: ['새로운 만남·자기소개', '일상대화', '이자카야'], level: 3,
      kanjiNote: '気(기운 기) + 不味い(맛없을 미) — 분위기가 어색하고 불편할 때 핵심 회화어',
      collocations: [{ jp: 'きまずい ふんいき', meaning: '어색한 분위기' }, { jp: 'きまずい おもい', meaning: '민망한 기분' }],
      examples: [
        { jp: 'ちんもくが つづいて すこし きまずい ふんいきに なりました。', romaji: 'chinmoku ga tsuzuite sukoshi kimazui funiki ni narimashita.', meaning: '침묵이 계속되어 조금 어색한 분위기가 되었습니다.' },
        { jp: 'なまえを わすれて しまって きまずかったです。', romaji: 'namae o wasurete shimatte kimazukatta desu.', meaning: '이름을 잊어버려서 민망했습니다.' },
        { jp: 'けんかした あとは なんだか きまずいですね。', romaji: 'kenka shita ato wa nandaka kimazui desu ne.', meaning: '싸운 뒤에는 왠지 서먹서먹하네요.' }
      ]
    },
    {
      id: 'ia_260', category: 'i_adj', jp: 'きもちいい', kanji: '気持ちいい', romaji: 'kimochiii', meaning: '기분 좋다 / 상쾌하다', emoji: '😌',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '気(기운 기) + 持(가질 지) + 良い(좋을 량) — 활용 시 きもちよくない, きもちよかった',
      collocations: [{ jp: 'かぜが きもちいい', meaning: '바람이 시원하고 기분 좋다' }, { jp: 'おふろが きもちいい', meaning: '목욕이 개운하다' }],
      examples: [
        { jp: 'そよかぜが ふいて とても きもちいいですね。', romaji: 'soyokaze ga fuite totemo kimochiii desu ne.', meaning: '산들바람이 불어서 매우 기분 좋네요.' },
        { jp: 'おんせんに はいって ほんとうに きもちよかったです。', romaji: 'onsen ni haitte hontou ni kimochiyokatta desu.', meaning: '온천에 들어가서 정말 개운했습니다.' },
        { jp: 'てんいんさんの あいさつが きもちよかったです。', romaji: 'teninsan no aisatsu ga kimochiyokatta desu.', meaning: '점원분의 인사가 기분 좋았습니다.' }
      ]
    },

    // ==================== 4레벨 (261 ~ 280) ====================
    {
      id: 'ia_261', category: 'i_adj', jp: 'きもちわるい', kanji: '気持ち悪い', romaji: 'kimochiwarui', meaning: '속이 메스껍다 / 기분 나쁘다', emoji: '🤢',
      situation: ['지하철에서', '공항', '일상대화'], level: 4,
      kanjiNote: '気(기운 기) + 持(가질 지) + 悪(나쁠 악) — 멀미·체기 증상 표현에 필수',
      collocations: [{ jp: 'のりものよいで きもちわるい', meaning: '멀미로 속이 메스껍다' }, { jp: 'なんだか きもちわるい', meaning: '왠지 기분이 찝찝하다' }],
      examples: [
        { jp: 'バスに よって すこし きもちわるいです。', romaji: 'basu ni yotte sukoshi kimochiwarui desu.', meaning: '버스 멀미를 해서 조금 속이 메스껍습니다.' },
        { jp: 'のみすぎて あたまが いたくて きもちわるいです。', romaji: 'nomisugite atama ga itakute kimochiwarui desu.', meaning: '과음해서 머리가 아프고 속이 안 좋습니다.' },
        { jp: 'むしが にがてなので みると きもちわるく なります。', romaji: 'mushi ga nigate nanode miru to kimochiwaruku narimasu.', meaning: '벌레를 싫어해서 보면 소름이 돋습니다.' }
      ]
    },
    {
      id: 'ia_262', category: 'i_adj', jp: 'てばやい', kanji: '手早い', romaji: 'tebayai', meaning: '손이 빠르다 / 재빠르다', emoji: '⚡',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '手(손 수) + 早(이를 조) — 일 처리나 요리 속도가 재빠를 때 칭찬하는 말',
      collocations: [{ jp: 'てばやく つくる', meaning: '재빠르게 만들다' }, { jp: 'てばやい たいおう', meaning: '신속한 대응' }],
      examples: [
        { jp: 'この おみせは りょうりが でるのが とても てばやいです。', romaji: 'kono omise wa ryouri ga deru no ga totemo tebayai desu.', meaning: '이 가게는 요리가 나오는 속도가 매우 빠릅니다.' },
        { jp: 'てんいんさんが てばやく ほうそうして くれました。', romaji: 'teninsan ga tebayaku housou shite kuremashita.', meaning: '점원분이 재빠르게 포장해 주셨습니다.' },
        { jp: 'あさごはんを てばやく じゅんびします。', romaji: 'asagohan o tebayaku junbi shimasu.', meaning: '아침밥을 재빠르게 준비합니다.' }
      ]
    },
    {
      id: 'ia_263', category: 'i_adj', jp: 'てあつい', kanji: '手厚い', romaji: 'teatsui', meaning: '극진하다 / 융숭하다 / 두텁다', emoji: '🤲',
      situation: ['공항', '식당·카페', '일상대화'], level: 4,
      kanjiNote: '手(손 수) + 厚(두터울 후) — 환대·간호·지원이 매우 정성스러울 때 사용',
      collocations: [{ jp: 'てあつい もてなし', meaning: '극진한 환대' }, { jp: 'てあつい サポート', meaning: '든든하고 세심한 지원' }],
      examples: [
        { jp: 'りょかんで てあつい おもてなしを うけました。', romaji: 'ryokan de teatsui omotenashi o ukemashita.', meaning: '료칸에서 극진한 환대를 받았습니다.' },
        { jp: 'くうこうスタッフの てあつい サポートに かんしゃします。', romaji: 'kuukou sutaffu no teatsui sapooto ni kansha shimasu.', meaning: '공항 직원의 세심한 지원에 감사드립니다.' },
        { jp: 'てあつい かんごの おかげで すぐに げんきに なりました。', romaji: 'teatsui kango no okage de sugu ni genki ni narimashita.', meaning: '정성 어린 간호 덕분에 금방 건강해졌습니다.' }
      ]
    },
    {
      id: 'ia_264', category: 'i_adj', jp: 'てごわい', kanji: '手強い', romaji: 'tegowai', meaning: '만만치 않다 / 상대하기 어렵다', emoji: '🥊',
      situation: ['일상대화'], level: 4,
      kanjiNote: '手(손 수) + 強(강할 강) — 문제·상대·시험 등이 호락호락하지 않을 때 사용',
      collocations: [{ jp: 'てごわい あいて', meaning: '만만치 않은 상대' }, { jp: 'てごわい もんだい', meaning: '까다로운 문제' }],
      examples: [
        { jp: 'にほんごの けいごは なかなか てごわいです。', romaji: 'nihongo no keigo wa nakanaka tegowai desu.', meaning: '일본어 경어는 꽤 만만치 않습니다.' },
        { jp: 'こんかいの しあいは てごわい あいてばかりです。', romaji: 'konkai no shiai wa tegowai aite bakari desu.', meaning: '이번 시합은 만만치 않은 상대들뿐입니다.' },
        { jp: 'てごわい よごれも きれいに おちました。', romaji: 'tegowai yogore mo kirei ni ochimashita.', meaning: '지우기 힘든 찌든 때도 깨끗이 지워졌습니다.' }
      ]
    },
    {
      id: 'ia_265', category: 'i_adj', jp: 'みみあたらしい', kanji: '耳新しい', romaji: 'mimiatarashii', meaning: '생소하다 / 처음 듣다 / 귀에 새롭다', emoji: '👂',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '耳(귀 이) + 新(새 신) — 처음 들어보는 단어나 정보일 때 사용',
      collocations: [{ jp: 'みみあたらしい ことば', meaning: '생소한 단어' }, { jp: 'みみあたらしい じょうほう', meaning: '새로운 정보' }],
      examples: [
        { jp: 'それは わたしにとって みみあたらしい じょうほうです。', romaji: 'sore wa watashi ni totte mimiatarashii jouhou desu.', meaning: '그것은 저에게 처음 듣는(생소한) 정보입니다.' },
        { jp: 'ほうげんには みみあたらしい ことばが たくさん あります。', romaji: 'hougen ni wa mimiatarashii kotoba ga takusan arimasu.', meaning: '사투리에는 생소한 단어가 많이 있습니다.' },
        { jp: 'みみあたらしい ニュースに みんなが おどろきました。', romaji: 'mimiatarashii nyuusu ni minna ga odorokimashita.', meaning: '새로운 뉴스에 모두가 놀랐습니다.' }
      ]
    },
    {
      id: 'ia_266', category: 'i_adj', jp: 'めあたらしい', kanji: '目新しい', romaji: 'meatarashii', meaning: '신기하다 / 참신하다 / 눈에 새롭다', emoji: '👀',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 4,
      kanjiNote: '目(눈 목) + 新(새 신) — 평소에 못 보던 참신한 물건·광경에 사용',
      collocations: [{ jp: 'めあたらしい しょうひん', meaning: '참신한 신상품' }, { jp: 'めあたらしい けしき', meaning: '신기한 풍경' }],
      examples: [
        { jp: 'にほんの コンビニには めあたらしい おかしが いっぱいです。', romaji: 'nihon no konbini ni wa meatarashii okashi ga ippai desu.', meaning: '일본 편의점에는 신기한 과자가 가득합니다.' },
        { jp: 'めあたらしい デザインに めを ひかれました。', romaji: 'meatarashii dezain ni me o hikaremashita.', meaning: '참신한 디자인에 눈길이 끌렸습니다.' },
        { jp: 'とくに めあたらしい ことは ありませんでした。', romaji: 'toku ni meatarashii koto wa arimasen deshita.', meaning: '특별히 새로운 점은 없었습니다.' }
      ]
    },
    {
      id: 'ia_267', category: 'i_adj', jp: 'めざましい', kanji: '目覚ましい', romaji: 'mezamashii', meaning: '눈부시다 / 괄목할 만하다', emoji: '🚀',
      situation: ['일상대화'], level: 4,
      kanjiNote: '目(눈 목) + 覚(깨달을 각) — 성장이나 발전 속도가 놀라울 만큼 빠를 때 사용',
      collocations: [{ jp: 'めざましい せいちょう', meaning: '눈부신 성장' }, { jp: 'めざましい かつやく', meaning: '괄목할 만한 활약' }],
      examples: [
        { jp: 'かれの にほんごの じょうたつは めざましいものが あります。', romaji: 'kare no nihongo no joutatsu wa mezamashii mono ga arimasu.', meaning: '그의 일본어 실력 향상은 눈부실 정도입니다.' },
        { jp: 'AIぎじゅつの はってんは ほんとうに めざましいです。', romaji: 'eeai gijutsu no hatten wa hontou ni mezamashii desu.', meaning: 'AI 기술의 발전은 정말 눈부십니다.' },
        { jp: 'めざましい せいかを あげて ほめられました。', romaji: 'mezamashii seika o agete homeraremashita.', meaning: '괄목할 만한 성과를 거두어 칭찬받았습니다.' }
      ]
    },
    {
      id: 'ia_268', category: 'i_adj', jp: 'なまなましい', kanji: '生々しい', romaji: 'namanamashii', meaning: '생생하다 / 선명하다', emoji: '📸',
      situation: ['일상대화'], level: 4,
      kanjiNote: '生(날 생) — 기억·상처·현장감이 아직 생생하게 남아 있을 때 사용',
      collocations: [{ jp: 'きおくが なまなましい', meaning: '기억이 생생하다' }, { jp: 'なまなましい たいけん', meaning: '생생한 체험' }],
      examples: [
        { jp: 'さいがいの きおくは いまも なまなましく のこっています。', romaji: 'saigai no kioku wa ima mo namanamashiku nokotte imasu.', meaning: '재해의 기억은 지금도 생생하게 남아 있습니다.' },
        { jp: 'げんちで みた こうけいが なまなましく よみがえります。', romaji: 'genchi de mita koukei ga namanamashiku yomigaerimasu.', meaning: '현지에서 본 광경이 생생하게 되살아납니다.' },
        { jp: 'なまなましい びょうしゃに おどろきました。', romaji: 'namanamashii byousha ni odorokimashita.', meaning: '생생한 묘사에 놀랐습니다.' }
      ]
    },
    {
      id: 'ia_269', category: 'i_adj', jp: 'みずみずしい', kanji: '瑞々しい', romaji: 'mizumizushii', meaning: '싱싱하다 / 촉촉하다 / 풋풋하다', emoji: '🍑',
      situation: ['식당·카페', '쇼핑·편의점'], level: 4,
      kanjiNote: '瑞(상서로울 서) — 과일·채소가 수분을 머금어 싱싱하거나 피부가 촉촉할 때 사용',
      collocations: [{ jp: 'みずみずしい くだもの', meaning: '싱싱하고 과즙이 풍부한 과일' }, { jp: 'みずみずしい はだ', meaning: '촉촉한 피부' }],
      examples: [
        { jp: 'この ももは とても みずみずしくて あまいです。', romaji: 'kono momo wa totemo mizumizushikute amai desu.', meaning: '이 복숭아는 매우 싱싱하고 달콤합니다.' },
        { jp: 'とれたての みずみずしい やさいを サラダに します。', romaji: 'toretate no mizumizushii yasai o sarada ni shimasu.', meaning: '갓 수확한 싱싱한 채소로 샐러드를 만듭니다.' },
        { jp: 'みずみずしい かんせいで えを かきます。', romaji: 'mizumizushii kansei de e o kakimasu.', meaning: '풋풋하고 신선한 감성으로 그림을 그립니다.' }
      ]
    },
    {
      id: 'ia_270', category: 'i_adj', jp: 'わかわかしい', kanji: '若々しい', romaji: 'wakawakashii', meaning: '젊어 보이다 / 싱그럽다 / 생기 넘치다', emoji: '🌱',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '若(젊을 약) — 실제 나이보다 생기가 넘치고 젊어 보일 때 칭찬하는 표현',
      collocations: [{ jp: 'わかわかしい いんしょう', meaning: '젊어 보이는 인상' }, { jp: 'わかわかしい こえ', meaning: '생기 넘치는 목소리' }],
      examples: [
        { jp: 'いつも わかわかしくて ほんとうに すてきですね。', romaji: 'itsumo wakawakashikute hontou ni suteki desu ne.', meaning: '언제나 젊어 보이셔서 정말 멋지시네요.' },
        { jp: 'あかるい いろの ふくを きると わかわかしく みえます。', romaji: 'akarui iro no fuku o kiru to wakawakashiku miemasu.', meaning: '밝은 색 옷을 입으면 한층 젊어 보입니다.' },
        { jp: 'わかわかしい エネルギーに あふれて います。', romaji: 'wakawakashii enerugii ni afurete imasu.', meaning: '싱그러운 에너지가 넘칩니다.' }
      ]
    },
    {
      id: 'ia_271', category: 'i_adj', jp: 'かぐわしい', kanji: '芳しい', romaji: 'kaguwashii', meaning: '향기롭다 / 그윽하다', emoji: '🌺',
      situation: ['식당·카페', '일상대화'], level: 4,
      kanjiNote: '芳(꽃다울 방) — 꽃이나 차의 향기가 매우 기분 좋을 때 사용',
      collocations: [{ jp: 'かぐわしい かおり', meaning: '향기로운 내음' }, { jp: 'はなの かぐわしい におい', meaning: '꽃의 향긋한 냄새' }],
      examples: [
        { jp: 'いれたての こうちゃの かぐわしい かおりが ひろがります。', romaji: 'iretate no koucha no kaguwashii kaori ga hirogarimasu.', meaning: '갓 우려낸 홍차의 향기로운 내음이 퍼집니다.' },
        { jp: 'にわに かぐわしい はなが さいて います。', romaji: 'niwa ni kaguwashii hana ga saite imasu.', meaning: '정원에 향기로운 꽃이 피어 있습니다.' },
        { jp: 'かぐわしい まつたけの かおりが します。', romaji: 'kaguwashii matsutake no kaori ga shimasu.', meaning: '향긋한 송이버섯 향이 납니다.' }
      ]
    },
    {
      id: 'ia_272', category: 'i_adj', jp: 'まぎらわしい', kanji: '紛らわしい', romaji: 'magirawashii', meaning: '헷갈리기 쉽다 / 혼동스럽다', emoji: '🔀',
      situation: ['지하철에서', '공항', '일상대화'], level: 4,
      kanjiNote: '紛(어지러울 분) — 두 대상이 비슷해서 착각하기 쉬울 때 매우 자주 쓰는 표현',
      collocations: [{ jp: 'まぎらわしい ひょうじ', meaning: '헷갈리는 표지판' }, { jp: 'まぎらわしい ことば', meaning: '혼동하기 쉬운 단어' }],
      examples: [
        { jp: '「シ」と「ツ」は かたちが にて いて まぎらわしいです。', romaji: 'shi to tsu wa katachi ga nite ite magirawashii desu.', meaning: '「シ」와 「ツ」는 모양이 닮아서 헷갈리기 쉽습니다.' },
        { jp: 'しんじゅくえきは でぐちの なまえが まぎらわしいです。', romaji: 'shinjuku eki wa deguchi no namae ga magirawashii desu.', meaning: '신주쿠역은 출구 이름이 헷갈리기 쉽습니다.' },
        { jp: 'まぎらわしい いいかたを して すみません。', romaji: 'magirawashii iikata o shite sumimasen.', meaning: '오해하기 쉬운 말투로 말씀드려 죄송합니다.' }
      ]
    },
    {
      id: 'ia_273', category: 'i_adj', jp: 'ややこしい', kanji: 'ややこしい', romaji: 'yayakoshii', meaning: '복잡하다 / 까다롭다 / 얽혀 있다', emoji: '🕸️',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 4,
      kanjiNote: '규칙·요금 체계·노선도 등이 복잡해서 이해하기 까다로울 때 구어체 필수어',
      collocations: [{ jp: 'ルールが ややこしい', meaning: '규칙이 복잡하다' }, { jp: 'りょうきんが ややこしい', meaning: '요금 체계가 복잡하다' }],
      examples: [
        { jp: 'とうきょうの ちかてつは のりかえが ややこしいですね。', romaji: 'toukyou no chikatetsu wa norikae ga yayakoshii desu ne.', meaning: '도쿄 지하철은 환승이 복잡하네요.' },
        { jp: 'めんぜいの けいさんが ちょっと ややこしいです。', romaji: 'menzei no keisan ga chotto yayakoshii desu.', meaning: '면세 계산이 조금 까다롭습니다.' },
        { jp: 'ややこしい はなしは あとに して まず かんぱいしましょう。', romaji: 'yayakoshii hanashi wa ato ni shite mazu kanpai shimashou.', meaning: '복잡한 이야기는 나중에 하고 먼저 건배합시다.' }
      ]
    },
    {
      id: 'ia_274', category: 'i_adj', jp: 'いじらしい', kanji: 'いじらしい', romaji: 'ijirashii', meaning: '기특하다 / 애처롭고 사랑스럽다', emoji: '🥺',
      situation: ['일상대화'], level: 4,
      kanjiNote: '어린아이나 약한 존재가 열심히 노력하는 모습이 기특하고 짠할 때 사용',
      collocations: [{ jp: 'いじらしい すがた', meaning: '기특한 모습' }, { jp: 'いじらしく おもう', meaning: '기특하게 여기다' }],
      examples: [
        { jp: 'たどたどしい にほんごで いっしょうけんめい はなす すがたが いじらしいです。', romaji: 'tadotadoshii nihongo de isshoukenmei hanasu sugata ga ijirashii desu.', meaning: '서툰 일본어로 열심히 말하는 모습이 기특합니다.' },
        { jp: 'かえりを じっと まって いる いぬが いじらしいです。', romaji: 'kaeri o jitto matte iru inu ga ijirashii desu.', meaning: '돌아오기를 얌전히 기다리는 강아지가 기특하고 애처롭습니다.' },
        { jp: 'ちいさい てで おてつだいする すがたが いじらしかったです。', romaji: 'chiisai te de otetsudai suru sugata ga ijirashikatta desu.', meaning: '작은 손으로 심부름하는 모습이 기특했습니다.' }
      ]
    },
    {
      id: 'ia_275', category: 'i_adj', jp: 'うしろめたい', kanji: '後ろめたい', romaji: 'ushirometai', meaning: '찔리다 / 떳떳하지 못하다', emoji: '😓',
      situation: ['일상대화'], level: 4,
      kanjiNote: '後(뒤 후) — 비밀이나 잘못이 있어서 양심에 가책을 느끼는 상태',
      collocations: [{ jp: 'うしろめたい きもち', meaning: '찔리는 마음' }, { jp: 'うしろめたい ことは ない', meaning: '떳떳하지 못할 일은 없다' }],
      examples: [
        { jp: 'うそを ついて しまって なんだか うしろめたいです。', romaji: 'uso o tsuite shimatte nandaka ushirometai desu.', meaning: '거짓말을 해 버려서 왠지 마음이 찔립니다.' },
        { jp: 'うしろめたい ことは なにも していないので どうどうと して います。', romaji: 'ushirometai koto wa nanimo shite inai node doudou to shite imasu.', meaning: '떳떳하지 못할 일은 아무것도 하지 않았으니 당당합니다.' },
        { jp: 'やくそくを やぶって うしろめたい きもちです。', romaji: 'yakusoku o yabutte ushirometai kimochi desu.', meaning: '약속을 어겨서 미안하고 찔리는 기분입니다.' }
      ]
    },
    {
      id: 'ia_276', category: 'i_adj', jp: 'うらめしい', kanji: '恨めしい', romaji: 'urameshii', meaning: '원망스럽다 / 야속하다', emoji: '🌧️',
      situation: ['일상대화'], level: 4,
      kanjiNote: '恨(한할 한) — 비 오는 날씨나 운이 따르지 않는 상황이 야속할 때 자주 사용',
      collocations: [{ jp: 'あめが うらめしい', meaning: '비가 야속하다' }, { jp: 'うらめしく おもう', meaning: '원망스럽게 생각하다' }],
      examples: [
        { jp: 'りょこうの ひに たいふうが くる なんて ほんとうに うらめしいです。', romaji: 'ryokou no hi ni taifuu ga kuru nante hontou ni urameshii desu.', meaning: '여행 날에 태풍이 오다니 정말 야속합니다.' },
        { jp: 'あと いっぷん はやければ まにあったのに うらめしいです。', romaji: 'ato ippun hayakereba maniatta noni urameshii desu.', meaning: '단 1분만 빨랐어도 제때 탔을 텐데 아쉽고 야속합니다.' },
        { jp: 'うらめしそうな めつきで こちらを みて います。', romaji: 'urameshisouna metsuki de kochira o mite imasu.', meaning: '원망스러운 눈빛으로 이쪽을 보고 있습니다.' }
      ]
    },
    {
      id: 'ia_277', category: 'i_adj', jp: 'おぼつかない', kanji: '覚束ない', romaji: 'obotsukanai', meaning: '서투르다 / 불안정하다 / 미덥지 못하다', emoji: '🍼',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '覚(깨달을 각) + 束(묶을 속) — 말투·발걸음·기억 등이 아직 불확실할 때 사용',
      collocations: [{ jp: 'にほんごが おぼつかない', meaning: '일본어가 아직 서투르다' }, { jp: 'あしもとが おぼつかない', meaning: '발걸음이 위태롭다' }],
      examples: [
        { jp: 'まだ にほんごが おぼつかないですが よろしく おねがいします。', romaji: 'mada nihongo ga obotsukanai desu ga yoroshiku onegaishimasu.', meaning: '아직 일본어가 서투르지만 잘 부탁드립니다.' },
        { jp: 'よっぱらって あしもとが おぼつかなくなって います。', romaji: 'yopparatte ashimoto ga obotsukanaku natte imasu.', meaning: '술에 취해서 발걸음이 비틀거리고 있습니다.' },
        { jp: 'きおくが おぼつかなくて おもいだせません。', romaji: 'kioku ga obotsukanakute omoidasemasen.', meaning: '기억이 가물가물해서 떠오르지 않습니다.' }
      ]
    },
    {
      id: 'ia_278', category: 'i_adj', jp: 'たよりない', kanji: '頼りない', romaji: 'tayorinai', meaning: '미덥지 못하다 / 의지가 안 되다 / 허전하다', emoji: '🥀',
      situation: ['일상대화', '공항'], level: 4,
      kanjiNote: '頼(의지할 뢰) — たのもしい(믿음직하다)의 반대말',
      collocations: [{ jp: 'たよりない へんじ', meaning: '미덥지 못한 대답' }, { jp: 'ひとりだと たよりない', meaning: '혼자라 의지할 데 없다' }],
      examples: [
        { jp: 'ちずが ないと しらない まちでは たよりないです。', romaji: 'chizu ga nai to shiranai machi de wa tayorinai desu.', meaning: '지도가 없으면 낯선 도시에서는 막막합니다.' },
        { jp: 'かれは すこし たよりなく みえますが ほんとうは しっかり して います。', romaji: 'kare wa sukoshi tayorinaku miemasu ga hontou wa shikkari shite imasu.', meaning: '그는 조금 미덥지 못해 보이지만 사실은 야무집니다.' },
        { jp: 'ポケットWi-Fiの でんちが のこりわずかで たよりないです。', romaji: 'poketto waifai no denchi ga nokori wazuka de tayorinai desu.', meaning: '포켓 와이파이 배터리가 얼마 남지 않아 불안합니다.' }
      ]
    },
    {
      id: 'ia_279', category: 'i_adj', jp: 'つれない', kanji: 'つれない', romaji: 'tsurenai', meaning: '쌀쌀맞다 / 매정하다 / 냉담하다', emoji: '🧊',
      situation: ['일상대화'], level: 4,
      kanjiNote: '친절을 베풀었는데 상대가 냉정하게 반응해 서운할 때 사용',
      collocations: [{ jp: 'つれない たいど', meaning: '매정한 태도' }, { jp: 'つれない へんじ', meaning: '냉담한 대답' }],
      examples: [
        { jp: 'せっかく さそったのに つれない へんじしか もらえませんでした。', romaji: 'sekkaku sasotta noni tsurenai henji shika moraemasen deshita.', meaning: '모처럼 초대했는데 냉담한 대답밖에 듣지 못했습니다.' },
        { jp: 'そんなに つれない ことを いわないで ください。', romaji: 'sonna ni tsurenai koto o iwanaide kudasai.', meaning: '그렇게 매정한 말씀 하지 마세요.' },
        { jp: 'ねこに エサを あげたのに つれない たいどを されました。', romaji: 'neko ni esa o ageta noni tsurenai taido o saremashita.', meaning: '고양이에게 간식을 줬는데 쌀쌀맞은 태도를 당했습니다.' }
      ]
    },
    {
      id: 'ia_280', category: 'i_adj', jp: 'なれなれしい', kanji: '馴れ馴れしい', romaji: 'narenareshii', meaning: '지나치게 친한 척하다 / 버릇없다', emoji: '🤨',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '馴(길들 순) — 초면인데 예의 없이 너무 친한 척 구는 태도',
      collocations: [{ jp: 'なれなれしい たいど', meaning: '지나치게 친한 척하는 태도' }, { jp: 'なれなれしく はなしかける', meaning: '허물없이 반말하듯 말을 걸다' }],
      examples: [
        { jp: 'しょたいめんなのに なれなれしい たいどで ちょっと おどろきました。', romaji: 'shotaimen nanoni narenareshii taido de chotto odorokimashita.', meaning: '초면인데 너무 친한 척하는 태도라 조금 놀랐습니다.' },
        { jp: 'なれなれしく ためぐちで はなすのは しつれいです。', romaji: 'narenareshiku tameguchi de hanasu no wa shitsurei desu.', meaning: '버릇없이 반말로 말하는 것은 실례입니다.' },
        { jp: 'かれは なれなれしい ところも ありますが わるい ひとではありません。', romaji: 'kare wa narenareshii tokoro mo arimasu ga warui hito de wa arimasen.', meaning: '그는 지나치게 친근하게 구는 면도 있지만 나쁜 사람은 아닙니다.' }
      ]
    },

    // ==================== 5레벨 (281 ~ 300) ====================
    {
      id: 'ia_281', category: 'i_adj', jp: 'ふさわしい', kanji: '相応しい', romaji: 'fusawashii', meaning: '어울리다 / 걸맞다 / 적합하다', emoji: '👑',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 5,
      kanjiNote: '相(서로 상) + 応(응할 응) — 상황·자리·사람에게 딱 알맞을 때 사용',
      collocations: [{ jp: 'おいわいに ふさわしい', meaning: '축하 자리에 걸맞다' }, { jp: 'リーダーに ふさわしい', meaning: '리더에 적합하다' }],
      examples: [
        { jp: 'とくべつな ひの ディナーに ふさわしい すてきな おみせです。', romaji: 'tokubetsuna hi no dinaa ni fusawashii sutekina omise desu.', meaning: '특별한 날의 저녁 식사에 걸맞은 멋진 가게입니다.' },
        { jp: 'かれは チームの リーダーに ふさわしい じんぶつです。', romaji: 'kare wa chiimu no riidaa ni fusawashii jinbutsu desu.', meaning: '그는 팀 리더에 적합한 인물입니다.' },
        { jp: 'その ばしょに ふさわしい ふくそうで いきます。', romaji: 'sono basho ni fusawashii fukusou de ikimasu.', meaning: '그 장소에 어울리는 복장으로 갑니다.' }
      ]
    },
    {
      id: 'ia_282', category: 'i_adj', jp: 'あさましい', kanji: '浅ましい', romaji: 'asamashii', meaning: '비열하다 / 욕심이 추하다 / 한심하다', emoji: '😒',
      situation: ['일상대화'], level: 5,
      kanjiNote: '浅(얕을 천) — 욕심이나 이기심으로 품위가 떨어지는 행동에 사용',
      collocations: [{ jp: 'あさましい すがた', meaning: '추한 모습' }, { jp: 'あさましい よくぼう', meaning: '천박한 욕망' }],
      examples: [
        { jp: 'じぶんの りえきばかり かんがえるのは あさましい ことです。', romaji: 'jibun no rieki bakari kangaeru no wa asamashii koto desu.', meaning: '자신의 이익만 생각하는 것은 추한 일입니다.' },
        { jp: 'むりょうの ものに むらがる すがたは すこし あさましく みえます。', romaji: 'muryou no mono ni muragaru sugata wa sukoshi asamashiku miemasu.', meaning: '공짜 물건에 몰려드는 모습은 조금 볼썽사납게 보입니다.' },
        { jp: 'あさましい まねは したくないと おもいます。', romaji: 'asamashii mane wa shitakunai to omoimasu.', meaning: '비열한 짓은 하고 싶지 않다고 생각합니다.' }
      ]
    },
    {
      id: 'ia_283', category: 'i_adj', jp: 'あじけない', kanji: '味気ない', romaji: 'ajikenai', meaning: '무미건조하다 / 쓸쓸하다 / 재미없다', emoji: '📦',
      situation: ['식당·카페', '일상대화'], level: 5,
      kanjiNote: '味(맛 미) + 気(기운 기) — 정취나 온기가 없어 허전한 느낌',
      collocations: [{ jp: 'あじけない へや', meaning: '삭막한 방' }, { jp: 'あじけない しょくじ', meaning: '무미건조한 식사' }],
      examples: [
        { jp: 'ひとりで コンビニべんとうを たべるのは すこし あじけないです。', romaji: 'hitori de konbini bentou o taberu no wa sukoshi ajikenai desu.', meaning: '혼자 편의점 도시락을 먹는 것은 조금 쓸쓸합니다.' },
        { jp: 'かぐが なにも なくて あじけない へやです。', romaji: 'kagu ga nanimo nakute ajikenai heya desu.', meaning: '가구가 아무것도 없어서 삭막한 방입니다.' },
        { jp: 'メールだけの やりとりは あじけなく かんじます。', romaji: 'meeru dake no yaritori wa ajikenaku kanjimasu.', meaning: '이메일로만 주고받는 대화는 무미건조하게 느껴집니다.' }
      ]
    },
    {
      id: 'ia_284', category: 'i_adj', jp: 'いまいましい', kanji: '忌々しい', romaji: 'imaimashii', meaning: '괘씸하다 / 짜증 나다 / 재수 없다', emoji: '😤',
      situation: ['일상대화', '지하철에서'], level: 5,
      kanjiNote: '忌(꺼릴 기) — 일이 뜻대로 안 풀려 화가 치밀 때 사용',
      collocations: [{ jp: 'いまいましい できごと', meaning: '짜증 나는 사건' }, { jp: 'いまいましく おもう', meaning: '분하고 괘씸하게 여기다' }],
      examples: [
        { jp: 'めの まえで でんしゃの ドアが しまって いまいましいです。', romaji: 'me no mae de densha no doa ga shimatte imaimashii desu.', meaning: '눈앞에서 전철 문이 닫혀서 약이 오릅니다.' },
        { jp: 'たいせつな ときに かぜを ひく なんて いまいましいです。', romaji: 'taisetsuna toki ni kaze o hiku nante imaimashii desu.', meaning: '중요한 때에 감기에 걸리다니 정말 짜증 납니다.' },
        { jp: 'いまいましい きおくは はやく わすれたいです。', romaji: 'imaimashii kioku wa hayaku wasuretai desu.', meaning: '불쾌한 기억은 빨리 잊고 싶습니다.' }
      ]
    },
    {
      id: 'ia_285', category: 'i_adj', jp: 'ういういしい', kanji: '初々しい', romaji: 'uiuiishii', meaning: '풋풋하다 / 순수하다 / 앳되다', emoji: '🌷',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '初(처음 초) — 신입사원이나 신혼부부처럼 처음이라 풋풋하고 신선한 모습',
      collocations: [{ jp: 'ういういしい しんじん', meaning: '풋풋한 신입' }, { jp: 'ういういしい えがお', meaning: '순수한 미소' }],
      examples: [
        { jp: 'しんにゅうしゃいんの ういういしい すがたを みて げんきを もらいました。', romaji: 'shinnyuushain no uiuiishii sugata o mite genki o moraimashita.', meaning: '신입사원의 풋풋한 모습을 보고 기운을 얻었습니다.' },
        { jp: 'きんちょうしながら あいさつする ようすが ういういしいです。', romaji: 'kinchou shinagara aisatsu suru yousu ga uiuiishii desu.', meaning: '긴장하면서 인사하는 모습이 풋풋합니다.' },
        { jp: 'ういういしい きもちを いつまでも わすれないで ください。', romaji: 'uiuiishii kimochi o itsumademo wasurenaide kudasai.', meaning: '초심의 풋풋한 마음을 언제까지나 잊지 마세요.' }
      ]
    },
    {
      id: 'ia_286', category: 'i_adj', jp: 'うしろぐらい', kanji: '後ろ暗い', romaji: 'ushirogurai', meaning: '구린 데가 있다 / 떳떳하지 못하다', emoji: '🕶️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '後(뒤 후) + 暗(어두울 암) — 숨기는 부정이나 잘못이 있는 느낌',
      collocations: [{ jp: 'うしろぐらい ところ', meaning: '구린 구석' }, { jp: 'うしろぐらい ことは ない', meaning: '거리낄 것이 없다' }],
      examples: [
        { jp: 'うしろぐらい ことが あるから ひとまえに でられないのです。', romaji: 'ushirogurai koto ga aru kara hitomae ni derarenai no desu.', meaning: '구린 데가 있으니까 사람들 앞에 나서지 못하는 것입니다.' },
        { jp: 'なにも うしろぐらい ところは ありません。', romaji: 'nanimo ushirogurai tokoro wa arimasen.', meaning: '아무런 거리낄 구석이 없습니다.' },
        { jp: 'うしろぐらい きもちで いっぱいに なりました。', romaji: 'ushirogurai kimochi de ippai ni narimashita.', meaning: '떳떳하지 못한 마음으로 가득 찼습니다.' }
      ]
    },
    {
      id: 'ia_287', category: 'i_adj', jp: 'おこがましい', kanji: '烏滸がましい', romaji: 'okogamashii', meaning: '외람되다 / 주제넘다 / 건방지다', emoji: '🙇‍♂️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '격식 있는 자리에서 겸손하게 자기 의견을 말할 때 "おこがましいですが(외람되지만)"로 활용',
      collocations: [{ jp: 'おこがましい ようですが', meaning: '외람된 말씀 같습니다만' }, { jp: 'おこがましい かんがえ', meaning: '주제넘은 생각' }],
      examples: [
        { jp: 'おこがましい ようですが、ひとこと アドバイスさせて ください。', romaji: 'okogamashii you desu ga, hitokoto adobaisu sasete kudasai.', meaning: '외람된 말씀 같습니다만, 한마디 조언해 드리겠습니다.' },
        { jp: 'せんせいに おしえる なんて おこがましいです。', romaji: 'sensei ni oshieru nante okogamashii desu.', meaning: '선생님께 가르쳐 드리다니 주제넘습니다.' },
        { jp: 'おこがましくも だいひょうとして あいさつしました。', romaji: 'okogamashiku mo daihyou to shite aisatsu shimashita.', meaning: '외람되게도 대표로서 인사말을 했습니다.' }
      ]
    },
    {
      id: 'ia_288', category: 'i_adj', jp: 'おびただしい', kanji: '夥しい', romaji: 'obitadashii', meaning: '엄청나게 많다 / 어마어마하다', emoji: '🌊',
      situation: ['지하철에서', '공항', '일상대화'], level: 5,
      kanjiNote: '夥(많을 과) — 수량이 놀라울 정도로 대단히 많을 때 쓰는 문어적 표현',
      collocations: [{ jp: 'おびただしい かずの ひと', meaning: '어마어마한 수의 사람' }, { jp: 'おびただしい りょう', meaning: '엄청난 양' }],
      examples: [
        { jp: 'はなびたいかいの あとは おびただしい かずの ひとが えきに むかいます。', romaji: 'hanabitaikai no ato wa obitadashii kazu no hito ga eki ni mukaimasu.', meaning: '불꽃놀이 후에는 어마어마한 수의 인파가 역으로 향합니다.' },
        { jp: 'おびただしい りょうの しりょうを せいりしました。', romaji: 'obitadashii ryou no shiryou o seiri shimashita.', meaning: '엄청난 양의 자료를 정리했습니다.' },
        { jp: 'さくらの はなびらが おびただしく ちって います。', romaji: 'sakura no hanabira ga obitadashiku chitte imasu.', meaning: '벚꽃 잎이 무수히 흩날리고 있습니다.' }
      ]
    },
    {
      id: 'ia_289', category: 'i_adj', jp: 'かたじけない', kanji: '辱けない', romaji: 'katajikenai', meaning: '황송하다 / 너무 고맙다', emoji: '🙏',
      situation: ['일상대화', '이자카야'], level: 5,
      kanjiNote: '辱(욕될 욕) — 과분한 호의에 몸 둘 바를 모를 만큼 고마울 때 쓰는 표현',
      collocations: [{ jp: 'かたじけない おことば', meaning: '황송한 말씀' }, { jp: 'まことに かたじけない', meaning: '참으로 고맙기 그지없다' }],
      examples: [
        { jp: 'わざわざ おみおくり いただき かたじけないです。', romaji: 'wazawaza omiokuri itadaki katajikenai desu.', meaning: '일부러 배웅까지 해 주셔서 너무 고맙고 황송합니다.' },
        { jp: 'あたたかい ごしえん、まことに かたじけなく ぞんじます。', romaji: 'atatakai goshien, makoto ni katajikenaku zonjimasu.', meaning: '따뜻한 지원, 참으로 감사하게 생각합니다.' },
        { jp: 'そんな ふうに いって いただけると かたじけないです。', romaji: 'sonna fuu ni itte itadakeru to katajikenai desu.', meaning: '그렇게 말씀해 주시니 고마울 따름입니다.' }
      ]
    },
    {
      id: 'ia_290', category: 'i_adj', jp: 'きづかわしい', kanji: '気遣わしい', romaji: 'kizukawashii', meaning: '염려스럽다 / 걱정되다', emoji: '😟',
      situation: ['일상대화', '공항'], level: 5,
      kanjiNote: '気(기운 기) + 遣(보낼 견) — 상대의 건강이나 날씨 등이 걱정될 때 사용',
      collocations: [{ jp: 'てんこうが きづかわしい', meaning: '날씨가 염려스럽다' }, { jp: 'たいちょうが きづかわしい', meaning: '컨디션이 걱정된다' }],
      examples: [
        { jp: 'たいふうが ちかづいて いて あしたの てんこうが きづかわしいです。', romaji: 'taifuu ga chikazuite ite ashita no tenkou ga kizukawashii desu.', meaning: '태풍이 다가오고 있어서 내일 날씨가 염려스럽습니다.' },
        { jp: 'かぜを ひいた ともだちの ようすが きづかわしいです。', romaji: 'kaze o hiita tomodachi no yousu ga kizukawashii desu.', meaning: '감기에 걸린 친구의 상태가 걱정됩니다.' },
        { jp: 'きづかわしそうな かおで こちらを みて いました。', romaji: 'kizukawashisouna kao de kochira o mite imashita.', meaning: '걱정스러운 표정으로 이쪽을 보고 있었습니다.' }
      ]
    },
    {
      id: 'ia_291', category: 'i_adj', jp: 'くすぐったい', kanji: 'くすぐったい', romaji: 'kusuguttai', meaning: '간지럽다 / 쑥스럽다', emoji: '🤭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '몸이 간지러울 때뿐 아니라 칭찬을 받아 마음이 쑥스러울 때도 자주 사용',
      collocations: [{ jp: 'ほめられて くすぐったい', meaning: '칭찬받아서 쑥스럽다' }, { jp: 'あしの うらが くすぐったい', meaning: '발바닥이 간지럽다' }],
      examples: [
        { jp: 'そんなに ほめられると なんだか くすぐったいです。', romaji: 'sonna ni homerareru to nandaka kusuguttai desu.', meaning: '그렇게 칭찬받으면 왠지 쑥스럽습니다.' },
        { jp: 'ねこの ひげが ほっぺに あたって くすぐったいです。', romaji: 'neko no hige ga hoppe ni atatte kusuguttai desu.', meaning: '고양이 수염이 뺨에 닿아서 간지럽습니다.' },
        { jp: 'くすぐったい きもちで おれいを いいました。', romaji: 'kusuguttai kimochi de orei o iimashita.', meaning: '쑥스러운 마음으로 감사를 표했습니다.' }
      ]
    },
    {
      id: 'ia_292', category: 'i_adj', jp: 'こころもとない', kanji: '心許ない', romaji: 'kokoromotonai', meaning: '미덥지 못하다 / 불안하다 / 부족하다', emoji: '😰',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 5,
      kanjiNote: '心(마음 심) + 許(허락할 허) — 가진 돈·시간·실력이 충분치 않아 불안할 때 사용',
      collocations: [{ jp: 'げんきんが こころもとない', meaning: '현금이 얼마 없어 불안하다' }, { jp: 'じかんが こころもとない', meaning: '시간이 빠듯해 불안하다' }],
      examples: [
        { jp: 'さいふの なかの げんきんが ちょっと こころもとないです。', romaji: 'saifu no naka no genkin ga chotto kokoromotonai desu.', meaning: '지갑 속 현금이 좀 모자라서 불안합니다.' },
        { jp: 'ひとりで てつづきをするのは まだ こころもとないです。', romaji: 'hitori de tetsuzuki o suru no wa mada kokoromotonai desu.', meaning: '혼자서 절차를 밟는 것은 아직 불안합니다.' },
        { jp: 'じゅんびぶそくで こころもとない スタートでした。', romaji: 'junbibusoku de kokoromotonai sutaato deshita.', meaning: '준비 부족으로 불안한 출발이었습니다.' }
      ]
    },
    {
      id: 'ia_293', category: 'i_adj', jp: 'しのびない', kanji: '忍びない', romaji: 'shinobinai', meaning: '차마 ~할 수 없다 / 안타깝다', emoji: '😢',
      situation: ['일상대화'], level: 5,
      kanjiNote: '忍(참을 인) — "みるに しのびない(차마 눈 뜨고 볼 수 없다)" 형태로 자주 사용',
      collocations: [{ jp: 'みるに しのびない', meaning: '차마 볼 수 없다' }, { jp: 'わかれるに しのびない', meaning: '차마 헤어지기 아쉽다' }],
      examples: [
        { jp: 'ともだちが おちこんで いる すがたは みるに しのびないです。', romaji: 'tomodachi ga ochikonde iru sugata wa miru ni shinobinai desu.', meaning: '친구가 풀이 죽어 있는 모습은 차마 보기가 안타깝습니다.' },
        { jp: 'せっかく つくって くれた りょうりを のこすのは しのびないです。', romaji: 'sekkaku tsukutte kureta ryouri o nokosu no wa shinobinai desu.', meaning: '모처럼 만들어 준 요리를 남기는 것은 차마 못 할 일입니다.' },
        { jp: 'この まちを はなれるのは まことに しのびない おもいです。', romaji: 'kono machi o hanareru no wa makoto ni shinobinai omoi desu.', meaning: '이 도시를 떠나는 것은 참으로 발길이 떨어지지 않는 심정입니다.' }
      ]
    },
    {
      id: 'ia_294', category: 'i_adj', jp: 'しぶとい', kanji: '図太い', romaji: 'shibutoi', meaning: '끈질기다 / 완강하다 / 뚝심 있다', emoji: '🐢',
      situation: ['일상대화'], level: 5,
      kanjiNote: '図(그림 도) + 太(클 태) — 쉽게 포기하지 않고 끝까지 버티는 끈기',
      collocations: [{ jp: 'しぶとく いきのこる', meaning: '끈질기게 살아남다' }, { jp: 'しぶとい よごれ', meaning: '잘 안 지워지는 때' }],
      examples: [
        { jp: 'かれは どんな しっぱいにも まけない しぶとい ひとです。', romaji: 'kare wa donna shippai ni mo makenai shibutoi hito desu.', meaning: '그는 어떤 실패에도 굴하지 않는 뚝심 있는 사람입니다.' },
        { jp: 'しぶとい かぜが なかなか なおりません。', romaji: 'shibutoi kaze ga nakanaka naorimasen.', meaning: '독한(끈질긴) 감기가 좀처럼 낫지 않습니다.' },
        { jp: 'さいごまで しぶとく ねばって かちました。', romaji: 'saigo made shibutoku nebatte kachimashita.', meaning: '끝까지 끈질기게 버텨서 이겼습니다.' }
      ]
    },
    {
      id: 'ia_295', category: 'i_adj', jp: 'たわいない', kanji: '他愛ない', romaji: 'tawainai', meaning: '시시하다 / 별것 아니다 / 순진하다', emoji: '🎈',
      situation: ['이자카야', '일상대화'], level: 5,
      kanjiNote: '他(다를 타) + 愛(사랑 애) — 웃고 떠드는 소소한 농담·대화 묘사에 자주 사용',
      collocations: [{ jp: 'たわいない はなし', meaning: '시시콜콜한 이야기' }, { jp: 'たわいない じょうだん', meaning: '별것 아닌 농담' }],
      examples: [
        { jp: 'いざかやで たわいない はなしを しながら ゆっくり のみました。', romaji: 'izakaya de tawainai hanashi o shinagara yukkuri nomimashita.', meaning: '이자카야에서 시시콜콜한 이야기를 나누며 느긋하게 마셨습니다.' },
        { jp: 'たわいない ことで わらえる ともだちが いて しあわせです。', romaji: 'tawainai koto de waraeru tomodachi ga ite shiawase desu.', meaning: '별것 아닌 일로 함께 웃을 수 있는 친구가 있어서 행복합니다.' },
        { jp: 'たわいない ゆめを みて いました。', romaji: 'tawainai yume o mite imashita.', meaning: '엉뚱하고 소소한 꿈을 꾸고 있었습니다.' }
      ]
    },
    {
      id: 'ia_296', category: 'i_adj', jp: 'なまぬるい', kanji: '生温い', romaji: 'namanurui', meaning: '미지근하다 / 미온적이다 / 안이하다', emoji: '🌡️',
      situation: ['식당·카페', '일상대화'], level: 5,
      kanjiNote: '生(날 생) + 温(따뜻할 온) — 음료가 식어 미지근하거나 대책이 미온적일 때 사용',
      collocations: [{ jp: 'なまぬるい みず', meaning: '미지근한 물' }, { jp: 'なまぬるい たいおう', meaning: '미온적인 대응' }],
      examples: [
        { jp: 'こおりが とけて なまぬるい ジュースに なって しまいました。', romaji: 'koori ga tokete namanurui juusu ni natte shimaimashita.', meaning: '얼음이 녹아서 미지근한 주스가 되어 버렸습니다.' },
        { jp: 'なまぬるい かぜが ふいて いて あつくなりそうです。', romaji: 'namanurui kaze ga fuite ite atsuku narisou desu.', meaning: '미지근한 바람이 불고 있어서 더워질 것 같습니다.' },
        { jp: 'そんな なまぬるい どりょくでは ごうかく できません。', romaji: 'sonna namanurui doryoku de wa goukaku dekimasen.', meaning: '그런 안이한 노력으로는 합격할 수 없습니다.' }
      ]
    },
    {
      id: 'ia_297', category: 'i_adj', jp: 'はがゆい', kanji: '歯がゆい', romaji: 'hagayui', meaning: '답답하다 / 애타다 (이가 근질거릴 만큼)', emoji: '😣',
      situation: ['일상대화'], level: 5,
      kanjiNote: '歯(이 치) — 일이 마음대로 진전되지 않아 속이 타고 답답한 느낌',
      collocations: [{ jp: 'はがゆい おもい', meaning: '답답한 심정' }, { jp: 'じぶんが はがゆい', meaning: '내 자신이 답답하다' }],
      examples: [
        { jp: 'うまく せつめいできない じぶんが はがゆいです。', romaji: 'umaku setsumei dekinai jibun ga hagayui desu.', meaning: '잘 설명하지 못하는 제 자신이 답답합니다.' },
        { jp: 'あと ひとおしなのに なかなか きまらなくて はがゆいです。', romaji: 'ato hitooshi nanoni nakanaka kimaranakute hagayui desu.', meaning: '한 끗 차이인데 좀처럼 결정되지 않아서 애가 탑니다.' },
        { jp: 'はがゆい おもいを かかえながら けっかを まちます。', romaji: 'hagayui omoi o kakaenagara kekka o machimasu.', meaning: '답답한 마음을 안은 채 결과를 기다립니다.' }
      ]
    },
    {
      id: 'ia_298', category: 'i_adj', jp: 'まどろっこしい', kanji: 'まどろっこしい', romaji: 'madorokkoshii', meaning: '답답하고 느리다 / 뜸을 들이다', emoji: '🐢',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '진행 속도나 말투가 너무 느릿느릿해서 속이 터질 것 같을 때 사용',
      collocations: [{ jp: 'まどろっこしい せつめい', meaning: '뜸 들이는 답답한 설명' }, { jp: 'てつづきが まどろっこしい', meaning: '절차가 느리고 답답하다' }],
      examples: [
        { jp: 'まどろっこしい いいかたを しないで けつろんから いって ください。', romaji: 'madorokkoshii iikata o shinaide ketsuron kara itte kudasai.', meaning: '빙빙 돌려 말하지 말고 결론부터 말씀해 주세요.' },
        { jp: 'パソコンの うごきが まどろっこしくて いらいらします。', romaji: 'pasokon no ugoki ga madorokkoshikute iraira shimasu.', meaning: '컴퓨터 작동이 너무 느릿느릿해서 초조합니다.' },
        { jp: 'まどろっこしい てつづきを はぶいて スムーズに すすみます。', romaji: 'madorokkoshii tetsuzuki o habuite sumuuzu ni susumimasu.', meaning: '답답한 절차를 생략하고 매끄럽게 진행합니다.' }
      ]
    },
    {
      id: 'ia_299', category: 'i_adj', jp: 'むごい', kanji: '惨い', romaji: 'mugoi', meaning: '참혹하다 / 가혹하다 / 너무하다', emoji: '💔',
      situation: ['일상대화'], level: 5,
      kanjiNote: '惨(참혹할 참) — 상황이나 처사가 너무 가혹하고 잔인할 때 사용',
      collocations: [{ jp: 'むごい しうち', meaning: '가혹한 처사' }, { jp: 'むごい けっか', meaning: '참혹한 결과' }],
      examples: [
        { jp: 'せっかく がんばったのに その ひょうかは あまりにも むごいです。', romaji: 'sekkaku ganbatta noni sono hyouka wa amari ni mo mugoi desu.', meaning: '모처럼 열심히 했는데 그 평가는 너무나 가혹합니다.' },
        { jp: 'たいふうの あとの むごい こうけいに ことばを うしないました。', romaji: 'taifuu no ato no mugoi koukei ni kotoba o ushinaimashita.', meaning: '태풍 뒤의 참혹한 광경에 말을 잃었습니다.' },
        { jp: 'むごい ニュースを みて むねが いたみました。', romaji: 'mugoi nyuusu o mite mune ga itamimashita.', meaning: '안타깝고 참혹한 뉴스를 보고 가슴이 아팠습니다.' }
      ]
    },
    {
      id: 'ia_300', category: 'i_adj', jp: 'よそよそしい', kanji: '余所余所しい', romaji: 'yosoyososhii', meaning: '서먹서먹하다 / 남남 같다 / 냉랭하다', emoji: '🧊',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '余(남을 여) + 所(바 소) — 친한 사이인데도 마치 남처럼 거리를 두는 태도',
      collocations: [{ jp: 'よそよそしい たいど', meaning: '남남 같은 태도' }, { jp: 'よそよそしく なる', meaning: '서먹서먹해지다' }],
      examples: [
        { jp: 'ひさしぶりに あったら すこし よそよそしい ふんいきでした。', romaji: 'hisashiburi ni attara sukoshi yosoyososhii funiki deshita.', meaning: '오랜만에 만났더니 조금 서먹서먹한 분위기였습니다.' },
        { jp: 'そんなに よそよそしく しないで いつもの ように はなしましょう。', romaji: 'sonna ni yosoyososhiku shinaide itsumo no you ni hanashimashou.', meaning: '그렇게 남처럼 굴지 말고 평소처럼 이야기합시다.' },
        { jp: 'けいごばかり つかうと よそよそしく かんじられます。', romaji: 'keigo bakari tsukau to yosoyososhiku kanjiraremasu.', meaning: '경어만 쓰면 거리감이 느껴집니다.' }
      ]
    }
  ];

  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(PART_3);
})(window);
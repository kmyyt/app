// い형용사 DB Part 5 (401 ~ 500) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_5 = [
    // ==================== 1레벨 (401 ~ 420) ====================
    {
      id: 'ia_401', category: 'i_adj', jp: 'いれにくい', kanji: '入れにくい', romaji: 'irenikui', meaning: '넣기 불편하다 / 담기 어렵다', emoji: '🎒',
      situation: ['쇼핑·편의점', '공항'], level: 1,
      kanjiNote: '入(들 입) + 難(어려울 난)',
      collocations: [{ jp: 'くちが せまくて いれにくい', meaning: '입구가 좁아 넣기 어렵다' }, { jp: 'にもつが いれにくい', meaning: '짐을 넣기 불편하다' }],
      examples: [
        { jp: 'ポケットが ちいさくて スマホが いれにくいです。', romaji: 'poketto ga chiisakute sumaho ga irenikui desu.', meaning: '주머니가 작아서 스마트폰을 넣기 불편합니다.' },
        { jp: 'こぜにいれが せまくて おかねが いれにくいですね。', romaji: 'kozeniire ga semakute okane ga irenikui desu ne.', meaning: '동전 칸이 좁아서 돈을 넣기 불편하네요.' },
        { jp: 'スーツケースが いっぱいで おみやげが いれにくいです。', romaji: 'suutsukeesu ga ippai de omiyage ga irenikui desu.', meaning: '캐리어가 가득 차서 기념품을 넣기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_402', category: 'i_adj', jp: 'だしやすい', kanji: '出しやすい', romaji: 'dashiyasui', meaning: '꺼내기 편하다 / 내기 쉽다', emoji: '💳',
      situation: ['공항', '쇼핑·편의점', '지하철에서'], level: 1,
      kanjiNote: '出(날 출) + 易(쉬울 이)',
      collocations: [{ jp: 'パスポートが だしやすい', meaning: '여권을 꺼내기 편하다' }, { jp: 'こえが だしやすい', meaning: '목소리를 내기 편하다' }],
      examples: [
        { jp: 'まえの ポケットに いれると パスポートが だしやすいです。', romaji: 'mae no poketto ni ireru to pasupooto ga dashiyasui desu.', meaning: '앞주머니에 넣으면 여권을 꺼내기 편합니다.' },
        { jp: 'カードが すぐ だしやすい さいふを つかって います。', romaji: 'kaado ga sugu dashiyasui saifu o tsukatte imasu.', meaning: '카드를 바로 꺼내기 편한 지갑을 쓰고 있습니다.' },
        { jp: 'しつもんを だしやすい あかるい ふんいきです。', romaji: 'shitsumon o dashiyasui akarui funiki desu.', meaning: '질문을 꺼내기 편한 밝은 분위기입니다.' }
      ]
    },
    {
      id: 'ia_403', category: 'i_adj', jp: 'だしにくい', kanji: '出しにくい', romaji: 'dashinikui', meaning: '꺼내기 불편하다 / 내기 어렵다', emoji: '👝',
      situation: ['공항', '쇼핑·편의점'], level: 1,
      kanjiNote: '出(날 출) + 難(어려울 난)',
      collocations: [{ jp: 'かばんから だしにくい', meaning: '가방에서 꺼내기 어렵다' }, { jp: 'おとが だしにくい', meaning: '소리를 내기 어렵다' }],
      examples: [
        { jp: 'かばんの おくに いれると チケットが だしにくいです。', romaji: 'kaban no oku ni ireru to chiketto ga dashinikui desu.', meaning: '가방 깊숙이 넣으면 티켓을 꺼내기 불편합니다.' },
        { jp: 'のどが かわいて こえが だしにくいです。', romaji: 'nodo ga kawaite koe ga dashinikui desu.', meaning: '목이 말라서 목소리가 잘 안 나옵니다.' },
        { jp: 'ケチャップが かたくて だしにくいですね。', romaji: 'kechappu ga katakute dashinikui desu ne.', meaning: '케첩이 굳어서 짜내기 어렵네요.' }
      ]
    },
    {
      id: 'ia_404', category: 'i_adj', jp: 'かりにくい', kanji: '借りにくい', romaji: 'karinikui', meaning: '빌리기 어렵다 / 대여하기 불편하다', emoji: '🚲',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '借(빌릴 차) + 難(어려울 난)',
      collocations: [{ jp: 'てつづきが かりにくい', meaning: '절차가 까다로워 빌리기 어렵다' }, { jp: 'かりにくい ばしょ', meaning: '대여하기 불편한 장소' }],
      examples: [
        { jp: 'にほんで くるまを かりるのは ちょっと かりにくいです。', romaji: 'nihon de kuruma o kariru no wa chotto karinikui desu.', meaning: '일본에서 차를 빌리는 것은 조금 까다롭습니다.' },
        { jp: 'あめの ひは かさが かりにくくなります。', romaji: 'ame no hi wa kasa ga karinikuku narimasu.', meaning: '비 오는 날에는 우산을 대여하기 어려워집니다.' },
        { jp: 'がいこくじんには かりにくい サービスも あります。', romaji: 'gaikokujin ni wa karinikui saabisu mo arimasu.', meaning: '외국인에게는 빌리기 어려운 서비스도 있습니다.' }
      ]
    },
    {
      id: 'ia_405', category: 'i_adj', jp: 'かえしにくい', kanji: '返しにくい', romaji: 'kaeshinikui', meaning: '반납하기 불편하다 / 돌려주기 어렵다', emoji: '📦',
      situation: ['공항', '일상대화'], level: 1,
      kanjiNote: '返(돌아올 반) + 難(어려울 난)',
      collocations: [{ jp: 'ばしょが とおくて かえしにくい', meaning: '장소가 멀어서 반납하기 불편하다' }, { jp: 'かえしにくい じかん', meaning: '반납하기 애매한 시간' }],
      examples: [
        { jp: 'うけつけの じかんが みじかくて かえしにくいです。', romaji: 'uketsuke no jikan ga mijikakute kaeshinikui desu.', meaning: '접수 시간이 짧아서 반납하기 불편합니다.' },
        { jp: 'もとの ばしょまで いかないと かえしにくいですね。', romaji: 'moto no basho made ikanai to kaeshinikui desu ne.', meaning: '원래 장소까지 가지 않으면 반납하기 불편하네요.' },
        { jp: 'かりた おかねは まとめて かえしにくいです。', romaji: 'karita okane wa matomete kaeshinikui desu.', meaning: '빌린 돈은 한꺼번에 갚기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_406', category: 'i_adj', jp: 'なおしにくい', kanji: '直しにくい', romaji: 'naoshinikui', meaning: '고치기 어렵다 / 수정하기 힘들다', emoji: '🖊️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '直(고칠 치) + 難(어려울 난)',
      collocations: [{ jp: 'ボールペンは なおしにくい', meaning: '볼펜은 수정하기 어렵다' }, { jp: 'くせは なおしにくい', meaning: '습관은 고치기 어렵다' }],
      examples: [
        { jp: 'ボールペンで かくと まちがえた ときに なおしにくいです。', romaji: 'boorupen de kaku to machigaeta toki ni naoshinikui desu.', meaning: '볼펜으로 쓰면 틀렸을 때 고치기 어렵습니다.' },
        { jp: 'いちど ついた くせは なかなか なおしにくいです。', romaji: 'ichido tsuita kuse wa nakanaka naoshinikui desu.', meaning: '한 번 든 습관은 좀처럼 고치기 어렵습니다.' },
        { jp: 'いんさつした あとは もじが なおしにくいですね。', romaji: 'insatsu shita ato wa moji ga naoshinikui desu ne.', meaning: '인쇄한 뒤에는 글자를 수정하기 어렵네요.' }
      ]
    },
    {
      id: 'ia_407', category: 'i_adj', jp: 'あらいにくい', kanji: '洗いにくい', romaji: 'arainikui', meaning: '씻기 불편하다 / 세척하기 어렵다', emoji: '🧽',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '洗(씻을 세) + 難(어려울 난)',
      collocations: [{ jp: 'そこが ふかくて あらいにくい', meaning: '바닥이 깊어 씻기 어렵다' }, { jp: 'あらいにくい かたち', meaning: '닦기 불편한 모양' }],
      examples: [
        { jp: 'くちが ほそい ボトルは なかが あらいにくいです。', romaji: 'kuchi ga hosoi botoru wa naka ga arainikui desu.', meaning: '입구가 좁은 물병은 안쪽을 씻기 불편합니다.' },
        { jp: 'あぶらよごれは みずだけでは あらいにくいです。', romaji: 'aburayogore wa mizu dake de wa arainikui desu.', meaning: '기름때는 물만으로는 닦기 어렵습니다.' },
        { jp: 'パーツが こまかくて あらいにくいですね。', romaji: 'paatsu ga komakakute arainikui desu ne.', meaning: '부품이 자잘해서 세척하기 불편하네요.' }
      ]
    },
    {
      id: 'ia_408', category: 'i_adj', jp: 'きりにくい', kanji: '切りにくい', romaji: 'kirinikui', meaning: '자르기 어렵다 / 잘 안 썰리다', emoji: '🔪',
      situation: ['식당·카페', '일상대화'], level: 1,
      kanjiNote: '切(끊을 절) + 難(어려울 난)',
      collocations: [{ jp: 'かたくて きりにくい', meaning: '딱딱해서 썰기 어렵다' }, { jp: 'きりにくい ほうちょう', meaning: '잘 안 드는 식칼' }],
      examples: [
        { jp: 'おにくが すこし かたくて ナイフで きりにくいです。', romaji: 'oniku ga sukoshi katakute naifu de kirinikui desu.', meaning: '고기가 조금 질겨서 나이프로 썰기 어렵습니다.' },
        { jp: 'この ハサミは ふるくて かみが きりにくいです。', romaji: 'kono hasami wa furukute kami ga kirinikui desu.', meaning: '이 가위는 오래되어서 종이가 잘 안 잘립니다.' },
        { jp: 'あつすぎる ぬのは ひとりで きりにくいですね。', romaji: 'atsusugiru nuno wa hitori de kirinikui desu ne.', meaning: '너무 두꺼운 천은 혼자 자르기 어렵네요.' }
      ]
    },
    {
      id: 'ia_409', category: 'i_adj', jp: 'つくりにくい', kanji: '作りにくい', romaji: 'tsukurinikui', meaning: '만들기 어렵다', emoji: '🍳',
      situation: ['일상대화'], level: 1,
      kanjiNote: '作(지을 작) + 難(어려울 난)',
      collocations: [{ jp: 'じかんが かかって つくりにくい', meaning: '시간이 걸려 만들기 어렵다' }, { jp: 'つくりにくい りょうり', meaning: '만들기 까다로운 요리' }],
      examples: [
        { jp: 'ざいりょうが そろわないと いえでは つくりにくいです。', romaji: 'zairyou ga sorowanai to ie de wa tsukurinikui desu.', meaning: '재료가 다 갖춰지지 않으면 집에서는 만들기 어렵습니다.' },
        { jp: 'キッチンが せまくて りょうりが つくりにくいです。', romaji: 'kicchin ga semakute ryouri ga tsukurinikui desu.', meaning: '주방이 좁아서 요리하기 불편합니다.' },
        { jp: 'てじゅんが おおくて ちょっと つくりにくいですね。', romaji: 'tejun ga ookute chotto tsukurinikui desu ne.', meaning: '과정이 많아서 조금 만들기 어렵네요.' }
      ]
    },
    {
      id: 'ia_410', category: 'i_adj', jp: 'かたづけにくい', kanji: '片付けにくい', romaji: 'katazukenikui', meaning: '정리하기 어렵다 / 치우기 불편하다', emoji: '📦',
      situation: ['일상대화'], level: 1,
      kanjiNote: '片(조각 편) + 付(붙을 부) + 難(어려울 난)',
      collocations: [{ jp: 'ものが おおくて かたづけにくい', meaning: '물건이 많아 정리하기 어렵다' }, { jp: 'かたづけにくい かたち', meaning: '수납하기 불편한 모양' }],
      examples: [
        { jp: 'かたちが バラバラで はこに かたづけにくいです。', romaji: 'katachi ga barabara de hako ni katazukenikui desu.', meaning: '모양이 제각각이라 상자에 정리해 넣기 어렵습니다.' },
        { jp: 'おくばしょが なくて かたづけにくいですね。', romaji: 'okubasho ga nakute katazukenikui desu ne.', meaning: '둘 곳이 없어서 치우기 불편하네요.' },
        { jp: 'こまかい ものが おおくて かたづけにくいです。', romaji: 'komakai mono ga ookute katazukenikui desu.', meaning: '자잘한 물건이 많아서 정리하기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_411', category: 'i_adj', jp: 'みつけにくい', kanji: '見つけにくい', romaji: 'mitsukenikui', meaning: '찾아내기 어렵다 / 눈에 잘 안 띄다', emoji: '🔍',
      situation: ['공항', '지하철에서', '쇼핑·편의점'], level: 1,
      kanjiNote: '見(볼 견) + 付(붙을 부) + 難(어려울 난)',
      collocations: [{ jp: 'ちいさくて みつけにくい', meaning: '작아서 찾기 어렵다' }, { jp: 'みつけにくい いりぐち', meaning: '눈에 잘 안 띄는 입구' }],
      examples: [
        { jp: 'くろい スーツケースは どれも おなじで みつけにくいです。', romaji: 'kuroi suutsukeesu wa dore mo onaji de mitsukenikui desu.', meaning: '검은색 캐리어는 다 똑같아서 찾기 어렵습니다.' },
        { jp: 'ちいさい かんばんなので とおりからは みつけにくいです。', romaji: 'chiisai kanban nanode toori kara wa mitsukenikui desu.', meaning: '작은 간판이라서 큰길에서는 눈에 잘 안 띕니다.' },
        { jp: 'ひとが おおくて ともだちが みつけにくかったです。', romaji: 'hito ga ookute tomodachi ga mitsukenikukatta desu.', meaning: '사람이 많아서 친구를 찾기 어려웠습니다.' }
      ]
    },
    {
      id: 'ia_412', category: 'i_adj', jp: 'けしやすい', kanji: '消しやすい', romaji: 'keshiyasui', meaning: '지우기 쉽다 / 끄기 쉽다', emoji: '🧼',
      situation: ['일상대화'], level: 1,
      kanjiNote: '消(사라질 소) + 易(쉬울 이)',
      collocations: [{ jp: 'けしゴムで けしやすい', meaning: '지우개로 지우기 쉽다' }, { jp: 'よごれが けしやすい', meaning: '얼룩을 지우기 쉽다' }],
      examples: [
        { jp: 'この けしゴムは かるい ちからで けしやすいです。', romaji: 'kono keshigomu wa karui chikara de keshiyasui desu.', meaning: '이 지우개는 가벼운 힘으로도 잘 지워집니다.' },
        { jp: 'フリクションペンは まちがえても けしやすいです。', romaji: 'furikushonpen wa machigaete mo keshiyasui desu.', meaning: '지워지는 볼펜은 틀려도 지우기 쉽습니다.' },
        { jp: 'スイッチが ひとつで でんきを けしやすいです。', romaji: 'suicchi ga hitotsu de denki o keshiyasui desu.', meaning: '스위치가 하나라서 불을 끄기 편합니다.' }
      ]
    },
    {
      id: 'ia_413', category: 'i_adj', jp: 'けしにくい', kanji: '消しにくい', romaji: 'keshinikui', meaning: '지우기 어렵다 / 끄기 불편하다', emoji: '🖍️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '消(사라질 소) + 難(어려울 난)',
      collocations: [{ jp: 'あとが のこって けしにくい', meaning: '자국이 남아 지우기 어렵다' }, { jp: 'においが けしにくい', meaning: '냄새를 없애기 어렵다' }],
      examples: [
        { jp: 'ゆせいペンは かいて しまうと けしにくいです。', romaji: 'yuseipen wa kaite shimau to keshinikui desu.', meaning: '유성펜은 한 번 쓰면 지우기 어렵습니다.' },
        { jp: 'タバコの においは ふくに つくと けしにくいです。', romaji: 'tabako no nioi wa fuku ni tsuku to keshinikui desu.', meaning: '담배 냄새는 옷에 배면 없애기 어렵습니다.' },
        { jp: 'こくばんの じが かたくて けしにくいですね。', romaji: 'kokuban no ji ga katakute keshinikui desu ne.', meaning: '칠판 글씨가 굳어서 잘 안 지워지네요.' }
      ]
    },
    {
      id: 'ia_414', category: 'i_adj', jp: 'おしやすい', kanji: '押しやすい', romaji: 'oshiyasui', meaning: '누르기 편하다 / 밀기 쉽다', emoji: '🔘',
      situation: ['지하철에서', '식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '押(누를 압) + 易(쉬울 이)',
      collocations: [{ jp: 'おしやすい ボタン', meaning: '누르기 편한 버튼' }, { jp: 'おしやすい カート', meaning: '밀기 편한 카트' }],
      examples: [
        { jp: 'ボタンが おおきくて とても おしやすい けんばいきです。', romaji: 'botan ga ookikute totemo oshiyasui kenbaiki desu.', meaning: '버튼이 커서 매우 누르기 편한 발매기입니다.' },
        { jp: 'この スーツケースは タイヤが なめらかで おしやすいです。', romaji: 'kono suutsukeesu wa taiya ga nameraka de oshiyasui desu.', meaning: '이 캐리어는 바퀴가 부드러워서 밀기 편합니다.' },
        { jp: 'てが とどく ところに あって おしやすい スイッチです。', romaji: 'te ga todoku tokoro ni atte oshiyasui suicchi desu.', meaning: '손이 닿는 곳에 있어서 누르기 편한 스위치입니다.' }
      ]
    },
    {
      id: 'ia_415', category: 'i_adj', jp: 'おしにくい', kanji: '押しにくい', romaji: 'oshinikui', meaning: '누르기 불편하다 / 밀기 어렵다', emoji: '🛒',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '押(누를 압) + 難(어려울 난)',
      collocations: [{ jp: 'ちいさくて おしにくい', meaning: '작아서 누르기 불편하다' }, { jp: 'おもくて おしにくい', meaning: '무거워서 밀기 어렵다' }],
      examples: [
        { jp: 'がめんの ボタンが ちいさくて ちょっと おしにくいです。', romaji: 'gamen no botan ga chiisakute chotto oshinikui desu.', meaning: '화면 버튼이 작아서 조금 누르기 불편합니다.' },
        { jp: 'さかみちでは ベビーカーが おしにくいですね。', romaji: 'sakamichi de wa bebiikaa ga oshinikui desu ne.', meaning: '언덕길에서는 유모차를 밀기 어렵네요.' },
        { jp: 'かたくて ちからを いれないと おしにくい ボタンです。', romaji: 'katakute chikara o irenai to oshinikui botan desu.', meaning: '뻑뻑해서 힘을 주지 않으면 누르기 힘든 버튼입니다.' }
      ]
    },
    {
      id: 'ia_416', category: 'i_adj', jp: 'ひきやすい', kanji: '引きやすい', romaji: 'hikiyasui', meaning: '끌기 편하다 / 당기기 쉽다', emoji: '🧳',
      situation: ['공항', '지하철에서'], level: 1,
      kanjiNote: '引(끌 인) + 易(쉬울 이)',
      collocations: [{ jp: 'ひきやすい スーツケース', meaning: '끌기 편한 캐리어' }, { jp: 'せんが ひきやすい', meaning: '선을 긋기 쉽다' }],
      examples: [
        { jp: 'もちての ながさを かえられて ひきやすい キャリーケースです。', romaji: 'mochite no nagasa o kaerarete hikiyasui kyariikeesu desu.', meaning: '손잡이 길이를 조절할 수 있어서 끌기 편한 캐리어입니다.' },
        { jp: 'じょうぎを つかうと まっすぐ せんが ひきやすいです。', romaji: 'jougi o tsukau to massugu sen ga hikiyasui desu.', meaning: '자를 사용하면 똑바로 선을 긋기 쉽습니다.' },
        { jp: 'かるくて どこでも ひきやすい バッグです。', romaji: 'karukute doko demo hikiyasui baggu desu.', meaning: '가벼워서 어디서든 끌고 다니기 편한 가방입니다.' }
      ]
    },
    {
      id: 'ia_417', category: 'i_adj', jp: 'ひきにくい', kanji: '引きにくい', romaji: 'hikinikui', meaning: '끌기 불편하다 / 당기기 어렵다', emoji: '🚧',
      situation: ['공항', '일상대화'], level: 1,
      kanjiNote: '引(끌 인) + 難(어려울 난)',
      collocations: [{ jp: 'じゃりみちは ひきにくい', meaning: '자갈길은 끌기 어렵다' }, { jp: 'おもくて ひきにくい', meaning: '무거워서 당기기 어렵다' }],
      examples: [
        { jp: 'いしだたみの みちは スーツケースが とても ひきにくいです。', romaji: 'ishidatami no michi wa suutsukeesu ga totemo hikinikui desu.', meaning: '돌바닥 길은 캐리어를 끌기가 매우 불편합니다.' },
        { jp: 'この ひきだしは すこし ひきにくいですね。', romaji: 'kono hikidashi wa sukoshi hikinikui desu ne.', meaning: '이 서랍은 조금 당기기 뻑뻑하네요.' },
        { jp: 'ひとが おおい ところでは にもつが ひきにくいです。', romaji: 'hito ga ooi tokoro de wa nimotsu ga hikinikui desu.', meaning: '사람이 많은 곳에서는 짐을 끌고 가기 불편합니다.' }
      ]
    },
    {
      id: 'ia_418', category: 'i_adj', jp: 'しめやすい', kanji: '閉めやすい', romaji: 'shimeyasui', meaning: '닫기 쉽다 / 잠그기 편하다', emoji: '🚪',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '閉(닫을 폐) + 易(쉬울 이)',
      collocations: [{ jp: 'チャックが しめやすい', meaning: '지퍼가 잘 닫힌다' }, { jp: 'しめやすい ふた', meaning: '닫기 편한 뚜껑' }],
      examples: [
        { jp: 'ジッパーが なめらかで しめやすい かばんです。', romaji: 'jippaa ga nameraka de shimeyasui kaban desu.', meaning: '지퍼가 부드러워서 닫기 편한 가방입니다.' },
        { jp: 'カチッと おとが して しめやすい ようきです。', romaji: 'kachitto oto ga shite shimeyasui youki desu.', meaning: '딸깍 소리가 나서 닫기 편한 용기입니다.' },
        { jp: 'かるい ちからで しめやすい ドアです。', romaji: 'karui chikara de shimeyasui doa desu.', meaning: '가벼운 힘으로 닫기 편한 문입니다.' }
      ]
    },
    {
      id: 'ia_419', category: 'i_adj', jp: 'しめにくい', kanji: '閉めにくい', romaji: 'shimenikui', meaning: '닫기 어렵다 / 잘 안 잠기다', emoji: '🔒',
      situation: ['공항', '일상대화'], level: 1,
      kanjiNote: '閉(닫을 폐) + 難(어려울 난)',
      collocations: [{ jp: 'かぎが しめにくい', meaning: '열쇠가 잘 안 잠긴다' }, { jp: 'ふくらんで しめにくい', meaning: '부풀어서 닫기 어렵다' }],
      examples: [
        { jp: 'にもつを つめすぎて スーツケースが しめにくいです。', romaji: 'nimotsu o tsumesugite suutsukeesu ga shimenikui desu.', meaning: '짐을 너무 꽉 채워서 캐리어가 잘 안 닫힙니다.' },
        { jp: 'この まどは すこし かたくて しめにくいですね。', romaji: 'kono mado wa sukoshi katakute shimenikui desu ne.', meaning: '이 창문은 조금 뻑뻑해서 닫기 어렵네요.' },
        { jp: 'ふたが まがって いて しめにくいです。', romaji: 'futa ga magatte ite shimenikui desu.', meaning: '뚜껑이 휘어 있어서 닫기 불편합니다.' }
      ]
    },
    {
      id: 'ia_420', category: 'i_adj', jp: 'とめやすい', kanji: '止めやすい', romaji: 'tomeyasui', meaning: '세우기 편하다 / 멈추기 쉽다', emoji: '🅿️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '止(그칠 지) + 易(쉬울 이)',
      collocations: [{ jp: 'くるまを とめやすい', meaning: '주차하기 편하다' }, { jp: 'とめやすい ばしょ', meaning: '세우기 좋은 장소' }],
      examples: [
        { jp: 'ちゅうしゃじょうが ひろくて くるまを とめやすいです。', romaji: 'chuushajou ga hirokute kuruma o tomeyasui desu.', meaning: '주차장이 넓어서 차를 세우기 편합니다.' },
        { jp: 'スタンドが しっかり していて じてんしゃを とめやすいです。', romaji: 'sutando ga shikkari shite ite jitensha o tomeyasui desu.', meaning: '받침대가 튼튼해서 자전거를 세우기 편합니다.' },
        { jp: 'ボタンで すぐ とめやすい タイマーです。', romaji: 'botan de sugu tomeyasui taimaa desu.', meaning: '버튼으로 바로 멈추기 편한 타이머입니다.' }
      ]
    },

    // ==================== 2레벨 (421 ~ 440) ====================
    {
      id: 'ia_421', category: 'i_adj', jp: 'とめにくい', kanji: '止めにくい', romaji: 'tomenikui', meaning: '세우기 어렵다 / 멈추기 힘들다', emoji: '🚫',
      situation: ['일상대화'], level: 2,
      kanjiNote: '止(그칠 지) + 難(어려울 난)',
      collocations: [{ jp: 'くるまが とめにくい', meaning: '주차하기 어렵다' }, { jp: 'みずが とめにくい', meaning: '물을 잠그기 어렵다' }],
      examples: [
        { jp: 'えきの ちかくは みちが せまくて くるまを とめにくいです。', romaji: 'eki no chikaku wa michi ga semakute kuruma o tomenikui desu.', meaning: '역 근처는 길이 좁아서 차를 세우기 어렵습니다.' },
        { jp: 'さかみちでは じてんしゃが とめにくいですね。', romaji: 'sakamichi de wa jitensha ga tomenikui desu ne.', meaning: '언덕길에서는 자전거를 세우기 어렵네요.' },
        { jp: 'わらうと なかなか わらいが とめにくいです。', romaji: 'warau to nakanaka warai ga tomenikui desu.', meaning: '한번 웃기 시작하면 좀처럼 웃음을 멈추기 어렵습니다.' }
      ]
    },
    {
      id: 'ia_422', category: 'i_adj', jp: 'まわりやすい', kanji: '回りやすい', romaji: 'mawariyasui', meaning: '돌아보기 편하다 / 회전하기 쉽다', emoji: '🎡',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '回(돌 회) + 易(쉬울 이)',
      collocations: [{ jp: 'かんこうちを まわりやすい', meaning: '관광지를 둘러보기 편하다' }, { jp: 'まわりやすい ルート', meaning: '돌아보기 좋은 코스' }],
      examples: [
        { jp: 'いちにちじょうしゃけんが あると しないを まわりやすいです。', romaji: 'ichinichi joushaken ga aru to shinai o mawariyasui desu.', meaning: '일일 승차권이 있으면 시내를 둘러보기 편합니다.' },
        { jp: 'バスで まわりやすい かんこうルートを えらびました。', romaji: 'basu de mawariyasui kankou ruuto o erabimashita.', meaning: '버스로 둘러보기 편한 관광 코스를 골랐습니다.' },
        { jp: 'タイヤが よく まわりやすい スーツケースです。', romaji: 'taiya ga yoku mawariyasui suutsukeesu desu.', meaning: '바퀴가 부드럽게 잘 구르는 캐리어입니다.' }
      ]
    },
    {
      id: 'ia_423', category: 'i_adj', jp: 'まわりにくい', kanji: '回りにくい', romaji: 'mawarinikui', meaning: '돌아보기 불편하다 / 잘 안 돌아가다', emoji: '🧭',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '回(돌 회) + 難(어려울 난)',
      collocations: [{ jp: 'こうつうが ふべんで まわりにくい', meaning: '교통이 불편해 둘러보기 어렵다' }, { jp: 'まわりにくい かぎ', meaning: '잘 안 돌아가는 열쇠' }],
      examples: [
        { jp: 'ばしょが はなれて いて いちにちでは まわりにくいです。', romaji: 'basho ga hanarete ite ichinichi de wa mawarinikui desu.', meaning: '장소가 떨어져 있어서 하루에는 다 둘러보기 어렵습니다.' },
        { jp: 'この かぎは ふるくて すこし まわりにくいです。', romaji: 'kono kagi wa furukute sukoshi mawarinikui desu.', meaning: '이 열쇠는 오래되어서 조금 잘 안 돌아갑니다.' },
        { jp: 'にもつが おおいと おみせの なかを まわりにくいですね。', romaji: 'nimotsu ga ooi to omise no naka o mawarinikui desu ne.', meaning: '짐이 많으면 가게 안을 둘러보기 불편하네요.' }
      ]
    },
    {
      id: 'ia_424', category: 'i_adj', jp: 'ながれやすい', kanji: '流れやすい', romaji: 'nagareyasui', meaning: '잘 흐르다 / 씻겨 내려가기 쉽다', emoji: '🌊',
      situation: ['일상대화'], level: 2,
      kanjiNote: '流(흐를 류) + 易(쉬울 이)',
      collocations: [{ jp: 'みずが ながれやすい', meaning: '물이 잘 빠지다(흐르다)' }, { jp: 'あせで ながれやすい', meaning: '땀에 지워지기 쉽다' }],
      examples: [
        { jp: 'あせを かくと ひやけどめが ながれやすいです。', romaji: 'ase o kaku to hiyakedome ga nagareyasui desu.', meaning: '땀을 흘리면 자외선 차단제가 지워지기 쉽습니다.' },
        { jp: 'みずで ながれやすい タイプの ペンです。', romaji: 'mizu de nagareyasui taipu no pen desu.', meaning: '물에 쉽게 씻겨 나가는 타입의 펜입니다.' },
        { jp: 'はいすいが よくて みずが ながれやすいです。', romaji: 'haisui ga yokute mizu ga nagareyasui desu.', meaning: '배수가 잘되어서 물이 시원하게 내려갑니다.' }
      ]
    },
    {
      id: 'ia_425', category: 'i_adj', jp: 'ながれにくい', kanji: '流れにくい', romaji: 'nagarenikui', meaning: '잘 흐르지 않다 / 잘 안 지워지다', emoji: '💧',
      situation: ['일상대화', '쇼핑·편의점'], level: 2,
      kanjiNote: '流(흐를 류) + 難(어려울 난)',
      collocations: [{ jp: 'あせに ながれにくい', meaning: '땀에 잘 지워지지 않다' }, { jp: 'みずが ながれにくい', meaning: '배수가 잘 안 되다' }],
      examples: [
        { jp: 'ウォータープルーフなので あせでも ながれにくいです。', romaji: 'wootaapuruufu nanode ase demo nagarenikui desu.', meaning: '워터프루프라서 땀에도 잘 지워지지 않습니다.' },
        { jp: 'はっぱが つまって みずが ながれにくくなって います。', romaji: 'happa ga tsumatte mizu ga nagarenikuku natte imasu.', meaning: '나뭇잎이 막혀서 물이 잘 내려가지 않고 있습니다.' },
        { jp: 'なつでも ながれにくい ファンデーションを さがしています。', romaji: 'natsu demo nagarenikui fandeeshon o sagashite imasu.', meaning: '여름에도 잘 무너지지 않는 파운데이션을 찾고 있습니다.' }
      ]
    },
    {
      id: 'ia_426', category: 'i_adj', jp: 'もえやすい', kanji: '燃えやすい', romaji: 'moeyasui', meaning: '잘 타다 / 가연성이다', emoji: '🔥',
      situation: ['일상대화'], level: 2,
      kanjiNote: '燃(탈 연) + 易(쉬울 이) — 쓰레기 분리배출 표기(燃えるゴミ) 관련어',
      collocations: [{ jp: 'もえやすい ざいりょう', meaning: '불이 붙기 쉬운 재료' }, { jp: 'かんそうして もえやすい', meaning: '건조해서 불이 나기 쉽다' }],
      examples: [
        { jp: 'かみは ひに ちかづけると とても もえやすいです。', romaji: 'kami wa hi ni chikazukeru to totemo moeyasui desu.', meaning: '종이는 불에 가까이 대면 매우 잘 탑니다.' },
        { jp: 'ふゆは くうきが かんそうして もえやすいので ひの ように します。', romaji: 'fuyu wa kuuki ga kansou shite moeyasui node hi no youjin shimasu.', meaning: '겨울에는 공기가 건조해 불이 붙기 쉬우니 불조심합니다.' },
        { jp: 'もえやすい ものは ストーブから はなして おきます。', romaji: 'moeyasui mono wa sutoobu kara hanashite okimasu.', meaning: '타기 쉬운 물건은 난로에서 떨어뜨려 둡니다.' }
      ]
    },
    {
      id: 'ia_427', category: 'i_adj', jp: 'もえにくい', kanji: '燃えにくい', romaji: 'moenikui', meaning: '잘 타지 않다 / 방염이다', emoji: '🧯',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '燃(탈 연) + 難(어려울 난)',
      collocations: [{ jp: 'もえにくい そざい', meaning: '불에 잘 타지 않는 소재' }, { jp: 'もえにくい カーテン', meaning: '방염 커튼' }],
      examples: [
        { jp: 'ホテルの カーテンは もえにくい そざいを つかって います。', romaji: 'hoteru no kaaten wa moenikui sozai o tsukatte imasu.', meaning: '호텔 커튼은 불에 잘 타지 않는 소재를 사용하고 있습니다.' },
        { jp: 'しめった まきは けむりが でて もえにくいです。', romaji: 'shimetta maki wa kemuri ga dete moenikui desu.', meaning: '젖은 장작은 연기만 나고 불이 잘 안 붙습니다.' },
        { jp: 'あんぜんのために もえにくい ぬのを えらびました。', romaji: 'anzen no tame ni moenikui nuno o erabimashita.', meaning: '안전을 위해 방염 천을 골랐습니다.' }
      ]
    },
    {
      id: 'ia_428', category: 'i_adj', jp: 'くさりやすい', kanji: '腐りやすい', romaji: 'kusariyasui', meaning: '상하기 쉽다 / 부패하기 쉽다', emoji: '🥛',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '腐(썩을 부) + 易(쉬울 이)',
      collocations: [{ jp: 'なつは くさりやすい', meaning: '여름에는 상하기 쉽다' }, { jp: 'くさりやすい たべもの', meaning: '상하기 쉬운 음식' }],
      examples: [
        { jp: 'なつは たべものが くさりやすいので れいぞうこに いれます。', romaji: 'natsu wa tabemono ga kusariyasui node reizouko ni iremasu.', meaning: '여름에는 음식이 상하기 쉬우니 냉장고에 넣습니다.' },
        { jp: 'なまものは くさりやすいので はやめに めしあがって ください。', romaji: 'namamono wa kusariyasui node hayame ni meshiagatte kudasai.', meaning: '날음식은 상하기 쉬우니 일찍 드세요.' },
        { jp: 'おべんとうが くさりやすい きせつに なりました。', romaji: 'obentou ga kusariyasui kisetsu ni narimashita.', meaning: '도시락이 상하기 쉬운 계절이 되었습니다.' }
      ]
    },
    {
      id: 'ia_429', category: 'i_adj', jp: 'くさりにくい', kanji: '腐りにくい', romaji: 'kusarinikui', meaning: '잘 상하지 않다 / 오래 보관할 수 있다', emoji: '🥫',
      situation: ['쇼핑·편의점', '공항'], level: 2,
      kanjiNote: '腐(썩을 부) + 難(어려울 난)',
      collocations: [{ jp: 'くさりにくい おみやげ', meaning: '상할 염려 없는 기념품' }, { jp: 'ひもちして くさりにくい', meaning: '유통기한이 길고 잘 상하지 않다' }],
      examples: [
        { jp: 'やきがしは くさりにくいので かいがいへの おみやげに ぴったりです。', romaji: 'yakigashi wa kusarinikui node kaigai e no omiyage ni pittari desu.', meaning: '구운 과자는 잘 상하지 않아서 해외 선물로 딱 좋습니다.' },
        { jp: 'かんづめは くさりにくくて ひじょうしょくに なります。', romaji: 'kanzume wa kusarinikukute hijoushoku ni narimasu.', meaning: '통조림은 상하지 않아서 비상식이 됩니다.' },
        { jp: 'くさりにくい ように しおづけに します。', romaji: 'kusarinikui you ni shiozuke ni shimasu.', meaning: '상하지 않도록 소금에 절입니다.' }
      ]
    },
    {
      id: 'ia_430', category: 'i_adj', jp: 'やぶれやすい', kanji: '破れやすい', romaji: 'yabureyasui', meaning: '찢어지기 쉽다', emoji: '🛍️',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '破(깨뜨릴 파/찢어질 파) + 易(쉬울 이)',
      collocations: [{ jp: 'ふくろが やぶれやすい', meaning: '봉투가 찢어지기 쉽다' }, { jp: 'うすくて やぶれやすい', meaning: '얇아서 찢어지기 쉽다' }],
      examples: [
        { jp: 'かみの ふくろは あめに ぬれると とても やぶれやすいです。', romaji: 'kami no fukuro wa ame ni nureru to totemo yabureyasui desu.', meaning: '종이봉투는 비에 젖으면 매우 찢어지기 쉽습니다.' },
        { jp: 'おもい ものを いれると ふくろが やぶれやすいので にじゅうにします。', romaji: 'omoi mono o ireru to fukuro ga yabureyasui node nijuu ni shimasu.', meaning: '무거운 것을 넣으면 봉투가 찢어지기 쉬우니 이중으로 겹칩니다.' },
        { jp: 'わしは うすく みえますが いがいと やぶれにくいです。', romaji: 'washi wa usuku miemasu ga igai to yaburenikui desu.', meaning: '일본 전통 종이는 얇아 보이지만 의외로 잘 안 찢어집니다.' }
      ]
    },
    {
      id: 'ia_431', category: 'i_adj', jp: 'やぶれにくい', kanji: '破れにくい', romaji: 'yaburenikui', meaning: '잘 찢어지지 않다 / 질기다', emoji: '👜',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '破(찢어질 파) + 難(어려울 난)',
      collocations: [{ jp: 'じょうぶで やぶれにくい', meaning: '튼튼하고 잘 안 찢어지다' }, { jp: 'やぶれにくい エコバッグ', meaning: '질긴 에코백' }],
      examples: [
        { jp: 'この エコバッグは かるいのに とても やぶれにくいです。', romaji: 'kono ekobaggu wa karui noni totemo yaburenikui desu.', meaning: '이 에코백은 가벼운데도 매우 튼튼해서 잘 안 찢어집니다.' },
        { jp: 'やぶれにくい そざいの おりたたみがさを かいました。', romaji: 'yaburenikui sozai no oritatamigasa o kaimashita.', meaning: '잘 찢어지지 않는 원단의 접이식 우산을 샀습니다.' },
        { jp: 'あつでの ビニールなので やぶれにくいですよ。', romaji: 'atsude no biniiru nanode yaburenikui desu yo.', meaning: '두꺼운 비닐이라서 잘 찢어지지 않아요.' }
      ]
    },
    {
      id: 'ia_432', category: 'i_adj', jp: 'おれやすい', kanji: '折れやすい', romaji: 'oreyasui', meaning: '부러지기 쉽다 / 꺾이기 쉽다', emoji: '☂️',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '折(꺾을 절) + 易(쉬울 이)',
      collocations: [{ jp: 'かさが おれやすい', meaning: '우산살이 부러지기 쉽다' }, { jp: 'しんが おれやすい', meaning: '샤프심이 잘 부러진다' }],
      examples: [
        { jp: 'つよい かぜの ひは おりたたみがさの ほねが おれやすいです。', romaji: 'tsuyoi kaze no hi wa oritatamigasa no hone ga oreyasui desu.', meaning: '바람이 강한 날에는 접이식 우산 살이 부러지기 쉽습니다.' },
        { jp: 'ほそい シャーペンの しんは おれやすいですね。', romaji: 'hosoi shaapen no shin wa oreyasui desu ne.', meaning: '가는 샤프심은 잘 부러지네요.' },
        { jp: 'おれやすい おかしは はこに いれて もちかえります。', romaji: 'oreyasui okashi wa hako ni irete mochikaerimasu.', meaning: '부러지기 쉬운 과자는 상자에 넣어서 가져갑니다.' }
      ]
    },
    {
      id: 'ia_433', category: 'i_adj', jp: 'おれにくい', kanji: '折れにくい', romaji: 'orenikui', meaning: '잘 부러지지 않다 / 튼튼하다', emoji: '🌂',
      situation: ['쇼핑·편의점'], level: 2,
      kanjiNote: '折(꺾을 절) + 難(어려울 난)',
      collocations: [{ jp: 'かぜに つよくて おれにくい', meaning: '바람에 강해 부러지지 않다' }, { jp: 'おれにくい シャーペン', meaning: '심이 잘 안 부러지는 샤프' }],
      examples: [
        { jp: 'グラスファイバーの ほねを つかった おれにくい かさです。', romaji: 'gurasufaibaa no hone o tsukatta orenikui kasa desu.', meaning: '유리섬유 우산살을 사용한 부러지지 않는 우산입니다.' },
        { jp: 'しんが おれにくい ぶんぼうぐを おみやげに かいました。', romaji: 'shin ga orenikui bunbougu o omiyage ni kaimashita.', meaning: '심이 잘 부러지지 않는 학용품을 기념품으로 샀습니다.' },
        { jp: 'しなやかで おれにくい そざいです。', romaji: 'shinayaka de orenikui sozai desu.', meaning: '유연해서 잘 부러지지 않는 소재입니다.' }
      ]
    },
    {
      id: 'ia_434', category: 'i_adj', jp: 'きえやすい', kanji: '消えやすい', romaji: 'kieyasui', meaning: '사라지기 쉽다 / 잘 지워지다', emoji: '🌫️',
      situation: ['일상대화'], level: 2,
      kanjiNote: '消(사라질 소) + 易(쉬울 이)',
      collocations: [{ jp: 'きおくが きえやすい', meaning: '기억이 사라지기 쉽다' }, { jp: 'もじが きえやすい', meaning: '글씨가 잘 지워지다' }],
      examples: [
        { jp: 'レシートの もじは じかんが たつと きえやすいです。', romaji: 'reshiito no moji wa jikan ga tatsu to kieyasui desu.', meaning: '영수증 글씨는 시간이 지나면 흐려져 사라지기 쉽습니다.' },
        { jp: 'メモを とらないと すぐ きえやすい たいせつな ことです。', romaji: 'memo o toranai to sugu kieyasui taisetsuna koto desu.', meaning: '메모하지 않으면 금방 잊혀지기 쉬운 중요한 내용입니다.' },
        { jp: 'あさつの きりは ひが でると きえやすいです。', romaji: 'asa no kiri wa hi ga deru to kieyasui desu.', meaning: '아침 안개는 해가 뜨면 금방 걷힙니다.' }
      ]
    },
    {
      id: 'ia_435', category: 'i_adj', jp: 'きえにくい', kanji: '消えにくい', romaji: 'kienikui', meaning: '잘 사라지지 않다 / 오래 남다', emoji: '✨',
      situation: ['일상대화'], level: 2,
      kanjiNote: '消(사라질 소) + 難(어려울 난)',
      collocations: [{ jp: 'きえにくい おもいで', meaning: '지워지지 않는 추억' }, { jp: 'かおりが きえにくい', meaning: '향이 오래가다' }],
      examples: [
        { jp: 'にほんりょこうの たのしい きおくは いつまでも きえにくいです。', romaji: 'nihon ryokou no tanoshii kioku wa itsumademo kienikui desu.', meaning: '일본 여행의 즐거운 기억은 언제까지나 지워지지 않습니다.' },
        { jp: 'この こうすいは かおりが きえにくくて ながもちします。', romaji: 'kono kousui wa kaori ga kienikukute nagamochi shimasu.', meaning: '이 향수는 향이 잘 날아가지 않고 오래갑니다.' },
        { jp: 'いちど ついた しみは なかなか きえにくいですね。', romaji: 'ichido tsuita shimi wa nakanaka kienikui desu ne.', meaning: '한번 생긴 얼룩은 좀처럼 잘 안 지워지네요.' }
      ]
    },
    {
      id: 'ia_436', category: 'i_adj', jp: 'おちやすい', kanji: '落ちやすい', romaji: 'ochiyasui', meaning: '떨어지기 쉽다 / 때가 잘 빠지다', emoji: '🧼',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '落(떨어질 락) + 易(쉬울 이) — 물건이 떨어지거나 얼룩이 지워질 때 사용',
      collocations: [{ jp: 'よごれが おちやすい', meaning: '때가 잘 빠지다' }, { jp: 'イヤリングが おちやすい', meaning: '귀걸이가 잘 떨어지다' }],
      examples: [
        { jp: 'この せんざいを つかうと よごれが とても おちやすいです。', romaji: 'kono senzai o tsukau to yogore ga totemo ochiyasui desu.', meaning: '이 세제를 사용하면 얼룩이 매우 잘 빠집니다.' },
        { jp: 'ポケットが あさいので さいふが おちやすいです。', romaji: 'poketto ga asai node saifu ga ochiyasui desu.', meaning: '주머니가 얕아서 지갑이 빠지기 쉽습니다.' },
        { jp: 'すぐ みがくと コーヒーの しみも おちやすいです。', romaji: 'sugu migaku to koohii no shimi mo ochiyasui desu.', meaning: '바로 닦으면 커피 얼룩도 잘 지워집니다.' }
      ]
    },
    {
      id: 'ia_437', category: 'i_adj', jp: 'おちにくい', kanji: '落ちにくい', romaji: 'ochinikui', meaning: '잘 떨어지지 않다 / 잘 안 지워지다', emoji: '💄',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '落(떨어질 락) + 難(어려울 난)',
      collocations: [{ jp: 'おちにくい リップ', meaning: '잘 지워지지 않는 립스틱' }, { jp: 'おちにくい よごれ', meaning: '잘 안 빠지는 찌든 때' }],
      examples: [
        { jp: 'コーヒーを のんでも おちにくい リップを かいました。', romaji: 'koohii o nonde mo ochinikui rippu o kaimashita.', meaning: '커피를 마셔도 잘 지워지지 않는 립스틱을 샀습니다.' },
        { jp: 'カレーの しみは じかんが たつと おちにくくなります。', romaji: 'karee no shimi wa jikan ga tatsu to ochinikuku narimasu.', meaning: '카레 얼룩은 시간이 지나면 잘 안 지워지게 됩니다.' },
        { jp: 'しっかり 固定されているので おちにくい フックです。', romaji: 'shikkari kotei sarete iru node ochinikui fukku desu.', meaning: '단단히 고정되어 있어서 잘 떨어지지 않는 고리입니다.' }
      ]
    },
    {
      id: 'ia_438', category: 'i_adj', jp: 'つきやすい', kanji: '付きやすい', romaji: 'tsukiyasui', meaning: '붙기 쉽다 / 배기 쉽다 / 생기기 쉽다', emoji: '🧲',
      situation: ['일상대화', '쇼핑·편의점'], level: 2,
      kanjiNote: '付(붙을 부) + 易(쉬울 이)',
      collocations: [{ jp: 'においが つきやすい', meaning: '냄새가 배기 쉽다' }, { jp: 'きずが つきやすい', meaning: '흠집이 나기 쉽다' }],
      examples: [
        { jp: 'やきにくを たべると ふくに においが つきやすいです。', romaji: 'yakiniku o taberu to fuku ni nioi ga tsukiyasui desu.', meaning: '고기를 구워 먹으면 옷에 냄새가 배기 쉽습니다.' },
        { jp: 'がめんに きずが つきやすいので フィルムを はります。', romaji: 'gamen ni kizu ga tsukiyasui node firumu o harimasu.', meaning: '화면에 흠집이 나기 쉬우니 보호 필름을 붙입니다.' },
        { jp: 'この ペンは インクが てに つきやすいですね。', romaji: 'kono pen wa inku ga te ni tsukiyasui desu ne.', meaning: '이 펜은 잉크가 손에 묻기 쉽네요.' }
      ]
    },
    {
      id: 'ia_439', category: 'i_adj', jp: 'つきにくい', kanji: '付きにくい', romaji: 'tsukinikui', meaning: '잘 붙지 않다 / 흠집이 잘 안 나다', emoji: '🛡️',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '付(붙을 부) + 難(어려울 난)',
      collocations: [{ jp: 'きずが つきにくい', meaning: '흠집이 잘 안 나다' }, { jp: 'ほこりが つきにくい', meaning: '먼지가 잘 안 붙다' }],
      examples: [
        { jp: 'きずが つきにくい かこうが された スーツケースです。', romaji: 'kizu ga tsukinikui kakou ga sareta suutsukeesu desu.', meaning: '스크래치 방지 가공이 된 캐리어입니다.' },
        { jp: 'しもんが つきにくい ガラスフィルムを えらびました。', romaji: 'shimon ga tsukinikui garasu firumu o erabimashita.', meaning: '지문이 잘 묻지 않는 강화유리 필름을 골랐습니다.' },
        { jp: 'こげが つきにくい フライパンで やきます。', romaji: 'koge ga tsukinikui furaipan de yakimasu.', meaning: '눌어붙지 않는 프라이팬으로 굽습니다.' }
      ]
    },
    {
      id: 'ia_440', category: 'i_adj', jp: 'あたたまりやすい', kanji: '温まりやすい', romaji: 'atatamariyasui', meaning: '쉽게 따뜻해지다 / 금방 데워지다', emoji: '♨️',
      situation: ['일상대화', '식당·카페'], level: 2,
      kanjiNote: '温(따뜻할 온) + 易(쉬울 이)',
      collocations: [{ jp: 'からだが あたたまりやすい', meaning: '몸이 금방 따뜻해지다' }, { jp: 'あたたまりやすい へや', meaning: '난방이 잘 되는 방' }],
      examples: [
        { jp: 'しょうがを いれた おちゃは からだが あたたまりやすいです。', romaji: 'shouga o ireta ocha wa karada ga atatamariyasui desu.', meaning: '생강을 넣은 차는 몸이 금방 따뜻해집니다.' },
        { jp: 'みなみむきの へやは ひあたりが よくて あたたまりやすいです。', romaji: 'minamimuki no heya wa hiatari ga yokute atatamariyasui desu.', meaning: '남향 방은 햇볕이 잘 들어서 쉽게 따뜻해집니다.' },
        { jp: 'でんしレンジで すぐ あたたまりやすい ようきです。', romaji: 'denshirenji de sugu atatamariyasui youki desu.', meaning: '전자레인지로 금방 데워지는 용기입니다.' }
      ]
    },

    // ==================== 3레벨 (441 ~ 460) ====================
    {
      id: 'ia_441', category: 'i_adj', jp: 'わびしい', kanji: '侘しい', romaji: 'wabishii', meaning: '쓸쓸하다 / 적적하다 / 초라하다', emoji: '🕯️',
      situation: ['일상대화'], level: 3,
      kanjiNote: '侘(실의할 차) — 일본 미학 "와비사비(侘び寂び)"의 어원이 되는 정서적 쓸쓸함',
      collocations: [{ jp: 'わびしい けしき', meaning: '적적한 풍경' }, { jp: 'わびしい ひとりぐらし', meaning: '쓸쓸한 자취 생활' }],
      examples: [
        { jp: 'あきの ゆうぐれは なんだか わびしい きぶんに なります。', romaji: 'aki no yuugure wa nandaka wabishii kibun ni narimasu.', meaning: '가을 해 질 녘은 왠지 적적한 기분이 듭니다.' },
        { jp: 'ひとりきりの たんじょうびは すこし わびしかったです。', romaji: 'hitorikiri no tanjoubi wa sukoshi wabishikatta desu.', meaning: '혼자만의 생일은 조금 쓸쓸했습니다.' },
        { jp: 'でんきが きえた へやは わびしく みえます。', romaji: 'denki ga kieta heya wa wabishiku miemasu.', meaning: '불이 꺼진 방은 쓸쓸해 보입니다.' }
      ]
    },
    {
      id: 'ia_442', category: 'i_adj', jp: 'ちからづよい', kanji: '力強い', romaji: 'chikarazuyoi', meaning: '힘차다 / 든든하다 / 박력 있다', emoji: '💪',
      situation: ['일상대화'], level: 3,
      kanjiNote: '力(힘 력) + 強(강할 강) — 연탁 현상으로 づよい로 발음',
      collocations: [{ jp: 'ちからづよい おうえん', meaning: '힘찬 응원' }, { jp: 'ちからづよい えんそう', meaning: '박력 있는 연주' }],
      examples: [
        { jp: 'みなさんの ちからづよい おうえんが ささえに なりました。', romaji: 'minasan no chikarazuyoi ouen ga sasae ni narimashita.', meaning: '여러분의 힘찬 응원이 버팀목이 되었습니다.' },
        { jp: 'わだいこの ちからづよい おとが むねに ひびきます。', romaji: 'wadaiko no chikarazuyoi oto ga mune ni hibikimasu.', meaning: '일본 전통 북의 힘찬 소리가 가슴에 울립니다.' },
        { jp: 'ちからづよく あくしゅを しました。', romaji: 'chikarazuyoku akushu o shimashita.', meaning: '힘차게 악수를 나누었습니다.' }
      ]
    },
    {
      id: 'ia_443', category: 'i_adj', jp: 'ほどちかい', kanji: '程近い', romaji: 'hodochikai', meaning: '바로 근처이다 / 지척이다', emoji: '📍',
      situation: ['지하철에서', '식당·카페'], level: 3,
      kanjiNote: '程(정도 정) + 近(가까울 근) — 역이나 관광지에서 아주 가까운 거리 묘사',
      collocations: [{ jp: 'えきから ほどちかい', meaning: '역에서 지척이다' }, { jp: 'こうえんに ほどちかい ばしょ', meaning: '공원 바로 근처 위치' }],
      examples: [
        { jp: 'えきから ほどちかい ところに しずかな カフェが あります。', romaji: 'eki kara hodochikai tokoro ni shizukana kafe ga arimasu.', meaning: '역에서 아주 가까운 곳에 조용한 카페가 있습니다.' },
        { jp: 'ホテルに ほどちかい コンビニで あさごはんを かいました。', romaji: 'hoteru ni hodochikai konbini de asagohan o kaimashita.', meaning: '호텔 바로 근처 편의점에서 아침밥을 샀습니다.' },
        { jp: 'うみから ほどちかい りょかんに とまりました。', romaji: 'umi kara hodochikai ryokan ni tomarimashita.', meaning: '바다에서 지척인 료칸에 묵었습니다.' }
      ]
    },
    {
      id: 'ia_444', category: 'i_adj', jp: 'まぎれもない', kanji: '紛れもない', romaji: 'magiremonai', meaning: '틀림없다 / 의심할 여지 없다', emoji: '💯',
      situation: ['일상대화'], level: 3,
      kanjiNote: '紛(어지러울 분) + 無(없을 무)',
      collocations: [{ jp: 'まぎれもない じじつ', meaning: '틀림없는 사실' }, { jp: 'まぎれもない ほんもの', meaning: '의심할 여지 없는 진품' }],
      examples: [
        { jp: 'それは まぎれもない じじつです。', romaji: 'sore wa magiremonai jijitsu desu.', meaning: '그것은 틀림없는 사실입니다.' },
        { jp: 'かれの どりょくの けっかである ことは まぎれもないです。', romaji: 'kare no doryoku no kekka de aru koto wa magiremonai desu.', meaning: '그의 노력의 결과라는 것은 의심할 여지가 없습니다.' },
        { jp: 'まぎれもなく わたしの さいふです。', romaji: 'magiremonaku watashi no saifu desu.', meaning: '틀림없이 제 지갑입니다.' }
      ]
    },
    {
      id: 'ia_445', category: 'i_adj', jp: 'みぐるしい', kanji: '見苦しい', romaji: 'migurushii', meaning: '볼썽사납다 / 꼴불견이다 / 추하다', emoji: '🙈',
      situation: ['일상대화', '이자카야'], level: 3,
      kanjiNote: '見(볼 견) + 苦(괴로울 고)',
      collocations: [{ jp: 'みぐるしい いいわけ', meaning: '구차한 변명' }, { jp: 'みぐるしい すがた', meaning: '볼썽사나운 모습' }],
      examples: [
        { jp: 'みぐるしい いいわけは しないで すなおに あやまります。', romaji: 'migurushii iiwake wa shinaide sunao ni ayamarimasu.', meaning: '구차한 변명은 하지 않고 솔직하게 사과하겠습니다.' },
        { jp: 'のみすぎて みぐるしい ところを おみせして すみません。', romaji: 'nomisugite migurushii tokoro o omise shite sumimasen.', meaning: '과음해서 볼썽사나운 모습을 보여 드려 죄송합니다.' },
        { jp: 'テーブルの うえが ちらかって いて みぐるしいです。', romaji: 'teeburu no ue ga chirakatte ite migurushii desu.', meaning: '테이블 위가 어질러져 있어서 보기 흉합니다.' }
      ]
    },
    {
      id: 'ia_446', category: 'i_adj', jp: 'ものめずらしい', kanji: '物珍しい', romaji: 'monomezurashii', meaning: '신기하다 / 호기심이 동하다', emoji: '🧐',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 3,
      kanjiNote: '物(물건 물) + 珍(보배 진) — 처음 접하는 이국적 풍경이나 물건에 호기심을 느낄 때 사용',
      collocations: [{ jp: 'ものめずらしそうに みる', meaning: '신기한 듯 바라보다' }, { jp: 'ものめずらしい ふうけい', meaning: '신기한 풍경' }],
      examples: [
        { jp: 'はじめて みる にほんの じどうはんばいきが ものめずらしいです。', romaji: 'hajimete miru nihon no jidou hanbaiki ga monomezurashii desu.', meaning: '처음 보는 일본 자동판매기가 신기합니다.' },
        { jp: 'かんこうきゃくが ものめずらしそうに しゃしんを とって います。', romaji: 'kankoukyaku ga monomezurashisou ni shashin o totte imasu.', meaning: '관광객들이 신기한 듯이 사진을 찍고 있습니다.' },
        { jp: 'ものめずらしい ちょうみりょうを おみやげに かいました。', romaji: 'monomezurashii choumiryou o omiyage ni kaimashita.', meaning: '신기한 조미료를 기념품으로 샀습니다.' }
      ]
    },
    {
      id: 'ia_447', category: 'i_adj', jp: 'ひらたい', kanji: '平たい', romaji: 'hiratai', meaning: '넓적하다 / 평평하다 / 알기 쉽다', emoji: '🫓',
      situation: ['식당·카페', '일상대화'], level: 3,
      kanjiNote: '平(평평할 평) — 모양이 납작하거나 말투가 쉽고 평이할 때 사용',
      collocations: [{ jp: 'ひらたい おさら', meaning: '넓적한 접시' }, { jp: 'ひらたい ことば', meaning: '쉽고 평이한 말' }],
      examples: [
        { jp: 'ひらたい おさらに ケーキを きれいに もりつけます。', romaji: 'hiratai osara ni keeki o kirei ni moritsukemasu.', meaning: '넓적한 접시에 케이크를 예쁘게 담아냅니다.' },
        { jp: 'むずかしい ようごを ひらたい ことばで せつめいします。', romaji: 'muzukashii yougo o hiratai kotoba de setsumei shimasu.', meaning: '어려운 용어를 쉬운 말로 풀어서 설명합니다.' },
        { jp: 'ひらたく いうと、ぜんぶ むりょうという ことです。', romaji: 'hirataku iu to, zenbu muryou to iu koto desu.', meaning: '쉽게 말하자면 전부 무료라는 뜻입니다.' }
      ]
    },
    {
      id: 'ia_448', category: 'i_adj', jp: 'つゆっぽい', kanji: '梅雨っぽい', romaji: 'tsuyuppoi', meaning: '장마철 같다 / 눅눅하고 비 올 듯하다', emoji: '☔',
      situation: ['일상대화'], level: 3,
      kanjiNote: '梅(매화 매) + 雨(비 우) + っぽい',
      collocations: [{ jp: 'つゆっぽい てんき', meaning: '장마철 같은 날씨' }, { jp: 'つゆっぽい くうき', meaning: '습하고 눅눅한 공기' }],
      examples: [
        { jp: 'ろくがつに はいって すっかり つゆっぽい てんきに なりました。', romaji: 'rokugatsu ni haitte sukkari tsuyuppoi tenki ni narimashita.', meaning: '6월에 접어들어 완전히 장마철 같은 날씨가 되었습니다.' },
        { jp: 'つゆっぽい ひが つづくと せんたくものが かわきにくいです。', romaji: 'tsuyuppoi hi ga tsuzuku to sentakumono ga kawakinikui desu.', meaning: '장마철 같은 날씨가 계속되면 빨래가 잘 마르지 않습니다.' },
        { jp: 'なんだか つゆっぽい においが しますね。', romaji: 'nandaka tsuyuppoi nioi ga shimasu ne.', meaning: '왠지 비 올 것 같은 눅눅한 냄새가 나네요.' }
      ]
    },
    {
      id: 'ia_449', category: 'i_adj', jp: 'どろくさい', kanji: '泥臭い', romaji: 'dorokusai', meaning: '투박하다 / 촌스럽다 / 땀내 나도록 열심히 하다', emoji: '🥾',
      situation: ['일상대화'], level: 3,
      kanjiNote: '泥(진흙 니) + 臭(냄새 취) — 세련되진 않지만 끈질기고 인간미 넘친다는 긍정적 의미로도 사용',
      collocations: [{ jp: 'どろくさい どりょく', meaning: '우직하고 끈질긴 노력' }, { jp: 'どろくさい やりかた', meaning: '투박한 방식' }],
      examples: [
        { jp: 'かれは どろくさく どりょくを つづけて せいこうしました。', romaji: 'kare wa dorokusaku doryoku o tsuzukete seikou shimashita.', meaning: '그는 우직하게 노력을 계속해서 성공했습니다.' },
        { jp: 'あめで くつが どろくさく なって しまいました。', romaji: 'ame de kutsu ga dorokusaku natte shimaimashita.', meaning: '비 때문에 신발에서 흙냄새가 나게 되었습니다.' },
        { jp: 'ちょっと どろくさいですが それが かれの みりょくです。', romaji: 'chotto dorokusai desu ga sore ga kare no miryoku desu.', meaning: '조금 투박하지만 그것이 그의 매력입니다.' }
      ]
    },
    {
      id: 'ia_450', category: 'i_adj', jp: 'あまからい', kanji: '甘辛い', romaji: 'amakarai', meaning: '달콤짭짤하다 / 매콤달콤하다', emoji: '🍗',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 3,
      kanjiNote: '甘(달 감) + 辛(매울 신) — 일본 간장·설탕 양념(데리야키 등)의 대표 맛 표현',
      collocations: [{ jp: 'あまからい タレ', meaning: '달콤짭짤한 양념' }, { jp: 'あまからく にる', meaning: '달짝지근하게 조리다' }],
      examples: [
        { jp: 'てりやきチキンは あまからい タレが ごはんに よく あいます。', romaji: 'teriyaki chikin wa amakarai tare ga gohan ni yoku aimasu.', meaning: '데리야키 치킨은 달콤짭짤한 양념이 밥과 잘 어울립니다.' },
        { jp: 'あまからい あじつけの おせんべいを かいました。', romaji: 'amakarai ajitsuke no osenbei o kaimashita.', meaning: '단짠 양념의 전병 과자를 샀습니다.' },
        { jp: 'かんこくの ヤンニョムチキンも あまからくて おいしいです。', romaji: 'kankoku no yannyomu chikin mo amakarakute oishii desu.', meaning: '한국의 양념치킨도 매콤달콤해서 맛있습니다.' }
      ]
    },
    {
      id: 'ia_451', category: 'i_adj', jp: 'にがにがしい', kanji: '苦々しい', romaji: 'niganigashii', meaning: '씁쓸하다 / 못마땅하다 / 불쾌하다', emoji: '😒',
      situation: ['일상대화'], level: 3,
      kanjiNote: '苦(쓸 고) — 남의 몰상식한 행동을 보고 기분이 언짢을 때 사용',
      collocations: [{ jp: 'にがにがしい おもい', meaning: '씁쓸한 심정' }, { jp: 'にがにがしく おもう', meaning: '못마땅하게 여기다' }],
      examples: [
        { jp: 'マナーの わるい こうどうを みて にがにがしく おもいました。', romaji: 'manaa no warui koudou o mite niganigashiku omoimashita.', meaning: '예의 없는 행동을 보고 못마땅하게 생각했습니다.' },
        { jp: 'にがにがしい かおで ニュースを みて います。', romaji: 'niganigashii kao de nyuusu o mite imasu.', meaning: '씁쓸한 표정으로 뉴스를 보고 있습니다.' },
        { jp: 'かれの いいわけには にがにがしい ものが あります。', romaji: 'kare no iiwake ni wa niganigashii mono ga arimasu.', meaning: '그의 변명에는 불쾌한 구석이 있습니다.' }
      ]
    },
    {
      id: 'ia_452', category: 'i_adj', jp: 'ねたましい', kanji: '妬ましい', romaji: 'netamashii', meaning: '샘나다 / 질투 나다 / 부럽고 시샘되다', emoji: '😒',
      situation: ['일상대화'], level: 3,
      kanjiNote: '妬(질투할 투)',
      collocations: [{ jp: 'ねたましく おもう', meaning: '질투심을 느끼다' }, { jp: 'ねたましい そんざい', meaning: '시샘 나는 존재' }],
      examples: [
        { jp: 'いつでも よゆうが ある かれが すこし ねたましいです。', romaji: 'itsudemo yoyuu ga aru kare ga sukoshi netamashii desu.', meaning: '언제나 여유가 있는 그가 조금 샘이 납니다.' },
        { jp: 'ひとの せいこうを ねたましく おもっては いけません。', romaji: 'hito no seikou o netamashiku omotte wa ikemasen.', meaning: '남의 성공을 시샘해서는 안 됩니다.' },
        { jp: 'なかよしな ふたりが ちょっと ねたましく みえました。', romaji: 'nakayoshina futari ga chotto netamashiku miemashita.', meaning: '사이좋은 두 사람이 살짝 부럽고 샘나 보였습니다.' }
      ]
    },
    {
      id: 'ia_453', category: 'i_adj', jp: 'なさけぶかい', kanji: '情け深い', romaji: 'nasakebukai', meaning: '인정이 많다 / 자비롭다 / 따뜻하다', emoji: '🤗',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '情(뜻 정) + 深(깊을 심)',
      collocations: [{ jp: 'なさけぶかい ひと', meaning: '인정 많은 사람' }, { jp: 'なさけぶかい たいおう', meaning: '인정 넘치는 응대' }],
      examples: [
        { jp: 'この まちには なさけぶかい ひとたちが たくさん すんで います。', romaji: 'kono machi ni wa nasakebukai hitotachi ga takusan sunde imasu.', meaning: '이 마을에는 인정 많은 사람들이 많이 살고 있습니다.' },
        { jp: 'こまって いた ときに なさけぶかい ひとに たすけられました。', romaji: 'komatte ita toki ni nasakebukai hito ni tasukeraremashita.', meaning: '곤란했을 때 인정 많은 분께 도움을 받았습니다.' },
        { jp: 'なさけぶかい せいかくで みんなから したわれて います。', romaji: 'nasakebukai seikaku de minna kara shitawarete imasu.', meaning: '인정 많은 성격이라 모두에게 따름을 받고 있습니다.' }
      ]
    },
    {
      id: 'ia_454', category: 'i_adj', jp: 'おくぶかい', kanji: '奥深い', romaji: 'okubukai', meaning: '깊이가 있다 / 심오하다 / 그윽하다', emoji: '🍵',
      situation: ['식당·카페', '일상대화'], level: 3,
      kanjiNote: '奥(깊을 오) + 深(깊을 심) — 맛이나 문화·지식의 깊이가 남다를 때 사용',
      collocations: [{ jp: 'おくぶかい あじわい', meaning: '깊이 있는 풍미' }, { jp: 'おくぶかい ぶんか', meaning: '심오한 문화' }],
      examples: [
        { jp: 'にほんの ちゃどうの せかいは とても おくぶかいです。', romaji: 'nihon no chadou no sekai wa totemo okubukai desu.', meaning: '일본 다도의 세계는 매우 깊이가 있습니다.' },
        { jp: 'この だしは おくぶかい うまみが ありますね。', romaji: 'kono dashi wa okubukai umami ga arimasu ne.', meaning: '이 육수는 깊이 있는 감칠맛이 나네요.' },
        { jp: 'しらべれば しらべるほど おくぶかい れきしです。', romaji: 'shirabereba shiraberu hodo okubukai rekishi desu.', meaning: '알아보면 알아볼수록 심오한 역사입니다.' }
      ]
    },
    {
      id: 'ia_455', category: 'i_adj', jp: 'つみぶかい', kanji: '罪深い', romaji: 'tsumibukai', meaning: '죄가 깊다 / 죄스럽다 / 죄악감이 들다(유머)', emoji: '🍰',
      situation: ['식당·카페', '일상대화'], level: 3,
      kanjiNote: '罪(허물 죄) + 深(깊을 심) — 야식이나 칼로리 높은 디저트를 먹을 때 농담조로도 자주 사용',
      collocations: [{ jp: 'つみぶかい あじ', meaning: '죄책감 들 만큼 맛있는 맛' }, { jp: 'つみぶかい こうい', meaning: '죄가 무거운 행위' }],
      examples: [
        { jp: 'よなか じゅうにじの ラーメンは ほんとうに つみぶかい あじです。', romaji: 'yonaka juuniji no raamen wa hontou ni tsumibukai aji desu.', meaning: '한밤중 12시의 라멘은 정말 죄책감이 들 만큼 맛있습니다.' },
        { jp: 'バターが たっぷりの つみぶかい スイーツを たべました。', romaji: 'bataa ga tappuri no tsumibukai suiitsu o tabemashita.', meaning: '버터가 듬뿍 들어간 치명적인 맛의 디저트를 먹었습니다.' },
        { jp: 'うそを つきつづける のは つみぶかい ことです。', romaji: 'uso o tsukitsuzukeru no wa tsumibukai koto desu.', meaning: '거짓말을 계속하는 것은 죄가 무거운 일입니다.' }
      ]
    },
    {
      id: 'ia_456', category: 'i_adj', jp: 'よくぶかい', kanji: '欲深い', romaji: 'yokubukai', meaning: '욕심이 많다 / 탐욕스럽다', emoji: '💰',
      situation: ['일상대화'], level: 3,
      kanjiNote: '欲(욕심 욕) + 深(깊을 심)',
      collocations: [{ jp: 'よくぶかい ひと', meaning: '욕심쟁이' }, { jp: 'よくぶかく なる', meaning: '욕심이 많아지다' }],
      examples: [
        { jp: 'あれも これも ほしく なって よくぶかく なって しまいます。', romaji: 'are mo kore mo hoshiku natte yokubukaku natte shimaimasu.', meaning: '이것도 저것도 갖고 싶어져서 욕심이 많아지고 맙니다.' },
        { jp: 'あまり よくぶかい ことを いうと そんを しますよ。', romaji: 'amari yokubukai koto o iu to son o shimasu yo.', meaning: '너무 욕심부리는 소리를 하면 손해를 봐요.' },
        { jp: 'よくぶかく ならずに まんぞくする ことが たいせつです。', romaji: 'yokubukaku narazu ni manzoku suru koto ga taisetsu desu.', meaning: '욕심내지 않고 만족하는 것이 중요합니다.' }
      ]
    },
    {
      id: 'ia_457', category: 'i_adj', jp: 'けぶかい', kanji: '毛深い', romaji: 'kebukai', meaning: '털이 많다 / 수북하다', emoji: '🐻',
      situation: ['일상대화'], level: 3,
      kanjiNote: '毛(털 모) + 深(깊을 심)',
      collocations: [{ jp: 'けぶかい いぬ', meaning: '털이 복슬복슬한 개' }, { jp: 'うでが けぶかい', meaning: '팔에 털이 많다' }],
      examples: [
        { jp: 'ふゆに なると いぬの けが のびて けぶかく みえます。', romaji: 'fuyu ni naru to inu no ke ga nobite kebukaku miemasu.', meaning: '겨울이 되면 강아지 털이 자라서 복슬복슬해 보입니다.' },
        { jp: 'かれは けぶかい たいしつなので ひげが すぐ のびます。', romaji: 'kare wa kebukai taishitsu nanode hige ga sugu nobimasu.', meaning: '그는 털이 많은 체질이라 수염이 금방 자랍니다.' },
        { jp: 'けぶかい ねこを なでると とても あたたかいです。', romaji: 'kebukai neko o naderu to totemo atatakai desu.', meaning: '털이 수북한 고양이를 쓰다듬으면 매우 따뜻합니다.' }
      ]
    },
    {
      id: 'ia_458', category: 'i_adj', jp: 'ねむりにくい', kanji: '眠りにくい', romaji: 'nemurinikui', meaning: '잠들기 어렵다 / 숙면하기 힘들다', emoji: '🌙',
      situation: ['일상대화', '공항'], level: 3,
      kanjiNote: '眠(잘 면) + 難(어려울 난)',
      collocations: [{ jp: 'あつくて ねむりにくい', meaning: '더워서 잠들기 어렵다' }, { jp: 'きんちょうして ねむりにくい', meaning: '긴장되어 잠이 안 오다' }],
      examples: [
        { jp: 'りょこうの まえの ひは わくわくして ねむりにくいです。', romaji: 'ryokou no mae no hi wa wakuwaku shite nemurinikui desu.', meaning: '여행 전날은 설레서 잠들기 어렵습니다.' },
        { jp: 'コーヒーを のみすぎると よるに ねむりにくくなります。', romaji: 'koohii o nomisugiru to yoru ni nemurinikuku narimasu.', meaning: '커피를 너무 많이 마시면 밤에 잠들기 어려워집니다.' },
        { jp: 'ねむりにくい ときは あたたかい ミルクを のみます。', romaji: 'nemurinikui toki wa atatakai miruku o nomimasu.', meaning: '잠이 잘 안 올 때는 따뜻한 우유를 마십니다.' }
      ]
    },
    {
      id: 'ia_459', category: 'i_adj', jp: 'はたらきやすい', kanji: '働きやすい', romaji: 'hatarakiyasui', meaning: '일하기 좋다 / 근무 환경이 편하다', emoji: '💼',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '働(일할 동) + 易(쉬울 이)',
      collocations: [{ jp: 'はたらきやすい かんきょう', meaning: '일하기 좋은 환경' }, { jp: 'はたらきやすい しょくば', meaning: '일하기 편한 직장' }],
      examples: [
        { jp: 'まわりの ひとが やさしくて とても はたらきやすい しょくばです。', romaji: 'mawari no hito ga yasashikute totemo hatarakiyasui shokuba desu.', meaning: '주변 사람들이 상냥해서 매우 일하기 좋은 직장입니다.' },
        { jp: 'じかんの ゆうずうが きいて はたらきやすい かいしゃです。', romaji: 'jikan no yuuzuu ga kiite hatarakiyasui kaisha desu.', meaning: '시간 융통성이 있어서 일하기 편한 회사입니다.' },
        { jp: 'だれにとっても はたらきやすい しゃかいを めざします。', romaji: 'dare ni totte mo hatarakiyasui shakai o mezashimasu.', meaning: '누구에게나 일하기 좋은 사회를 목표로 합니다.' }
      ]
    },
    {
      id: 'ia_460', category: 'i_adj', jp: 'はたらきにくい', kanji: '働きにくい', romaji: 'hatarakinikui', meaning: '일하기 불편하다 / 일하기 어렵다', emoji: '😓',
      situation: ['일상대화'], level: 3,
      kanjiNote: '働(일할 동) + 難(어려울 난)',
      collocations: [{ jp: 'ふべんで はたらきにくい', meaning: '불편해서 일하기 어렵다' }, { jp: 'はたらきにくい ばしょ', meaning: '근무하기 힘든 장소' }],
      examples: [
        { jp: 'つうきんに にじかんも かかると はたらきにくいです。', romaji: 'tsuukin ni nijikan mo kakaru to hatarakinikui desu.', meaning: '출퇴근에 2시간이나 걸리면 일하기 힘듭니다.' },
        { jp: 'せつびが ふるくて すこし はたらきにくい かんきょうです。', romaji: 'setsubi ga furukute sukoshi hatarakinikui kankyou desu.', meaning: '설비가 오래되어서 조금 일하기 불편한 환경입니다.' },
        { jp: 'やすみが とりづらいと ながくは はたらきにくいですね。', romaji: 'yasumi ga torizurai to nagaku wa hatarakinikui desu ne.', meaning: '휴가를 쓰기 어려우면 오래 일하기는 힘드네요.' }
      ]
    },

    // ==================== 4레벨 (461 ~ 480) ====================
    {
      id: 'ia_461', category: 'i_adj', jp: 'いいがたい', kanji: '言いがたい', romaji: 'iigatai', meaning: '말하기 어렵다 / 단언하기 힘들다', emoji: '🤐',
      situation: ['일상대화'], level: 4,
      kanjiNote: '言(말씀 언) + 難(어려울 난) — ~がたい는 심리적·논리적으로 하기 어려움을 나타냄',
      collocations: [{ jp: 'どちらとも いいがたい', meaning: '어느 쪽이라고도 말하기 어렵다' }, { jp: 'ひとことでは いいがたい', meaning: '한마디로는 표현하기 어렵다' }],
      examples: [
        { jp: 'どちらの おみせが いいかは いちがいには いいがたいです。', romaji: 'dochira no omise ga ii ka wa ichigai ni wa iigatai desu.', meaning: '어느 가게가 더 좋다고는 일률적으로 말하기 어렵습니다.' },
        { jp: 'その けんに ついては わたしからは なにも いいがたいです。', romaji: 'sono ken ni tsuite wa watashi kara wa nanimo iigatai desu.', meaning: '그 건에 대해서는 저로서는 뭐라고 말씀드리기 어렵습니다.' },
        { jp: 'ひとことでは いいがたい ほどうれしかったです。', romaji: 'hitokoto de wa iigatai hodo ureshikatta desu.', meaning: '한마디로는 다 표현하기 어려울 정도로 기뻤습니다.' }
      ]
    },
    {
      id: 'ia_462', category: 'i_adj', jp: 'わかりがたい', kanji: '分かりがたい', romaji: 'wakarigatai', meaning: '이해하기 어렵다 / 납득하기 힘들다', emoji: '❓',
      situation: ['일상대화'], level: 4,
      kanjiNote: '分(나눌 분) + 難(어려울 난)',
      collocations: [{ jp: 'いみが わかりがたい', meaning: '뜻을 헤아리기 어렵다' }, { jp: 'わかりがたい こうどう', meaning: '이해하기 힘든 행동' }],
      examples: [
        { jp: 'かれが なぜ そんな ことを いったのか わかりがたいです。', romaji: 'kare ga naze sonna koto o itta no ka wakarigatai desu.', meaning: '그가 왜 그런 말을 했는지 도무지 이해하기 어렵습니다.' },
        { jp: 'せんもんてきすぎて しろうとには わかりがたい ないようです。', romaji: 'senmonteki sugite shirouto ni wa wakarigatai naiyou desu.', meaning: '너무 전문적이라 비전문가에게는 이해하기 어려운 내용입니다.' },
        { jp: 'わかりがたい てんを やさしく かいせつして くれました。', romaji: 'wakarigatai ten o yasashiku kaisetsu shite kuremashita.', meaning: '이해하기 어려운 부분을 쉽게 해설해 주었습니다.' }
      ]
    },
    {
      id: 'ia_463', category: 'i_adj', jp: 'うけいれがたい', kanji: '受け入れがたい', romaji: 'ukeiregatai', meaning: '받아들이기 어렵다 / 수긍하기 힘들다', emoji: '🙅',
      situation: ['일상대화'], level: 4,
      kanjiNote: '受(받을 수) + 入(들 입) + 難(어려울 난)',
      collocations: [{ jp: 'うけいれがたい じじつ', meaning: '받아들이기 힘든 사실' }, { jp: 'うけいれがたい じょうけん', meaning: '수락하기 어려운 조건' }],
      examples: [
        { jp: 'その じょうけんは わたしには ちょっと うけいれがたいです。', romaji: 'sono jouken wa watashi ni wa chotto ukeiregatai desu.', meaning: '그 조건은 저로서는 좀 받아들이기 어렵습니다.' },
        { jp: 'とつぜんの ニュースは すぐに うけいれがたい ものでした。', romaji: 'totsuzen no nyuusu wa sugu ni ukeiregatai mono deshita.', meaning: '갑작스러운 소식은 바로 받아들이기 힘든 것이었습니다.' },
        { jp: 'うけいれがたい けっかも まえむきに うけとめます。', romaji: 'ukeiregatai kekka mo maemuki ni uketomemasu.', meaning: '받아들이기 어려운 결과도 긍정적으로 수용하겠습니다.' }
      ]
    },
    {
      id: 'ia_464', category: 'i_adj', jp: 'りかいしがたい', kanji: '理解しがたい', romaji: 'rikaishigatai', meaning: '이해하기 어렵다 / 납득이 안 간다', emoji: '🤔',
      situation: ['일상대화'], level: 4,
      kanjiNote: '理(다스릴 리) + 解(풀 해) + 難(어려울 난)',
      collocations: [{ jp: 'りかいしがたい たいど', meaning: '이해하기 힘든 태도' }, { jp: 'りかいしがたい ぶんか', meaning: '이해하기 어려운 문화' }],
      examples: [
        { jp: 'ぶんかが ちがうと さいしょは りかいしがたい ことも あります。', romaji: 'bunka ga chigau to saisho wa rikaishigatai koto mo arimasu.', meaning: '문화가 다르면 처음에는 이해하기 어려운 점도 있습니다.' },
        { jp: 'かれの こうどうは わたしには すこし りかいしがたいです。', romaji: 'kare no koudou wa watashi ni wa sukoshi rikaishigatai desu.', meaning: '그의 행동은 저로서는 조금 납득하기 어렵습니다.' },
        { jp: 'りかいしがたい もんだいも ひとつずつ まなんで いきます。', romaji: 'rikaishigatai mondai mo hitotsuzutsu manande ikimasu.', meaning: '이해하기 어려운 문제도 하나씩 배워 나갑니다.' }
      ]
    },
    {
      id: 'ia_465', category: 'i_adj', jp: 'すてがたい', kanji: '捨てがたい', romaji: 'sutegatai', meaning: '버리기 아깝다 / 포기하기 어렵다', emoji: '💎',
      situation: ['쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '捨(버릴 사) + 難(어려울 난) — 두 선택지 중 어느 쪽도 매력적이라 포기하기 어려울 때 자주 사용',
      collocations: [{ jp: 'どちらも すてがたい', meaning: '어느 쪽도 포기하기 아깝다' }, { jp: 'すてがたい みりょく', meaning: '버리기 아까운 매력' }],
      examples: [
        { jp: 'きょうとも おおさかも どちらも すてがたい かんこうちです。', romaji: 'kyouto mo oosaka mo dochira mo sutegatai kankouchi desu.', meaning: '교토도 오사카도 어느 쪽이나 포기하기 아까운 관광지입니다.' },
        { jp: 'ふるく なりましたが おもいでが あって すてがたいです。', romaji: 'furuku narimashita ga omoide ga atte sutegatai desu.', meaning: '오래되었지만 추억이 깃들어 있어서 버리기 아깝습니다.' },
        { jp: 'すてがたい アイデアなので ぜひ じつげんしたいです。', romaji: 'sutegatai aidea nanode zehi jitsugen shitai desu.', meaning: '포기하기 아까운 아이디어라서 꼭 실현하고 싶습니다.' }
      ]
    },
    {
      id: 'ia_466', category: 'i_adj', jp: 'かえがたい', kanji: '代えがたい', romaji: 'kaegatai', meaning: '대신할 수 없다 / 무엇과도 바꿀 수 없다', emoji: '🌟',
      situation: ['일상대화'], level: 4,
      kanjiNote: '代(대신할 대) + 難(어려울 난) — 「なにものにも かえがたい(무엇과도 바꿀 수 없다)」 관용구로 빈출',
      collocations: [{ jp: 'なにものにも かえがたい', meaning: '무엇과도 바꿀 수 없다' }, { jp: 'かえがたい けいけん', meaning: '대체 불가능한 경험' }],
      examples: [
        { jp: 'かぞくと すごす じかんは なにものにも かえがたいです。', romaji: 'kazoku to sugosu jikan wa nanimono ni mo kaegatai desu.', meaning: '가족과 보내는 시간은 무엇과도 바꿀 수 없습니다.' },
        { jp: 'りゅうがくでの であいは かえがたい たからものです。', romaji: 'ryuugaku de no deai wa kaegatai takaramono desu.', meaning: '유학 생활에서의 만남은 무엇과도 바꿀 수 없는 보물입니다.' },
        { jp: 'かえがたい たいけんを することが できました。', romaji: 'kaegatai taiken o suru koto ga dekimashita.', meaning: '돈으로 살 수 없는 값진 체험을 할 수 있었습니다.' }
      ]
    },
    {
      id: 'ia_467', category: 'i_adj', jp: 'あらがいがたい', kanji: '抗いがたい', romaji: 'aragaigatai', meaning: '거역하기 어렵다 / 거부할 수 없다', emoji: '🧲',
      situation: ['식당·카페', '일상대화'], level: 4,
      kanjiNote: '抗(겨룰 항) + 難(어려울 난)',
      collocations: [{ jp: 'あらがいがたい みりょく', meaning: '거부할 수 없는 매력' }, { jp: 'ねむけは あらがいがたい', meaning: '졸음은 이겨내기 어렵다' }],
      examples: [
        { jp: 'やきたての パンの かおりには あらがいがたい みりょくが あります。', romaji: 'yakitateno pan no kaori ni wa aragaigatai miryoku ga arimasu.', meaning: '갓 구운 빵 냄새에는 거부할 수 없는 매력이 있습니다.' },
        { jp: 'おなかが すいた ときの ねむけは あらがいがたいです。', romaji: 'onaka ga suita toki no nemuke wa aragaigatai desu.', meaning: '배가 부를 때 쏟아지는 졸음은 참아내기 어렵습니다.' },
        { jp: 'あらがいがたい うんめいを かんじました。', romaji: 'aragaigatai unmei o kanjimashita.', meaning: '거스를 수 없는 운명을 느꼈습니다.' }
      ]
    },
    {
      id: 'ia_468', category: 'i_adj', jp: 'しのびがたい', kanji: '忍びがたい', romaji: 'shinobigatai', meaning: '참기 어렵다 / 견디기 힘들다', emoji: '😣',
      situation: ['일상대화'], level: 4,
      kanjiNote: '忍(참을 인) + 難(어려울 난)',
      collocations: [{ jp: 'しのびがたい いたみ', meaning: '견디기 힘든 아픔' }, { jp: 'しのびがたい 屈辱', meaning: '참기 어려운 굴욕' }],
      examples: [
        { jp: 'まなつの あつさは ほんとうに しのびがたい ものが あります。', romaji: 'manatsu no atsusa wa hontou ni shinobigatai mono ga arimasu.', meaning: '한여름의 더위는 정말 견디기 힘든 구석이 있습니다.' },
        { jp: 'ともだちと わかれるのは しのびがたいですが また あえます。', romaji: 'tomodachi to wakareru no wa shinobigatai desu ga mata aemasu.', meaning: '친구와 헤어지는 것은 참기 힘들지만 다시 만날 수 있습니다.' },
        { jp: 'しのびがたい さむさの なかを あるきました。', romaji: 'shinobigatai samusa no naka o arukimashita.', meaning: '견디기 힘든 추위 속을 걸었습니다.' }
      ]
    },
    {
      id: 'ia_469', category: 'i_adj', jp: 'こころぐるしい', kanji: '心苦しい', romaji: 'kokorogurushii', meaning: '마음이 괴롭다 / 미안하고 송구스럽다', emoji: '🙇',
      situation: ['일상대화', '식당·카페'], level: 4,
      kanjiNote: '心(마음 심) + 苦(괴로울 고) — 상대에게 폐를 끼치거나 거절할 때 쓰는 정중한 표현',
      collocations: [{ jp: 'こころぐるしい おねがい', meaning: '송구스러운 부탁' }, { jp: 'こころぐるしく おもう', meaning: '마음 아프게(미안하게) 생각하다' }],
      examples: [
        { jp: 'おことわりするのは たいへん こころぐるしいのですが、よていが あります。', romaji: 'okotowari suru no wa taihen kokorogurushii no desu ga, yotei ga arimasu.', meaning: '거절하게 되어 대단히 송구스럽습니다만, 선약이 있습니다.' },
        { jp: 'おまたせして しまい こころぐるしく おもって おります。', romaji: 'omatase shite shimai kokorogurushiku omotte orimasu.', meaning: '기다리시게 만들어서 죄송한 마음뿐입니다.' },
        { jp: 'こころぐるしい 思いを させて しまい すみません。', romaji: 'kokorogurushii omoi o sasete shimai sumimasen.', meaning: '마음 쓰이게 해 드려서 죄송합니다.' }
      ]
    },
    {
      id: 'ia_470', category: 'i_adj', jp: 'きがねない', kanji: '気兼ねない', romaji: 'kiganenai', meaning: '거리낌 없다 / 눈치 볼 필요 없이 편하다', emoji: '🛋️',
      situation: ['이자카야', '일상대화'], level: 4,
      kanjiNote: '気(기운 기) + 兼(겸할 겸) + 無(없을 무)',
      collocations: [{ jp: 'きがねない なかま', meaning: '허물없는 동료' }, { jp: 'きがねなく はなす', meaning: '부담 없이 이야기하다' }],
      examples: [
        { jp: 'きがねない ともだちと いざかやで ゆっくり のみました。', romaji: 'kiganenai tomodachi to izakaya de yukkuri nomimashita.', meaning: '눈치 볼 것 없는 편한 친구와 이자카야에서 느긋하게 마셨습니다.' },
        { jp: 'どうぞ きがねなく なんでも めしあがって ください。', romaji: 'douzo kiganenaku nandemo meshiagatte kudasai.', meaning: '부디 사양하지 마시고 뭐든지 편하게 드세요.' },
        { jp: 'きがねなく そうだんできる そんざいが いて うれしいです。', romaji: 'kiganenaku soudan dekiru sonzai ga ite ureshii desu.', meaning: '거리낌 없이 상의할 수 있는 사람이 있어서 기쁩니다.' }
      ]
    },
    {
      id: 'ia_471', category: 'i_adj', jp: 'ぬかりない', kanji: '抜かりない', romaji: 'nukarinai', meaning: '빈틈없다 / 철저하다 / 야무지다', emoji: '📋',
      situation: ['공항', '일상대화'], level: 4,
      kanjiNote: '抜(뺄 발) + 無(없을 무)',
      collocations: [{ jp: 'ぬかりない じゅんび', meaning: '빈틈없는 준비' }, { jp: 'ぬかりなく かくにんする', meaning: '철저히 확인하다' }],
      examples: [
        { jp: 'りょこうの じゅんびは ぬかりなく おわりました。', romaji: 'ryokou no junbi wa nukarinaku owarimashita.', meaning: '여행 준비는 빈틈없이 끝났습니다.' },
        { jp: 'かのじょは いつも しごとが ぬかりなくて たよりに なります。', romaji: 'kanojo wa itsumo shigoto ga nukarinakute tayori ni narimasu.', meaning: '그녀는 언제나 일 처리가 빈틈없어서 의지가 됩니다.' },
        { jp: 'ぬかりない けいかくの おかげで スムーズに まわれました。', romaji: 'nukarinai keikaku no okage de sumuuzu ni mawaremashita.', meaning: '철저한 계획 덕분에 순조롭게 둘러볼 수 있었습니다.' }
      ]
    },
    {
      id: 'ia_472', category: 'i_adj', jp: 'たえまない', kanji: '絶え間ない', romaji: 'taemanai', meaning: '끊임없다 / 그치지 않다', emoji: '🌊',
      situation: ['일상대화'], level: 4,
      kanjiNote: '絶(끊을 절) + 間(사이 간) + 無(없을 무)',
      collocations: [{ jp: 'たえまない どりょく', meaning: '끊임없는 노력' }, { jp: 'たえまなく ながれる', meaning: '끊임없이 흐르다' }],
      examples: [
        { jp: 'かれの たえまない どりょくが ついに みのりました。', romaji: 'kare no taemanai doryoku ga tsuini minorimashita.', meaning: '그의 끊임없는 노력이 마침내 결실을 맺었습니다.' },
        { jp: 'この おみせは おきゃくさんが たえまなく おとずれます。', romaji: 'kono omise wa okyakusan ga taemanaku otozuremasu.', meaning: '이 가게는 손님이 끊임없이 찾아옵니다.' },
        { jp: 'たえまない へんかの なかで せいちょうして いきます。', romaji: 'taemanai henka no naka de seichou shite ikimasu.', meaning: '끊임없는 변화 속에서 성장해 나갑니다.' }
      ]
    },
    {
      id: 'ia_473', category: 'i_adj', jp: 'とめどない', kanji: '止め処ない', romaji: 'tomedonai', meaning: '끝이 없다 / 한없다 / 멈출 줄 모르다', emoji: '💬',
      situation: ['일상대화', '이자카야'], level: 4,
      kanjiNote: '止(그칠 지) + 処(곳 처) + 無(없을 무)',
      collocations: [{ jp: 'とめどない おしゃべり', meaning: '끝없는 수다' }, { jp: 'なみだが とめどなく ながれる', meaning: '눈물이 하염없이 흐르다' }],
      examples: [
        { jp: 'ひさしぶりに あった ともだちと とめどなく はなしました。', romaji: 'hisashiburi ni atta tomodachi to tomedonaku hanashimashita.', meaning: '오랜만에 만난 친구와 끝도 없이 이야기했습니다.' },
        { jp: 'かなしい えいがを みて なみだが とめどなく でました。', romaji: 'kanashii eiga o mite namida ga tomedonaku demashita.', meaning: '슬픈 영화를 보고 눈물이 하염없이 흘렀습니다.' },
        { jp: 'とめどない こうきしんを もって 旅を します。', romaji: 'tomedonai koukishin o motte tabi o shimasu.', meaning: '끝없는 호기심을 품고 여행을 합니다.' }
      ]
    },
    {
      id: 'ia_474', category: 'i_adj', jp: 'かぎりない', kanji: '限りない', romaji: 'kagirinai', meaning: '끝없다 / 무한하다 / 한량없다', emoji: '🌌',
      situation: ['일상대화'], level: 4,
      kanjiNote: '限(한할 한) + 無(없을 무)',
      collocations: [{ jp: 'かぎりない かのうせい', meaning: '무한한 가능성' }, { jp: 'かぎりなく ちかい', meaning: '한없이 가깝다' }],
      examples: [
        { jp: 'わかい ひとたちには かぎりない かのうせいが あります。', romaji: 'wakai hitotachi ni wa kagirinai kanousei ga arimasu.', meaning: '젊은 사람들에게는 무한한 가능성이 있습니다.' },
        { jp: 'おおぞらに かぎりない ゆめを えがきます。', romaji: 'oozora ni kagirinai yume o egakimasu.', meaning: '드넓은 하늘에 끝없는 꿈을 그립니다.' },
        { jp: 'ほんものに かぎりなく ちかい あじを さいげんしました。', romaji: 'honmono ni kagirinaku chikai aji o saigen shimashita.', meaning: '원조에 한없이 가까운 맛을 재현했습니다.' }
      ]
    },
    {
      id: 'ia_475', category: 'i_adj', jp: 'ゆるぎない', kanji: '揺るぎない', romaji: 'yuruginai', meaning: '흔들림 없다 / 확고하다 / 굳건하다', emoji: '🗿',
      situation: ['일상대화'], level: 4,
      kanjiNote: '揺(흔들 요) + 無(없을 무)',
      collocations: [{ jp: 'ゆるぎない しんらい', meaning: '확고한 신뢰' }, { jp: 'ゆるぎない けつい', meaning: '굳건한 결의' }],
      examples: [
        { jp: 'ふたりの あいだには ゆるぎない しんらいが あります。', romaji: 'futari no aida ni wa yuruginai shinrai ga arimasu.', meaning: '두 사람 사이에는 흔들림 없는 신뢰가 있습니다.' },
        { jp: 'ゆるぎない じしんを もって ちょうせんします。', romaji: 'yuruginai jishin o motte chousen shimasu.', meaning: '확고한 자신감을 가지고 도전합니다.' },
        { jp: 'この おみせの にんきは ゆるぎない ものです。', romaji: 'kono omise no ninki wa yuruginai mono desu.', meaning: '이 가게의 인기는 부동의(흔들림 없는) 것입니다.' }
      ]
    },
    {
      id: 'ia_476', category: 'i_adj', jp: 'おとなげない', kanji: '大人げない', romaji: 'otonagenai', meaning: '어른답지 못하다 / 유치하다 / 속 좁다', emoji: '😤',
      situation: ['일상대화'], level: 4,
      kanjiNote: '大(큰 대) + 人(사람 인) + 気(기운 기) + 無(없을 무)',
      collocations: [{ jp: 'おとなげない たいど', meaning: '어른답지 못한 태도' }, { jp: 'おとなげなく おこる', meaning: '유치하게 화를 내다' }],
      examples: [
        { jp: 'ちいさな ことで おこる なんて おとなげないですよ。', romaji: 'chiisana koto de okoru nante otonagenai desu yo.', meaning: '사소한 일로 화내다니 어른답지 못해요.' },
        { jp: 'こどもと ほんきで けんかして しまい おとなげなかったです。', romaji: 'kodomo to honki de kenka shite shimai otonagenakatta desu.', meaning: '아이와 진심으로 다투어 버려서 어른답지 못했습니다.' },
        { jp: 'おとなげない まねは やめて おちつきましょう。', romaji: 'otonagenai mane wa yamete ochitsukimashou.', meaning: '유치한 행동은 그만두고 진정합시다.' }
      ]
    },
    {
      id: 'ia_477', category: 'i_adj', jp: 'あぶなっかしい', kanji: '危なっかしい', romaji: 'abunakkashii', meaning: '위태위태하다 / 불안해 보이다', emoji: '😰',
      situation: ['일상대화', '지하철에서'], level: 4,
      kanjiNote: '危(위태할 위) — 지켜보는 사람이 조마조마할 만큼 불안해 보일 때 사용',
      collocations: [{ jp: 'あぶなっかしい うんてん', meaning: '위태위태한 운전' }, { jp: 'あしもとが あぶなっかしい', meaning: '발걸음이 위태위태하다' }],
      examples: [
        { jp: 'おさらを たくさん もって あるく すがたが あぶなっかしいです。', romaji: 'osara o takusan motte aruku sugata ga abunakkashii desu.', meaning: '접시를 잔뜩 들고 걷는 모습이 위태위태합니다.' },
        { jp: 'はじめての じてんしゃで まだ あぶなっかしいです。', romaji: 'hajimete no jitensha de mada abunakkashii desu.', meaning: '처음 타는 자전거라서 아직 위태위태합니다.' },
        { jp: 'あぶなっかしい ところを たすけて もらいました。', romaji: 'abunakkashii tokoro o tasukete moraimashita.', meaning: '위태로운 순간에 도움을 받았습니다.' }
      ]
    },
    {
      id: 'ia_478', category: 'i_adj', jp: 'うつろいやすい', kanji: '移ろいやすい', romaji: 'utsuroiyasui', meaning: '변하기 쉽다 / 무상하다 / 변덕스럽다', emoji: '🍂',
      situation: ['일상대화'], level: 4,
      kanjiNote: '移(옮길 이) + 易(쉬울 이) — 계절이나 사람의 마음이 쉽게 변하는 정서적 표현',
      collocations: [{ jp: 'うつろいやすい きせつ', meaning: '변화무쌍한 계절' }, { jp: 'ひとの こころは うつろいやすい', meaning: '사람 마음은 변하기 쉽다' }],
      examples: [
        { jp: 'あきの そらは うつろいやすくて てんきが よく かわります。', romaji: 'aki no sora wa utsuroiyasukute tenki ga yoku kawarimasu.', meaning: '가을 하늘은 변덕스러워서 날씨가 자주 바뀝니다.' },
        { jp: 'りゅうこうは うつろいやすい ものですね。', romaji: 'ryuukou wa utsuroiyasui mono desu ne.', meaning: '유행은 참 빨리 변하는 법이네요.' },
        { jp: 'うつろいやすい きせつの へんかを たのしみます。', romaji: 'utsuroiyasui kisetsu no henka o tanoshimimasu.', meaning: '시시각각 변하는 계절의 변화를 즐깁니다.' }
      ]
    },
    {
      id: 'ia_479', category: 'i_adj', jp: 'けだかい', kanji: '気高い', romaji: 'kedakai', meaning: '고귀하다 / 고상하다 / 품위 있다', emoji: '👑',
      situation: ['일상대화'], level: 4,
      kanjiNote: '気(기운 기) + 高(높을 고)',
      collocations: [{ jp: 'けだかい すがた', meaning: '고상한 모습' }, { jp: 'けだかい せいしん', meaning: '고귀한 정신' }],
      examples: [
        { jp: 'ゆきを いただいた ふじさんの すがたは とても けだかいです。', romaji: 'yuki o itadaita fujisan no sugata wa totemo kedakai desu.', meaning: '눈을 이고 있는 후지산의 자태는 매우 고귀합니다.' },
        { jp: 'かのじょは けだかい ふんいきを もった じょせいです。', romaji: 'kanojo wa kedakai funiki o motta josei desu.', meaning: '그녀는 고상한 분위기를 지닌 여성입니다.' },
        { jp: 'けだかい いしを つらぬきました。', romaji: 'kedakai ishi o tsuranukimashita.', meaning: '고귀한 뜻을 끝까지 관철했습니다.' }
      ]
    },
    {
      id: 'ia_480', category: 'i_adj', jp: 'うらわかい', kanji: 'うら若い', romaji: 'urawakai', meaning: '아주 젊다 / 꽃다운 나이다', emoji: '🌸',
      situation: ['일상대화'], level: 4,
      kanjiNote: '若(젊을 약) — わかい를 문학적으로 강조한 표현',
      collocations: [{ jp: 'うらわかい じょせい', meaning: '꽃다운 젊은 여성' }, { jp: 'うらわかい ころ', meaning: '아주 젊었던 시절' }],
      examples: [
        { jp: 'うらわかい ころに せかいじゅうを たびしました。', romaji: 'urawakai koro ni sekaijuu o tabi shimashita.', meaning: '꽃다운 젊은 시절에 세계 곳곳을 여행했습니다.' },
        { jp: 'うらわかい がくせいたちが げんきに はなして います。', romaji: 'urawakai gakuseitachi ga genki ni hanashite imasu.', meaning: '젊은 학생들이 활기차게 이야기하고 있습니다.' },
        { jp: 'うらわかい いのちが かがやいて います。', romaji: 'urawakai inochi ga kagayaite imasu.', meaning: '젊은 생명이 반짝이고 있습니다.' }
      ]
    },

    // ==================== 5레벨 (481 ~ 500) ====================
    {
      id: 'ia_481', category: 'i_adj', jp: 'まがまがしい', kanji: '禍々しい', romaji: 'magamagashii', meaning: '불길하다 / 흉흉하다', emoji: '🌩️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '禍(재앙 화) — 재앙이 닥칠 것 같은 불길한 기운을 묘사할 때 사용',
      collocations: [{ jp: 'まがまがしい くも', meaning: '불길한 먹구름' }, { jp: 'まがまがしい ふんいき', meaning: '흉흉한 분위기' }],
      examples: [
        { jp: 'そらに まがまがしい くろい くもが たちこめて います。', romaji: 'sora ni magamagashii kuroi kumo ga tachikomete imasu.', meaning: '하늘에 불길한 검은 구름이 자욱하게 끼어 있습니다.' },
        { jp: 'まがまがしい ゆめを みて きぶんが おちこみました。', romaji: 'magamagashii yume o mite kibun ga ochikomimashita.', meaning: '불길한 꿈을 꾸고 기분이 가라앉았습니다.' },
        { jp: 'まがまがしい ことばは つかわないように しましょう。', romaji: 'magamagashii kotoba wa tsukawanai you ni shimashou.', meaning: '불길한 말은 쓰지 않도록 합시다.' }
      ]
    },
    {
      id: 'ia_482', category: 'i_adj', jp: 'みすぼらしい', kanji: '見すぼらしい', romaji: 'misuborashii', meaning: '초라하다 / 남루하다 / 볼품없다', emoji: '🏚️',
      situation: ['쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '見(볼 견) — 옷차림이나 건물이 낡고 초라해 보일 때 사용',
      collocations: [{ jp: 'みすぼらしい ふくそう', meaning: '초라한 옷차림' }, { jp: 'みすぼらしく みえる', meaning: '초라해 보이다' }],
      examples: [
        { jp: 'あめに ぬれて みすぼらしい すがたに なって しまいました。', romaji: 'ame ni nurete misuborashii sugata ni natte shimaimashita.', meaning: '비에 젖어서 초라한 몰골이 되어 버렸습니다.' },
        { jp: 'ボロボロの かばんは みすぼらしいので あたらしいのを かいます。', romaji: 'boroboro no kaban wa misuborashii node atarashii no o kaimasu.', meaning: '너덜너덜한 가방은 초라하니까 새것을 사겠습니다.' },
        { jp: 'そとは みすぼらしく みえますが りょうりは ぜっぴんです。', romaji: 'soto wa misuborashiku miemasu ga ryouri wa zeppin desu.', meaning: '겉모습은 허름해 보이지만 요리는 일품입니다.' }
      ]
    },
    {
      id: 'ia_483', category: 'i_adj', jp: 'ひさしい', kanji: '久しい', romaji: 'hisashii', meaning: '오래되다 / 오랜만이다', emoji: '🕰️',
      situation: ['새로운 만남·자기소개', '이자카야', '일상대화'], level: 5,
      kanjiNote: '久(오랠 구) — 인사말 "おひさしぶりです"의 어원이 된 형용사',
      collocations: [{ jp: 'ひさしい ぶり', meaning: '오랜만' }, { jp: 'わかれて ひさしい', meaning: '헤어진 지 오래되다' }],
      examples: [
        { jp: 'かれと さいごに あってから もう ひさしいです。', romaji: 'kare to saigo ni atte kara mou hisashii desu.', meaning: '그와 마지막으로 만난 지 벌써 오래되었습니다.' },
        { jp: 'この まちを おとずれるのも ひさしい ことです。', romaji: 'kono machi o otozureru no mo hisashii koto desu.', meaning: '이 도시를 방문하는 것도 참 오랜만입니다.' },
        { jp: 'ひさしく にほんごを はなして いませんでした。', romaji: 'hisashiku nihongo o hanashite imasen deshita.', meaning: '오랫동안 일본어를 말하지 않았습니다.' }
      ]
    },
    {
      id: 'ia_484', category: 'i_adj', jp: 'いやしい', kanji: '卑しい', romaji: 'iyashii', meaning: '식탐이 많다 / 비천하다 / 천박하다', emoji: '🍽️',
      situation: ['식당·카페', '일상대화'], level: 5,
      kanjiNote: '卑(낮을 비) — 「くちに いやしい(먹을 것을 밝히다)」 관용구로도 자주 사용',
      collocations: [{ jp: 'くちに いやしい', meaning: '식탐이 많다' }, { jp: 'いやしい たいど', meaning: '천박한 태도' }],
      examples: [
        { jp: 'わたしは くちに いやしいので おいしい ものを みると すぐ たべます。', romaji: 'watashi wa kuchi ni iyashii node oishii mono o miru to sugu tabemasu.', meaning: '저는 식탐이 많아서 맛있는 것을 보면 바로 먹습니다.' },
        { jp: 'おかねに いやしい ひとには なりたくないです。', romaji: 'okane ni iyashii hito ni wa naritakunai desu.', meaning: '돈에 연연하는 비천한 사람은 되고 싶지 않습니다.' },
        { jp: 'いやしい めつきで じろじろ みます。', romaji: 'iyashii metsuki de jirojiro mimasu.', meaning: '탐욕스러운 눈빛으로 뚫어지게 봅니다.' }
      ]
    },
    {
      id: 'ia_485', category: 'i_adj', jp: 'いくじない', kanji: '意気地ない', romaji: 'ikujinai', meaning: '겁쟁이다 / 못났다 / 패기 없다', emoji: '😿',
      situation: ['일상대화'], level: 5,
      kanjiNote: '意(뜻 의) + 気(기운 기) + 地(땅 지) + 無(없을 무)',
      collocations: [{ jp: 'いくじない おとこ', meaning: '패기 없는 남자' }, { jp: 'じぶんが いくじない', meaning: '내 자신이 못났다' }],
      examples: [
        { jp: 'こわくて まえに すすめない じぶんが いくじないです。', romaji: 'kowakute mae ni susumenai jibun ga ikujinai desu.', meaning: '무서워서 앞으로 나아가지 못하는 제 자신이 못났습니다.' },
        { jp: 'そんな いくじない ことを いわないで ちょうせんしましょう。', romaji: 'sonna ikujinai koto o iwanaide chousen shimashou.', meaning: '그런 겁쟁이 같은 소리 하지 말고 도전합시다.' },
        { jp: 'いくじなく なみだを みせて しまいました。', romaji: 'ikujinaku namida o misete shimaimashita.', meaning: '나약하게 눈물을 보이고 말았습니다.' }
      ]
    },
    {
      id: 'ia_486', category: 'i_adj', jp: 'だらしない', kanji: 'だらしない', romaji: 'darashinai', meaning: '칠칠맞지 못하다 / 단정치 못하다 / 해이하다', emoji: '🛏️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '생활 습관·옷차림·금전 관리 등이 깔끔하지 못하고 흐트러진 상태',
      collocations: [{ jp: 'だらしない せいかつ', meaning: '불규칙하고 해이한 생활' }, { jp: 'ふくそうが だらしない', meaning: '옷차림이 단정치 못하다' }],
      examples: [
        { jp: 'やすみの ひは ひるまで ねて いて だらしない せいかつです。', romaji: 'yasumi no hi wa hiru made nete ite darashinai seikatsu desu.', meaning: '휴일에는 낮까지 자고 있어서 게으르고 해이한 생활입니다.' },
        { jp: 'シャツが でて いて すこし だらしない かっこうです。', romaji: 'shatsu ga dete ite sukoshi darashinai kakkou desu.', meaning: '셔츠가 삐져나와 있어서 조금 단정치 못한 차림새입니다.' },
        { jp: 'おかねに だらしない ひととは つきあいたくないです。', romaji: 'okane ni darashinai hito to wa tsukiaitakunai desu.', meaning: '돈 관리가 헤픈 사람과는 어울리고 싶지 않습니다.' }
      ]
    },
    {
      id: 'ia_487', category: 'i_adj', jp: 'むさくるしい', kanji: 'むさ苦しい', romaji: 'musakurushii', meaning: '누추하다 / 지저분하고 답답하다', emoji: '🏚️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '苦(괴로울 고) — 자기 방에 손님을 초대할 때 겸손하게 낮추어 말할 때도 자주 사용',
      collocations: [{ jp: 'むさくるしい ところですが', meaning: '누추한 곳입니다만' }, { jp: 'むさくるしい へや', meaning: '지저분하고 답답한 방' }],
      examples: [
        { jp: 'むさくるしい ところですが、どうぞ おはいり ください。', romaji: 'musakurushii tokoro desu ga, douzo ohairi kudasai.', meaning: '누추한 곳입니다만, 부디 들어오세요.' },
        { jp: 'ひげが のびて むさくるしく なって しまいました。', romaji: 'hige ga nobite musakurushiku natte shimaimashita.', meaning: '수염이 자라서 지저분해져 버렸습니다.' },
        { jp: 'にもつだらけの むさくるしい へやを かたづけます。', romaji: 'nimotsudarake no musakurushii heya o katazukemasu.', meaning: '짐투성이인 답답한 방을 치웁니다.' }
      ]
    },
    {
      id: 'ia_488', category: 'i_adj', jp: 'こむずかしい', kanji: '小難しい', romaji: 'komuzukashii', meaning: '꽤 까다롭다 / 난해하다 / 골치 아프다', emoji: '🧐',
      situation: ['일상대화'], level: 5,
      kanjiNote: '小(작을 소) + 難(어려울 난) — 불필요하게 복잡하고 까다로운 느낌',
      collocations: [{ jp: 'こむずかしい はなし', meaning: '까다롭고 어려운 이야기' }, { jp: 'こむずかしい かお', meaning: '심각하고 까다로운 표정' }],
      examples: [
        { jp: 'こむずかしい ことは ぬきにして、まず たのしみましょう。', romaji: 'komuzukashii koto wa nuki ni shite, mazu tanoshimimashou.', meaning: '까다로운 얘기는 빼고, 우선 즐깁시다.' },
        { jp: 'こむずかしい せつめいしょを よむのは つかれます。', romaji: 'komuzukashii setsumeisho o yomu no wa tsukaremasu.', meaning: '난해한 설명서를 읽는 것은 피곤합니다.' },
        { jp: 'かれは いつも こむずかしい かおを して います。', romaji: 'kare wa itsumo komuzukashii kao o shite imasu.', meaning: '그는 언제나 심각하고 까다로운 표정을 짓고 있습니다.' }
      ]
    },
    {
      id: 'ia_489', category: 'i_adj', jp: 'こぎたない', kanji: '小汚い', romaji: 'kogitanai', meaning: '좀 지저분하다 / 꼬질꼬질하다', emoji: '👟',
      situation: ['일상대화'], level: 5,
      kanjiNote: '小(작을 소) + 汚(더러울 오)',
      collocations: [{ jp: 'こぎたない くつ', meaning: '꼬질꼬질한 신발' }, { jp: 'こぎたない みせ', meaning: '허름하고 지저분한 가게' }],
      examples: [
        { jp: 'ながく はいて こぎたなく なった スニーカーを あらいます。', romaji: 'nagaku haite kogitanaku natta suniikaa o araimasu.', meaning: '오래 신어서 꼬질꼬질해진 운동화를 빤다.' },
        { jp: 'そとは こぎたないですが、あじは さいこうの ラーメンやです。', romaji: 'soto wa kogitanai desu ga, aji wa saikou no raamenya desu.', meaning: '외관은 좀 허름하지만 맛은 최고인 라멘집입니다.' },
        { jp: 'こぎたない かっこうで でかけないように します。', romaji: 'kogitanai kakkou de dekakenai you ni shimasu.', meaning: '지저분한 차림으로 외출하지 않도록 합니다.' }
      ]
    },
    {
      id: 'ia_490', category: 'i_adj', jp: 'かぼそい', kanji: 'か細い', romaji: 'kabosoi', meaning: '가냘프다 / 가늘고 약하다', emoji: '🕯️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '細(가늘 세) — 소리·빛·체격 등이 가늘고 금방이라도 사라질 듯한 느낌',
      collocations: [{ jp: 'かぼそい こえ', meaning: '가냘픈 목소리' }, { jp: 'かぼそい ひかり', meaning: '희미하고 가느다란 불빛' }],
      examples: [
        { jp: 'きんちょうして かぼそい こえしか でませんでした。', romaji: 'kinchou shite kabosoi koe shika demasen deshita.', meaning: '긴장해서 가냘픈 목소리밖에 나오지 않았습니다.' },
        { jp: 'かぼそい うでで おもい にもつを もって います。', romaji: 'kabosoi ude de omoi nimotsu o motte imasu.', meaning: '가냘픈 팔로 무거운 짐을 들고 있습니다.' },
        { jp: 'ろうそくの かぼそい ひかりが ゆれて います。', romaji: 'rousoku no kabosoi hikari ga yurete imasu.', meaning: '촛불의 가느다란 불빛이 흔들리고 있습니다.' }
      ]
    },
    {
      id: 'ia_491', category: 'i_adj', jp: 'ほのあかい', kanji: '仄赤い', romaji: 'honoakai', meaning: '불그스름하다 / 은은하게 붉다', emoji: '🌅',
      situation: ['일상대화'], level: 5,
      kanjiNote: '仄(희미할 측) + 赤(붉을 적)',
      collocations: [{ jp: 'ほのあかい そら', meaning: '불그스름한 하늘' }, { jp: 'ほほが ほのあかい', meaning: '뺨이 발그레하다' }],
      examples: [
        { jp: 'おさけを のんで かおが ほのあかく なりました。', romaji: 'osake o nonde kao ga honoakaku narimashita.', meaning: '술을 마셔서 얼굴이 발그레해졌습니다.' },
        { jp: 'ひがしのかたが ほのあかく そまって きました。', romaji: 'higashi no sora ga honoakaku somatte kimashita.', meaning: '동쪽 하늘이 불그스름하게 물들기 시작했습니다.' },
        { jp: 'ほのあかい ちょうちんの あかりが ともって います。', romaji: 'honoakai chouchin no akari ga tomotte imasu.', meaning: '은은하게 붉은 초롱불이 켜져 있습니다.' }
      ]
    },
    {
      id: 'ia_492', category: 'i_adj', jp: 'ほのじろい', kanji: '仄白い', romaji: 'honojiroi', meaning: '희끄무레하다 / 어슴푸레 희다', emoji: '🌕',
      situation: ['일상대화'], level: 5,
      kanjiNote: '仄(희미할 측) + 白(흰 백)',
      collocations: [{ jp: 'ほのじろい つきあかり', meaning: '희끄무레한 달빛' }, { jp: 'ほのじろく うかぶ', meaning: '어슴푸레 하얗게 떠오르다' }],
      examples: [
        { jp: 'くらやみの なかに さくらの はなが ほのじろく うかんで います。', romaji: 'kurayami no naka ni sakura no hana ga honojiroku ukande imasu.', meaning: '어둠 속에 벚꽃이 어슴푸레 하얗게 떠올라 있습니다.' },
        { jp: 'よあけの ほのじろい ひかりが さしこみます。', romaji: 'yoake no honojiroi hikari ga sashikomimasu.', meaning: '새벽의 희끄무레한 빛이 비쳐 듭니다.' },
        { jp: 'きりの なかに ほのじろい みちが つづいて います。', romaji: 'kiri no naka ni honojiroi michi ga tsuzuite imasu.', meaning: '안개 속에 희끄무레한 길이 이어져 있습니다.' }
      ]
    },
    {
      id: 'ia_493', category: 'i_adj', jp: 'うすあおい', kanji: '薄青い', romaji: 'usuaoi', meaning: '연푸르다 / 옅은 파란색이다', emoji: '🩵',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '薄(엷을 박) + 青(푸를 청)',
      collocations: [{ jp: 'うすあおい そら', meaning: '연푸른 하늘' }, { jp: 'うすあおい いろ', meaning: '연한 하늘색' }],
      examples: [
        { jp: 'あさのはやい そらは うすあおくて とても きれいです。', romaji: 'asa no hayai sora wa usuaokute totemo kirei desu.', meaning: '이른 아침 하늘은 연푸르고 매우 아름답습니다.' },
        { jp: 'うすあおい ガラスの コップを おみやげに かいました。', romaji: 'usuaoi garasu no koppu o omiyage ni kaimashita.', meaning: '연푸른 유리컵을 기념품으로 샀습니다.' },
        { jp: 'うすあおい きりが うみの うえに かかって います。', romaji: 'usuaoi kiri ga umi no ue ni kakatte imasu.', meaning: '옅은 푸른빛 안개가 바다 위에 드리워져 있습니다.' }
      ]
    },
    {
      id: 'ia_494', category: 'i_adj', jp: 'いたたまれない', kanji: '居たたまれない', romaji: 'itatamarenai', meaning: '견딜 수 없다 / 안절부절못하다 / 민망해 못 배기다', emoji: '😰',
      situation: ['일상대화'], level: 5,
      kanjiNote: '居(있을 거) — 부끄럽거나 미안하거나 딱해서 그 자리에 가만히 있을 수 없는 심정',
      collocations: [{ jp: 'いたたまれない きもち', meaning: '안절부절못하는 심정' }, { jp: 'はずかしくて いたたまれない', meaning: '부끄러워 어쩔 줄 모르다' }],
      examples: [
        { jp: 'おおきな まちがいを して しまい、その ばに いたたまれませんでした。', romaji: 'ookina machigai o shite shimai, sono ba ni itatamaremasen deshita.', meaning: '큰 실수를 해 버려서 그 자리에 더는 서 있을 수가 없었습니다.' },
        { jp: 'こまって いる ひとを みると いたたまれなく なります。', romaji: 'komatte iru hito o miru to itatamarenaku narimasu.', meaning: '곤란해하는 사람을 보면 가만히 있지를 못하겠습니다.' },
        { jp: 'いたたまれない おもいで あたまを さげました。', romaji: 'itatamarenai omoi de atama o sagemashita.', meaning: '송구하고 민망한 마음으로 고개를 숙였습니다.' }
      ]
    },
    {
      id: 'ia_495', category: 'i_adj', jp: 'うるわしい', kanji: '麗しい', romaji: 'uruwashii', meaning: '아름답다 / 고귀하다 / 화목하다', emoji: '🌺',
      situation: ['일상대화'], level: 5,
      kanjiNote: '麗(고울 려) — 외모뿐 아니라 마음씨·우정 등이 맑고 아름다울 때 쓰는 품격 있는 표현',
      collocations: [{ jp: 'うるわしい ゆうじょう', meaning: '아름다운 우정' }, { jp: 'ごきげん うるわしく', meaning: '평안하고 기분 좋게' }],
      examples: [
        { jp: 'ふたりの うるわしい ゆうじょうに こころが あたたまりました。', romaji: 'futari no uruwashii yuujou ni kokoro ga atatamarimashita.', meaning: '두 사람의 아름다운 우정에 마음이 따뜻해졌습니다.' },
        { jp: 'うるわしい はなが にわいっぱいに さいて います。', romaji: 'uruwashii hana ga niwa ippai ni saite imasu.', meaning: '고운 꽃이 정원 가득 피어 있습니다.' },
        { jp: 'うるわしい すがたに みとれて しまいました。', romaji: 'uruwashii sugata ni mitorete shimaimashita.', meaning: '아름다운 자태에 넋을 잃고 바라보았습니다.' }
      ]
    },
    {
      id: 'ia_496', category: 'i_adj', jp: 'かまびすしい', kanji: '喧しい', romaji: 'kamabishii', meaning: '시끄럽다 / 떠들썩하다 / 요란하다', emoji: '📢',
      situation: ['일상대화'], level: 5,
      kanjiNote: '喧(지껄일 훤) — 여러 사람이나 새·벌레가 한꺼번에 떠들어 소란스러운 문어적 표현',
      collocations: [{ jp: 'せみの こえが かまびすしい', meaning: '매미 소리가 요란하다' }, { jp: 'ぎろんが かまびすしい', meaning: '논의가 시끌벅적하다' }],
      examples: [
        { jp: 'まなつの こうえんは せみの こえが かまびすしいです。', romaji: 'manatsu no kouen wa semi no koe ga kamabishii desu.', meaning: '한여름 공원은 매미 울음소리가 요란합니다.' },
        { jp: 'せけんでは その わだいで かまびすしく さわがれて います。', romaji: 'seken de wa sono wadai de kamabishiku sawagarete imasu.', meaning: '세간에서는 그 화제로 시끌벅적하게 떠들고 있습니다.' },
        { jp: 'かまびすしい とかいを はなれて しずかな やまへ いきます。', romaji: 'kamabishii tokai o hanarete shizukana yama e ikimasu.', meaning: '소란스러운 도시를 벗어나 조용한 산으로 갑니다.' }
      ]
    },
    {
      id: 'ia_497', category: 'i_adj', jp: 'こころにくい', kanji: '心憎い', romaji: 'kokoronikui', meaning: '센스 있다 / 기가 막히게 멋지다', emoji: '✨',
      situation: ['식당·카페', '쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '心(마음 심) + 憎(미워할 증) — "얄미울 정도로 세련되고 센스가 넘친다"는 칭찬어',
      collocations: [{ jp: 'こころにくい えんしゅつ', meaning: '센스 있는 연출' }, { jp: 'こころにくい サービス', meaning: '감탄할 만한 서비스' }],
      examples: [
        { jp: 'おさらの すみに さくらが えがかれて いて こころにくい えんしゅつです。', romaji: 'osara no sumi ni sakura ga egakarete ite kokoronikui enshutsu desu.', meaning: '접시 모서리에 벚꽃이 그려져 있어서 정말 센스 있는 연출입니다.' },
        { jp: 'てがきの メッセージカードを そえる なんて こころにくいですね。', romaji: 'tegaki no messeeji kaado o soeru nante kokoronikui desu ne.', meaning: '손글씨 메시지 카드를 곁들이다니 정말 센스가 넘치네요.' },
        { jp: 'こころにくい きくばりに かんどうしました。', romaji: 'kokoronikui kikubari ni kandou shimashita.', meaning: '기가 막히게 세심한 배려에 감동했습니다.' }
      ]
    },
    {
      id: 'ia_498', category: 'i_adj', jp: 'ほどよい', kanji: '程よい', romaji: 'hodoyoi', meaning: '알맞다 / 적당하다 / 기분 좋을 정도다', emoji: '⚖️',
      situation: ['식당·카페', '일상대화'], level: 5,
      kanjiNote: '程(정도 정) + 良い(좋을 량) — 지나치지도 모자라지도 않고 딱 좋을 때 쓰는 세련된 표현',
      collocations: [{ jp: 'ほどよい あまさ', meaning: '적당한 단맛' }, { jp: 'ほどよい つかれ', meaning: '기분 좋은 피로감' }],
      examples: [
        { jp: 'この ケーキは ほどよい あまさで いくつでも たべられます。', romaji: 'kono keeki wa hodoyoi amasa de ikutsu demo taberaremasu.', meaning: '이 케이크는 적당한 단맛이라 몇 개든 먹을 수 있습니다.' },
        { jp: 'たくさん さんぽして ほどよい つかれを かんじて います。', romaji: 'takusan sanpo shite hodoyoi tsukare o kanjite imasu.', meaning: '많이 산책해서 기분 좋은 피로감을 느끼고 있습니다.' },
        { jp: 'ほどよい おんどの おんせんに ゆっくり つかりました。', romaji: 'hodoyoi ondo no onsen ni yukkuri tsukarimashita.', meaning: '알맞은 온도의 온천에 느긋하게 몸을 담갔습니다.' }
      ]
    },
    {
      id: 'ia_499', category: 'i_adj', jp: 'ものすごい', kanji: '物凄い', romaji: 'monosugoi', meaning: '어마어마하다 / 엄청나다 / 대단하다', emoji: '🤯',
      situation: ['일상대화', '지하철에서'], level: 5,
      kanjiNote: '物(물건 물) + 凄(굉장할 처) — すごい를 한층 더 강조한 표현',
      collocations: [{ jp: 'ものすごい ひとごみ', meaning: '어마어마한 인파' }, { jp: 'ものすごい スピード', meaning: '엄청난 속도' }],
      examples: [
        { jp: 'まつりの かいじょうは ものすごい ひとごみでした。', romaji: 'matsuri no kaijou wa monosugoi hitogomi deshita.', meaning: '축제 행사장은 어마어마한 인파였습니다.' },
        { jp: 'ものすごい はやさで じかんが すぎて いきます。', romaji: 'monosugoi hayasa de jikan ga sugite ikimasu.', meaning: '엄청난 속도로 시간이 흘러갑니다.' },
        { jp: 'かれは ものすごい しゅうちゅうりょくを もって います。', romaji: 'kare wa monosugoi shuuchuuryoku o motte imasu.', meaning: '그는 대단한 집중력을 가지고 있습니다.' }
      ]
    },
    {
      id: 'ia_500', category: 'i_adj', jp: 'ぬけめない', kanji: '抜け目ない', romaji: 'nukemenai', meaning: '빈틈없다 / 약삭빠르다 / 치밀하다', emoji: '🦊',
      situation: ['쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '抜(뺄 발) + 目(눈 목) + 無(없을 무)',
      collocations: [{ jp: 'ぬけめない ひと', meaning: '빈틈없는 사람' }, { jp: 'ぬけめなく じゅんびする', meaning: '빈틈없이 챙기다' }],
      examples: [
        { jp: 'かれは セールと ポイントかんげんを ぬけめなく りようします。', romaji: 'kare wa seeru to pointo kangen o nukemenaku riyou shimasu.', meaning: '그는 세일과 포인트 적립을 빈틈없이 챙겨서 이용합니다.' },
        { jp: 'ぬけめない たいおうで トラブルを ふせぎました。', romaji: 'nukemenai taiou de toraburu o fusegimashita.', meaning: '치밀한 대응으로 문제를 미연에 방지했습니다.' },
        { jp: 'やさしい えがおを して いますが なかなか ぬけめない ひとです。', romaji: 'yasashii egao o shite imasu ga nakanaka nukemenai hito desu.', meaning: '상냥한 미소를 짓고 있지만 꽤 빈틈없는 사람입니다.' }
      ]
    }
  ];

  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(PART_5);
})(window);
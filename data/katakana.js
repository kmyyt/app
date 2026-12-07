// 가타카나 50음도 46자 데이터 + 6단계 연상기법 및 N4~N5 일상·여행 어휘 (window.KATAKANA_DATA)
(function (global) {
  const KATAKANA_DATA = [
    {
      id: "k_a",
      category: "katakana",
      row: "ア행",
      jp: "ア",
      romaji: "a",
      meaning: "아",
      pronTip: "입을 크게 벌려 '아'라고 맑고 짧게 발음합니다.",
      mnemonic: "도끼(Axe)의 날과 자루 모양을 떠올리며 '아(a)'로 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ア」의 연상 기법으로 알맞은 것은?",
        choices: ["도끼(Axe) 모양", "이글루 지붕", "우산 손잡이"],
        answer: 0
      },
      strokes: [
        { d: "M 22 26 L 78 26 L 54 50", tip: "1획: 가로선을 긋고 오른쪽 끝에서 왼쪽 아래로 꺾어 긋습니다." },
        { d: "M 48 44 C 46 62, 38 76, 26 84", tip: "2획: 중앙에서 왼쪽 아래로 부드럽게 휘어 내립니다." }
      ],
      words: [
        { emoji: "🍨", jp: "アイスクリーム", romaji: "aisukuriimu", meaning: "아이스크림" },
        { emoji: "❄️", jp: "エアコン", romaji: "eakon", meaning: "에어컨" },
        { emoji: "📱", jp: "アプリ", romaji: "apuri", meaning: "앱 / 애플리케이션" },
        { emoji: "🏨", jp: "アパート", romaji: "apaato", meaning: "아파트 / 연립주택" },
        { emoji: "🗺️", jp: "アクセス", romaji: "akusesu", meaning: "접근 / 오시는 길" }
      ],
      examples: [
        { jp: "コンビニで アイスクリームを かいます。", romaji: "konbini de aisukuriimu o kaimasu.", meaning: "편의점에서 아이스크림을 삽니다." },
        { jp: "へやの エアコンを つけます。", romaji: "heya no eakon o tsukemasu.", meaning: "방 에어컨을 켭니다." },
        { jp: "ちずの アプリを つかいます。", romaji: "chizu no apuri o tsukaimasu.", meaning: "지도 앱을 사용합니다." },
        { jp: "えきの ちかくの アパートに すんでいます。", romaji: "eki no chikaku no apaato ni sunde imasu.", meaning: "역 근처 아파트에 살고 있습니다." },
        { jp: "ホテルへの アクセスを しらべます。", romaji: "hoteru e no akusesu o shirabemasu.", meaning: "호텔로 가는 교통편을 찾아봅니다." }
      ]
    },
    {
      id: "k_i",
      category: "katakana",
      row: "ア행",
      jp: "イ",
      romaji: "i",
      meaning: "이",
      pronTip: "입꼬리를 옆으로 살짝 당기며 '이'라고 발음합니다.",
      mnemonic: "이젤(Easel)이 비스듬히 서 있는 모습으로 '이(i)'를 연상해 보세요.",
      mnemonicQuiz: {
        q: "「イ」의 연상 기법으로 알맞은 것은?",
        choices: ["비스듬히 선 이젤", "오징어 다리", "카메라 렌즈"],
        answer: 0
      },
      strokes: [
        { d: "M 68 20 C 54 36, 36 48, 20 56", tip: "1획: 오른쪽 위에서 왼쪽 아래로 비스듬히 긋습니다." },
        { d: "M 52 40 L 52 84", tip: "2획: 1획의 중간에서 아래로 곧게 세로선을 긋습니다." }
      ],
      words: [
        { emoji: "🚽", jp: "トイレ", romaji: "toire", meaning: "화장실" },
        { emoji: "🛜", jp: "ワイファイ", romaji: "waifai", meaning: "와이파이" },
        { emoji: "🎉", jp: "イベント", romaji: "ibento", meaning: "이벤트 / 행사" },
        { emoji: "🖼️", jp: "イラスト", romaji: "irasuto", meaning: "일러스트 / 그림" },
        { emoji: "🎤", jp: "インタビュー", romaji: "intabyuu", meaning: "인터뷰" }
      ],
      examples: [
        { jp: "すみません、トイレは どこですか。", romaji: "sumimasen, toire wa doko desu ka.", meaning: "실례합니다, 화장실은 어디입니까?" },
        { jp: "ここで むりょうの ワイファイが つかえます。", romaji: "koko de muryou no waifai ga tsukaemasu.", meaning: "여기서 무료 와이파이를 사용할 수 있습니다." },
        { jp: "しゅうまつに こうえんで イベントが あります。", romaji: "shuumatsu ni kouen de ibento ga arimasu.", meaning: "주말에 공원에서 행사가 있습니다." },
        { jp: "かわいい イラストの カードを かいます。", romaji: "kawaii irasuto no kaado o kaimasu.", meaning: "귀여운 일러스트 카드를 삽니다." },
        { jp: "えきの まえで インタビューを みました。", romaji: "eki no mae de intabyuu o mimashita.", meaning: "역 앞에서 인터뷰하는 것을 보았습니다." }
      ]
    },
    {
      id: "k_u",
      category: "katakana",
      row: "ア행",
      jp: "ウ",
      romaji: "u",
      meaning: "우",
      pronTip: "입술을 과하게 내밀지 않고 자연스럽게 '우'라고 발음합니다.",
      mnemonic: "히라가나 'う'에 각진 지붕을 씌운 모양으로 '우(u)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ウ」의 연상 기법으로 알맞은 것은?",
        choices: ["각진 지붕을 씌운 う", "둥근 공 모양", "지그재그 번개"],
        answer: 0
      },
      strokes: [
        { d: "M 50 16 L 50 32", tip: "1획: 위쪽 중앙에 짧은 세로선을 긋습니다." },
        { d: "M 26 32 L 26 52", tip: "2획: 왼쪽 세로 기둥을 짧게 긋습니다." },
        { d: "M 26 32 L 74 32 C 72 56, 58 74, 34 84", tip: "3획: 가로선을 긋고 오른쪽 끝에서 왼쪽 아래로 둥글게 내려 긋습니다." }
      ],
      words: [
        { emoji: "💁", jp: "ウエイトレス", romaji: "ueitoresu", meaning: "웨이트리스 / 종업원" },
        { emoji: "🪟", jp: "ウインドウ", romaji: "uindou", meaning: "창문 / 쇼윈도" },
        { emoji: "🌐", jp: "ウェブサイト", romaji: "webusaito", meaning: "웹사이트" },
        { emoji: "🧥", jp: "ウール", romaji: "uuru", meaning: "울 / 양모" },
        { emoji: "🥪", jp: "サンドイッチ", romaji: "sandoicchi", meaning: "샌드위치" }
      ],
      examples: [
        { jp: "ウエイトレスに メニューを もらいます。", romaji: "ueitoresu ni menyuu o moraimasu.", meaning: "종업원에게 메뉴판을 받습니다." },
        { jp: "ショーウインドウの ふくを みます。", romaji: "shoouindou no fuku o mimasu.", meaning: "쇼윈도의 옷을 구경합니다." },
        { jp: "ウェブサイトで ホテルを よやくします。", romaji: "webusaito de hoteru o yoyaku shimasu.", meaning: "웹사이트에서 호텔을 예약합니다." },
        { jp: "ウールの セーターは とても あたたかいです。", romaji: "uuru no seetaa wa totemo atatakai desu.", meaning: "울 스웨터는 매우 따뜻합니다." },
        { jp: "あさごはんに サンドイッチを たべます。", romaji: "asagohan ni sandoicchi o tabemasu.", meaning: "아침밥으로 샌드위치를 먹습니다." }
      ]
    },
    {
      id: "k_e",
      category: "katakana",
      row: "ア행",
      jp: "エ",
      romaji: "e",
      meaning: "에",
      pronTip: "입을 반쯤 열고 '에'라고 또렷하게 발음합니다.",
      mnemonic: "엘리베이터(Elevator) 문틀과 알파벳 I 모양으로 '에(e)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「エ」의 연상 기법으로 알맞은 것은?",
        choices: ["엘리베이터 문틀(I자 모양)", "사다리꼴 텐트", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 28 28 L 72 28", tip: "1획: 위 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 50 28 L 50 74", tip: "2획: 중앙에서 아래로 세로선을 긋습니다." },
        { d: "M 20 74 L 80 74", tip: "3획: 아래 가로선을 위보다 조금 넓게 긋습니다." }
      ],
      words: [
        { emoji: "🛗", jp: "エレベーター", romaji: "erebeetaa", meaning: "엘리베이터" },
        { emoji: "🪜", jp: "エスカレーター", romaji: "esukareetaa", meaning: "에스컬레이터" },
        { emoji: "🗺️", jp: "エリア", romaji: "eria", meaning: "구역 / 지역" },
        { emoji: "⛽", jp: "エネルギー", romaji: "enerugii", meaning: "에너지" },
        { emoji: "🦐", jp: "エビフライ", romaji: "ebifurai", meaning: "새우튀김" }
      ],
      examples: [
        { jp: "エレベーターで ごかいに あがります。", romaji: "erebeetaa de gokai ni agarimasu.", meaning: "엘리베이터로 5층에 올라갑니다." },
        { jp: "エスカレーターは ひだりがわに のります。", romaji: "esukareetaa wa hidarigawa ni norimasu.", meaning: "에스컬레이터는 왼쪽으로 탑니다." },
        { jp: "この エリアは ショップが おおいです。", romaji: "kono eria wa shoppu ga ooi desu.", meaning: "이 구역은 상점이 많습니다." },
        { jp: "おいしい ごはんを たべて エネルギーを つけます。", romaji: "oishii gohan o tabete enerugii o tsukemasu.", meaning: "맛있는 밥을 먹고 에너지를 보충합니다." },
        { jp: "ていしょくやで エビフライを たべます。", romaji: "teishokuya de ebifurai o tabemasu.", meaning: "정식집에서 새우튀김을 먹습니다." }
      ]
    },
    {
      id: "k_o",
      category: "katakana",
      row: "ア행",
      jp: "オ",
      romaji: "o",
      meaning: "오",
      pronTip: "입술을 둥글게 모아 '오'라고 발음합니다.",
      mnemonic: "오페라 가수가 팔을 벌리고 노래하는 모습으로 '오(o)'를 연상해 보세요.",
      mnemonicQuiz: {
        q: "「オ」의 연상 기법으로 알맞은 것은?",
        choices: ["팔을 벌린 오페라 가수", "물고기 비늘", "구부러진 낚싯대"],
        answer: 0
      },
      strokes: [
        { d: "M 22 36 L 78 36", tip: "1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 54 18 L 54 82 L 42 72", tip: "2획: 세로선을 내린 뒤 끝에서 왼쪽 위로 살짝 꺾어 올립니다." },
        { d: "M 52 40 C 42 54, 30 66, 20 74", tip: "3획: 교차점 부근에서 왼쪽 아래로 사선을 긋습니다." }
      ],
      words: [
        { emoji: "🍊", jp: "オレンジ", romaji: "orenji", meaning: "오렌지" },
        { emoji: "🍳", jp: "オムライス", romaji: "omuraisu", meaning: "오므라이스" },
        { emoji: "💻", jp: "オンライン", romaji: "onrain", meaning: "온라인" },
        { emoji: "🛎️", jp: "オーダー", romaji: "oodaa", meaning: "주문 / 오더" },
        { emoji: "📻", jp: "ラジオ", romaji: "rajio", meaning: "라디오" }
      ],
      examples: [
        { jp: "オレンジジュースを ひとつ ください。", romaji: "orenjijuusu o hitotsu kudasai.", meaning: "오렌지주스 하나 주세요." },
        { jp: "カフェで オムライスを たべます。", romaji: "kafe de omuraisu o tabemasu.", meaning: "카페에서 오므라이스를 먹습니다." },
        { jp: "オンラインで チケットを かいます。", romaji: "onrain de chiketto o kaimasu.", meaning: "온라인으로 티켓을 삽니다." },
        { jp: "タッチパネルで オーダーします。", romaji: "tacchipaneru de oodaa shimasu.", meaning: "터치패널로 주문합니다." },
        { jp: "あさ ラジオの ニュースを ききます。", romaji: "asa rajio no nyuusu o kikimasu.", meaning: "아침에 라디오 뉴스를 듣습니다." }
      ]
    },
    {
      id: "k_ka",
      category: "katakana",
      row: "カ행",
      jp: "カ",
      romaji: "ka",
      meaning: "카",
      pronTip: "'카'라고 가볍고 명료하게 발음합니다.",
      mnemonic: "히라가나 'か'에서 오른쪽 점을 뺀 각진 모양으로 '카(ka)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「カ」의 연상 기법으로 알맞은 것은?",
        choices: ["점을 뺀 각진 か", "두 줄 사다리", "네모난 상자"],
        answer: 0
      },
      strokes: [
        { d: "M 24 38 L 72 36 C 72 58, 68 74, 58 82 L 48 74", tip: "1획: 가로선 후 아래로 꺾어 내리고 끝을 안쪽으로 꺾습니다." },
        { d: "M 48 18 C 46 46, 36 68, 22 82", tip: "2획: 위에서 왼쪽 아래로 길게 꿰뚫어 긋습니다." }
      ],
      words: [
        { emoji: "💳", jp: "カード", romaji: "kaado", meaning: "카드 (신용·교통카드)" },
        { emoji: "📷", jp: "カメラ", romaji: "kamera", meaning: "카메라" },
        { emoji: "🍛", jp: "カレー", romaji: "karee", meaning: "카레" },
        { emoji: "☕", jp: "カフェ", romaji: "kafe", meaning: "카페" },
        { emoji: "🥤", jp: "カップ", romaji: "kappu", meaning: "컵" }
      ],
      examples: [
        { jp: "クレジットカードで はらえますか。", romaji: "kurejittokaado de haraemasu ka.", meaning: "신용카드로 결제할 수 있습니까?" },
        { jp: "カメラで きれいな けしきを とります。", romaji: "kamera de kirei na keshiki o torimasu.", meaning: "카메라로 예쁜 풍경을 찍습니다." },
        { jp: "ひるごはんに カレーライスを たべます。", romaji: "hirugohan ni kareeraisu o tabemasu.", meaning: "점심밥으로 카레라이스를 먹습니다." },
        { jp: "えきの まえの カフェで やすみます。", romaji: "eki no mae no kafe de yasumimasu.", meaning: "역 앞 카페에서 쉽니다." },
        { jp: "コンビニで カップラーメンを かいます。", romaji: "konbini de kappuraamen o kaimasu.", meaning: "편의점에서 컵라면을 삽니다." }
      ]
    },
    {
      id: "k_ki",
      category: "katakana",
      row: "カ행",
      jp: "キ",
      romaji: "ki",
      meaning: "키",
      pronTip: "'키'라고 맑게 발음합니다.",
      mnemonic: "열쇠(Key)의 윗부분 톱니 모양으로 '키(ki)'를 연상해 보세요.",
      mnemonicQuiz: {
        q: "「キ」의 연상 기법으로 알맞은 것은?",
        choices: ["열쇠(Key)의 톱니 모양", "우산 꼭지", "하트 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 26 34 L 70 28", tip: "1획: 위 가로선을 살짝 오른쪽 위로 긋습니다." },
        { d: "M 20 54 L 78 46", tip: "2획: 아래 가로선을 더 길게 긋습니다." },
        { d: "M 46 16 L 56 84", tip: "3획: 위에서 아래로 비스듬히 내려 긋습니다." }
      ],
      words: [
        { emoji: "🔑", jp: "キー", romaji: "kii", meaning: "열쇠 / 키" },
        { emoji: "🍳", jp: "キッチン", romaji: "kicchin", meaning: "주방 / 부엌" },
        { emoji: "👶", jp: "キッズ", romaji: "kizzu", meaning: "어린이 / 키즈" },
        { emoji: "🏕️", jp: "キャンプ", romaji: "kyanpu", meaning: "캠핑" },
        { emoji: "🍰", jp: "ケーキ", romaji: "keeki", meaning: "케이크" }
      ],
      examples: [
        { jp: "へやの ルームキーを うけとります。", romaji: "heya no ruumukii o uketorimasu.", meaning: "방 룸키를 받습니다." },
        { jp: "ホテルの へやに ちいさい キッチンが あります。", romaji: "hoteru no heya ni chiisai kicchin ga arimasu.", meaning: "호텔 방에 작은 주방이 있습니다." },
        { jp: "レストランに キッズメニューが あります。", romaji: "resutoran ni kizzumenyuu ga arimasu.", meaning: "레스토랑에 어린이 메뉴가 있습니다." },
        { jp: "なつやすみに かぞくと キャンプに いきます。", romaji: "natsuyasumi ni kazoku to kyanpu ni ikimasu.", meaning: "여름방학에 가족과 캠핑을 갑니다." },
        { jp: "たんじょうびに おいしい ケーキを たべます。", romaji: "tanjoubi ni oishii keeki o tabemasu.", meaning: "생일에 맛있는 케이크를 먹습니다." }
      ]
    },
    {
      id: "k_ku",
      category: "katakana",
      row: "カ행",
      jp: "ク",
      romaji: "ku",
      meaning: "쿠",
      pronTip: "입술을 과하게 둥글리지 않고 가볍게 '쿠'라고 발음합니다.",
      mnemonic: "쿠키(Cookie) 한 조각이 베어 먹힌 모양으로 '쿠(ku)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ク」의 연상 기법으로 알맞은 것은?",
        choices: ["베어 먹은 쿠키 조각", "십자가 모양", "네모난 창문"],
        answer: 0
      },
      strokes: [
        { d: "M 44 20 C 38 34, 30 46, 20 54", tip: "1획: 위에서 왼쪽 아래로 짧게 비스듬히 긋습니다." },
        { d: "M 42 28 L 72 28 C 66 54, 48 74, 26 84", tip: "2획: 가로선 후 왼쪽 아래로 길게 곡선을 내려 긋습니다." }
      ],
      words: [
        { emoji: "🎟️", jp: "クーポン", romaji: "kuupon", meaning: "쿠폰" },
        { emoji: "🏫", jp: "クラス", romaji: "kurasu", meaning: "반 / 클래스 / 수업" },
        { emoji: "🍪", jp: "クッキー", romaji: "kukkii", meaning: "쿠키" },
        { emoji: "🧼", jp: "クリーニング", romaji: "kuriiningu", meaning: "세탁 / 클리닝" },
        { emoji: "🚕", jp: "タクシー", romaji: "takushii", meaning: "택시" }
      ],
      examples: [
        { jp: "スマホの クーポンを みせます。", romaji: "sumaho no kuupon o misemasu.", meaning: "스마트폰 쿠폰을 보여줍니다." },
        { jp: "にほんごの クラスで ともだちが できました。", romaji: "nihongo no kurasu de tomodachi ga dekimashita.", meaning: "일본어 반에서 친구가 생겼습니다." },
        { jp: "おみやげに クッキーの はこを かいます。", romaji: "omiyage ni kukkii no hako o kaimasu.", meaning: "기념품으로 쿠키 상자를 삽니다." },
        { jp: "ホテルで シャツの クリーニングを たのみます。", romaji: "hoteru de shatsu no kuriiningu o tanomimasu.", meaning: "호텔에서 셔츠 세탁을 부탁합니다." },
        { jp: "えきから ホテルまで タクシーに のります。", romaji: "eki kara hoteru made takushii ni norimasu.", meaning: "역에서 호텔까지 택시를 탑니다." }
      ]
    },
    {
      id: "k_ke",
      category: "katakana",
      row: "カ행",
      jp: "ケ",
      romaji: "ke",
      meaning: "케",
      pronTip: "'케'라고 명료하게 발음합니다.",
      mnemonic: "케이크 조각을 옆에서 본 모양(K의 변형)으로 '케(ke)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ケ」의 연상 기법으로 알맞은 것은?",
        choices: ["옆에서 본 케이크 조각", "동그란 도넛", "별 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 40 18 C 36 34, 28 48, 20 56", tip: "1획: 왼쪽 위에서 아래로 비스듬히 긋습니다." },
        { d: "M 34 38 L 78 38", tip: "2획: 1획의 중간에서 오른쪽으로 가로선을 긋습니다." },
        { d: "M 58 38 C 56 58, 46 74, 32 84", tip: "3획: 가로선의 중간에서 아래로 휘어 내립니다." }
      ],
      words: [
        { emoji: "🍰", jp: "ケーキ", romaji: "keeki", meaning: "케이크" },
        { emoji: "🧳", jp: "ケース", romaji: "keesu", meaning: "케이스 / 상자" },
        { emoji: "🍅", jp: "ケチャップ", romaji: "kechappu", meaning: "케첩" },
        { emoji: "🎫", jp: "チケット", romaji: "chiketto", meaning: "티켓 / 표" },
        { emoji: "🛍️", jp: "マーケット", romaji: "maaketto", meaning: "시장 / 마켓" }
      ],
      examples: [
        { jp: "いちごの ケーキと コーヒーを ちゅうもんします。", romaji: "ichigo no keeki to koohii o chuumon shimasu.", meaning: "딸기 케이크와 커피를 주문합니다." },
        { jp: "めがねを ケースに いれます。", romaji: "megane o keesu ni iremasu.", meaning: "안경을 케이스에 넣습니다." },
        { jp: "ポテトに ケチャップを つけます。", romaji: "poteto ni kechappu o tsukemasu.", meaning: "감자튀김에 케첩을 찍습니다." },
        { jp: "びじゅつかんの チケットを かいます。", romaji: "bijutsukan no chiketto o kaimasu.", meaning: "미술관 티켓을 삽니다." },
        { jp: "あさ マーケットで くだものを かいます。", romaji: "asa maaketto de kudamono o kaimasu.", meaning: "아침에 마켓에서 과일을 삽니다." }
      ]
    },
    {
      id: "k_ko",
      category: "katakana",
      row: "カ행",
      jp: "コ",
      romaji: "ko",
      meaning: "코",
      pronTip: "'코'라고 가볍게 발음합니다.",
      mnemonic: "코너(Corner) 모서리가 ㄱ자로 꺾인 모양으로 '코(ko)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「コ」의 연상 기법으로 알맞은 것은?",
        choices: ["ㄱ자로 꺾인 코너(Corner)", "세로로 긴 기둥", "X자 교차로"],
        answer: 0
      },
      strokes: [
        { d: "M 26 30 L 72 30 L 72 72", tip: "1획: 오른쪽으로 긋고 모서리에서 아래로 직각으로 내립니다." },
        { d: "M 24 72 L 72 72", tip: "2획: 아래 가로선을 긋고 1획 끝과 맞춥니다." }
      ],
      words: [
        { emoji: "☕", jp: "コーヒー", romaji: "koohii", meaning: "커피" },
        { emoji: "🏪", jp: "コンビニ", romaji: "konbini", meaning: "편의점" },
        { emoji: "🥤", jp: "コーラ", romaji: "koora", meaning: "콜라" },
        { emoji: "🪙", jp: "コインロッカー", romaji: "koinrokkaa", meaning: "코인라커 (물품보관함)" },
        { emoji: "🧥", jp: "コート", romaji: "kooto", meaning: "코트 / 외투" }
      ],
      examples: [
        { jp: "あさ あたたかい コーヒーを のみます。", romaji: "asa atatakai koohii o nomimasu.", meaning: "아침에 따뜻한 커피를 마십니다." },
        { jp: "コンビニで おにぎりと おちゃを かいます。", romaji: "konbini de onigiri to ocha o kaimasu.", meaning: "편의점에서 주먹밥과 차를 삽니다." },
        { jp: "つめたい コーラを のみたいです。", romaji: "tsumetai koora o nomitai desu.", meaning: "차가운 콜라를 마시고 싶습니다." },
        { jp: "えきの コインロッカーに にもつを いれます。", romaji: "eki no koinrokkaa ni nimotsu o iremasu.", meaning: "역 코인라커에 짐을 넣습니다." },
        { jp: "さむいので コートを きて でかけます。", romaji: "samui node kooto o kite dekakemasu.", meaning: "추워서 코트를 입고 외출합니다." }
      ]
    },
    {
      id: "k_sa",
      category: "katakana",
      row: "サ행",
      jp: "サ",
      romaji: "sa",
      meaning: "사",
      pronTip: "'사'라고 맑게 발음합니다.",
      mnemonic: "풀 초(艹) 모양에서 온 글자로, 샐러드(Salad) 풀잎을 떠올려 보세요.",
      mnemonicQuiz: {
        q: "「サ」의 연상 기법으로 알맞은 것은?",
        choices: ["풀 초(艹) 모양의 샐러드 풀잎", "둥근 접시", "지그재그 계단"],
        answer: 0
      },
      strokes: [
        { d: "M 20 40 L 80 40", tip: "1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 38 22 L 38 56", tip: "2획: 왼쪽 세로선을 위에서 아래로 긋습니다." },
        { d: "M 62 18 L 62 46 C 62 66, 52 78, 36 84", tip: "3획: 오른쪽 세로선을 길게 내려 왼쪽 아래로 휘어 긋습니다." }
      ],
      words: [
        { emoji: "🥗", jp: "サラダ", romaji: "sarada", meaning: "샐러드" },
        { emoji: "📏", jp: "サイズ", romaji: "saizu", meaning: "사이즈 / 크기" },
        { emoji: "💁", jp: "サービス", romaji: "saabisu", meaning: "서비스" },
        { emoji: "🥪", jp: "サンドイッチ", romaji: "sandoicchi", meaning: "샌드위치" },
        { emoji: "⚽", jp: "サッカー", romaji: "sakkaa", meaning: "축구" }
      ],
      examples: [
        { jp: "やさいの サラダを ちゅうもんします。", romaji: "yasai no sarada o chuumon shimasu.", meaning: "야채 샐러드를 주문합니다." },
        { jp: "もう すこし おおきい サイズは ありますか。", romaji: "mou sukoshi ookii saizu wa arimasu ka.", meaning: "조금 더 큰 사이즈가 있습니까?" },
        { jp: "この ホテルは サービスが とても いいです。", romaji: "kono hoteru wa saabisu ga totemo ii desu.", meaning: "이 호텔은 서비스가 매우 좋습니다." },
        { jp: "えきで サンドイッチを かいました。", romaji: "eki de sandoicchi o kaimashita.", meaning: "역에서 샌드위치를 샀습니다." },
        { jp: "テレビで サッカーの しあいを みます。", romaji: "terebi de sakkaa no shiai o mimasu.", meaning: "TV로 축구 시합을 봅니다." }
      ]
    },
    {
      id: "k_si",
      category: "katakana",
      row: "サ행",
      jp: "シ",
      romaji: "shi",
      meaning: "시",
      pronTip: "'시'라고 부드럽게 발음합니다.",
      mnemonic: "웃는 얼굴(ツ와 구분: シ는 점 두 개가 세로로 나란하고 아래에서 위로 올림)로 기억해 보세요.",
      mnemonicQuiz: {
        q: "「シ」와 「ツ」를 구별하는 필순 팁으로 알맞은 것은?",
        choices: ["점 두 개가 세로로 쌓이고 아래에서 위로 긋는다", "점 두 개가 가로로 나란하고 위에서 아래로 긋는다", "가로선 한 줄만 긋는다"],
        answer: 0
      },
      strokes: [
        { d: "M 28 24 L 40 32", tip: "1획: 위쪽 점을 왼쪽 위에서 오른쪽 아래로 찍습니다." },
        { d: "M 22 44 L 34 52", tip: "2획: 1획 바로 아래에 두 번째 점을 찍습니다." },
        { d: "M 30 78 C 50 68, 66 52, 78 30", tip: "3획: 왼쪽 아래에서 오른쪽 위로 길게 쓸어 올립니다." }
      ],
      words: [
        { emoji: "👕", jp: "シャツ", romaji: "shatsu", meaning: "셔츠" },
        { emoji: "🚿", jp: "シャワー", romaji: "shawaa", meaning: "샤워" },
        { emoji: "🛍️", jp: "ショッピング", romaji: "shoppingu", meaning: "쇼핑" },
        { emoji: "🚉", jp: "システム", romaji: "shisutemu", meaning: "시스템" },
        { emoji: "🚕", jp: "タクシー", romaji: "takushii", meaning: "택시" }
      ],
      examples: [
        { jp: "しろい シャツを まいにち きます。", romaji: "shiroi shatsu o mainichi kimasu.", meaning: "하얀 셔츠를 매일 입습니다." },
        { jp: "よる シャワーを あびて ねます。", romaji: "yoru shawaa o abite nemasu.", meaning: "밤에 샤워를 하고 잡니다." },
        { jp: "しんじゅくで ショッピングを たのしみます。", romaji: "shinjuku de shoppingu o tanoshimimasu.", meaning: "신주쿠에서 쇼핑을 즐깁니다." },
        { jp: "きっぷを かう システムは かんたんです。", romaji: "kippu o kau shisutemu wa kantan desu.", meaning: "표를 사는 시스템은 간단합니다." },
        { jp: "くうこうまで タクシーで いきます。", romaji: "kuukou made takushii de ikimasu.", meaning: "공항까지 택시로 갑니다." }
      ]
    },
    {
      id: "k_su",
      category: "katakana",
      row: "サ행",
      jp: "ス",
      romaji: "su",
      meaning: "스",
      pronTip: "'우'보다 '으'에 가깝게 가볍게 '스'라고 발음합니다.",
      mnemonic: "스키(Ski)를 타고 내려오며 다리를 뻗은 모습으로 '스(su)'를 연상해 보세요.",
      mnemonicQuiz: {
        q: "「ス」의 연상 기법으로 알맞은 것은?",
        choices: ["스키를 타고 내려오는 모습", "네모난 창틀", "두 개의 원"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 70 28 C 62 50, 44 68, 22 82", tip: "1획: 가로선 후 오른쪽 끝에서 왼쪽 아래로 꺾어 내려 긋습니다." },
        { d: "M 52 54 L 78 80", tip: "2획: 중간에서 오른쪽 아래로 다리를 뻗듯 긋습니다." }
      ],
      words: [
        { emoji: "🛒", jp: "スーパー", romaji: "suupaa", meaning: "슈퍼마켓" },
        { emoji: "📱", jp: "スマホ", romaji: "sumaho", meaning: "스마트폰" },
        { emoji: "🧳", jp: "スーツケース", romaji: "suutsukeesu", meaning: "여행용 캐리어" },
        { emoji: "🥩", jp: "ステーキ", romaji: "suteeki", meaning: "스테이크" },
        { emoji: "🥄", jp: "スプーン", romaji: "supuun", meaning: "숟가락 / 스푼" }
      ],
      examples: [
        { jp: "スーパーで おかしと くだものを かいます。", romaji: "suupaa de okashi to kudamono o kaimasu.", meaning: "슈퍼에서 과자와 과일을 삽니다." },
        { jp: "スマホで えきの じかんを しらべます。", romaji: "sumaho de eki no jikan o shirabemasu.", meaning: "스마트폰으로 열차 시간을 찾아봅니다." },
        { jp: "ホテルに スーツケースを あずけます。", romaji: "hoteru ni suutsukeesu o azukemasu.", meaning: "호텔에 캐리어를 맡깁니다." },
        { jp: "ばんごはんに ステーキを たべます。", romaji: "bangohan ni suteeki o tabemasu.", meaning: "저녁밥으로 스테이크를 먹습니다." },
        { jp: "すみません、スプーンを ひとつ ください。", romaji: "sumimasen, supuun o hitotsu kudasai.", meaning: "실례합니다, 숟가락 하나 주세요." }
      ]
    },
    {
      id: "k_se",
      category: "katakana",
      row: "サ행",
      jp: "セ",
      romaji: "se",
      meaning: "세",
      pronTip: "'세'라고 깔끔하게 발음합니다.",
      mnemonic: "히라가나 'せ'에서 오른쪽 세로획을 생략하고 각지게 쓴 모양입니다.",
      mnemonicQuiz: {
        q: "「セ」의 연상 기법으로 알맞은 것은?",
        choices: ["히라가나 せ를 각지게 줄인 모양", "동그란 시계", "X자 가위"],
        answer: 0
      },
      strokes: [
        { d: "M 20 44 L 78 36 L 62 56", tip: "1획: 왼쪽에서 오른쪽 위로 가로선을 긋고 끝을 안쪽으로 꺾습니다." },
        { d: "M 38 20 L 38 68 C 38 78, 50 80, 74 78", tip: "2획: 세로선을 내린 뒤 아래에서 오른쪽으로 꺾어 긋습니다." }
      ],
      words: [
        { emoji: "🏷️", jp: "セール", romaji: "seeru", meaning: "세일 / 할인" },
        { emoji: "🍱", jp: "セット", romaji: "setto", meaning: "세트 (메뉴 등)" },
        { emoji: "🧶", jp: "セーター", romaji: "seetaa", meaning: "스웨터" },
        { emoji: "🏢", jp: "センター", romaji: "sentaa", meaning: "센터 / 중심" },
        { emoji: "💬", jp: "メッセージ", romaji: "messeeji", meaning: "메시지" }
      ],
      examples: [
        { jp: "デパートで ふゆの セールを しています。", romaji: "depaato de fuyu no seeru o shite imasu.", meaning: "백화점에서 겨울 세일을 하고 있습니다." },
        { jp: "ランチの セットを ちゅうもんします。", romaji: "ranchi no setto o chuumon shimasu.", meaning: "런치 세트를 주문합니다." },
        { jp: "あかい セーターを かって きます。", romaji: "akai seetaa o katte kimasu.", meaning: "빨간 스웨터를 사 옵니다." },
        { jp: "えきの かんこうあんないセンターへ いきます。", romaji: "eki no kankouannaisentaa e ikimasu.", meaning: "역 관광안내센터에 갑니다." },
        { jp: "ともだちに メッセージを おくります。", romaji: "tomodachi ni messeeji o okurimasu.", meaning: "친구에게 메시지를 보냅니다." }
      ]
    },
    {
      id: "k_so",
      category: "katakana",
      row: "サ행",
      jp: "ソ",
      romaji: "so",
      meaning: "소",
      pronTip: "'소'라고 또렷하게 발음합니다.",
      mnemonic: "점 하나와 내려긋는 획(ン과 구분: ソ는 위에서 아래로 내림)으로 '소(so)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ソ」와 「ン」을 구별하는 필순 팁으로 알맞은 것은?",
        choices: ["점 하나를 찍고 위에서 아래로 내려 긋는다", "점 하나를 찍고 아래에서 위로 쓸어 올린다", "가로선 두 개를 긋는다"],
        answer: 0
      },
      strokes: [
        { d: "M 28 26 L 38 44", tip: "1획: 왼쪽 위에 점을 위에서 아래로 찍습니다." },
        { d: "M 72 24 C 66 50, 50 70, 30 82", tip: "2획: 오른쪽 위에서 왼쪽 아래로 길게 내려 긋습니다." }
      ],
      words: [
        { emoji: "🍦", jp: "ソフトクリーム", romaji: "sofutokuriimu", meaning: "소프트아이스크림" },
        { emoji: "🛋️", jp: "ソファ", romaji: "sofa", meaning: "소파" },
        { emoji: "🥫", jp: "ソース", romaji: "soosu", meaning: "소스" },
        { emoji: "🧦", jp: "ソックス", romaji: "sokkusu", meaning: "양말" },
        { emoji: "🏖️", jp: "リゾート", romaji: "rizooto", meaning: "리조트" }
      ],
      examples: [
        { jp: "ほっかいどうの ソフトクリームは おいしいです。", romaji: "hokkaidou no sofutokuriimu wa oishii desu.", meaning: "홋카이도 소프트아이스크림은 맛있습니다." },
        { jp: "ロビーの ソファに すわって まちます。", romaji: "robii no sofa ni suwatte machimasu.", meaning: "로비 소파에 앉아서 기다립니다." },
        { jp: "とんかつに ソースを かけます。", romaji: "tonkatsu ni soosu o kakemasu.", meaning: "돈가스에 소스를 뿌립니다." },
        { jp: "あたたかい ソックスを かいます。", romaji: "atatakai sokkusu o kaimasu.", meaning: "따뜻한 양말을 삽니다." },
        { jp: "うみの まえの リゾートホテルに とまります。", romaji: "umi no mae no rizootohoteru ni tomarimasu.", meaning: "바다 앞 리조트 호텔에 묵습니다." }
      ]
    },
    {
      id: "k_ta",
      category: "katakana",
      row: "タ행",
      jp: "タ",
      romaji: "ta",
      meaning: "타",
      pronTip: "'타'라고 발음합니다.",
      mnemonic: "한자 저녁 석(夕) 모양을 떠올리며 '타(ta)'로 기억해 보세요.",
      mnemonicQuiz: {
        q: "「タ」의 연상 기법으로 알맞은 것은?",
        choices: ["한자 저녁 석(夕) 모양", "동그란 바퀴", "세 줄 사다리"],
        answer: 0
      },
      strokes: [
        { d: "M 46 18 C 40 34, 30 48, 20 56", tip: "1획: 위에서 왼쪽 아래로 비스듬히 긋습니다." },
        { d: "M 44 26 L 72 26 C 66 54, 48 74, 24 84", tip: "2획: 가로선 후 왼쪽 아래로 길게 곡선을 내려 긋습니다." },
        { d: "M 36 44 L 54 56", tip: "3획: 안쪽에 짧은 점을 비스듬히 찍습니다." }
      ],
      words: [
        { emoji: "🚕", jp: "タクシー", romaji: "takushii", meaning: "택시" },
        { emoji: "🗼", jp: "タワー", romaji: "tawaa", meaning: "타워 / 탑" },
        { emoji: "🛁", jp: "タオル", romaji: "taoru", meaning: "수건 / 타월" },
        { emoji: "⏱️", jp: "タイム", romaji: "taimu", meaning: "시간 / 타임" },
        { emoji: "🍝", jp: "パスタ", romaji: "pasuta", meaning: "파스타" }
      ],
      examples: [
        { jp: "えきの まえから タクシーに のります。", romaji: "eki no mae kara takushii ni norimasu.", meaning: "역 앞에서 택시를 탑니다." },
        { jp: "とうきょうタワーの うえから まちを みます。", romaji: "toukyoutawaa no ue kara machi o mimasu.", meaning: "도쿄타워 위에서 거리를 봅니다." },
        { jp: "ホテルの へやに タオルが あります。", romaji: "hoteru no heya ni taoru ga arimasu.", meaning: "호텔 방에 수건이 있습니다." },
        { jp: "ひるは ランチタイムで おみせが こみます。", romaji: "hiru wa ranchitaimu de omise ga komimasu.", meaning: "낮에는 런치타임이라 가게가 붐빕니다." },
        { jp: "イタリアンレストランで パスタを たべます。", romaji: "itarianresutoran de pasuta o tabemasu.", meaning: "이탈리안 레스토랑에서 파스타를 먹습니다." }
      ]
    },
    {
      id: "k_ti",
      category: "katakana",
      row: "タ행",
      jp: "チ",
      romaji: "chi",
      meaning: "치",
      pronTip: "'치'라고 발음합니다.",
      mnemonic: "치어리더가 팔을 벌리고 한 다리를 든 모습(한자 千 모양)으로 '치(chi)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「チ」의 연상 기법으로 알맞은 것은?",
        choices: ["한자 일천 천(千) 모양의 치어리더", "네모난 상자", "물결 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 64 20 C 52 24, 38 28, 26 30", tip: "1획: 위쪽 짧은 가로선을 오른쪽에서 왼쪽으로 긋습니다." },
        { d: "M 20 48 L 80 48", tip: "2획: 가운데 긴 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 50 26 L 50 52 C 50 68, 42 78, 30 84", tip: "3획: 중앙 세로선을 내린 뒤 아래에서 왼쪽으로 휘어 긋습니다." }
      ],
      words: [
        { emoji: "🎫", jp: "チケット", romaji: "chiketto", meaning: "티켓 / 입장권" },
        { emoji: "🧀", jp: "チーズ", romaji: "chiizu", meaning: "치즈" },
        { emoji: "🍗", jp: "チキン", romaji: "chikin", meaning: "치킨 / 닭고기" },
        { emoji: "✅", jp: "チェックイン", romaji: "chekkuin", meaning: "체크인" },
        { emoji: "🥪", jp: "サンドイッチ", romaji: "sandoicchi", meaning: "샌드위치" }
      ],
      examples: [
        { jp: "えいがかんの チケットを よやくします。", romaji: "eigakan no chiketto o yoyaku shimasu.", meaning: "영화관 티켓을 예약합니다." },
        { jp: "チーズが たっぷりの ピザを たべます。", romaji: "chiizu ga tappuri no piza o tabemasu.", meaning: "치즈가 듬뿍 든 피자를 먹습니다." },
        { jp: "コンビニで フライドチキンを かいます。", romaji: "konbini de furaidochikin o kaimasu.", meaning: "편의점에서 프라이드치킨을 삽니다." },
        { jp: "さんじに ホテルに チェックインします。", romaji: "sanji ni hoteru ni chekkuin shimasu.", meaning: "3시에 호텔에 체크인합니다." },
        { jp: "こうえんで サンドイッチを たべます。", romaji: "kouen de sandoicchi o tabemasu.", meaning: "공원에서 샌드위치를 먹습니다." }
      ]
    },
    {
      id: "k_tu",
      category: "katakana",
      row: "タ행",
      jp: "ツ",
      romaji: "tsu",
      meaning: "츠",
      pronTip: "'우'보다 '으'에 가깝게 가볍게 '츠'라고 발음합니다.",
      mnemonic: "점 두 개가 가로로 나란히 있고 위에서 아래로 긋습니다(シ와 반대 방향).",
      mnemonicQuiz: {
        q: "「ツ」를 바르게 쓰는 방법은?",
        choices: ["점 두 개가 가로로 나란하고 위에서 아래로 긋는다", "점 두 개가 세로로 쌓이고 아래에서 위로 올린다", "세로선 하나만 긋는다"],
        answer: 0
      },
      strokes: [
        { d: "M 24 26 L 32 42", tip: "1획: 왼쪽 점을 위에서 아래로 찍습니다." },
        { d: "M 44 22 L 52 38", tip: "2획: 오른쪽 옆에 두 번째 점을 위에서 아래로 찍습니다." },
        { d: "M 74 24 C 66 52, 50 72, 30 82", tip: "3획: 오른쪽 위에서 왼쪽 아래로 길게 내려 긋습니다." }
      ],
      words: [
        { emoji: "🧳", jp: "ツアー", romaji: "tsuaa", meaning: "투어 / 단체 여행" },
        { emoji: "👕", jp: "Tシャツ", romaji: "tiishatsu", meaning: "티셔츠" },
        { emoji: "🥾", jp: "ブーツ", romaji: "buutsu", meaning: "부츠" },
        { emoji: "🥗", jp: "フルーツ", romaji: "furuutsu", meaning: "과일 / 후르츠" },
        { emoji: "🏅", jp: "スポーツ", romaji: "supootsu", meaning: "스포츠 / 운동" }
      ],
      examples: [
        { jp: "バスツアーで ふじさんへ いきます。", romaji: "basutsuaa de fujisan e ikimasu.", meaning: "버스 투어로 후지산에 갑니다." },
        { jp: "おみやげに にほんの Tシャツを かいます。", romaji: "omiyage ni nihon no tiishatsu o kaimasu.", meaning: "기념품으로 일본 티셔츠를 삽니다." },
        { jp: "ふゆは あたたかい ブーツを はきます。", romaji: "fuyu wa atatakai buutsu o hakimasu.", meaning: "겨울에는 따뜻한 부츠를 신습니다." },
        { jp: "あさごはんに フルーツを たべます。", romaji: "asagohan ni furuutsu o tabemasu.", meaning: "아침밥으로 과일을 먹습니다." },
        { jp: "しゅうまつに スポーツを します。", romaji: "shuumatsu ni supootsu o shimasu.", meaning: "주말에 운동을 합니다." }
      ]
    },
    {
      id: "k_te",
      category: "katakana",
      row: "タ행",
      jp: "テ",
      romaji: "te",
      meaning: "테",
      pronTip: "'테'라고 발음합니다.",
      mnemonic: "테이블(Table) 윗판과 다리 모양으로 '테(te)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「テ」의 연상 기법으로 알맞은 것은?",
        choices: ["테이블 윗판과 다리 모양", "동그란 접시", "삼각형 지붕"],
        answer: 0
      },
      strokes: [
        { d: "M 28 26 L 72 26", tip: "1획: 위쪽 짧은 가로선을 긋습니다." },
        { d: "M 20 46 L 80 46", tip: "2획: 아래쪽 긴 가로선을 긋습니다." },
        { d: "M 50 46 C 50 64, 42 76, 30 84", tip: "3획: 가운데에서 아래로 내려 왼쪽으로 살짝 휘어 긋습니다." }
      ],
      words: [
        { emoji: "🍽️", jp: "テーブル", romaji: "teeburu", meaning: "테이블 / 식탁" },
        { emoji: "📺", jp: "テレビ", romaji: "terebi", meaning: "텔레비전 / TV" },
        { emoji: "📝", jp: "テスト", romaji: "tesuto", meaning: "시험 / 테스트" },
        { emoji: "🧻", jp: "ティッシュ", romaji: "tisshu", meaning: "티슈 / 휴지" },
        { emoji: "🏨", jp: "ホテル", romaji: "hoteru", meaning: "호텔" }
      ],
      examples: [
        { jp: "まどがわの テーブルに すわります。", romaji: "madogawa no teeburu ni suwarimasu.", meaning: "창가 테이블에 앉습니다." },
        { jp: "ホテルの へやで テレビを みます。", romaji: "hoteru no heya de terebi o mimasu.", meaning: "호텔 방에서 TV를 봅니다." },
        { jp: "あした にほんごの テストが あります。", romaji: "ashita nihongo no tesuto ga arimasu.", meaning: "내일 일본어 시험이 있습니다." },
        { jp: "かばんに ポケットティッシュを いれます。", romaji: "kaban ni pokettotisshu o iremasu.", meaning: "가방에 휴대용 티슈를 넣습니다." },
        { jp: "えきの まえの ホテルに とまります。", romaji: "eki no mae no hoteru ni tomarimasu.", meaning: "역 앞 호텔에 묵습니다." }
      ]
    },
    {
      id: "k_to",
      category: "katakana",
      row: "タ행",
      jp: "ト",
      romaji: "to",
      meaning: "토",
      pronTip: "'토'라고 발음합니다.",
      mnemonic: "토템폴(Totem pole) 기둥에 가지가 뻗은 모양으로 '토(to)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ト」의 연상 기법으로 알맞은 것은?",
        choices: ["가지가 뻗은 토템폴 기둥", "둥근 바퀴", "지그재그 길"],
        answer: 0
      },
      strokes: [
        { d: "M 42 18 L 42 84", tip: "1획: 세로선을 위에서 아래로 곧게 긋습니다." },
        { d: "M 42 44 L 74 58", tip: "2획: 세로선의 중간에서 오른쪽 아래로 비스듬히 긋습니다." }
      ],
      words: [
        { emoji: "🚻", jp: "トイレ", romaji: "toire", meaning: "화장실" },
        { emoji: "🍅", jp: "トマト", romaji: "tomato", meaning: "토마토" },
        { emoji: "🍞", jp: "トースト", romaji: "toosuto", meaning: "토스트" },
        { emoji: "🚃", jp: "トレイン", romaji: "torein", meaning: "열차 / 트레인" },
        { emoji: "🎁", jp: "プレゼント", romaji: "purezento", meaning: "선물" }
      ],
      examples: [
        { jp: "えきの トイレを さがしています。", romaji: "eki no toire o sagashite imasu.", meaning: "역 화장실을 찾고 있습니다." },
        { jp: "あかい トマトが 大好きです。", romaji: "akai tomato ga daisuki desu.", meaning: "빨간 토마토를 매우 좋아합니다." },
        { jp: "あさごはんに トーストと コーヒーを たべます。", romaji: "asagohan ni toosuto to koohii o tabemasu.", meaning: "아침밥으로 토스트와 커피를 먹습니다." },
        { jp: "くうこうから トレインに のります。", romaji: "kuukou kara torein ni norimasu.", meaning: "공항에서 열차를 탑니다." },
        { jp: "ともだちに プレゼントを わたします。", romaji: "tomodachi ni purezento o watashimasu.", meaning: "친구에게 선물을 건네줍니다." }
      ]
    },
    {
      id: "k_na",
      category: "katakana",
      row: "ナ행",
      jp: "ナ",
      romaji: "na",
      meaning: "나",
      pronTip: "'나'라고 맑게 발음합니다.",
      mnemonic: "나이프(Knife) 손잡이와 칼날 모양으로 '나(na)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ナ」의 연상 기법으로 알맞은 것은?",
        choices: ["나이프(Knife) 모양", "동그란 사과", "네모난 창틀"],
        answer: 0
      },
      strokes: [
        { d: "M 20 42 L 80 42", tip: "1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 52 18 L 52 46 C 52 64, 42 76, 28 84", tip: "2획: 세로선을 내린 뒤 아래에서 왼쪽으로 휘어 긋습니다." }
      ],
      words: [
        { emoji: "🍴", jp: "ナイフ", romaji: "naifu", meaning: "나이프 / 식칼" },
        { emoji: "🍌", jp: "バナナ", romaji: "banana", meaning: "바나나" },
        { emoji: "🧭", jp: "ナビ", romaji: "nabi", meaning: "내비게이션 / 길안내" },
        { emoji: "🔢", jp: "ナンバー", romaji: "nanbaa", meaning: "번호 / 넘버" },
        { emoji: "🍩", jp: "ドーナツ", romaji: "doonatsu", meaning: "도넛" }
      ],
      examples: [
        { jp: "ナイフと フォークで ステーキを たべます。", romaji: "naifu to fooku de suteeki o tabemasu.", meaning: "나이프와 포크로 스테이크를 먹습니다." },
        { jp: "あまい バナナを かいます。", romaji: "amai banana o kaimasu.", meaning: "달콤한 바나나를 삽니다." },
        { jp: "スマホの ナビを みて あるきます。", romaji: "sumaho no nabi o mite arukimasu.", meaning: "스마트폰 내비게이션을 보며 걷습니다." },
        { jp: "バスの ナンバーを かくにんします。", romaji: "basu no nanbaa o kakunin shimasu.", meaning: "버스 번호를 확인합니다." },
        { jp: "おやつに ドーナツを たべます。", romaji: "oyatsu ni doonatsu o tabemasu.", meaning: "간식으로 도넛을 먹습니다." }
      ]
    },
    {
      id: "k_ni",
      category: "katakana",
      row: "ナ행",
      jp: "ニ",
      romaji: "ni",
      meaning: "니",
      pronTip: "'니'라고 발음합니다.",
      mnemonic: "한자 두 이(二)와 바늘(Needle) 두 개 모양으로 '니(ni)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ニ」의 연상 기법으로 알맞은 것은?",
        choices: ["바늘 두 개(한자 二) 모양", "동그란 공", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 28 36 L 72 36", tip: "1획: 위쪽 짧은 가로선을 긋습니다." },
        { d: "M 20 68 L 80 68", tip: "2획: 아래쪽 긴 가로선을 긋습니다." }
      ],
      words: [
        { emoji: "📰", jp: "ニュース", romaji: "nyuusu", meaning: "뉴스" },
        { emoji: "👟", jp: "スニーカー", romaji: "suniikaa", meaning: "운동화 / 스니커즈" },
        { emoji: "🏪", jp: "コンビニ", romaji: "konbini", meaning: "편의점" },
        { emoji: "👔", jp: "ユニフォーム", romaji: "yunifoomu", meaning: "유니폼" },
        { emoji: "🧶", jp: "ニット", romaji: "nitto", meaning: "니트" }
      ],
      examples: [
        { jp: "あさ てんきの ニュースを みます。", romaji: "asa tenki no nyuusu o mimasu.", meaning: "아침에 날씨 뉴스를 봅니다." },
        { jp: "りょこうでは あるきやすい スニーカーを はきます。", romaji: "ryokou de wa arukiyasui suniikaa o hakimasu.", meaning: "여행에서는 걷기 편한 운동화를 신습니다." },
        { jp: "ホテルの となりに コンビニが あります。", romaji: "hoteru no tonari ni konbini ga arimasu.", meaning: "호텔 옆에 편의점이 있습니다." },
        { jp: "おみせの ひとが ユニフォームを きて います。", romaji: "omise no hito ga yunifoomu o kite imasu.", meaning: "가게 직원이 유니폼을 입고 있습니다." },
        { jp: "あたたかい ニットを かいます。", romaji: "atatakai nitto o kaimasu.", meaning: "따뜻한 니트를 삽니다." }
      ]
    },
    {
      id: "k_nu",
      category: "katakana",
      row: "ナ행",
      jp: "ヌ",
      romaji: "nu",
      meaning: "누",
      pronTip: "'누'라고 발음합니다.",
      mnemonic: "젓가락으로 국수(Noodles)를 집어 교차한 모양으로 '누(nu)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヌ」의 연상 기법으로 알맞은 것은?",
        choices: ["국수(Noodles)를 집은 교차 모양", "네모난 상자", "동그란 달"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 72 28 C 64 52, 46 70, 22 82", tip: "1획: 가로선 후 왼쪽 아래로 길게 곡선을 내려 긋습니다." },
        { d: "M 38 48 L 74 76", tip: "2획: 중간을 가로지르며 오른쪽 아래로 교차해 긋습니다." }
      ],
      words: [
        { emoji: "🍜", jp: "ヌードル", romaji: "nuudoru", meaning: "누들 / 면 요리" },
        { emoji: "🛶", jp: "カヌー", romaji: "kanuu", meaning: "카누" },
        { emoji: "🐶", jp: "スヌーピー", romaji: "sunuupii", meaning: "스누피 (캐릭터)" },
        { emoji: "👗", jp: "ドレス", romaji: "doresu", meaning: "드레스" }
      ],
      examples: [
        { jp: "おみやげに カップヌードルを かいます。", romaji: "omiyage ni kappunuudoru o kaimasu.", meaning: "기념품으로 컵누들을 삽니다." },
        { jp: "みずうみで カヌーに のります。", romaji: "mizuumi de kanuu ni norimasu.", meaning: "호수에서 카누를 탑니다." },
        { jp: "ユニバーサルスタジオで スヌーピーを みます。", romaji: "unibaasarusutajio de sunuupii o mimasu.", meaning: "유니버설 스튜디오에서 스누피를 봅니다." },
        { jp: "きれいな ドレスが かざって あります。", romaji: "kirei na doresu ga kazatte arimasu.", meaning: "예쁜 드레스가 장식되어 있습니다." }
      ]
    },
    {
      id: "k_ne",
      category: "katakana",
      row: "ナ행",
      jp: "ネ",
      romaji: "ne",
      meaning: "네",
      pronTip: "'네'라고 발음합니다.",
      mnemonic: "보일 시(礻) 변 모양으로, 넥타이(Necktie)를 맨 모습으로 '네(ne)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ネ」의 연상 기법으로 알맞은 것은?",
        choices: ["넥타이를 맨 모습(보일 시 변)", "둥근 시계", "X자 가위"],
        answer: 0
      },
      strokes: [
        { d: "M 48 16 L 52 28", tip: "1획: 위쪽 중앙에 짧은 점을 찍습니다." },
        { d: "M 24 34 L 74 34 C 60 48, 42 60, 20 70", tip: "2획: 가로선 후 왼쪽 아래로 비스듬히 내려 긋습니다." },
        { d: "M 50 52 L 50 86", tip: "3획: 중앙에서 아래로 세로선을 곧게 긋습니다." },
        { d: "M 56 56 L 78 72", tip: "4획: 오른쪽 아래로 짧은 사선을 긋습니다." }
      ],
      words: [
        { emoji: "👔", jp: "ネクタイ", romaji: "nekutai", meaning: "넥타이" },
        { emoji: "🌐", jp: "ネット", romaji: "netto", meaning: "인터넷 / 넷" },
        { emoji: "💡", jp: "ネオン", romaji: "neon", meaning: "네온 (간판 불빛)" },
        { emoji: "💎", jp: "ネックレス", romaji: "nekkuresu", meaning: "목걸이" },
        { emoji: "⚡", jp: "エネルギー", romaji: "enerugii", meaning: "에너지" }
      ],
      examples: [
        { jp: "デパートで ネクタイを えらびます。", romaji: "depaato de nekutai o erabimasu.", meaning: "백화점에서 넥타이를 고릅니다." },
        { jp: "ネットで おいしい みせを さがします。", romaji: "netto de oishii mise o sagashimasu.", meaning: "인터넷으로 맛집을 찾습니다." },
        { jp: "よるの まちは ネオンが きれいです。", romaji: "yoru no machi wa neon ga kirei desu.", meaning: "밤거리는 네온사인이 예쁩니다." },
        { jp: "プレゼントに ネックレスを かいます。", romaji: "purezento ni nekkuresu o kaimasu.", meaning: "선물로 목걸이를 삽니다." },
        { jp: "あさごはんを たべて エネルギーを つけます。", romaji: "asagohan o tabete enerugii o tsukemasu.", meaning: "아침밥을 먹고 에너지를 냅니다." }
      ]
    },
    {
      id: "k_no",
      category: "katakana",
      row: "ナ행",
      jp: "ノ",
      romaji: "no",
      meaning: "노",
      pronTip: "'노'라고 발음합니다.",
      mnemonic: "노트(Note)를 빗금으로 한 줄 그은 간단한 모양으로 '노(no)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ノ」의 연상 기법으로 알맞은 것은?",
        choices: ["노트 위의 깔끔한 빗금 한 줄", "둥근 원", "네모난 상자"],
        answer: 0
      },
      strokes: [
        { d: "M 68 22 C 58 48, 42 68, 24 82", tip: "1획: 오른쪽 위에서 왼쪽 아래로 부드럽게 한 획으로 긋습니다." }
      ],
      words: [
        { emoji: "📓", jp: "ノート", romaji: "nooto", meaning: "노트 / 공책" },
        { emoji: "💻", jp: "ノートパソコン", romaji: "nootopasokon", meaning: "노트북 컴퓨터" },
        { emoji: "🚝", jp: "モノレール", romaji: "monoreeru", meaning: "모노레일" },
        { emoji: "🎹", jp: "ピアノ", romaji: "piano", meaning: "피아노" },
        { emoji: "🚫", jp: "ノー", romaji: "noo", meaning: "아니오 / 노" }
      ],
      examples: [
        { jp: "ノートに にほんごの たんごを かきます。", romaji: "nooto ni nihongo no tango o kakimasu.", meaning: "노트에 일본어 단어를 적습니다." },
        { jp: "カフェで ノートパソコンを つかいます。", romaji: "kafe de nootopasokon o tsukaimasu.", meaning: "카페에서 노트북을 사용합니다." },
        { jp: "くうこうから モノレールに のります。", romaji: "kuukou kara monoreeru ni norimasu.", meaning: "공항에서 모노레일을 탑니다." },
        { jp: "ホテルの ロビーに ピアノが あります。", romaji: "hoteru no robii ni piano ga arimasu.", meaning: "호텔 로비에 피아노가 있습니다." },
        { jp: "レジぶくろは ノーで だいじょうぶです。", romaji: "rejibukuro wa noo de daijoubu desu.", meaning: "비닐봉투는 안 주셔도 괜찮습니다." }
      ]
    },
    {
      id: "k_ha",
      category: "katakana",
      row: "ハ행",
      jp: "ハ",
      romaji: "ha",
      meaning: "하",
      pronTip: "'하'라고 가볍게 발음합니다.",
      mnemonic: "한자 여덟 팔(八) 모양으로, 하하 웃는 입 모양을 떠올려 보세요.",
      mnemonicQuiz: {
        q: "「ハ」의 연상 기법으로 알맞은 것은?",
        choices: ["한자 여덟 팔(八) 모양", "네모난 상자", "동그란 공"],
        answer: 0
      },
      strokes: [
        { d: "M 38 30 C 34 50, 26 66, 18 78", tip: "1획: 왼쪽 위에서 왼쪽 아래로 휘어 긋습니다." },
        { d: "M 60 30 C 66 50, 74 66, 82 78", tip: "2획: 오른쪽 위에서 오른쪽 아래로 대칭되게 긋습니다." }
      ],
      words: [
        { emoji: "🍔", jp: "ハンバーガー", romaji: "hanbaagaa", meaning: "햄버거" },
        { emoji: "🧣", jp: "ハンカチ", romaji: "hankachi", meaning: "손수건" },
        { emoji: "🚌", jp: "バス", romaji: "basu", meaning: "버스" },
        { emoji: "🍞", jp: "パン", romaji: "pan", meaning: "빵" },
        { emoji: "🎉", jp: "パーティー", romaji: "paatii", meaning: "파티" }
      ],
      examples: [
        { jp: "ハンバーガーと ポテトの セットを たべます。", romaji: "hanbaagaa to poteto no setto o tabemasu.", meaning: "햄버거와 감자튀김 세트를 먹습니다." },
        { jp: "てを あらって ハンカチで ふきます。", romaji: "te o aratte hankachi de fukimasu.", meaning: "손을 씻고 손수건으로 닦습니다." },
        { jp: "えきの まえから バスに のります。", romaji: "eki no mae kara basu ni norimasu.", meaning: "역 앞에서 버스를 탑니다." },
        { jp: "あさ パンやで おいしい パンを かいます。", romaji: "asa panya de oishii pan o kaimasu.", meaning: "아침에 빵집에서 맛있는 빵을 삽니다." },
        { jp: "ともだちと たのしい パーティーを します。", romaji: "tomodachi to tanoshii paatii o shimasu.", meaning: "친구와 즐거운 파티를 합니다." }
      ]
    },
    {
      id: "k_hi",
      category: "katakana",
      row: "ハ행",
      jp: "ヒ",
      romaji: "hi",
      meaning: "히",
      pronTip: "'히'라고 발음합니다.",
      mnemonic: "히어로(Hero)가 팔을 뻗고 엉덩이를 내민 옆모습으로 '히(hi)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヒ」의 연상 기법으로 알맞은 것은?",
        choices: ["팔을 뻗은 히어로의 옆모습", "삼각형 산", "둥근 달"],
        answer: 0
      },
      strokes: [
        { d: "M 34 46 L 74 34", tip: "1획: 왼쪽에서 오른쪽 위로 가로선을 긋습니다." },
        { d: "M 34 22 L 34 68 C 34 78, 44 80, 76 78", tip: "2획: 세로선을 내린 뒤 둥글게 꺾어 오른쪽으로 길게 긋습니다." }
      ],
      words: [
        { emoji: "💡", jp: "ヒント", romaji: "hinto", meaning: "힌트" },
        { emoji: "👠", jp: "ヒール", romaji: "hiiru", meaning: "하이힐 / 굽" },
        { emoji: "🍺", jp: "ビール", romaji: "biiru", meaning: "맥주" },
        { emoji: "🍕", jp: "ピザ", romaji: "piza", meaning: "피자" },
        { emoji: "☕", jp: "コーヒー", romaji: "koohii", meaning: "커피" }
      ],
      examples: [
        { jp: "クイズの ヒントを みます。", romaji: "kuizu no hinto o mimasu.", meaning: "퀴즈 힌트를 봅니다." },
        { jp: "りょこうでは ヒールの ない くつが らくです。", romaji: "ryokou de wa hiiru no nai kutsu ga raku desu.", meaning: "여행에서는 굽이 없는 신발이 편합니다." },
        { jp: "つめたい ビールを 一杯 のみます。", romaji: "tsumetai biiru o ippai nomimasu.", meaning: "차가운 맥주를 한 잔 마십니다." },
        { jp: "みんなで おおきい ピザを たべます。", romaji: "minna de ookii piza o tabemasu.", meaning: "다 함께 큰 피자를 먹습니다." },
        { jp: "しょくごに コーヒーを のみます。", romaji: "shokugo ni koohii o nomimasu.", meaning: "식후에 커피를 마십니다." }
      ]
    },
    {
      id: "k_hu",
      category: "katakana",
      row: "ハ행",
      jp: "フ",
      romaji: "fu",
      meaning: "후",
      pronTip: "입술을 살짝 스치듯 가볍게 '후'라고 발음합니다.",
      mnemonic: "후크(Hook) 갈고리가 꺾여 내려가는 모양으로 '후(fu)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「フ」의 연상 기법으로 알맞은 것은?",
        choices: ["꺾여 내려가는 후크(Hook) 갈고리", "세 줄 사다리", "십자가 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 24 28 L 74 28 C 68 54, 52 72, 28 84", tip: "1획: 가로선을 긋고 오른쪽 끝에서 왼쪽 아래로 둥글게 내려 긋습니다." }
      ],
      words: [
        { emoji: "🍴", jp: "フォーク", romaji: "fooku", meaning: "포크" },
        { emoji: "🍟", jp: "フライドポテト", romaji: "furaidopoteto", meaning: "감자튀김" },
        { emoji: "🆓", jp: "フリー", romaji: "furii", meaning: "무료 / 자유 (프리)" },
        { emoji: "🏢", jp: "フロント", romaji: "furonto", meaning: "프런트 (호텔 안내데스크)" },
        { emoji: "👗", jp: "ファッション", romaji: "fasshon", meaning: "패션" }
      ],
      examples: [
        { jp: "パスタを フォークで たべます。", romaji: "pasuta o fooku de tabemasu.", meaning: "파스타를 포크로 먹습니다." },
        { jp: "フライドポテトを ちゅうもんします。", romaji: "furaidopoteto o chuumon shimasu.", meaning: "감자튀김을 주문합니다." },
        { jp: "ホテルの フリーワイファイを つかいます。", romaji: "hoteru no furiiwaifai o tsukaimasu.", meaning: "호텔 무료 와이파이를 사용합니다." },
        { jp: "フロントで へやの かぎを あずけます。", romaji: "furonto de heya no kagi o azukemasu.", meaning: "프런트에서 방 열쇠를 맡깁니다." },
        { jp: "しぶやの ファッションビルへ いきます。", romaji: "shibuya no fasshonbiru e ikimasu.", meaning: "시부야 패션 빌딩에 갑니다." }
      ]
    },
    {
      id: "k_he",
      category: "katakana",
      row: "ハ행",
      jp: "ヘ",
      romaji: "he",
      meaning: "헤",
      pronTip: "'헤'라고 발음합니다.",
      mnemonic: "히라가나 'へ'와 모양이 거의 같으며, 산 모양으로 '헤(he)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヘ」의 특징으로 알맞은 것은?",
        choices: ["히라가나 へ와 거의 같은 산 모양", "점 두 개가 붙은 모양", "네모난 상자 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 18 66 L 44 34 L 82 68", tip: "1획: 왼쪽에서 올라갔다가 오른쪽 아래로 꺾어 내리는 한 획으로 씁니다." }
      ],
      words: [
        { emoji: "🚁", jp: "ヘリコプター", romaji: "herikoputaa", meaning: "헬리콥터" },
        { emoji: "🪖", jp: "ヘルメット", romaji: "herumetto", meaning: "헬멧" },
        { emoji: "💇", jp: "ヘアスタイル", romaji: "heasutairu", meaning: "헤어스타일" },
        { emoji: "🛏️", jp: "ベッド", romaji: "beddo", meaning: "침대" },
        { emoji: "🖊️", jp: "ペン", romaji: "pen", meaning: "펜" }
      ],
      examples: [
        { jp: "そらに ヘリコプターが とんでいます。", romaji: "sora ni herikoputaa ga tonde imasu.", meaning: "하늘에 헬리콥터가 날고 있습니다." },
        { jp: "じてんしゃに のるとき ヘルメットを かぶります。", romaji: "jitensha ni noru toki herumetto o kaburimasu.", meaning: "자전거를 탈 때 헬멧을 씁니다." },
        { jp: "あたらしい ヘアスタイルが よく にあいます。", romaji: "atarashii heasutairu ga yoku niaimasu.", meaning: "새로운 헤어스타일이 잘 어울립니다." },
        { jp: "ひろい ベッドで ゆっくり ねます。", romaji: "hiroi beddo de yukkuri nemasu.", meaning: "넓은 침대에서 푹 잡니다." },
        { jp: "この ペンで なまえを かいて ください。", romaji: "kono pen de namae o kaite kudasai.", meaning: "이 펜으로 이름을 적어 주세요." }
      ]
    },
    {
      id: "k_ho",
      category: "katakana",
      row: "ハ행",
      jp: "ホ",
      romaji: "ho",
      meaning: "호",
      pronTip: "'호'라고 발음합니다.",
      mnemonic: "나무(木) 모양으로, 호텔(Hotel) 앞 가로수를 떠올리며 '호(ho)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ホ」의 연상 기법으로 알맞은 것은?",
        choices: ["호텔 앞 가로수(나무 木 모양)", "둥근 시계", "물결 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 22 36 L 78 36", tip: "1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다." },
        { d: "M 50 16 L 50 84 L 40 74", tip: "2획: 세로선을 내린 뒤 끝에서 왼쪽 위로 살짝 꺾습니다." },
        { d: "M 34 50 C 30 62, 24 70, 18 76", tip: "3획: 왼쪽 아래로 짧은 획을 긋습니다." },
        { d: "M 66 50 C 70 62, 76 70, 82 76", tip: "4획: 오른쪽 아래로 대칭되게 짧은 획을 긋습니다." }
      ],
      words: [
        { emoji: "🏨", jp: "ホテル", romaji: "hoteru", meaning: "호텔" },
        { emoji: "🚉", jp: "ホーム", romaji: "hoomu", meaning: "승강장 / 플랫폼" },
        { emoji: "🔥", jp: "ホット", romaji: "hotto", meaning: "따뜻한 / 핫" },
        { emoji: "🏠", jp: "ホームページ", romaji: "hoomupeeji", meaning: "홈페이지" },
        { emoji: "⚪", jp: "ホワイト", romaji: "howaito", meaning: "화이트 / 흰색" }
      ],
      examples: [
        { jp: "きょうとえきの ちかくの ホテルに とまります。", romaji: "kyoutoeki no chikaku no hoteru ni tomarimasu.", meaning: "교토역 근처 호텔에 묵습니다." },
        { jp: "さんばん ホームから でんしゃが でます。", romaji: "sanban hoomu kara densha ga demasu.", meaning: "3번 승강장에서 전철이 출발합니다." },
        { jp: "ホットコーヒーを ひとつ ください。", romaji: "hottokoohii o hitotsu kudasai.", meaning: "따뜻한 커피 한 잔 주세요." },
        { jp: "ホームページで えいぎょうじかんを みます。", romaji: "hoomupeeji de eigyoujikan o mimasu.", meaning: "홈페이지에서 영업시간을 확인합니다." },
        { jp: "おみやげに ホワイトチョコレートを かいます。", romaji: "omiyage ni howaitochokoreeto o kaimasu.", meaning: "기념품으로 화이트 초콜릿을 삽니다." }
      ]
    },
    {
      id: "k_ma",
      category: "katakana",
      row: "マ행",
      jp: "マ",
      romaji: "ma",
      meaning: "마",
      pronTip: "'마'라고 부드럽게 발음합니다.",
      mnemonic: "마스크(Mask)의 귀걸이 끈과 꺾인 모서리를 떠올리며 '마(ma)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「マ」의 연상 기법으로 알맞은 것은?",
        choices: ["꺾인 모서리와 매듭(마스크)", "둥근 도넛", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 22 30 L 78 30 C 68 44, 56 54, 46 62", tip: "1획: 가로선 후 오른쪽 끝에서 왼쪽 아래로 꺾어 긋습니다." },
        { d: "M 36 52 L 62 78", tip: "2획: 1획의 끝부분을 가로지르며 오른쪽 아래로 점을 찍듯 긋습니다." }
      ],
      words: [
        { emoji: "😷", jp: "マスク", romaji: "masuku", meaning: "마스크" },
        { emoji: "🗺️", jp: "マップ", romaji: "mappu", meaning: "지도 / 맵" },
        { emoji: "🏪", jp: "マート", romaji: "maato", meaning: "마트 / 상점" },
        { emoji: "🥭", jp: "マンゴー", romaji: "mangoo", meaning: "망고" },
        { emoji: "📱", jp: "スマホ", romaji: "sumaho", meaning: "스마트폰" }
      ],
      examples: [
        { jp: "ドラッグストアで マスクを かいます。", romaji: "doraggusutoa de masuku o kaimasu.", meaning: "드럭스토어에서 마스크를 삽니다." },
        { jp: "えきの ガイドマップを もらいます。", romaji: "eki no gaidomappu o moraimasu.", meaning: "역 가이드맵을 받습니다." },
        { jp: "ちかくの マートで のみものを かいます。", romaji: "chikaku no maato de nomimono o kaimasu.", meaning: "근처 마트에서 음료수를 삽니다." },
        { jp: "マンゴージュースが とても おいしいです。", romaji: "mangoojuusu ga totemo oishii desu.", meaning: "망고주스가 매우 맛있습니다." },
        { jp: "スマホで しゃしんを とります。", romaji: "sumaho de shashin o torimasu.", meaning: "스마트폰으로 사진을 찍습니다." }
      ]
    },
    {
      id: "k_mi",
      category: "katakana",
      row: "マ행",
      jp: "ミ",
      romaji: "mi",
      meaning: "미",
      pronTip: "'미'라고 발음합니다.",
      mnemonic: "미사일(Missile) 세 발이 나란히 날아가는 모양으로 '미(mi)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ミ」의 연상 기법으로 알맞은 것은?",
        choices: ["나란히 그은 세 줄(미사일)", "네모난 창문", "동그란 시계"],
        answer: 0
      },
      strokes: [
        { d: "M 32 24 C 46 26, 60 30, 70 34", tip: "1획: 위쪽 줄을 왼쪽에서 오른쪽 아래로 살짝 기울여 긋습니다." },
        { d: "M 30 46 C 46 48, 60 52, 70 56", tip: "2획: 가운데 줄을 1획과 나란히 긋습니다." },
        { d: "M 26 68 C 46 72, 62 76, 76 82", tip: "3획: 아래쪽 줄을 가장 길게 긋습니다." }
      ],
      words: [
        { emoji: "🥛", jp: "ミルク", romaji: "miruku", meaning: "우유 / 밀크" },
        { emoji: "🧃", jp: "ミックスジュース", romaji: "mikkusujuusu", meaning: "믹스주스 (혼합 과일주스)" },
        { emoji: "🪞", jp: "ミラー", romaji: "miraa", meaning: "거울 / 미러" },
        { emoji: "🤏", jp: "ミニ", romaji: "mini", meaning: "미니 / 작은" },
        { emoji: "💡", jp: "イルミネーション", romaji: "irumineeshon", meaning: "일루미네이션 (야간 조명)" }
      ],
      examples: [
        { jp: "コーヒーに ミルクと さとうを いれます。", romaji: "koohii ni miruku to satou o iremasu.", meaning: "커피에 우유와 설탕을 넣습니다." },
        { jp: "おおさかで ミックスジュースを のみます。", romaji: "oosaka de mikkusujuusu o nomimasu.", meaning: "오사카에서 믹스주스를 마십니다." },
        { jp: "かばんの なかに ちいさい ミラーが あります。", romaji: "kaban no naka ni chiisai miraa ga arimasu.", meaning: "가방 안에 작은 거울이 있습니다." },
        { jp: "ミニサイズの おかしを いくつか かいます。", romaji: "minisaizu no okashi o ikutsuka kaimasu.", meaning: "미니 사이즈 과자를 몇 개 삽니다." },
        { jp: "ふゆの よるに イルミネーションを みます。", romaji: "fuyu no yoru ni irumineeshon o mimasu.", meaning: "겨울밤에 일루미네이션을 구경합니다." }
      ]
    },
    {
      id: "k_mu",
      category: "katakana",
      row: "マ행",
      jp: "ム",
      romaji: "mu",
      meaning: "무",
      pronTip: "'무'라고 발음합니다.",
      mnemonic: "무거운 돌을 들어 올리는 팔 모양(삼각형)으로 '무(mu)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ム」의 연상 기법으로 알맞은 것은?",
        choices: ["삼각형 모양의 팔과 돌", "네 줄 사다리", "동그란 공"],
        answer: 0
      },
      strokes: [
        { d: "M 48 22 C 40 44, 30 62, 22 76 L 74 70", tip: "1획: 위에서 왼쪽 아래로 내려온 뒤 오른쪽으로 꺾어 긋습니다." },
        { d: "M 62 54 L 80 80", tip: "2획: 오른쪽 끝을 누르듯 위에서 아래로 짧게 긋습니다." }
      ],
      words: [
        { emoji: "🚪", jp: "ルーム", romaji: "ruumu", meaning: "방 / 룸" },
        { emoji: "🎮", jp: "ゲーム", romaji: "geemu", meaning: "게임" },
        { emoji: "⏰", jp: "タイム", romaji: "taimu", meaning: "시간 / 타임" },
        { emoji: "🍦", jp: "アイスクリーム", romaji: "aisukuriimu", meaning: "아이스크림" },
        { emoji: "👥", jp: "チーム", romaji: "chiimu", meaning: "팀" }
      ],
      examples: [
        { jp: "ツインルームを よやくしました。", romaji: "tsuinruumu o yoyaku shimashita.", meaning: "트윈룸을 예약했습니다." },
        { jp: "ともだちと ゲームセンターへ いきます。", romaji: "tomodachi to geemusentaa e ikimasu.", meaning: "친구와 오락실(게임센터)에 갑니다." },
        { jp: "カフェで ティータイムを たのしみます。", romaji: "kafe de tiitaimu o tanoshimimasu.", meaning: "카페에서 티타임을 즐깁니다." },
        { jp: "まっちゃの アイスクリームを たべます。", romaji: "maccha no aisukuriimu o tabemasu.", meaning: "말차 아이스크림을 먹습니다." },
        { jp: "わたしたちの チームは とても なかが いいです。", romaji: "watashitachi no chiimu wa totemo naka ga ii desu.", meaning: "우리 팀은 사이가 매우 좋습니다." }
      ]
    },
    {
      id: "k_me",
      category: "katakana",
      row: "マ행",
      jp: "メ",
      romaji: "me",
      meaning: "메",
      pronTip: "'메'라고 발음합니다.",
      mnemonic: "칼날이 X자로 교차한 모양(메스/메뉴)으로 '메(me)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「メ」의 연상 기법으로 알맞은 것은?",
        choices: ["X자로 교차한 칼날 모양", "네모난 상자", "둥근 달"],
        answer: 0
      },
      strokes: [
        { d: "M 64 22 C 54 46, 38 66, 22 82", tip: "1획: 오른쪽 위에서 왼쪽 아래로 길게 쓸어 내립니다." },
        { d: "M 34 38 L 70 68", tip: "2획: 1획의 중간을 가로지르며 오른쪽 아래로 긋습니다." }
      ],
      words: [
        { emoji: "📋", jp: "メニュー", romaji: "menyuu", meaning: "메뉴" },
        { emoji: "📧", jp: "メール", romaji: "meeru", meaning: "이메일 / 메일" },
        { emoji: "📝", jp: "メモ", romaji: "memo", meaning: "메모" },
        { emoji: "🍈", jp: "メロン", romaji: "meron", meaning: "멜론" },
        { emoji: "🍜", jp: "ラーメン", romaji: "raamen", meaning: "라멘" }
      ],
      examples: [
        { jp: "すみません、メニューを みせて ください。", romaji: "sumimasen, menyuu o misete kudasai.", meaning: "저기요, 메뉴판 좀 보여주세요." },
        { jp: "ホテルから かくにんの メールが きました。", romaji: "hoteru kara kakunin no meeru ga kimashita.", meaning: "호텔에서 확인 메일이 왔습니다." },
        { jp: "えきの なまえを メモします。", romaji: "eki no namae o memo shimasu.", meaning: "역 이름을 메모합니다." },
        { jp: "おみやげに メロンパンを かいます。", romaji: "omiyage ni meronpan o kaimasu.", meaning: "기념품으로 멜론빵을 삽니다." },
        { jp: "よるに おいしい ラーメンを たべます。", romaji: "yoru ni oishii raamen o tabemasu.", meaning: "밤에 맛있는 라멘을 먹습니다." }
      ]
    },
    {
      id: "k_mo",
      category: "katakana",
      row: "マ행",
      jp: "モ",
      romaji: "mo",
      meaning: "모",
      pronTip: "'모'라고 발음합니다.",
      mnemonic: "히라가나 'も'를 각지게 만든 모양으로 '모(mo)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「モ」의 연상 기법으로 알맞은 것은?",
        choices: ["히라가나 も를 각지게 만든 모양", "동그란 공", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 28 30 L 72 30", tip: "1획: 위쪽 가로선을 긋습니다." },
        { d: "M 20 50 L 80 50", tip: "2획: 아래쪽 긴 가로선을 긋습니다." },
        { d: "M 46 30 L 46 70 C 46 78, 54 80, 76 78", tip: "3획: 위 가로선에서 내려와 아래에서 오른쪽으로 꺾어 긋습니다." }
      ],
      words: [
        { emoji: "🚝", jp: "モノレール", romaji: "monoreeru", meaning: "모노레일" },
        { emoji: "📝", jp: "メモ", romaji: "memo", meaning: "메모" },
        { emoji: "📱", jp: "モバイル", romaji: "mobairu", meaning: "모바일 / 휴대용" },
        { emoji: "🛍️", jp: "モール", romaji: "mooru", meaning: "쇼핑몰" },
        { emoji: "🍑", jp: "ピーチ", romaji: "piichi", meaning: "복숭아 / 피치" }
      ],
      examples: [
        { jp: "はねだくうこうから モノレールに のります。", romaji: "hanedakuukou kara monoreeru ni norimasu.", meaning: "하네다 공항에서 모노레일을 탑니다." },
        { jp: "たいせつな じかんを メモに かきます。", romaji: "taisetsu na jikan o memo ni kakimasu.", meaning: "중요한 시간을 메모에 적습니다." },
        { jp: "モバイルバッテリーを もって いきます。", romaji: "mobairubatterii o motte ikimasu.", meaning: "보조배터리를 가지고 갑니다." },
        { jp: "おおきい ショッピングモールで かいものを します。", romaji: "ookii shoppingumooru de kaimono o shimasu.", meaning: "큰 쇼핑몰에서 쇼핑을 합니다." },
        { jp: "ピーチティーを のみます。", romaji: "piichitii o nomimasu.", meaning: "복숭아 아이스티를 마십니다." }
      ]
    },
    {
      id: "k_ya",
      category: "katakana",
      row: "ヤ행",
      jp: "ヤ",
      romaji: "ya",
      meaning: "야",
      pronTip: "'야'라고 맑게 발음합니다.",
      mnemonic: "히라가나 'や'를 간단하고 각지게 줄인 모양으로 '야(ya)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヤ」의 연상 기법으로 알맞은 것은?",
        choices: ["히라가나 や를 각지게 줄인 모양", "둥근 달", "네모난 상자"],
        answer: 0
      },
      strokes: [
        { d: "M 20 44 L 78 34 L 58 58", tip: "1획: 왼쪽에서 오른쪽 위로 가로선을 긋고 끝을 안쪽으로 꺾습니다." },
        { d: "M 38 20 L 54 84", tip: "2획: 위에서 아래로 비스듬히 길게 긋습니다." }
      ],
      words: [
        { emoji: "🎧", jp: "イヤホン", romaji: "iyahon", meaning: "이어폰" },
        { emoji: "🛞", jp: "タイヤ", romaji: "taiya", meaning: "타이어" },
        { emoji: "💎", jp: "ダイヤモンド", romaji: "daiyamondo", meaning: "다이아몬드" },
        { emoji: "⛺", jp: "キャンプ", romaji: "kyanpu", meaning: "캠핑" },
        { emoji: "👕", jp: "シャツ", romaji: "shatsu", meaning: "셔츠" }
      ],
      examples: [
        { jp: "でんしゃの なかで イヤホンを つかいます。", romaji: "densha no naka de iyahon o tsukaimasu.", meaning: "전철 안에서 이어폰을 사용합니다." },
        { jp: "レンタカーの タイヤを かくにんします。", romaji: "rentakaa no taiya o kakunin shimasu.", meaning: "렌터카 타이어를 확인합니다." },
        { jp: "ダイヤモンドの ゆびわを みます。", romaji: "daiyamondo no yubiwa o mimasu.", meaning: "다이아몬드 반지를 구경합니다." },
        { jp: "やまの キャンプじょうへ いきます。", romaji: "yama no kyanpujou e ikimasu.", meaning: "산의 캠핑장으로 갑니다." },
        { jp: "あたらしい シャツを 買います。", romaji: "atarashii shatsu o kaimasu.", meaning: "새 셔츠를 삽니다." }
      ]
    },
    {
      id: "k_yu",
      category: "katakana",
      row: "ヤ행",
      jp: "ユ",
      romaji: "yu",
      meaning: "유",
      pronTip: "'유'라고 발음합니다.",
      mnemonic: "유턴(U-turn) 화살표나 잠수함 잠망경 모양으로 '유(yu)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ユ」의 연상 기법으로 알맞은 것은?",
        choices: ["꺾인 잠망경과 바닥 받침(유턴)", "세 줄 사다리", "X자 가위"],
        answer: 0
      },
      strokes: [
        { d: "M 28 32 L 66 32 L 58 72", tip: "1획: 가로선을 긋고 오른쪽 끝에서 아래로 내려 긋습니다." },
        { d: "M 20 72 L 80 72", tip: "2획: 아래쪽에 긴 가로선을 받침처럼 긋습니다." }
      ],
      words: [
        { emoji: "👔", jp: "ユニフォーム", romaji: "yunifoomu", meaning: "유니폼" },
        { emoji: "🦄", jp: "ユニーク", romaji: "yuniiku", meaning: "독특함 / 유니크" },
        { emoji: "📋", jp: "メニュー", romaji: "menyuu", meaning: "메뉴" },
        { emoji: "📰", jp: "ニュース", romaji: "nyuusu", meaning: "뉴스" },
        { emoji: "🧃", jp: "ジュース", romaji: "juusu", meaning: "주스" }
      ],
      examples: [
        { jp: "スタッフは みんな おなじ ユニフォームです。", romaji: "sutaffu wa minna onaji yunifoomu desu.", meaning: "스태프는 모두 같은 유니폼입니다." },
        { jp: "ここは とても ユニークな カフェです。", romaji: "koko wa totemo yuniiku na kafe desu.", meaning: "여기는 매우 독특한 카페입니다." },
        { jp: "かんこくごの メニューは ありますか。", romaji: "kankokugo no menyuu wa arimasu ka.", meaning: "한국어 메뉴가 있습니까?" },
        { jp: "テレビで てんきの ニュースを みます。", romaji: "terebi de tenki no nyuusu o mimasu.", meaning: "TV로 날씨 뉴스를 봅니다." },
        { jp: "つめたい りんごジュースを のみます。", romaji: "tsumetai ringojuusu o nomimasu.", meaning: "차가운 사과주스를 마십니다." }
      ]
    },
    {
      id: "k_yo",
      category: "katakana",
      row: "ヤ행",
      jp: "ヨ",
      romaji: "yo",
      meaning: "요",
      pronTip: "'요'라고 발음합니다.",
      mnemonic: "알파벳 E를 좌우로 뒤집은 모양으로 '요(yo)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヨ」의 연상 기법으로 알맞은 것은?",
        choices: ["좌우로 뒤집힌 알파벳 E", "동그란 공", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 72 28 L 72 74", tip: "1획: 위 가로선을 긋고 오른쪽 끝에서 아래로 내려 긋습니다." },
        { d: "M 28 50 L 72 50", tip: "2획: 가운데 가로선을 긋습니다." },
        { d: "M 24 74 L 72 74", tip: "3획: 아래 가로선을 긋고 1획 끝과 연결합니다." }
      ],
      words: [
        { emoji: "🥛", jp: "ヨーグルト", romaji: "yooguruto", meaning: "요구르트 / 요거트" },
        { emoji: "🧘", jp: "ヨガ", romaji: "yoga", meaning: "요가" },
        { emoji: "🇪🇺", jp: "ヨーロッパ", romaji: "yooroppa", meaning: "유럽" },
        { emoji: "🖍️", jp: "クレヨン", romaji: "kureyon", meaning: "크레용" },
        { emoji: "🎙️", jp: "ラジオ", romaji: "rajio", meaning: "라디오" }
      ],
      examples: [
        { jp: "あさ フルーツと ヨーグルトを たべます。", romaji: "asa furuutsu to yooguruto o tabemasu.", meaning: "아침에 과일과 요거트를 먹습니다." },
        { jp: "あさ こうえんで ヨガを します。", romaji: "asa kouen de yoga o shimasu.", meaning: "아침에 공원에서 요가를 합니다." },
        { jp: "らいねん ヨーロッパへ りょこうに いきたいです。", romaji: "rainen yooroppa e ryokou ni ikitai desu.", meaning: "내년에 유럽으로 여행을 가고 싶습니다." },
        { jp: "こどもが クレヨンで えを かきます。", romaji: "kodomo ga kureyon de e o kakimasu.", meaning: "아이가 크레용으로 그림을 그립니다." },
        { jp: "くるまの なかで ラジオを ききます。", romaji: "kuruma no naka de rajio o kikimasu.", meaning: "차 안에서 라디오를 듣습니다." }
      ]
    },
    {
      id: "k_ra",
      category: "katakana",
      row: "ラ행",
      jp: "ラ",
      romaji: "ra",
      meaning: "라",
      pronTip: "혀끝을 윗잇몸에 가볍게 대며 '라'라고 발음합니다.",
      mnemonic: "라멘 그릇 위에 젓가락이 올려진 모양으로 '라(ra)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ラ」의 연상 기법으로 알맞은 것은?",
        choices: ["라멘 그릇 위의 젓가락", "세 줄 사다리", "십자가 모양"],
        answer: 0
      },
      strokes: [
        { d: "M 28 24 L 68 24", tip: "1획: 위쪽 짧은 가로선을 긋습니다." },
        { d: "M 22 44 L 76 44 C 70 64, 54 78, 32 84", tip: "2획: 아래 긴 가로선을 긋고 오른쪽에서 왼쪽 아래로 휘어 내립니다." }
      ],
      words: [
        { emoji: "🍜", jp: "ラーメン", romaji: "raamen", meaning: "라멘" },
        { emoji: "🍱", jp: "ランチ", romaji: "ranchi", meaning: "런치 / 점심 특선" },
        { emoji: "📻", jp: "ラジオ", romaji: "rajio", meaning: "라디오" },
        { emoji: "💡", jp: "ライト", romaji: "raito", meaning: "조명 / 라이트" },
        { emoji: "📷", jp: "カメラ", romaji: "kamera", meaning: "카메라" }
      ],
      examples: [
        { jp: "とうきょうで ゆうめいな ラーメンを たべます。", romaji: "toukyou de yuumei na raamen o tabemasu.", meaning: "도쿄에서 유명한 라멘을 먹습니다." },
        { jp: "この みせの ランチは やすくて おいしいです。", romaji: "kono mise no ranchi wa yasukute oishii desu.", meaning: "이 가게의 런치는 싸고 맛있습니다." },
        { jp: "まいあさ ラジオを ききながら じゅんびします。", romaji: "maiasa rajio o kikinagara junbi shimasu.", meaning: "매일 아침 라디오를 들으며 준비합니다." },
        { jp: "よる まちの ライトが とても きれいです。", romaji: "yoru machi no raito ga totemo kirei desu.", meaning: "밤에 거리의 조명이 매우 예쁩니다." },
        { jp: "あたらしい カメラで しゃしんを とります。", romaji: "atarashii kamera de shashin o torimasu.", meaning: "새 카메라로 사진을 찍습니다." }
      ]
    },
    {
      id: "k_ri",
      category: "katakana",
      row: "ラ행",
      jp: "リ",
      romaji: "ri",
      meaning: "리",
      pronTip: "'리'라고 가볍게 발음합니다.",
      mnemonic: "히라가나 'り'와 모양이 거의 같으며, 리본 두 가닥으로 '리(ri)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「リ」의 연상 기법으로 알맞은 것은?",
        choices: ["히라가나 り와 같은 리본 두 가닥", "네모난 상자", "동그란 공"],
        answer: 0
      },
      strokes: [
        { d: "M 34 24 L 34 56", tip: "1획: 왼쪽 짧은 세로선을 아래로 긋습니다." },
        { d: "M 64 20 L 64 52 C 64 68, 54 78, 38 84", tip: "2획: 오른쪽 긴 세로선을 내린 뒤 왼쪽 아래로 휘어 긋습니다." }
      ],
      words: [
        { emoji: "📱", jp: "リモコン", romaji: "rimokon", meaning: "리모컨" },
        { emoji: "📋", jp: "リスト", romaji: "risuto", meaning: "목록 / 리스트" },
        { emoji: "🎀", jp: "リボン", romaji: "ribon", meaning: "리본" },
        { emoji: "🏖️", jp: "リゾート", romaji: "rizooto", meaning: "리조트" },
        { emoji: "🍦", jp: "アイスクリーム", romaji: "aisukuriimu", meaning: "아이스크림" }
      ],
      examples: [
        { jp: "エアコンの リモコンは テーブルの うえです。", romaji: "eakon no rimokon wa teeburu no ue desu.", meaning: "에어컨 리모컨은 테이블 위에 있습니다." },
        { jp: "おみやげの リストを つくります。", romaji: "omiyage no risuto o tsukurimasu.", meaning: "기념품 목록을 만듭니다." },
        { jp: "プレゼントに かわいい リボンを つけます。", romaji: "purezento ni kawaii ribon o tsukemasu.", meaning: "선물에 귀여운 리본을 답니다." },
        { jp: "おきなわの リゾートで ゆっくり やすみます。", romaji: "okinawa no rizooto de yukkuri yasumimasu.", meaning: "오키나와 리조트에서 느긋하게 쉽니다." },
        { jp: "あつい ひに アイスクリームを たべます。", romaji: "atsui hi ni aisukuriimu o tabemasu.", meaning: "더운 날에 아이스크림을 먹습니다." }
      ]
    },
    {
      id: "k_ru",
      category: "katakana",
      row: "ラ행",
      jp: "ル",
      romaji: "ru",
      meaning: "루",
      pronTip: "'루'라고 부드럽게 발음합니다.",
      mnemonic: "두 다리를 벌리고 서 있는 모습(왼쪽은 휘고 오른쪽은 꺾임)으로 '루(ru)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ル」의 연상 기법으로 알맞은 것은?",
        choices: ["두 다리를 벌린 모습(휘는 획 + 꺾이는 획)", "둥근 원", "세 줄 가로선"],
        answer: 0
      },
      strokes: [
        { d: "M 36 26 L 36 50 C 36 66, 28 76, 18 82", tip: "1획: 왼쪽 세로선을 내린 뒤 왼쪽 아래로 휘어 긋습니다." },
        { d: "M 56 22 L 56 78 C 66 72, 76 62, 84 52", tip: "2획: 오른쪽 세로선을 내린 뒤 오른쪽 위로 꺾어 올립니다." }
      ],
      words: [
        { emoji: "🚪", jp: "ルーム", romaji: "ruumu", meaning: "방 / 룸" },
        { emoji: "📋", jp: "ルール", romaji: "ruuru", meaning: "규칙 / 룰" },
        { emoji: "🏨", jp: "ホテル", romaji: "hoteru", meaning: "호텔" },
        { emoji: "🍺", jp: "ビール", romaji: "biiru", meaning: "맥주" },
        { emoji: "🛁", jp: "タオル", romaji: "taoru", meaning: "수건 / 타월" }
      ],
      examples: [
        { jp: "シングルルームを ひとつ おねがいします。", romaji: "shingururuumu o hitotsu onegaishimasu.", meaning: "싱글룸 하나 부탁드립니다." },
        { jp: "にほんの こうつうルールを まもります。", romaji: "nihon no koutsuuruuru o mamorimasu.", meaning: "일본의 교통 규칙을 지킵니다." },
        { jp: "えきから あるいて ごふんの ホテルです。", romaji: "eki kara aruite gofun no hoteru desu.", meaning: "역에서 걸어서 5분 거리의 호텔입니다." },
        { jp: "いざかやで なまビールを ちゅうもんします。", romaji: "izakaya de namabiiru o chuumon shimasu.", meaning: "이자카야에서 생맥주를 주문합니다." },
        { jp: "あたらしい タオルを もう 一まい ください。", romaji: "atarashii taoru o mou ichimai kudasai.", meaning: "새 수건 한 장 더 주세요." }
      ]
    },
    {
      id: "k_re",
      category: "katakana",
      row: "ラ행",
      jp: "レ",
      romaji: "re",
      meaning: "레",
      pronTip: "'레'라고 발음합니다.",
      mnemonic: "레일(Rail) 끝이 위로 솟아오른 모양(ル의 오른쪽 부분)으로 '레(re)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「レ」의 연상 기법으로 알맞은 것은?",
        choices: ["위로 솟아오른 레일 끝 모양", "네모난 상자", "삼각형 산"],
        answer: 0
      },
      strokes: [
        { d: "M 34 22 L 34 78 C 50 72, 66 60, 78 46", tip: "1획: 세로선을 내린 뒤 아래에서 오른쪽 위로 길게 꺾어 올립니다." }
      ],
      words: [
        { emoji: "🍽️", jp: "レストラン", romaji: "resutoran", meaning: "레스토랑 / 식당" },
        { emoji: "🧾", jp: "レシート", romaji: "reshiito", meaning: "영수증" },
        { emoji: "🍋", jp: "レモン", romaji: "remon", meaning: "레몬" },
        { emoji: "💳", jp: "レジ", romaji: "reji", meaning: "계산대 / 레지" },
        { emoji: "🚗", jp: "レンタカー", romaji: "rentakaa", meaning: "렌터카" }
      ],
      examples: [
        { jp: "ホテルの レストランで ばんごはんを たべます。", romaji: "hoteru no resutoran de bangohan o tabemasu.", meaning: "호텔 레스토랑에서 저녁밥을 먹습니다." },
        { jp: "すみません、レシートを ください。", romaji: "sumimasen, reshiito o kudasai.", meaning: "실례합니다, 영수증 주세요." },
        { jp: "こうちゃに レモンを いれます。", romaji: "koucha ni remon o iremasu.", meaning: "홍차에 레몬을 넣습니다." },
        { jp: "あちらの レジで おかいけいを します。", romaji: "achira no reji de okaikei o shimasu.", meaning: "저쪽 계산대에서 계산을 합니다." },
        { jp: "くうこうで レンタカーを かります。", romaji: "kuukou de rentakaa o karimasu.", meaning: "공항에서 렌터카를 빌립니다." }
      ]
    },
    {
      id: "k_ro",
      category: "katakana",
      row: "ラ행",
      jp: "ロ",
      romaji: "ro",
      meaning: "로",
      pronTip: "'로'라고 발음합니다.",
      mnemonic: "로봇(Robot)의 네모난 입 모양(한자 口)으로 '로(ro)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ロ」의 연상 기법으로 알맞은 것은?",
        choices: ["네모난 로봇 입 모양(한자 口)", "동그란 공", "지그재그 번개"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 26 76", tip: "1획: 왼쪽 세로선을 위에서 아래로 긋습니다." },
        { d: "M 26 28 L 74 28 L 74 76", tip: "2획: 위 가로선과 오른쪽 세로선을 이어 긋습니다." },
        { d: "M 26 74 L 74 74", tip: "3획: 아래 가로선을 그어 네모를 닫습니다." }
      ],
      words: [
        { emoji: "🛋️", jp: "ロビー", romaji: "robii", meaning: "로비" },
        { emoji: "🔒", jp: "ロッカー", romaji: "rokkaa", meaning: "사물함 / 라커" },
        { emoji: "🤖", jp: "ロボット", romaji: "robotto", meaning: "로봇" },
        { emoji: "🍞", jp: "ロールパン", romaji: "roorupan", meaning: "롤빵 / 모닝빵" },
        { emoji: "📏", jp: "キロ", romaji: "kiro", meaning: "킬로 (km / kg)" }
      ],
      examples: [
        { jp: "いちじに ホテルの ロビーで あいましょう。", romaji: "ichiji ni hoteru no robii de aimashou.", meaning: "1시에 호텔 로비에서 만납시다." },
        { jp: "えきの ロッカーに おおきい かばんを あずけます。", romaji: "eki no rokkaa ni ookii kaban o azukemasu.", meaning: "역 사물함에 큰 가방을 맡깁니다." },
        { jp: "この レストランでは ロボットが りょうりを はこびます。", romaji: "kono resutoran de wa robotto ga ryouri o hakobimasu.", meaning: "이 레스토랑에서는 로봇이 음식을 나릅니다." },
        { jp: "あさごはんに ロールパンを たべます。", romaji: "asagohan ni roorupan o tabemasu.", meaning: "아침밥으로 모닝빵을 먹습니다." },
        { jp: "スーツケースは にじゅっキロまで だいじょうぶです。", romaji: "suutsukeesu wa nijukkiro made daijoubu desu.", meaning: "캐리어는 20킬로까지 괜찮습니다." }
      ]
    },
    {
      id: "k_wa",
      category: "katakana",
      row: "ワ행",
      jp: "ワ",
      romaji: "wa",
      meaning: "와",
      pronTip: "'와'라고 밝게 발음합니다.",
      mnemonic: "와인잔(Wine glass) 테두리 모양(ウ에서 위 점만 뺀 모양)으로 '와(wa)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ワ」의 연상 기법으로 알맞은 것은?",
        choices: ["와인잔 테두리 모양(점 없는 ウ)", "세 줄 사다리", "X자 가위"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 26 50", tip: "1획: 왼쪽 세로 기둥을 짧게 긋습니다." },
        { d: "M 26 28 L 74 28 C 70 54, 56 72, 32 84", tip: "2획: 가로선 후 오른쪽 끝에서 왼쪽 아래로 둥글게 내려 긋습니다." }
      ],
      words: [
        { emoji: "🛜", jp: "ワイファイ", romaji: "waifai", meaning: "와이파이" },
        { emoji: "🍷", jp: "ワイン", romaji: "wain", meaning: "와인" },
        { emoji: "👔", jp: "ワイシャツ", romaji: "waishatsu", meaning: "와이셔츠" },
        { emoji: "🗼", jp: "タワー", romaji: "tawaa", meaning: "타워" },
        { emoji: "🚿", jp: "シャワー", romaji: "shawaa", meaning: "샤워" }
      ],
      examples: [
        { jp: "ワイファイの パスワードは なんですか。", romaji: "waifai no pasuwaado wa nan desu ka.", meaning: "와이파이 비밀번호는 무엇입니까?" },
        { jp: "ばんごはんに あかい ワインを のみます。", romaji: "bangohan ni akai wain o nomimasu.", meaning: "저녁밥에 레드 와인을 마십니다." },
        { jp: "しろい ワイシャツを かって きます。", romaji: "shiroi waishatsu o katte kimasu.", meaning: "하얀 와이셔츠를 사 옵니다." },
        { jp: "スカイツリーは とても たかい タワーです。", romaji: "sukaitsurii wa totemo takai tawaa desu.", meaning: "스카이트리는 매우 높은 타워입니다." },
        { jp: "あさ シャワーを あびて でかけます。", romaji: "asa shawaa o abite dekakemasu.", meaning: "아침에 샤워를 하고 외출합니다." }
      ]
    },
    {
      id: "k_wo",
      category: "katakana",
      row: "ワ행",
      jp: "ヲ",
      romaji: "wo (o)",
      meaning: "오(조사)",
      pronTip: "현대 일본어에서는 거의 쓰이지 않으며, 발음은 '오(オ)'와 같습니다.",
      mnemonic: "가로선 두 개와 꺾인 다리(フ에 가로선 하나 추가) 모양으로 '오(wo)'를 기억해 보세요.",
      mnemonicQuiz: {
        q: "「ヲ」의 특징으로 알맞은 것은?",
        choices: ["발음은 オ와 같고 현대 표기에는 드물게 쓰인다", "단어 맨 앞에 가장 자주 쓰인다", "받침 소리로 발음한다"],
        answer: 0
      },
      strokes: [
        { d: "M 24 28 L 74 28 C 68 54, 52 72, 28 84", tip: "1획: 위 가로선과 내려오는 곡선(フ 모양)을 긋습니다." },
        { d: "M 22 48 L 66 48", tip: "2획: 가운데 가로선을 왼쪽에서 오른쪽으로 긋습니다." }
      ],
      words: [
        { emoji: "🎫", jp: "チケットヲ カウ", romaji: "chiketto o kau", meaning: "티켓을 사다 (전보·특수 표기)" },
        { emoji: "☕", jp: "コーヒーヲ ノム", romaji: "koohii o nomu", meaning: "커피를 마시다 (특수 표기)" },
        { emoji: "📷", jp: "カメラヲ モツ", romaji: "kamera o motsu", meaning: "카메라를 들다 (특수 표기)" }
      ],
      examples: [
        { jp: "まどぐちで チケットを かいます。", romaji: "madoguchi de chiketto o kaimasu.", meaning: "창구에서 티켓을 삽니다. (일반 문장은 を 사용)" },
        { jp: "カフェで コーヒーを のみます。", romaji: "kafe de koohii o nomimasu.", meaning: "카페에서 커피를 마십니다." },
        { jp: "りょこうに カメラを もって いきます。", romaji: "ryokou ni kamera o motte ikimasu.", meaning: "여행에 카메라를 가지고 갑니다." }
      ]
    },
    {
      id: "k_n",
      category: "katakana",
      row: "ワ행",
      jp: "ン",
      romaji: "n",
      meaning: "응(받침)",
      pronTip: "단어 맨 앞에는 올 수 없으며, 뒤 소리에 따라 받침(ㄴ/ㅁ/ㅇ)처럼 발음됩니다.",
      mnemonic: "점 하나를 찍고 아래에서 위로 쓸어 올립니다(ソ와 반대 방향).",
      mnemonicQuiz: {
        q: "「ン」과 「ソ」를 구별하는 필순 팁으로 알맞은 것은?",
        choices: ["점 하나를 찍고 아래에서 위로 쓸어 올린다", "점 하나를 찍고 위에서 아래로 내려 긋는다", "가로선 세 개를 긋는다"],
        answer: 0
      },
      strokes: [
        { d: "M 26 28 L 38 40", tip: "1획: 왼쪽 위에 점을 찍습니다." },
        { d: "M 28 78 C 48 68, 64 52, 78 30", tip: "2획: 왼쪽 아래에서 오른쪽 위로 길게 쓸어 올립니다." }
      ],
      words: [
        { emoji: "🍞", jp: "パン", romaji: "pan", meaning: "빵" },
        { emoji: "🍜", jp: "ラーメン", romaji: "raamen", meaning: "라멘" },
        { emoji: "🏪", jp: "コンビニ", romaji: "konbini", meaning: "편의점" },
        { emoji: "🍽️", jp: "レストラン", romaji: "resutoran", meaning: "레스토랑" },
        { emoji: "🖊️", jp: "ペン", romaji: "pen", meaning: "펜" }
      ],
      examples: [
        { jp: "あさごはんに パンを たべます。", romaji: "asagohan ni pan o tabemasu.", meaning: "아침밥으로 빵을 먹습니다." },
        { jp: "とんこつラーメンが とても おいしいです。", romaji: "tonkotsuraamen ga totemo oishii desu.", meaning: "돈코츠 라멘이 매우 맛있습니다." },
        { jp: "コンビニで おべんとうを かいます。", romaji: "konbini de obentou o kaimasu.", meaning: "편의점에서 도시락을 삽니다." },
        { jp: "えきの ちかくの レストランへ いきます。", romaji: "eki no chikaku no resutoran e ikimasu.", meaning: "역 근처 레스토랑에 갑니다." },
        { jp: "かばんから ペンを だします。", romaji: "kaban kara pen o dashimasu.", meaning: "가방에서 펜을 꺼냅니다." }
      ]
    }
  ];

  global.KATAKANA_DATA = KATAKANA_DATA;
})(window);

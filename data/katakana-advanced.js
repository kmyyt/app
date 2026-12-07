(function (global) {
  const KATAKANA_ADVANCED_DATA = [
    {
      id: "ka_ga", category: "katakana", subType: "dakuon", row: "ガ행(탁음)", jp: "ガ", romaji: "ga", meaning: "가",
      pronTip: "カ(카)에 탁점(゛)을 붙여 목을 울리며 '가'로 발음합니다.",
      mnemonic: "カ를 먼저 쓰고 오른쪽 위에 탁점(゛) 두 획을 추가합니다.",
      words: [
        { emoji: "⛽", jp: "ガソリン", romaji: "gasorin", meaning: "가솔린 / 휘발유" },
        { emoji: "🗺️", jp: "ガイドブック", romaji: "gaidobukku", meaning: "가이드북 / 여행 안내서" },
        { emoji: "🍷", jp: "ガラス", romaji: "garasu", meaning: "유리 / 글라스" },
        { emoji: "🔥", jp: "ガス", romaji: "gasu", meaning: "가스" },
        { emoji: "🍔", jp: "ハンバーガー", romaji: "hanbaagaa", meaning: "햄버거" }
      ],
      examples: [
        { jp: "レンタカーに ガソリンを いれます。", romaji: "rentakaa ni gasorin o iremasu.", meaning: "렌터카에 휘발유를 넣습니다." },
        { jp: "ガイドブックを みて まちを あるきます。", romaji: "gaidobukku o mite machi o arukimasu.", meaning: "가이드북을 보며 거리를 걷습니다." },
        { jp: "ガラスの コップに みずを いれます。", romaji: "garasu no koppu ni mizu o iremasu.", meaning: "유리컵에 물을 담습니다." },
        { jp: "へやの ガスを とめます。", romaji: "heya no gasu o tomemasu.", meaning: "방 가스를 잠급니다." },
        { jp: "ランチに ハンバーガーを たべます。", romaji: "ranchi ni hanbaagaa o tabemasu.", meaning: "점심으로 햄버거를 먹습니다." }
      ]
    },
    {
      id: "ka_gi", category: "katakana", subType: "dakuon", row: "ガ행(탁음)", jp: "ギ", romaji: "gi", meaning: "기",
      pronTip: "キ(키)에 탁점(゛)을 붙여 '기'로 발음합니다.",
      mnemonic: "キ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🎁", jp: "ギフト", romaji: "gifuto", meaning: "선물 / 기프트" },
        { emoji: "🎸", jp: "ギター", romaji: "gitaa", meaning: "기타" },
        { emoji: "⚡", jp: "エネルギー", romaji: "enerugii", meaning: "에너지" },
        { emoji: "🦒", jp: "キリン", romaji: "kirin", meaning: "기린 (연관: ギ린)" },
        { emoji: "🔑", jp: "カギ", romaji: "kagi", meaning: "열쇠" }
      ],
      examples: [
        { jp: "おみやげに ギフトセットを かいます。", romaji: "omiyage ni gifutosetto o kaimasu.", meaning: "기념품으로 선물 세트를 삽니다." },
        { jp: "ともだちが ギターを ひきます。", romaji: "tomodachi ga gitaa o hikimasu.", meaning: "친구가 기타를 칩니다." },
        { jp: "おいしい ごはんで エネルギーを つけます。", romaji: "oishii gohan de enerugii o tsukemasu.", meaning: "맛있는 밥으로 에너지를 보충합니다." },
        { jp: "どうぶつえんで キリンを みます。", romaji: "doubutsuen de kirin o mimasu.", meaning: "동물원에서 기린을 봅니다." },
        { jp: "フロントに へやの カギを あずけます。", romaji: "furonto ni heya no kagi o azukemasu.", meaning: "프런트에 방 열쇠를 맡깁니다." }
      ]
    },
    {
      id: "ka_gu", category: "katakana", subType: "dakuon", row: "ガ행(탁음)", jp: "グ", romaji: "gu", meaning: "구",
      pronTip: "ク(쿠)에 탁점(゛)을 붙여 '구'로 발음합니다.",
      mnemonic: "ク를 쓴 뒤 오른쪽 위에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "👥", jp: "グループ", romaji: "guruupu", meaning: "그룹 / 단체" },
        { emoji: "🛍️", jp: "バッグ", romaji: "baggu", meaning: "가방 / 백" },
        { emoji: "🥂", jp: "グラス", romaji: "gurasu", meaning: "유리잔 / 글라스" },
        { emoji: "💊", jp: "ドラッグストア", romaji: "doraggusutoa", meaning: "드럭스토어 (약국·잡화점)" },
        { emoji: "🛍️", jp: "ショッピング", romaji: "shoppingu", meaning: "쇼핑" }
      ],
      examples: [
        { jp: "グループで バスツアーに さんかします。", romaji: "guruupu de basutsuaa ni sanka shimasu.", meaning: "단체로 버스 투어에 참가합니다." },
        { jp: "おおきい バッグに おみやげを いれます。", romaji: "ookii baggu ni omiyage o iremasu.", meaning: "큰 가방에 기념품을 넣습니다." },
        { jp: "グラスで つめたい みずを のみます。", romaji: "gurasu de tsumetai mizu o nomimasu.", meaning: "유리잔으로 차가운 물을 마십니다." },
        { jp: "ドラッグストアで くすりと おかしを かいます。", romaji: "doraggusutoa de kusuri to okashi o kaimasu.", meaning: "드럭스토어에서 약과 과자를 삽니다." },
        { jp: "ぎんざで ショッピングを たのしみます。", romaji: "ginza de shoppingu o tanoshimimasu.", meaning: "긴자에서 쇼핑을 즐깁니다." }
      ]
    },
    {
      id: "ka_ge", category: "katakana", subType: "dakuon", row: "ガ행(탁음)", jp: "ゲ", romaji: "ge", meaning: "게",
      pronTip: "ケ(케)에 탁점(゛)을 붙여 '게'로 발음합니다.",
      mnemonic: "ケ를 쓴 뒤 오른쪽 상단에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🎮", jp: "ゲーム", romaji: "geemu", meaning: "게임" },
        { emoji: "🧑‍🤝‍🧑", jp: "ゲスト", romaji: "gesuto", meaning: "손님 / 게스트" },
        { emoji: "🏠", jp: "ゲストハウス", romaji: "gesutohausu", meaning: "게스트하우스" },
        { emoji: "🚪", jp: "ゲート", romaji: "geeto", meaning: "탑승구 / 게이트" },
        { emoji: "🍝", jp: "スパゲッティ", romaji: "supagetti", meaning: "스파게티" }
      ],
      examples: [
        { jp: "あきはばらの ゲームセンターへ いきます。", romaji: "akihabara no geemusentaa e ikimasu.", meaning: "아키하바라 오락실에 갑니다." },
        { jp: "ホテルの ゲストが ロビーに います。", romaji: "hoteru no gesuto ga robii ni imasu.", meaning: "호텔 투숙객이 로비에 있습니다." },
        { jp: "えきの ちかくの ゲストハウスに とまります。", romaji: "eki no chikaku no gesutohausu ni tomarimasu.", meaning: "역 근처 게스트하우스에 묵습니다." },
        { jp: "くうこうの とうじょうゲートへ いきます。", romaji: "kuukou no toujougeeto e ikimasu.", meaning: "공항 탑승 게이트로 갑니다." },
        { jp: "トマトソースの スパゲッティを たべます。", romaji: "tomatosoosu no supagetti o tabemasu.", meaning: "토마토소스 스파게티를 먹습니다." }
      ]
    },
    {
      id: "ka_go", category: "katakana", subType: "dakuon", row: "ガ행(탁음)", jp: "ゴ", romaji: "go", meaning: "고",
      pronTip: "コ(코)에 탁점(゛)을 붙여 '고'로 발음합니다.",
      mnemonic: "コ의 두 획 뒤에 오른쪽 위 탁점(゛)을 추가합니다.",
      words: [
        { emoji: "🗑️", jp: "ゴミ", romaji: "gomi", meaning: "쓰레기" },
        { emoji: "🥭", jp: "マンゴー", romaji: "mangoo", meaning: "망고" },
        { emoji: "⛳", jp: "ゴルフ", romaji: "gorufu", meaning: "골프" },
        { emoji: "🦍", jp: "ゴリラ", romaji: "gorira", meaning: "고릴라" },
        { emoji: "🎯", jp: "ゴール", romaji: "gooru", meaning: "골 / 목적지" }
      ],
      examples: [
        { jp: "ゴミは ゴミばこに すてて ください。", romaji: "gomi wa gomibako ni sutete kudasai.", meaning: "쓰레기는 쓰레기통에 버려 주세요." },
        { jp: "あまい マンゴープリンを たべます。", romaji: "amai mangoopurin o tabemasu.", meaning: "달콤한 망고 푸딩을 먹습니다." },
        { jp: "ちちは ゴルフが すきです。", romaji: "chichi wa gorufu ga suki desu.", meaning: "아버지는 골프를 좋아하십니다." },
        { jp: "どうぶつえんで おおきい ゴリラを みます。", romaji: "doubutsuen de ookii gorira o mimasu.", meaning: "동물원에서 큰 고릴라를 봅니다." },
        { jp: "さんぽの ゴールは えきの まえです。", romaji: "sanpo no gooru wa eki no mae desu.", meaning: "산책의 목적지는 역 앞입니다." }
      ]
    },
    {
      id: "ka_za", category: "katakana", subType: "dakuon", row: "ザ행(탁음)", jp: "ザ", romaji: "za", meaning: "자",
      pronTip: "サ(사)에 탁점(゛)을 붙여 영어 z처럼 울리는 '자'로 발음합니다.",
      mnemonic: "サ를 쓰고 오른쪽 상단에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🍕", jp: "ピザ", romaji: "piza", meaning: "피자" },
        { emoji: "🎨", jp: "デザイン", romaji: "dezain", meaning: "디자인" },
        { emoji: "🍰", jp: "デザート", romaji: "dezaato", meaning: "디저트" },
        { emoji: "🛂", jp: "ビザ", romaji: "biza", meaning: "비자 (사증)" },
        { emoji: "🛍️", jp: "バザール", romaji: "bazaaru", meaning: "바자회 / 시장" }
      ],
      examples: [
        { jp: "レストランで ピザを ちゅうもんします。", romaji: "resutoran de piza o chuumon shimasu.", meaning: "레스토랑에서 피자를 주문합니다." },
        { jp: "この バッグは デザインが すてきです。", romaji: "kono baggu wa dezain ga suteki desu.", meaning: "이 가방은 디자인이 멋집니다." },
        { jp: "しょくごに デザートを たべます。", romaji: "shokugo ni dezaato o tabemasu.", meaning: "식후에 디저트를 먹습니다." },
        { jp: "パスポートと ビザを かくにんします。", romaji: "pasupooto to biza o kakunin shimasu.", meaning: "여권과 비자를 확인합니다." },
        { jp: "しゅうまつに バザールへ いきます。", romaji: "shuumatsu ni bazaaru e ikimasu.", meaning: "주말에 바자회에 갑니다." }
      ]
    },
    {
      id: "ka_zi", category: "katakana", subType: "dakuon", row: "ザ행(탁음)", jp: "ジ", romaji: "ji", meaning: "지",
      pronTip: "シ(시)에 탁점(゛)을 붙여 '지'로 발음합니다.",
      mnemonic: "シ를 밑에서 위로 쓸어 올린 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🧃", jp: "ジュース", romaji: "juusu", meaning: "주스" },
        { emoji: "💳", jp: "レジ", romaji: "reji", meaning: "계산대 / 레지" },
        { emoji: "🍊", jp: "オレンジ", romaji: "orenji", meaning: "오렌지" },
        { emoji: "👖", jp: "ジーンズ", romaji: "jiinzu", meaning: "청바지 / 진" },
        { emoji: "📄", jp: "ページ", romaji: "peeji", meaning: "페이지 / 쪽" }
      ],
      examples: [
        { jp: "つめたい ジュースを のみます。", romaji: "tsumetai juusu o nomimasu.", meaning: "차가운 주스를 마십니다." },
        { jp: "レジで カードを だします。", romaji: "reji de kaado o dashimasu.", meaning: "계산대에서 카드를 내밉니다." },
        { jp: "オレンジの ケーキを かいます。", romaji: "orenji no keeki o kaimasu.", meaning: "오렌지 케이크를 삽니다." },
        { jp: "あおい ジーンズを はいて でかけます。", romaji: "aoi jiinzu o haite dekakemasu.", meaning: "파란 청바지를 입고 외출합니다." },
        { jp: "つぎの ページを みて ください。", romaji: "tsugi no peeji o mite kudasai.", meaning: "다음 페이지를 봐 주세요." }
      ]
    },
    {
      id: "ka_zu", category: "katakana", subType: "dakuon", row: "ザ행(탁음)", jp: "ズ", romaji: "zu", meaning: "즈",
      pronTip: "ス(스)에 탁점(゛)을 붙여 '즈'로 발음합니다.",
      mnemonic: "ス를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🧀", jp: "チーズ", romaji: "chiizu", meaning: "치즈" },
        { emoji: "📏", jp: "サイズ", romaji: "saizu", meaning: "사이즈 / 크기" },
        { emoji: "👖", jp: "ズボン", romaji: "zubon", meaning: "바지" },
        { emoji: "🧠", jp: "クイズ", romaji: "kuizu", meaning: "퀴즈" },
        { emoji: "👟", jp: "シューズ", romaji: "shuuzu", meaning: "신발 / 슈즈" }
      ],
      examples: [
        { jp: "チーズケーキが とても おいしいです。", romaji: "chiizukeeki ga totemo oishii desu.", meaning: "치즈케이크가 매우 맛있습니다." },
        { jp: "Mサイズと Lサイズが あります。", romaji: "emu saizu to eru saizu ga arimasu.", meaning: "M사이즈와 L사이즈가 있습니다." },
        { jp: "くろい ズボンを かいます。", romaji: "kuroi zubon o kaimasu.", meaning: "검은 바지를 삽니다." },
        { jp: "みんなで にほんごの クイズを します。", romaji: "minna de nihongo no kuizu o shimasu.", meaning: "다 함께 일본어 퀴즈를 풉니다." },
        { jp: "ランニングシューズを はきます。", romaji: "ranningushuuzu o hakimasu.", meaning: "러닝화를 신습니다." }
      ]
    },
    {
      id: "ka_ze", category: "katakana", subType: "dakuon", row: "ザ행(탁음)", jp: "ゼ", romaji: "ze", meaning: "제",
      pronTip: "セ(세)에 탁점(゛)을 붙여 '제'로 발음합니다.",
      mnemonic: "セ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "0️⃣", jp: "ゼロ", romaji: "zero", meaning: "영 / 제로 (0)" },
        { emoji: "🎁", jp: "プレゼント", romaji: "purezento", meaning: "선물" },
        { emoji: "🍮", jp: "ゼリー", romaji: "zerii", meaning: "젤리" },
        { emoji: "🛍️", jp: "メンゼイ", romaji: "menzei", meaning: "면세 (免税)" }
      ],
      examples: [
        { jp: "さとう ゼロの コーラを かいます。", romaji: "satou zero no koora o kaimasu.", meaning: "무설탕(설탕 제로) 콜라를 삽니다." },
        { jp: "ともだちに いい プレゼントを えらびます。", romaji: "tomodachi ni ii purezento o erabimasu.", meaning: "친구에게 좋은 선물을 고릅니다." },
        { jp: "フルーツゼリーを デザートに たべます。", romaji: "furuutsuzerii o dezaato ni tabemasu.", meaning: "과일 젤리를 디저트로 먹습니다." },
        { jp: "この おみせは メンゼイが できます。", romaji: "kono omise wa menzei ga dekimasu.", meaning: "이 가게는 면세가 가능합니다." }
      ]
    },
    {
      id: "ka_zo", category: "katakana", subType: "dakuon", row: "ザ행(탁음)", jp: "ゾ", romaji: "zo", meaning: "조",
      pronTip: "ソ(소)에 탁점(゛)을 붙여 '조'로 발음합니다.",
      mnemonic: "ソ를 위에서 아래로 내린 뒤 오른쪽 위에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🏖️", jp: "リゾート", romaji: "rizooto", meaning: "리조트" },
        { emoji: "🐘", jp: "ゾウ", romaji: "zou", meaning: "코끼리" },
        { emoji: "🌐", jp: "アマゾン", romaji: "amazon", meaning: "아마존" }
      ],
      examples: [
        { jp: "うみの ちかくの リゾートへ いきます。", romaji: "umi no chikaku no rizooto e ikimasu.", meaning: "바다 근처 리조트로 갑니다." },
        { jp: "どうぶつえんで おおきい ゾウを みました。", romaji: "doubutsuen de ookii zou o mimashita.", meaning: "동물원에서 큰 코끼리를 보았습니다." },
        { jp: "アマゾンで ガイドブックを かいました。", romaji: "amazon de gaidobukku o kaimashita.", meaning: "아마존에서 가이드북을 샀습니다." }
      ]
    },
    {
      id: "ka_da", category: "katakana", subType: "dakuon", row: "ダ행(탁음)", jp: "ダ", romaji: "da", meaning: "다",
      pronTip: "タ(타)에 탁점(゛)을 붙여 '다'로 발음합니다.",
      mnemonic: "タ를 쓴 뒤 오른쪽 위에 탁점(゛)을 추가합니다.",
      words: [
        { emoji: "🥗", jp: "サラダ", romaji: "sarada", meaning: "샐러드" },
        { emoji: "💎", jp: "ダイヤモンド", romaji: "daiyamondo", meaning: "다이아몬드" },
        { emoji: "⬇️", jp: "ダウン", romaji: "daun", meaning: "다운 / 패딩 점퍼" },
        { emoji: "💃", jp: "ダンス", romaji: "dansu", meaning: "춤 / 댄스" },
        { emoji: "🐼", jp: "パンダ", romaji: "panda", meaning: "판다" }
      ],
      examples: [
        { jp: "フレッシュな サラダを たべます。", romaji: "furesshu na sarada o tabemasu.", meaning: "신선한 샐러드를 먹습니다." },
        { jp: "ダイヤモンドが キラキラ ひかります。", romaji: "daiyamondo ga kirakira hikarimasu.", meaning: "다이아몬드가 반짝반짝 빛납니다." },
        { jp: "ふゆは あたたかい ダウンジャケットを きます。", romaji: "fuyu wa atatakai daunjaketto o kimasu.", meaning: "겨울에는 따뜻한 패딩 점퍼를 입습니다." },
        { jp: "おまつりで みんなの ダンスを みます。", romaji: "omatsuri de minna no dansu o mimasu.", meaning: "축제에서 사람들의 춤을 봅니다." },
        { jp: "うえので かわいい パンダを みます。", romaji: "ueno de kawaii panda o mimasu.", meaning: "우에노에서 귀여운 판다를 봅니다." }
      ]
    },
    {
      id: "ka_di", category: "katakana", subType: "dakuon", row: "ダ행(탁음)", jp: "ヂ", romaji: "ji (di)", meaning: "지",
      pronTip: "チ에 탁점(゛)을 붙이며 현대 일본어에서는 ジ와 같은 '지'로 발음합니다.",
      mnemonic: "チ를 쓴 뒤 탁점(゛)을 붙이며, 특수 표기 외에는 드물게 쓰입니다.",
      words: [
        { emoji: "🩸", jp: "ハナヂ", romaji: "hanaji", meaning: "코피 (강조 표기)" },
        { emoji: "🔍", jp: "ミヂカ", romaji: "mijika", meaning: "가까움 (강조 표기)" }
      ],
      examples: [
        { jp: "あつくて はなぢが でました。", romaji: "atsukute hanaji ga demashita.", meaning: "더워서 코피가 났습니다. (일반 문장은 ぢ 사용)" },
        { jp: "みぢかな せいかつを たのしみます。", romaji: "mijika na seikatsu o tanoshimimasu.", meaning: "가까운 일상을 즐깁니다." }
      ]
    },
    {
      id: "ka_du", category: "katakana", subType: "dakuon", row: "ダ행(탁음)", jp: "ヅ", romaji: "zu (du)", meaning: "즈",
      pronTip: "ツ에 탁점(゛)을 붙이며 ズ와 같은 '즈'로 발음합니다.",
      mnemonic: "ツ를 쓴 뒤 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "➡️", jp: "ツヅク", romaji: "tsuzuku", meaning: "계속됨 (자막·강조 표기)" },
        { emoji: "📦", jp: "カンヅメ", romaji: "kanzume", meaning: "통조림" }
      ],
      examples: [
        { jp: "つぎの ページへ つづきます。", romaji: "tsugi no peeji e tsuzukimasu.", meaning: "다음 페이지로 계속됩니다." },
        { jp: "スーパーで フルーツの カンヅメを かいます。", romaji: "suupaa de furuutsu no kanzume o kaimasu.", meaning: "슈퍼에서 과일 통조림을 삽니다." }
      ]
    },
    {
      id: "ka_de", category: "katakana", subType: "dakuon", row: "ダ행(탁음)", jp: "デ", romaji: "de", meaning: "데",
      pronTip: "テ(테)에 탁점(゛)을 붙여 '데'로 발음합니다.",
      mnemonic: "テ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🏬", jp: "デパート", romaji: "depaato", meaning: "백화점" },
        { emoji: "🍰", jp: "デザート", romaji: "dezaato", meaning: "디저트" },
        { emoji: "📅", jp: "デート", romaji: "deeto", meaning: "데이트" },
        { emoji: "💻", jp: "データ", romaji: "deeta", meaning: "데이터" },
        { emoji: "🏨", jp: "フロントデスク", romaji: "furontodesuku", meaning: "프런트 데스크" }
      ],
      examples: [
        { jp: "デパートの ちかで おべんとうを かいます。", romaji: "depaato no chika de obentou o kaimasu.", meaning: "백화점 지하에서 도시락을 삽니다." },
        { jp: "ランチの あとに デザートを たべます。", romaji: "ranchi no ato ni dezaato o tabemasu.", meaning: "점심 뒤에 디저트를 먹습니다." },
        { jp: "しゅうまつに こうえんで デートを します。", romaji: "shuumatsu ni kouen de deeto o shimasu.", meaning: "주말에 공원에서 데이트를 합니다." },
        { jp: "スマホの データが いっぱいです。", romaji: "sumaho no deeta ga ippai desu.", meaning: "스마트폰 데이터가 가득 찼습니다." },
        { jp: "フロントデスクで ちずを もらいます。", romaji: "furontodesuku de chizu o moraimasu.", meaning: "프런트 데스크에서 지도를 받습니다." }
      ]
    },
    {
      id: "ka_do", category: "katakana", subType: "dakuon", row: "ダ행(탁음)", jp: "ド", romaji: "do", meaning: "도",
      pronTip: "ト(토)에 탁점(゛)을 붙여 '도'로 발음합니다.",
      mnemonic: "ト를 쓴 뒤 오른쪽 상단에 탁점(゛)을 추가합니다.",
      words: [
        { emoji: "🚪", jp: "ドア", romaji: "doa", meaning: "문 / 도어" },
        { emoji: "🥤", jp: "ドリンク", romaji: "dorinku", meaning: "음료 / 드링크" },
        { emoji: "🍩", jp: "ドーナツ", romaji: "doonatsu", meaning: "도넛" },
        { emoji: "💳", jp: "カード", romaji: "kaado", meaning: "카드" },
        { emoji: "🛏️", jp: "ベッド", romaji: "beddo", meaning: "침대" }
      ],
      examples: [
        { jp: "じどうドアが ひらきます。", romaji: "jidoudoa ga hirakimasu.", meaning: "자동문이 열립니다." },
        { jp: "ドリンクバーで コーヒーを のみます。", romaji: "dorinkubaa de koohii o nomimasu.", meaning: "음료 바에서 커피를 마십니다." },
        { jp: "おやつに あまい ドーナツを かいます。", romaji: "oyatsu ni amai doonatsu o kaimasu.", meaning: "간식으로 달콤한 도넛을 삽니다." },
        { jp: "ここで ICカードを チャージします。", romaji: "koko de aishiikaado o chaaji shimasu.", meaning: "여기서 교통카드를 충전합니다." },
        { jp: "ふかふかの ベッドで やすみます。", romaji: "fukafuka no beddo de yasumimasu.", meaning: "푹신한 침대에서 쉽니다." }
      ]
    },
    {
      id: "ka_ba", category: "katakana", subType: "dakuon", row: "バ행(탁음)", jp: "バ", romaji: "ba", meaning: "바",
      pronTip: "ハ(하)에 탁점(゛)을 붙여 '바'로 발음합니다.",
      mnemonic: "ハ를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🚌", jp: "バス", romaji: "basu", meaning: "버스" },
        { emoji: "🍌", jp: "バナナ", romaji: "banana", meaning: "바나나" },
        { emoji: "👜", jp: "バッグ", romaji: "baggu", meaning: "가방" },
        { emoji: "🔋", jp: "バッテリー", romaji: "batterii", meaning: "배터리" },
        { emoji: "🍔", jp: "ハンバーガー", romaji: "hanbaagaa", meaning: "햄버거" }
      ],
      examples: [
        { jp: "くうこうバスで ほてるまで いきます。", romaji: "kuukoubasu de hoteru made ikimasu.", meaning: "공항버스로 호텔까지 갑니다." },
        { jp: "あさごはんに バナナと ヨーグルトを たべます。", romaji: "asagohan ni banana to yooguruto o tabemasu.", meaning: "아침밥으로 바나나와 요거트를 먹습니다." },
        { jp: "あたらしい バッグを かいました。", romaji: "atarashii baggu o kaimashita.", meaning: "새 가방을 샀습니다." },
        { jp: "スマホの バッテリーを じゅうでんします。", romaji: "sumaho no batterii o juuden shimasu.", meaning: "스마트폰 배터리를 충전합니다." },
        { jp: "えきの まえで ハンバーガーを たべます。", romaji: "eki no mae de hanbaagaa o tabemasu.", meaning: "역 앞에서 햄버거를 먹습니다." }
      ]
    },
    {
      id: "ka_bi", category: "katakana", subType: "dakuon", row: "バ행(탁음)", jp: "ビ", romaji: "bi", meaning: "비",
      pronTip: "ヒ(히)에 탁점(゛)을 붙여 '비'로 발음합니다.",
      mnemonic: "ヒ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🍺", jp: "ビール", romaji: "biiru", meaning: "맥주" },
        { emoji: "🏢", jp: "ビル", romaji: "biru", meaning: "빌딩 / 건물" },
        { emoji: "🏪", jp: "コンビニ", romaji: "konbini", meaning: "편의점" },
        { emoji: "🛋️", jp: "ロビー", romaji: "robii", meaning: "로비" },
        { emoji: "📺", jp: "テレビ", romaji: "terebi", meaning: "텔레비전" }
      ],
      examples: [
        { jp: "つめたい ビールを 一杯 おねがいします。", romaji: "tsumetai biiru o ippai onegaishimasu.", meaning: "차가운 맥주 한 잔 부탁드립니다." },
        { jp: "たかい ビルの うえに レストランが あります。", romaji: "takai biru no ue ni resutoran ga arimasu.", meaning: "높은 빌딩 위에 레스토랑이 있습니다." },
        { jp: "コンビニで あさごはんを かいます。", romaji: "konbini de asagohan o kaimasu.", meaning: "편의점에서 아침밥을 삽니다." },
        { jp: "ホテルの ロビーで ともだちを まちます。", romaji: "hoteru no robii de tomodachi o machimasu.", meaning: "호텔 로비에서 친구를 기다립니다." },
        { jp: "へやで にほんの テレビを みます。", romaji: "heya de nihon no terebi o mimasu.", meaning: "방에서 일본 TV를 봅니다." }
      ]
    },
    {
      id: "ka_bu", category: "katakana", subType: "dakuon", row: "バ행(탁음)", jp: "ブ", romaji: "bu", meaning: "부",
      pronTip: "フ(후)에 탁점(゛)을 붙여 '부'로 발음합니다.",
      mnemonic: "フ를 쓴 뒤 오른쪽 상단에 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🥾", jp: "ブーツ", romaji: "buutsu", meaning: "부츠" },
        { emoji: "📖", jp: "ガイドブック", romaji: "gaidobukku", meaning: "가이드북" },
        { emoji: "🍽️", jp: "テーブル", romaji: "teeburu", meaning: "테이블" },
        { emoji: "✍️", jp: "ブログ", romaji: "burogu", meaning: "블로그" },
        { emoji: "🐖", jp: "ブタ", romaji: "buta", meaning: "돼지" }
      ],
      examples: [
        { jp: "あめが ふるので ブーツを はきます。", romaji: "ame ga furu node buutsu o hakimasu.", meaning: "비가 오므로 부츠를 신습니다." },
        { jp: "ガイドブックを みて おみせを えらびます。", romaji: "gaidobukku o mite omise o erabimasu.", meaning: "가이드북을 보고 가게를 고릅니다." },
        { jp: "よにんの テーブルを よやくします。", romaji: "yonin no teeburu o yoyaku shimasu.", meaning: "4인 테이블을 예약합니다." },
        { jp: "りょこうの ブログを かきます。", romaji: "ryokou no burogu o kakimasu.", meaning: "여행 블로그를 씁니다." },
        { jp: "ブタにくの ラーメンが おいしいです。", romaji: "butaniku no raamen ga oishii desu.", meaning: "돼지고기 라멘이 맛있습니다." }
      ]
    },
    {
      id: "ka_be", category: "katakana", subType: "dakuon", row: "バ행(탁음)", jp: "ベ", romaji: "be", meaning: "베",
      pronTip: "ヘ(헤)에 탁점(゛)을 붙여 '베'로 발음합니다.",
      mnemonic: "ヘ를 한 획으로 그린 뒤 탁점(゛)을 붙입니다.",
      words: [
        { emoji: "🛏️", jp: "ベッド", romaji: "beddo", meaning: "침대" },
        { emoji: "🥓", jp: "ベーコン", romaji: "beekon", meaning: "베이컨" },
        { emoji: "💺", jp: "ベンチ", romaji: "benchi", meaning: "벤치 / 긴 의자" },
        { emoji: "🛗", jp: "エレベーター", romaji: "erebeetaa", meaning: "엘리베이터" },
        { emoji: "🥳", jp: "イベント", romaji: "ibento", meaning: "이벤트 / 행사" }
      ],
      examples: [
        { jp: "シングルベッドの へやに とまります。", romaji: "shingurubeddo no heya ni tomarimasu.", meaning: "싱글 침대 방에 묵습니다." },
        { jp: "あさごはんに ベーコンエッグを たべます。", romaji: "asagohan ni beekoneggu o tabemasu.", meaning: "아침밥으로 베이컨 에그를 먹습니다." },
        { jp: "こうえんの ベンチに すわって やすみます。", romaji: "kouen no benchi ni suwatte yasumimasu.", meaning: "공원 벤치에 앉아서 쉽니다." },
        { jp: "エレベーターで にかいに いきます。", romaji: "erebeetaa de nikai ni ikimasu.", meaning: "엘리베이터로 2층에 갑니다." },
        { jp: "えきで たのしい イベントを しています。", romaji: "eki de tanoshii ibento o shite imasu.", meaning: "역에서 즐거운 이벤트를 하고 있습니다." }
      ]
    },
    {
      id: "ka_bo", category: "katakana", subType: "dakuon", row: "バ행(탁음)", jp: "ボ", romaji: "bo", meaning: "보",
      pronTip: "ホ(호)에 탁점(゛)을 붙여 '보'로 발음합니다.",
      mnemonic: "ホ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.",
      words: [
        { emoji: "🔘", jp: "ボタン", romaji: "botan", meaning: "버튼 / 단추" },
        { emoji: "🖊️", jp: "ボールペン", romaji: "boorupen", meaning: "볼펜" },
        { emoji: "⚽", jp: "ボール", romaji: "booru", meaning: "공 / 볼" },
        { emoji: "🤖", jp: "ロボット", romaji: "robotto", meaning: "로봇" },
        { emoji: "🎀", jp: "リボン", romaji: "ribon", meaning: "리본" }
      ],
      examples: [
        { jp: "バスの おりる ボタンを おします。", romaji: "basu no oriru botan o oshimasu.", meaning: "버스 하차 버튼을 누릅니다." },
        { jp: "くろい ボールペンで なまえを かきます。", romaji: "kuroi boorupen de namae o kakimasu.", meaning: "검은 볼펜으로 이름을 씁니다." },
        { jp: "こうえんで こどもが ボールで あそびます。", romaji: "kouen de kodomo ga booru de asobimasu.", meaning: "공원에서 아이가 공을 가지고 놉니다." },
        { jp: "おだいばで おおきい ロボットを みます。", romaji: "odaiba de ookii robotto o mimasu.", meaning: "오다이바에서 큰 로봇을 봅니다." },
        { jp: "かわいい リボンを かいました。", romaji: "kawaii ribon o kaimashita.", meaning: "귀여운 리본을 샀습니다." }
      ]
    },
    {
      id: "ka_pa", category: "katakana", subType: "handakuon", row: "パ행(반탁음)", jp: "パ", romaji: "pa", meaning: "파",
      pronTip: "ハ(하)에 반탁점(゜)을 붙여 맑게 터지는 '파'로 발음합니다.",
      mnemonic: "ハ를 쓰고 오른쪽 위에 작은 동그라미(゜)를 그립니다.",
      words: [
        { emoji: "🍞", jp: "パン", romaji: "pan", meaning: "빵" },
        { emoji: "🛂", jp: "パスポート", romaji: "pasupooto", meaning: "여권" },
        { emoji: "💻", jp: "パソコン", romaji: "pasokon", meaning: "컴퓨터" },
        { emoji: "🍝", jp: "パスタ", romaji: "pasuta", meaning: "파스타" },
        { emoji: "🎉", jp: "パーティー", romaji: "paatii", meaning: "파티" }
      ],
      examples: [
        { jp: "あさ パンやで パンを かいます。", romaji: "asa panya de pan o kaimasu.", meaning: "아침에 빵집에서 빵을 삽니다." },
        { jp: "くうこうで パスポートを みせます。", romaji: "kuukou de pasupooto o misemasu.", meaning: "공항에서 여권을 보여줍니다." },
        { jp: "パソコンで ひこうきを よやくします。", romaji: "pasokon de hikouki o yoyaku shimasu.", meaning: "컴퓨터로 비행기를 예약합니다." },
        { jp: "おひるに パスタを たべます。", romaji: "ohiru ni pasuta o tabemasu.", meaning: "점심에 파스타를 먹습니다." },
        { jp: "しゅうまつに パーティーに いきます。", romaji: "shuumatsu ni paatii ni ikimasu.", meaning: "주말에 파티에 갑니다." }
      ]
    },
    {
      id: "ka_pi", category: "katakana", subType: "handakuon", row: "パ행(반탁음)", jp: "ピ", romaji: "pi", meaning: "피",
      pronTip: "ヒ(히)에 반탁점(゜)을 붙여 '피'로 발음합니다.",
      mnemonic: "ヒ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.",
      words: [
        { emoji: "🍕", jp: "ピザ", romaji: "piza", meaning: "피자" },
        { emoji: "🎹", jp: "ピアノ", romaji: "piano", meaning: "피아노" },
        { emoji: "🌸", jp: "ピンク", romaji: "pinku", meaning: "분홍색 / 핑크" },
        { emoji: "📄", jp: "コピー", romaji: "kopii", meaning: "복사 / 카피" },
        { emoji: "🍑", jp: "ピーチ", romaji: "piichi", meaning: "복숭아 / 피치" }
      ],
      examples: [
        { jp: "あつあつの ピザを たべます。", romaji: "atsuatsu no piza o tabemasu.", meaning: "따끈따끈한 피자를 먹습니다." },
        { jp: "えきの ピアノを ききます。", romaji: "eki no piano o kikimasu.", meaning: "역 피아노 연주를 듣습니다." },
        { jp: "ピンクの ハンカチを かいます。", romaji: "pinku no hankachi o kaimasu.", meaning: "분홍색 손수건을 삽니다." },
        { jp: "コンビニで パスポートを コピーします。", romaji: "konbini de pasupooto o kopii shimasu.", meaning: "편의점에서 여권을 복사합니다." },
        { jp: "ピーチジュースを のみます。", romaji: "piichijuusu o nomimasu.", meaning: "복숭아 주스를 마십니다." }
      ]
    },
    {
      id: "ka_pu", category: "katakana", subType: "handakuon", row: "パ행(반탁음)", jp: "プ", romaji: "pu", meaning: "푸",
      pronTip: "フ(후)에 반탁점(゜)을 붙여 '푸'로 발음합니다.",
      mnemonic: "フ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.",
      words: [
        { emoji: "🎁", jp: "プレゼント", romaji: "purezento", meaning: "선물" },
        { emoji: "🏊", jp: "プール", romaji: "puuru", meaning: "수영장" },
        { emoji: "🍮", jp: "プリン", romaji: "purin", meaning: "푸딩" },
        { emoji: "🗺️", jp: "マップ", romaji: "mappu", meaning: "지도 / 맵" },
        { emoji: "🥤", jp: "カップ", romaji: "kappu", meaning: "컵" }
      ],
      examples: [
        { jp: "かぞくに プレゼントを かいます。", romaji: "kazoku ni purezento o kaimasu.", meaning: "가족에게 선물을 삽니다." },
        { jp: "ホテルの プールで およぎます。", romaji: "hoteru no puuru de oyogimasu.", meaning: "호텔 수영장에서 수영합니다." },
        { jp: "おいしい プリンを デザートに たべます。", romaji: "oishii purin o dezaato ni tabemasu.", meaning: "맛있는 푸딩을 디저트로 먹습니다." },
        { jp: "インフォメーションで マップを もらいます。", romaji: "infomeeshon de mappu o moraimasu.", meaning: "안내소에서 지도를 받습니다." },
        { jp: "おみやげに カップラーメンを かいます。", romaji: "omiyage ni kappuraamen o kaimasu.", meaning: "기념품으로 컵라면을 삽니다." }
      ]
    },
    {
      id: "ka_pe", category: "katakana", subType: "handakuon", row: "パ행(반탁음)", jp: "ペ", romaji: "pe", meaning: "페",
      pronTip: "ヘ(헤)에 반탁점(゜)을 붙여 '페'로 발음합니다.",
      mnemonic: "ヘ를 쓰고 오른쪽 위에 동그라미(゜)를 그립니다.",
      words: [
        { emoji: "🖊️", jp: "ペン", romaji: "pen", meaning: "펜" },
        { emoji: "📄", jp: "ページ", romaji: "peeji", meaning: "페이지 / 쪽" },
        { emoji: "🐧", jp: "ペンギン", romaji: "pengin", meaning: "펭귄" },
        { emoji: "🐶", jp: "ペット", romaji: "petto", meaning: "반려동물 / 펫" },
        { emoji: "💴", jp: "ペソ", romaji: "peso", meaning: "페소 (화폐)" }
      ],
      examples: [
        { jp: "すみません、ペンを かして ください。", romaji: "sumimasen, pen o kashite kudasai.", meaning: "실례합니다, 펜 좀 빌려주세요." },
        { jp: "ホームページで よやくを かくにんします。", romaji: "hoomupeeji de yoyaku o kakunin shimasu.", meaning: "홈페이지에서 예약을 확인합니다." },
        { jp: "すいぞくかんで ペンギンを みます。", romaji: "suizokukan de pengin o mimasu.", meaning: "수족관에서 펭귄을 봅니다." },
        { jp: "かわいい ペットと さんぽします。", romaji: "kawaii petto to sanpo shimasu.", meaning: "귀여운 반려동물과 산책합니다." },
        { jp: "くうこうで おかねを りょうがえします。", romaji: "kuukou de okane o ryougae shimasu.", meaning: "공항에서 돈을 환전합니다." }
      ]
    },
    {
      id: "ka_po", category: "katakana", subType: "handakuon", row: "パ행(반탁음)", jp: "ポ", romaji: "po", meaning: "포",
      pronTip: "ホ(호)에 반탁점(゜)을 붙여 '포'로 발음합니다.",
      mnemonic: "ホ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.",
      words: [
        { emoji: "📮", jp: "ポスト", romaji: "posuto", meaning: "우체통 / 포스트" },
        { emoji: "🧥", jp: "ポケット", romaji: "poketto", meaning: "주머니 / 포켓" },
        { emoji: "🍟", jp: "ポテト", romaji: "poteto", meaning: "감자 / 감자튀김" },
        { emoji: "⭐", jp: "ポイント", romaji: "pointo", meaning: "포인트 / 핵심" },
        { emoji: "🏅", jp: "スポーツ", romaji: "supootsu", meaning: "스포츠" }
      ],
      examples: [
        { jp: "ポストカードに きってを はります。", romaji: "posutokaado ni kitte o harimasu.", meaning: "엽서에 우표를 붙입니다." },
        { jp: "チケットを ポケットに いれます。", romaji: "chiketto o poketto ni iremasu.", meaning: "티켓을 주머니에 넣습니다." },
        { jp: "フライドポテトと コーラを たべます。", romaji: "furaidopoteto to koora o tabemasu.", meaning: "감자튀김과 콜라를 먹습니다." },
        { jp: "ポイントカードを もっていますか。", romaji: "pointokaado o motte imasu ka.", meaning: "포인트 카드를 가지고 계십니까?" },
        { jp: "テレビで スポーツを みます。", romaji: "terebi de supootsu o mimasu.", meaning: "TV로 스포츠를 봅니다." }
      ]
    },
    {
      id: "ka_kya", category: "katakana", subType: "yoon", row: "キャ행(요음)", jp: "キャ", romaji: "kya", meaning: "캬",
      pronTip: "キ와 작은 ャ를 한 박자로 합쳐 '캬'라고 발음합니다.",
      mnemonic: "キ를 정상 크기로 쓰고 오른쪽 아래에 작은 ャ를 붙입니다.",
      words: [
        { emoji: "⛺", jp: "キャンプ", romaji: "kyanpu", meaning: "캠핑" },
        { emoji: "🥬", jp: "キャベツ", romaji: "kyabetsu", meaning: "양배추" },
        { emoji: "🍬", jp: "キャンディー", romaji: "kyandii", meaning: "사탕 / 캔디" },
        { emoji: "🧢", jp: "キャップ", romaji: "kyappu", meaning: "모자 / 캡" }
      ],
      examples: [
        { jp: "なつに かぞくと キャンプに いきます。", romaji: "natsu ni kazoku to kyanpu ni ikimasu.", meaning: "여름에 가족과 캠핑을 갑니다." },
        { jp: "とんかつに キャベツが つきます。", romaji: "tonkatsu ni kyabetsu ga tsukimasu.", meaning: "돈가스에 양배추가 곁들여집니다." },
        { jp: "あまい キャンディーを かいます。", romaji: "amai kyandii o kaimasu.", meaning: "달콤한 사탕을 삽니다." },
        { jp: "あついので キャップを かぶります。", romaji: "atsui node kyappu o kaburimasu.", meaning: "더워서 모자를 씁니다." }
      ]
    },
    {
      id: "ka_kyu", category: "katakana", subType: "yoon", row: "キャ행(요음)", jp: "キュ", romaji: "kyu", meaning: "큐",
      pronTip: "キ + 작은 ュ를 한 박자로 합쳐 '큐'라고 발음합니다.",
      mnemonic: "キ 뒤에 작은 ュ를 오른쪽 아래에 맞춰 씁니다.",
      words: [
        { emoji: "🥰", jp: "キュート", romaji: "kyuuto", meaning: "귀여움 / 큐트" },
        { emoji: "🥒", jp: "キュウリ", romaji: "kyuuri", meaning: "오이" },
        { emoji: "🙏", jp: "サンキュー", romaji: "sankyuu", meaning: "고마워 / 땡큐" }
      ],
      examples: [
        { jp: "とても キュートな ぬいぐるみを かいました。", romaji: "totemo kyuuto na nuigurumi o kaimashita.", meaning: "매우 귀여운 봉제 인형을 샀습니다." },
        { jp: "サラダに キュウリを いれます。", romaji: "sarada ni kyuuri o iremasu.", meaning: "샐러드에 오이를 넣습니다." },
        { jp: "てつだって くれて サンキュー。", romaji: "tetsudatte kurete sankyuu.", meaning: "도와줘서 고마워." }
      ]
    },
    {
      id: "ka_kyo", category: "katakana", subType: "yoon", row: "キャ행(요음)", jp: "キョ", romaji: "kyo", meaning: "쿄",
      pronTip: "キ + 작은 ョ를 합쳐 '쿄'라고 발음합니다.",
      mnemonic: "キ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🗼", jp: "トウキョウ", romaji: "toukyou", meaning: "도쿄" },
        { emoji: "⛩️", jp: "キョウト", romaji: "kyouto", meaning: "교토" }
      ],
      examples: [
        { jp: "トウキョウえきで しんかんせんに のります。", romaji: "toukyoueki de shinkansen ni norimasu.", meaning: "도쿄역에서 신칸센을 탑니다." },
        { jp: "キョウトで きれいな おてらを みます。", romaji: "kyouto de kirei na otera o mimasu.", meaning: "교토에서 예쁜 절을 구경합니다." }
      ]
    },
    {
      id: "ka_sha", category: "katakana", subType: "yoon", row: "シャ행(요음)", jp: "シャ", romaji: "sha", meaning: "샤",
      pronTip: "シ + 작은 ャ를 합쳐 '샤'라고 발음합니다.",
      mnemonic: "シ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "👕", jp: "シャツ", romaji: "shatsu", meaning: "셔츠" },
        { emoji: "🚿", jp: "シャワー", romaji: "shawaa", meaning: "샤워" },
        { emoji: "👗", jp: "ファッション", romaji: "fasshon", meaning: "패션" },
        { emoji: "👔", jp: "ワイシャツ", romaji: "waishatsu", meaning: "와이셔츠" }
      ],
      examples: [
        { jp: "しろい シャツを かって きます。", romaji: "shiroi shatsu o katte kimasu.", meaning: "하얀 셔츠를 사 옵니다." },
        { jp: "あさ シャワーを あびます。", romaji: "asa shawaa o abimasu.", meaning: "아침에 샤워를 합니다." },
        { jp: "しぶやの ファッションビルで かいものを します。", romaji: "shibuya no fasshonbiru de kaimono o shimasu.", meaning: "시부야 패션 빌딩에서 쇼핑을 합니다." },
        { jp: "ちちに ワイシャツを プレゼントします。", romaji: "chichi ni waishatsu o purezento shimasu.", meaning: "아버지께 와이셔츠를 선물합니다." }
      ]
    },
    {
      id: "ka_shu", category: "katakana", subType: "yoon", row: "シャ행(요음)", jp: "シュ", romaji: "shu", meaning: "슈",
      pronTip: "シ + 작은 ュ를 합쳐 '슈'라고 발음합니다.",
      mnemonic: "シ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🧻", jp: "ティッシュ", romaji: "tisshu", meaning: "티슈 / 휴지" },
        { emoji: "👟", jp: "シューズ", romaji: "shuuzu", meaning: "신발 / 슈즈" },
        { emoji: "🥐", jp: "シュークリーム", romaji: "shuukuriimu", meaning: "슈크림빵" }
      ],
      examples: [
        { jp: "テーブルの うえに ティッシュが あります。", romaji: "teeburu no ue ni tisshu ga arimasu.", meaning: "테이블 위에 티슈가 있습니다." },
        { jp: "あるきやすい シューズを はきます。", romaji: "arukiyasui shuuzu o hakimasu.", meaning: "걷기 편한 신발을 신습니다." },
        { jp: "コンビニで おいしい シュークリームを かいます。", romaji: "konbini de oishii shuukuriimu o kaimasu.", meaning: "편의점에서 맛있는 슈크림빵을 삽니다." }
      ]
    },
    {
      id: "ka_sho", category: "katakana", subType: "yoon", row: "シャ행(요음)", jp: "ショ", romaji: "sho", meaning: "쇼",
      pronTip: "シ + 작은 ョ를 합쳐 '쇼'라고 발음합니다.",
      mnemonic: "シ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🛍️", jp: "ショッピング", romaji: "shoppingu", meaning: "쇼핑" },
        { emoji: "🏪", jp: "ショップ", romaji: "shoppu", meaning: "가게 / 숍" },
        { emoji: "🎭", jp: "ショー", romaji: "shoo", meaning: "쇼 / 공연" }
      ],
      examples: [
        { jp: "しんじゅくで ショッピングを します。", romaji: "shinjuku de shoppingu o shimasu.", meaning: "신주쿠에서 쇼핑을 합니다." },
        { jp: "えきの なかに おみやげショップが あります。", romaji: "eki no naka ni omiyageshoppu ga arimasu.", meaning: "역 안에 기념품 숍이 있습니다." },
        { jp: "よる イルカの ショーを みます。", romaji: "yoru iruka no shoo o mimasu.", meaning: "밤에 돌고래 쇼를 봅니다." }
      ]
    },
    {
      id: "ka_cha", category: "katakana", subType: "yoon", row: "チャ행(요음)", jp: "チャ", romaji: "cha", meaning: "챠",
      pronTip: "チ + 작은 ャ를 합쳐 '챠'라고 발음합니다.",
      mnemonic: "チ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "💳", jp: "チャージ", romaji: "chaaji", meaning: "충전 (교통카드 등)" },
        { emoji: "🍵", jp: "マッチャ", romaji: "maccha", meaning: "말차 / 녹차" },
        { emoji: "🎯", jp: "チャンス", romaji: "chansu", meaning: "기회 / 찬스" }
      ],
      examples: [
        { jp: "えきで ICカードを チャージします。", romaji: "eki de aishiikaado o chaaji shimasu.", meaning: "역에서 교통카드를 충전합니다." },
        { jp: "マッチャの アイスクリームが だいすきです。", romaji: "maccha no aisukuriimu ga daisuki desu.", meaning: "말차 아이스크림을 매우 좋아합니다." },
        { jp: "しゃしんを とる チャンスです。", romaji: "shashin o toru chansu desu.", meaning: "사진을 찍을 기회입니다." }
      ]
    },
    {
      id: "ka_chu", category: "katakana", subType: "yoon", row: "チャ행(요음)", jp: "チュ", romaji: "chu", meaning: "츄",
      pronTip: "チ + 작은 ュ를 합쳐 '츄'라고 발음합니다.",
      mnemonic: "チ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🌷", jp: "チューリップ", romaji: "chuurippu", meaning: "튤립" },
        { emoji: "🧴", jp: "チューブ", romaji: "chuubu", meaning: "튜브 (치약·연고 용기)" }
      ],
      examples: [
        { jp: "こうえんに きれいな チューリップが さいています。", romaji: "kouen ni kirei na chuurippu ga saite imasu.", meaning: "공원에 예쁜 튤립이 피어 있습니다." },
        { jp: "チューブの わさびを スーパーで かいます。", romaji: "chuubu no wasabi o suupaa de kaimasu.", meaning: "튜브형 와사비를 슈퍼에서 삽니다." }
      ]
    },
    {
      id: "ka_cho", category: "katakana", subType: "yoon", row: "チャ행(요음)", jp: "チョ", romaji: "cho", meaning: "쵸",
      pronTip: "チ + 작은 ョ를 합쳐 '쵸'라고 발음합니다.",
      mnemonic: "チ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🍫", jp: "チョコレート", romaji: "chokoreeto", meaning: "초콜릿" },
        { emoji: "🍫", jp: "チョコ", romaji: "choko", meaning: "초코 (줄임말)" }
      ],
      examples: [
        { jp: "おみやげに にほんの チョコレートを かいます。", romaji: "omiyage ni nihon no chokoreeto o kaimasu.", meaning: "기념품으로 일본 초콜릿을 삽니다." },
        { jp: "ホットチョコを のんで あたたまります。", romaji: "hottochoko o nonde atatamarimasu.", meaning: "핫초코를 마시고 몸을 녹입니다." }
      ]
    },
    {
      id: "ka_nya", category: "katakana", subType: "yoon", row: "ニャ행(요음)", jp: "ニャ", romaji: "nya", meaning: "냐",
      pronTip: "ニ + 작은 ャ를 합쳐 '냐'라고 발음합니다.",
      mnemonic: "ニ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "🐱", jp: "ニャー", romaji: "nyaa", meaning: "야옹 (고양이 울음소리)" },
        { emoji: "🍝", jp: "ラザニア", romaji: "razania", meaning: "라자냐" }
      ],
      examples: [
        { jp: "かわいい ねこが ニャーと ないています。", romaji: "kawaii neko ga nyaa to naite imasu.", meaning: "귀여운 고양이가 야옹하고 울고 있습니다." },
        { jp: "レストランで あつい ラザニアを たべます。", romaji: "resutoran de atsui razania o tabemasu.", meaning: "레스토랑에서 뜨거운 라자냐를 먹습니다." }
      ]
    },
    {
      id: "ka_nyu", category: "katakana", subType: "yoon", row: "ニャ행(요음)", jp: "ニュ", romaji: "nyu", meaning: "뉴",
      pronTip: "ニ + 작은 ュ를 합쳐 '뉴'라고 발음합니다.",
      mnemonic: "ニ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "📋", jp: "メニュー", romaji: "menyuu", meaning: "메뉴" },
        { emoji: "📰", jp: "ニュース", romaji: "nyuusu", meaning: "뉴스" },
        { emoji: "🗽", jp: "ニューヨーク", romaji: "nyuuyooku", meaning: "뉴욕" }
      ],
      examples: [
        { jp: "えいごの メニューを ひとつ ください。", romaji: "eigo no menyuu o hitotsu kudasai.", meaning: "영어 메뉴판 하나 주세요." },
        { jp: "あさ てんきの ニュースを みます。", romaji: "asa tenki no nyuusu o mimasu.", meaning: "아침에 날씨 뉴스를 봅니다." },
        { jp: "ニューヨークから とうきょうへ きました。", romaji: "nyuuyooku kara toukyou e kimashita.", meaning: "뉴욕에서 도쿄로 왔습니다." }
      ]
    },
    {
      id: "ka_nyo", category: "katakana", subType: "yoon", row: "ニャ행(요음)", jp: "ニョ", romaji: "nyo", meaning: "뇨",
      pronTip: "ニ + 작은 ョ를 합쳐 '뇨'라고 발음합니다.",
      mnemonic: "ニ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🥟", jp: "ニョッキ", romaji: "nyokki", meaning: "뇨끼 (이탈리아 감자 요리)" }
      ],
      examples: [
        { jp: "クリームソースの ニョッキを たべます。", romaji: "kuriimusoosu no nyokki o tabemasu.", meaning: "크림소스 뇨끼를 먹습니다." }
      ]
    },
    {
      id: "ka_hya", category: "katakana", subType: "yoon", row: "ヒャ행(요음)", jp: "ヒャ", romaji: "hya", meaning: "햐",
      pronTip: "ヒ + 작은 ャ를 합쳐 '햐'라고 발음합니다.",
      mnemonic: "ヒ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "💯", jp: "ヒャク", romaji: "hyaku", meaning: "백 (100 · 강조 표기)" }
      ],
      examples: [
        { jp: "ひゃくえんショップで おみやげを かいます。", romaji: "hyakuenshoppu de omiyage o kaimasu.", meaning: "100엔 숍에서 기념품을 삽니다." }
      ]
    },
    {
      id: "ka_hyu", category: "katakana", subType: "yoon", row: "ヒャ행(요음)", jp: "ヒュ", romaji: "hyu", meaning: "휴",
      pronTip: "ヒ + 작은 ュ를 합쳐 '휴'라고 발음합니다.",
      mnemonic: "ヒ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🌬️", jp: "ヒューヒュー", romaji: "hyuuhyuu", meaning: "쌩쌩 (바람 소리)" }
      ],
      examples: [
        { jp: "そとは かぜが ヒューヒュー ふいています。", romaji: "soto wa kaze ga hyuuhyuu fuite imasu.", meaning: "밖은 바람이 쌩쌩 불고 있습니다." }
      ]
    },
    {
      id: "ka_hyo", category: "katakana", subType: "yoon", row: "ヒャ행(요음)", jp: "ヒョ", romaji: "hyo", meaning: "효",
      pronTip: "ヒ + 작은 ョ를 합쳐 '효'라고 발음합니다.",
      mnemonic: "ヒ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🐆", jp: "ヒョウ", romaji: "hyou", meaning: "표범" }
      ],
      examples: [
        { jp: "どうぶつえんで ヒョウを みました。", romaji: "doubutsuen de hyou o mimashita.", meaning: "동물원에서 표범을 보았습니다." }
      ]
    },
    {
      id: "ka_mya", category: "katakana", subType: "yoon", row: "ミャ행(요음)", jp: "ミャ", romaji: "mya", meaning: "먀",
      pronTip: "ミ + 작은 ャ를 합쳐 '먀'라고 발음합니다.",
      mnemonic: "ミ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "🇲🇲", jp: "ミャンマー", romaji: "myanmaa", meaning: "미얀마" }
      ],
      examples: [
        { jp: "ともだちは ミャンマーから きました。", romaji: "tomodachi wa myanmaa kara kimashita.", meaning: "친구는 미얀마에서 왔습니다." }
      ]
    },
    {
      id: "ka_myu", category: "katakana", subType: "yoon", row: "ミャ행(요음)", jp: "ミュ", romaji: "myu", meaning: "뮤",
      pronTip: "ミ + 작은 ュ를 합쳐 '뮤'라고 발음합니다.",
      mnemonic: "ミ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🎵", jp: "ミュージック", romaji: "myuujikku", meaning: "뮤직 / 음악" },
        { emoji: "🎭", jp: "ミュージカル", romaji: "myuujikaru", meaning: "뮤지컬" },
        { emoji: "🏛️", jp: "ミュージアム", romaji: "myuujiamu", meaning: "박물관 / 미술관 (뮤지엄)" }
      ],
      examples: [
        { jp: "すきな ミュージックを ききながら あるきます。", romaji: "suki na myuujikku o kikinagara arukimasu.", meaning: "좋아하는 음악을 들으면서 걷습니다." },
        { jp: "しゅうまつに ミュージカルを みに いきます。", romaji: "shuumatsu ni myuujikaru o mi ni ikimasu.", meaning: "주말에 뮤지컬을 보러 갑니다." },
        { jp: "えきの ちかくの ミュージアムへ いきます。", romaji: "eki no chikaku no myuujiamu e ikimasu.", meaning: "역 근처 박물관에 갑니다." }
      ]
    },
    {
      id: "ka_myo", category: "katakana", subType: "yoon", row: "ミャ행(요음)", jp: "ミョ", romaji: "myo", meaning: "묘",
      pronTip: "ミ + 작은 ョ를 합쳐 '묘'라고 발음합니다.",
      mnemonic: "ミ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🇰🇷", jp: "ミョンドン", romaji: "myondon", meaning: "명동" }
      ],
      examples: [
        { jp: "かんこくの ミョンドンで かいものを しました。", romaji: "kankoku no myondon de kaimono o shimashita.", meaning: "한국 명동에서 쇼핑을 했습니다." }
      ]
    },
    {
      id: "ka_rya", category: "katakana", subType: "yoon", row: "リャ행(요음)", jp: "リャ", romaji: "rya", meaning: "랴",
      pronTip: "リ + 작은 ャ를 합쳐 '랴'라고 발음합니다.",
      mnemonic: "リ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "✂️", jp: "リャクゴ", romaji: "ryakugo", meaning: "줄임말 (가타카나 용어 설명 등)" }
      ],
      examples: [
        { jp: "「スマホ」は スマートフォンの りゃくごです。", romaji: "sumaho wa sumaatofon no ryakugo desu.", meaning: "'스마호'는 스마트폰의 줄임말입니다." }
      ]
    },
    {
      id: "ka_ryu", category: "katakana", subType: "yoon", row: "リャ행(요음)", jp: "リュ", romaji: "ryu", meaning: "류",
      pronTip: "リ + 작은 ュ를 합쳐 '류'라고 발음합니다.",
      mnemonic: "リ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🎒", jp: "リュック", romaji: "ryukku", meaning: "배낭 / 백팩" },
        { emoji: "🐉", jp: "ドラゴン", romaji: "doragon", meaning: "드래곤 / 용 (연관: リュウ)" }
      ],
      examples: [
        { jp: "リュックに みずと カメラを いれます。", romaji: "ryukku ni mizu to kamera o iremasu.", meaning: "배낭에 물과 카메라를 넣습니다." },
        { jp: "おてらで リュウの えを みました。", romaji: "otera de ryuu no e o mimashita.", meaning: "절에서 용 그림을 보았습니다." }
      ]
    },
    {
      id: "ka_ryo", category: "katakana", subType: "yoon", row: "リャ행(요음)", jp: "リョ", romaji: "ryo", meaning: "료",
      pronTip: "リ + 작은 ョ를 합쳐 '료'라고 발음합니다.",
      mnemonic: "リ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "✈️", jp: "リョコウ", romaji: "ryokou", meaning: "여행 (안내 표기)" },
        { emoji: "♨️", jp: "リョカン", romaji: "ryokan", meaning: "료칸 (안내 표기)" }
      ],
      examples: [
        { jp: "たのしい にほんりょこうに なりました。", romaji: "tanoshii nihonryokou ni narimashita.", meaning: "즐거운 일본 여행이 되었습니다." },
        { jp: "はこねの りょかんに とまります。", romaji: "hakone no ryokan ni tomarimasu.", meaning: "하코네 료칸에 묵습니다." }
      ]
    },
    {
      id: "ka_gya", category: "katakana", subType: "yoon", row: "ギャ행(탁음요음)", jp: "ギャ", romaji: "gya", meaning: "갸",
      pronTip: "ギ + 작은 ャ를 합쳐 '갸'라고 발음합니다.",
      mnemonic: "ギ를 쓰고 오른쪽 아래에 작은 ャ를 붙입니다.",
      words: [
        { emoji: "🖼️", jp: "ギャラリー", romaji: "gyararii", meaning: "갤러리 / 화랑" },
        { emoji: "👧", jp: "ギャル", romaji: "gyaru", meaning: "갸루 / 젊은 여성" }
      ],
      examples: [
        { jp: "ぎんざの ギャラリーで しゃしんてんを みます。", romaji: "ginza no gyararii de shashinten o mimasu.", meaning: "긴자 갤러리에서 사진전을 봅니다." },
        { jp: "しぶやに おおくの ギャルが います。", romaji: "shibuya ni ooku no gyaru ga imasu.", meaning: "시부야에 많은 젊은 여성들이 있습니다." }
      ]
    },
    {
      id: "ka_gyu", category: "katakana", subType: "yoon", row: "ギャ행(탁음요음)", jp: "ギュ", romaji: "gyu", meaning: "규",
      pronTip: "ギ + 작은 ュ를 합쳐 '규'라고 발음합니다.",
      mnemonic: "ギ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "⛸️", jp: "フィギュア", romaji: "figyua", meaning: "피겨 / 피규어" },
        { emoji: "🍲", jp: "ギュウドン", romaji: "gyuudon", meaning: "규동 (메뉴 표기)" }
      ],
      examples: [
        { jp: "あきはばらで アニメの フィギュアを かいます。", romaji: "akihabara de anime no figyua o kaimasu.", meaning: "아키하바라에서 애니메이션 피규어를 삽니다." },
        { jp: "おひるに ギュウドンを たべます。", romaji: "ohiru ni gyuudon o tabemasu.", meaning: "점심에 규동을 먹습니다." }
      ]
    },
    {
      id: "ka_gyo", category: "katakana", subType: "yoon", row: "ギャ행(탁음요음)", jp: "ギョ", romaji: "gyo", meaning: "교",
      pronTip: "ギ + 작은 ョ를 합쳐 '교'라고 발음합니다.",
      mnemonic: "ギ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🥟", jp: "ギョウザ", romaji: "gyouza", meaning: "교자 / 군만두 (메뉴 표기)" }
      ],
      examples: [
        { jp: "ラーメンと ギョウザの セットを ちゅうもんします。", romaji: "raamen to gyouza no setto o chuumon shimasu.", meaning: "라면과 교자 세트를 주문합니다." }
      ]
    },
    {
      id: "ka_ja", category: "katakana", subType: "yoon", row: "ジャ행(탁음요음)", jp: "ジャ", romaji: "ja", meaning: "쟈",
      pronTip: "ジ + 작은 ャ를 합쳐 '쟈'라고 발음합니다.",
      mnemonic: "ジ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "🧥", jp: "ジャケット", romaji: "jaketto", meaning: "재킷" },
        { emoji: "🍓", jp: "ジャム", romaji: "jamu", meaning: "잼" },
        { emoji: "🎷", jp: "ジャズ", romaji: "jazu", meaning: "재즈" },
        { emoji: "🇯🇵", jp: "ジャパン", romaji: "japan", meaning: "재팬 / 일본" }
      ],
      examples: [
        { jp: "すずしいので ジャケットを きます。", romaji: "suzushii node jaketto o kimasu.", meaning: "선선해서 재킷을 입습니다." },
        { jp: "トーストに いちごジャムを ぬります。", romaji: "toosuto ni ichigojamu o nurimasu.", meaning: "토스트에 딸기잼을 바릅니다." },
        { jp: "カフェで ジャズを ききながら コーヒーを のみます。", romaji: "kafe de jazu o kikinagara koohii o nomimasu.", meaning: "카페에서 재즈를 들으며 커피를 마십니다." },
        { jp: "ジャパンレールパスを つかいます。", romaji: "japanreerupasu o tsukaimasu.", meaning: "재팬 레일 패스를 사용합니다." }
      ]
    },
    {
      id: "ka_ju", category: "katakana", subType: "yoon", row: "ジャ행(탁음요음)", jp: "ジュ", romaji: "ju", meaning: "쥬",
      pronTip: "ジ + 작은 ュ를 합쳐 '쥬'라고 발음합니다.",
      mnemonic: "ジ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🧃", jp: "ジュース", romaji: "juusu", meaning: "주스" },
        { emoji: "📅", jp: "スケジュール", romaji: "sukejuuru", meaning: "스케줄 / 일정" },
        { emoji: "💎", jp: "ジュエリー", romaji: "juerii", meaning: "보석 / 주얼리" }
      ],
      examples: [
        { jp: "りんごジュースと オレンジジュースを かいます。", romaji: "ringojuusu to orenjijuusu o kaimasu.", meaning: "사과주스와 오렌지주스를 삽니다." },
        { jp: "あしたの スケジュールを かくにんします。", romaji: "ashita no sukejuuru o kakunin shimasu.", meaning: "내일 일정을 확인합니다." },
        { jp: "デパートで きれいな ジュエリーを みます。", romaji: "depaato de kirei na juerii o mimasu.", meaning: "백화점에서 예쁜 주얼리를 구경합니다." }
      ]
    },
    {
      id: "ka_jo", category: "katakana", subType: "yoon", row: "ジャ행(탁음요음)", jp: "ジョ", romaji: "jo", meaning: "죠",
      pronTip: "ジ + 작은 ョ를 합쳐 '죠'라고 발음합니다.",
      mnemonic: "ジ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🏃", jp: "ジョギング", romaji: "jogingu", meaning: "조깅" },
        { emoji: "😂", jp: "ジョーク", romaji: "jooku", meaning: "농담 / 조크" },
        { emoji: "💼", jp: "ジョブ", romaji: "jobu", meaning: "직업 / 일" }
      ],
      examples: [
        { jp: "まいあさ こうえんで ジョギングを します。", romaji: "maiasa kouen de jogingu o shimasu.", meaning: "매일 아침 공원에서 조깅을 합니다." },
        { jp: "おもしろい ジョークを いって わらいます。", romaji: "omoshiroi jooku o itte waraimasu.", meaning: "재미있는 농담을 하고 웃습니다." },
        { jp: "あたらしい ジョブを さがします。", romaji: "atarashii jobu o sagashimasu.", meaning: "새로운 일을 찾습니다." }
      ]
    },
    {
      id: "ka_bya", category: "katakana", subType: "yoon", row: "ビャ행(탁음요음)", jp: "ビャ", romaji: "bya", meaning: "뱌",
      pronTip: "ビ + 작은 ャ를 합쳐 '뱌'라고 발음합니다.",
      mnemonic: "ビ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "3️⃣", jp: "サンビャク", romaji: "sanbyaku", meaning: "삼백 (300 · 강조 표기)" }
      ],
      examples: [
        { jp: "この おかしは さんびゃくえん です。", romaji: "kono okashi wa sanbyakuen desu.", meaning: "이 과자는 300엔입니다." }
      ]
    },
    {
      id: "ka_byu", category: "katakana", subType: "yoon", row: "ビャ행(탁음요음)", jp: "ビュ", romaji: "byu", meaning: "뷰",
      pronTip: "ビ + 작은 ュ를 합쳐 '뷰'라고 발음합니다.",
      mnemonic: "ビ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "🥗", jp: "ビュッフェ", romaji: "byuffe", meaning: "뷔페" },
        { emoji: "🎤", jp: "インタビュー", romaji: "intabyuu", meaning: "인터뷰" },
        { emoji: "🌄", jp: "ビュー", romaji: "byuu", meaning: "전망 / 뷰" }
      ],
      examples: [
        { jp: "ホテルの ちょうしょくビュッフェを たべます。", romaji: "hoteru no choushokubyuffe o tabemasu.", meaning: "호텔 조식 뷔페를 먹습니다." },
        { jp: "えきの まえで インタビューを しました。", romaji: "eki no mae de intabyuu o shimashita.", meaning: "역 앞에서 인터뷰를 했습니다." },
        { jp: "この へやは オーシャンビューが きれいです。", romaji: "kono heya wa ooshanbyuu ga kirei desu.", meaning: "이 방은 오션뷰가 예쁩니다." }
      ]
    },
    {
      id: "ka_byo", category: "katakana", subType: "yoon", row: "ビャ행(탁음요음)", jp: "ビョ", romaji: "byo", meaning: "뵤",
      pronTip: "ビ + 작은 ョ를 합쳐 '뵤'라고 발음합니다.",
      mnemonic: "ビ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🏥", jp: "ビョウイン", romaji: "byouin", meaning: "병원 (안내 표기)" }
      ],
      examples: [
        { jp: "ちかくに びょういんは ありますか。", romaji: "chikaku ni byouin wa arimasu ka.", meaning: "근처에 병원이 있습니까?" }
      ]
    },
    {
      id: "ka_pya", category: "katakana", subType: "yoon", row: "ピャ행(반탁음요음)", jp: "ピャ", romaji: "pya", meaning: "퍄",
      pronTip: "ピ + 작은 ャ를 합쳐 '퍄'라고 발음합니다.",
      mnemonic: "ピ 뒤에 작은 ャ를 붙여 씁니다.",
      words: [
        { emoji: "6️⃣", jp: "ロッピャク", romaji: "roppyaku", meaning: "육백 (600 · 강조 표기)" }
      ],
      examples: [
        { jp: "ランチセットは ろっぴゃくえん です。", romaji: "ranchisetto wa roppyakuen desu.", meaning: "런치 세트는 600엔입니다." }
      ]
    },
    {
      id: "ka_pyu", category: "katakana", subType: "yoon", row: "ピャ행(반탁음요음)", jp: "ピュ", romaji: "pyu", meaning: "퓨",
      pronTip: "ピ + 작은 ュ를 합쳐 '퓨'라고 발음합니다.",
      mnemonic: "ピ 뒤에 작은 ュ를 붙여 씁니다.",
      words: [
        { emoji: "💻", jp: "コンピューター", romaji: "konpyuutaa", meaning: "컴퓨터" },
        { emoji: "✨", jp: "ピュア", romaji: "pyua", meaning: "순수함 / 퓨어" }
      ],
      examples: [
        { jp: "コンピューターで じょうほうを しらべます。", romaji: "konpyuutaa de jouhou o shirabemasu.", meaning: "컴퓨터로 정보를 찾아봅니다." },
        { jp: "ピュアな りんごジュースを のみます。", romaji: "pyua na ringojuusu o nomimasu.", meaning: "순수 100% 사과주스를 마십니다." }
      ]
    },
    {
      id: "ka_pyo", category: "katakana", subType: "yoon", row: "ピャ행(반탁음요음)", jp: "ピョ", romaji: "pyo", meaning: "표",
      pronTip: "ピ + 작은 ョ를 합쳐 '표'라고 발음합니다.",
      mnemonic: "ピ 뒤에 작은 ョ를 붙여 씁니다.",
      words: [
        { emoji: "🐰", jp: "ピョンピョン", romaji: "pyonpyon", meaning: "깡충깡충" }
      ],
      examples: [
        { jp: "うさぎが ピョンピョン はねます。", romaji: "usagi ga pyonpyon hanemasu.", meaning: "토끼가 깡충깡충 뜁니다." }
      ]
    }
  ];

  global.KATAKANA_ADVANCED_DATA = KATAKANA_ADVANCED_DATA;
})(window);
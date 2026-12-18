// 기초 필수 일본어 동사 150선 (v_b001 ~ v_b150)
// 기존 window.VERB_DATA / VERB_SITUATIONS / VERB_LEVELS에 자동 병합됩니다.
(function (global) {
  const situations = [
  "기본 이동·방향",
  "일상생활·하루 루틴",
  "식사·요리·카페",
  "공부·학교·업무",
  "소통·감정·생각",
  "쇼핑·돈·거래",
  "여가·취미·운동",
  "동작·물건 다루기",
  "존재·변화·기타"
];
  const levels = [
  {
    "level": 1,
    "label": "입문",
    "desc": "아주 기초적인 필수 동사"
  },
  {
    "level": 2,
    "label": "초급",
    "desc": "일상 회화에서 자주 쓰는 동사"
  },
  {
    "level": 3,
    "label": "초중급",
    "desc": "상황별 표현을 넓히는 동사"
  },
  {
    "level": 4,
    "label": "중급",
    "desc": "뉘앙스와 한자가 추가된 동사"
  },
  {
    "level": 5,
    "label": "심화",
    "desc": "활용도가 높은 복합·한자어 동사"
  }
];
  const data = [
  {
    "id": "v_b001",
    "category": "verb",
    "jp": "いく",
    "kanji": "行く",
    "romaji": "iku",
    "meaning": "가다",
    "emoji": "🚶",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹 예외(て형: いって). 行(갈 행).",
    "collocations": [
      {
        "jp": "えきに いく",
        "meaning": "역에 가다"
      },
      {
        "jp": "にほんへ いく",
        "meaning": "일본에 가다"
      }
    ],
    "examples": [
      {
        "jp": "がっこうに いきます。",
        "romaji": "gakkou ni ikimasu.",
        "meaning": "학교에 갑니다."
      },
      {
        "jp": "あした とうきょうへ いきます。",
        "romaji": "ashita toukyou e ikimasu.",
        "meaning": "내일 도쿄에 갑니다."
      },
      {
        "jp": "いっしょに いきましょう。",
        "romaji": "issho ni ikimashou.",
        "meaning": "함께 갑시다."
      }
    ]
  },
  {
    "id": "v_b002",
    "category": "verb",
    "jp": "くる",
    "kanji": "来る",
    "romaji": "kuru",
    "meaning": "오다",
    "emoji": "🏃",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹 불규칙 동사(きます·きて·こない). 来(올 래).",
    "collocations": [
      {
        "jp": "うちに くる",
        "meaning": "집에 오다"
      },
      {
        "jp": "あそびに くる",
        "meaning": "놀러 오다"
      }
    ],
    "examples": [
      {
        "jp": "ともだちが きます。",
        "romaji": "tomodachi ga kimasu.",
        "meaning": "친구가 옵니다."
      },
      {
        "jp": "なんじに きますか。",
        "romaji": "nanji ni kimasu ka.",
        "meaning": "몇 시에 오나요?"
      },
      {
        "jp": "また あそびに きてください。",
        "romaji": "mata asobi ni kite kudasai.",
        "meaning": "또 놀러 오세요."
      }
    ]
  },
  {
    "id": "v_b003",
    "category": "verb",
    "jp": "かえる",
    "kanji": "帰る",
    "romaji": "kaeru",
    "meaning": "돌아가다 / 귀가하다",
    "emoji": "🏠",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "え단+る이지만 1그룹(かえります). 帰(돌아갈 귀).",
    "collocations": [
      {
        "jp": "いえに かえる",
        "meaning": "집에 돌아가다"
      },
      {
        "jp": "くにへ かえる",
        "meaning": "고향/나라로 돌아가다"
      }
    ],
    "examples": [
      {
        "jp": "いま いえに かえります。",
        "romaji": "ima ie ni kaerimasu.",
        "meaning": "지금 집에 돌아갑니다."
      },
      {
        "jp": "きのう おそく かえりました。",
        "romaji": "kinou osoku kaerimashita.",
        "meaning": "어제 늦게 귀가했습니다."
      },
      {
        "jp": "らいしゅう くにに かえります。",
        "romaji": "raishuu kuni ni kaerimasu.",
        "meaning": "다음 주에 나라로 돌아갑니다."
      }
    ]
  },
  {
    "id": "v_b004",
    "category": "verb",
    "jp": "あるく",
    "kanji": "歩く",
    "romaji": "aruku",
    "meaning": "걷다",
    "emoji": "🚶‍♂️",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(あるきます). 歩(걸음 보).",
    "collocations": [
      {
        "jp": "みちを あるく",
        "meaning": "길을 걷다"
      },
      {
        "jp": "ゆっくり あるく",
        "meaning": "천천히 걷다"
      }
    ],
    "examples": [
      {
        "jp": "こうえんを あるきます。",
        "romaji": "kouen o arukimasu.",
        "meaning": "공원을 걷습니다."
      },
      {
        "jp": "えきまで あるきました。",
        "romaji": "eki made arukimashita.",
        "meaning": "역까지 걸었습니다."
      },
      {
        "jp": "まいにち 30ぷん あるきます。",
        "romaji": "mainichi sanjuppun arukimasu.",
        "meaning": "매일 30분 걷습니다."
      }
    ]
  },
  {
    "id": "v_b005",
    "category": "verb",
    "jp": "はしる",
    "kanji": "走る",
    "romaji": "hashiru",
    "meaning": "달리다",
    "emoji": "🏃‍♀️",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "い단+る이지만 1그룹(はしります). 走(달릴 주).",
    "collocations": [
      {
        "jp": "はやく はしる",
        "meaning": "빨리 달리다"
      },
      {
        "jp": "こうえんを はしる",
        "meaning": "공원을 달리다"
      }
    ],
    "examples": [
      {
        "jp": "いぬが はしっています。",
        "romaji": "inu ga hashitte imasu.",
        "meaning": "강아지가 달리고 있습니다."
      },
      {
        "jp": "あさ こうえんを はしります。",
        "romaji": "asa kouen o hashirimasu.",
        "meaning": "아침에 공원을 달립니다."
      },
      {
        "jp": "おくれそうなので はしりました。",
        "romaji": "okuresou na node hashirimashita.",
        "meaning": "늦을 것 같아서 뛰었습니다."
      }
    ]
  },
  {
    "id": "v_b006",
    "category": "verb",
    "jp": "はいる",
    "kanji": "入る",
    "romaji": "hairu",
    "meaning": "들어가다",
    "emoji": "🚪",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "い단+る이지만 1그룹(はいります). 入(들 입).",
    "collocations": [
      {
        "jp": "へやに はいる",
        "meaning": "방에 들어가다"
      },
      {
        "jp": "おふろに はいる",
        "meaning": "목욕하다"
      }
    ],
    "examples": [
      {
        "jp": "へやに はいってください。",
        "romaji": "heya ni haitte kudasai.",
        "meaning": "방에 들어가 주세요."
      },
      {
        "jp": "この みせに はいりましょう。",
        "romaji": "kono mise ni hairimashou.",
        "meaning": "이 가게에 들어갑시다."
      },
      {
        "jp": "だいがくに はいりました。",
        "romaji": "daigaku ni hairimashita.",
        "meaning": "대학에 입학했습니다."
      }
    ]
  },
  {
    "id": "v_b007",
    "category": "verb",
    "jp": "でる",
    "kanji": "出る",
    "romaji": "deru",
    "meaning": "나가다 / 나오다",
    "emoji": "🚶",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(でます). 出(날 출).",
    "collocations": [
      {
        "jp": "いえを でる",
        "meaning": "집을 나서다"
      },
      {
        "jp": "そとに でる",
        "meaning": "밖에 나가다"
      }
    ],
    "examples": [
      {
        "jp": "8じに いえを でます。",
        "romaji": "hachiji ni ie o demasu.",
        "meaning": "8시에 집을 나섭니다."
      },
      {
        "jp": "そとに でましょう。",
        "romaji": "soto ni demashou.",
        "meaning": "밖에 나갑시다."
      },
      {
        "jp": "かいぎに でます。",
        "romaji": "kaigi ni demasu.",
        "meaning": "회의에 참석합니다."
      }
    ]
  },
  {
    "id": "v_b008",
    "category": "verb",
    "jp": "のる",
    "kanji": "乗る",
    "romaji": "noru",
    "meaning": "타다",
    "emoji": "🚆",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(のります). 乗(탈 승).",
    "collocations": [
      {
        "jp": "でんしゃに のる",
        "meaning": "전철을 타다"
      },
      {
        "jp": "ばすに のる",
        "meaning": "버스를 타다"
      }
    ],
    "examples": [
      {
        "jp": "でんしゃに のります。",
        "romaji": "densha ni norimasu.",
        "meaning": "전철을 탑니다."
      },
      {
        "jp": "たくしーに のりましょう。",
        "romaji": "takushii ni norimashou.",
        "meaning": "택시를 탑시다."
      },
      {
        "jp": "じてんしゃに のれますか。",
        "romaji": "jitensha ni noremasu ka.",
        "meaning": "자전거를 탈 수 있나요?"
      }
    ]
  },
  {
    "id": "v_b009",
    "category": "verb",
    "jp": "おりる",
    "kanji": "降りる",
    "romaji": "oriru",
    "meaning": "내리다",
    "emoji": "🚏",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(おります). 降(내릴 강).",
    "collocations": [
      {
        "jp": "ばすを おりる",
        "meaning": "버스에서 내리다"
      },
      {
        "jp": "えきで おりる",
        "meaning": "역에서 내리다"
      }
    ],
    "examples": [
      {
        "jp": "つぎの えきで おります。",
        "romaji": "tsugi no eki de orimasu.",
        "meaning": "다음 역에서 내립니다."
      },
      {
        "jp": "ばすを おりてください。",
        "romaji": "basu o orite kudasai.",
        "meaning": "버스에서 내려 주세요."
      },
      {
        "jp": "かいだんを おります。",
        "romaji": "kaidan o orimasu.",
        "meaning": "계단을 내려갑니다."
      }
    ]
  },
  {
    "id": "v_b010",
    "category": "verb",
    "jp": "のりかえる",
    "kanji": "乗り換える",
    "romaji": "norikaeru",
    "meaning": "갈아타다 / 환승하다",
    "emoji": "🔄",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(のりかえます). 乗(탈 승)+換(바꿀 환).",
    "collocations": [
      {
        "jp": "ちかてつに のりかえる",
        "meaning": "지하철로 갈아타다"
      },
      {
        "jp": "しんじゅくで のりかえる",
        "meaning": "신주쿠에서 환승하다"
      }
    ],
    "examples": [
      {
        "jp": "しんじゅくで のりかえます。",
        "romaji": "shinjuku de norikaemasu.",
        "meaning": "신주쿠에서 갈아탑니다."
      },
      {
        "jp": "ここで ばすに のりかえてください。",
        "romaji": "koko de basu ni norikaete kudasai.",
        "meaning": "여기서 버스로 갈아타 주세요."
      },
      {
        "jp": "2かいの ほーむで のりかえます。",
        "romaji": "nikai no hoomu de norikaemasu.",
        "meaning": "2층 승강장에서 환승합니다."
      }
    ]
  },
  {
    "id": "v_b011",
    "category": "verb",
    "jp": "つく",
    "kanji": "着く",
    "romaji": "tsuku",
    "meaning": "도착하다",
    "emoji": "📍",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(つきます). 着(붙을/닿을 착).",
    "collocations": [
      {
        "jp": "えきに つく",
        "meaning": "역에 도착하다"
      },
      {
        "jp": "くうこうに つく",
        "meaning": "공항에 도착하다"
      }
    ],
    "examples": [
      {
        "jp": "もうすぐ えきに つきます。",
        "romaji": "mousugu eki ni tsukimasu.",
        "meaning": "곧 역에 도착합니다."
      },
      {
        "jp": "3じに くうこうに つきました。",
        "romaji": "sanji ni kuukou ni tsukimashita.",
        "meaning": "3시에 공항에 도착했습니다."
      },
      {
        "jp": "ついたら れんらくしてください。",
        "romaji": "tsuitara renraku shite kudasai.",
        "meaning": "도착하면 연락해 주세요."
      }
    ]
  },
  {
    "id": "v_b012",
    "category": "verb",
    "jp": "まがる",
    "kanji": "曲がる",
    "romaji": "magaru",
    "meaning": "돌다 / 꺾다",
    "emoji": "↪️",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(まがります). 曲(굽을 곡).",
    "collocations": [
      {
        "jp": "みぎに まがる",
        "meaning": "오른쪽으로 돌다"
      },
      {
        "jp": "かどを まがる",
        "meaning": "모퉁이를 돌다"
      }
    ],
    "examples": [
      {
        "jp": "つぎの かどを みぎに まがってください。",
        "romaji": "tsugi no kado o migi ni magatte kudasai.",
        "meaning": "다음 모퉁이를 오른쪽으로 돌아 주세요."
      },
      {
        "jp": "ひだりに まがると えきが あります。",
        "romaji": "hidari ni magaru to eki ga arimasu.",
        "meaning": "왼쪽으로 돌면 역이 있습니다."
      },
      {
        "jp": "みちが まがっています。",
        "romaji": "michi ga magatte imasu.",
        "meaning": "길이 굽어 있습니다."
      }
    ]
  },
  {
    "id": "v_b013",
    "category": "verb",
    "jp": "わたる",
    "kanji": "渡る",
    "romaji": "wataru",
    "meaning": "건너다",
    "emoji": "🚶",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(わたります). 渡(건널 도).",
    "collocations": [
      {
        "jp": "はしを わたる",
        "meaning": "다리를 건너다"
      },
      {
        "jp": "しんごうを わたる",
        "meaning": "신호등을 건너다"
      }
    ],
    "examples": [
      {
        "jp": "おうだんほどうを わたります。",
        "romaji": "oudanhodou o watarimasu.",
        "meaning": "횡단보도를 건넙니다."
      },
      {
        "jp": "この はしを わたってください。",
        "romaji": "kono hashi o watatte kudasai.",
        "meaning": "이 다리를 건너 주세요."
      },
      {
        "jp": "かわを わたって いきました。",
        "romaji": "kawa o watatte ikimashita.",
        "meaning": "강을 건너갔습니다."
      }
    ]
  },
  {
    "id": "v_b014",
    "category": "verb",
    "jp": "とおる",
    "kanji": "通る",
    "romaji": "tooru",
    "meaning": "지나다 / 통과하다",
    "emoji": "🛣️",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(とおります). 通(통할 통).",
    "collocations": [
      {
        "jp": "みちを とおる",
        "meaning": "길을 지나다"
      },
      {
        "jp": "まえを とおる",
        "meaning": "앞을 지나가다"
      }
    ],
    "examples": [
      {
        "jp": "えきの まえを とおります。",
        "romaji": "eki no mae o toorimasu.",
        "meaning": "역 앞을 지납니다."
      },
      {
        "jp": "この ばすは こうえんを とおりますか。",
        "romaji": "kono basu wa kouen o toorimasu ka.",
        "meaning": "이 버스는 공원을 지나가나요?"
      },
      {
        "jp": "しけんに とおりました。",
        "romaji": "shiken ni toorimashita.",
        "meaning": "시험에 통과했습니다."
      }
    ]
  },
  {
    "id": "v_b015",
    "category": "verb",
    "jp": "のぼる",
    "kanji": "登る",
    "romaji": "noboru",
    "meaning": "오르다 / 등산하다",
    "emoji": "⛰️",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(のぼります). 登(오를 등).",
    "collocations": [
      {
        "jp": "やまに のぼる",
        "meaning": "산에 오르다"
      },
      {
        "jp": "かいだんを のぼる",
        "meaning": "계단을 오르다"
      }
    ],
    "examples": [
      {
        "jp": "ふじさんに のぼりたいです。",
        "romaji": "fujisan ni noboritai desu.",
        "meaning": "후지산에 오르고 싶습니다."
      },
      {
        "jp": "かいだんを のぼって 2かいへ いきます。",
        "romaji": "kaidan o nobotte nikai e ikimasu.",
        "meaning": "계단을 올라 2층으로 갑니다."
      },
      {
        "jp": "らいしゅう やまに のぼります。",
        "romaji": "raishuu yama ni noborimasu.",
        "meaning": "다음 주에 등산합니다."
      }
    ]
  },
  {
    "id": "v_b016",
    "category": "verb",
    "jp": "しゅっぱつする",
    "kanji": "出発する",
    "romaji": "shuppatsu suru",
    "meaning": "출발하다",
    "emoji": "🛫",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 3,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 出(날 출)+発(필 발).",
    "collocations": [
      {
        "jp": "9じに しゅっぱつする",
        "meaning": "9시에 출발하다"
      },
      {
        "jp": "りょこうに しゅっぱつする",
        "meaning": "여행을 떠나다"
      }
    ],
    "examples": [
      {
        "jp": "ばすは 9じに しゅっぱつします。",
        "romaji": "basu wa kuji ni shuppatsu shimasu.",
        "meaning": "버스는 9시에 출발합니다."
      },
      {
        "jp": "あした にほんへ しゅっぱつします。",
        "romaji": "ashita nihon e shuppatsu shimasu.",
        "meaning": "내일 일본으로 출발합니다."
      },
      {
        "jp": "もうすぐ しゅっぱつする じかんです。",
        "romaji": "mousugu shuppatsu suru jikan desu.",
        "meaning": "곧 출발할 시간입니다."
      }
    ]
  },
  {
    "id": "v_b017",
    "category": "verb",
    "jp": "とうちゃくする",
    "kanji": "到着する",
    "romaji": "touchaku suru",
    "meaning": "도착하다",
    "emoji": "🛬",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 3,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 到(이를 도)+着(닿을 착).",
    "collocations": [
      {
        "jp": "くうこうに とうちゃくする",
        "meaning": "공항에 도착하다"
      },
      {
        "jp": "よていどおり とうちゃくする",
        "meaning": "예정대로 도착하다"
      }
    ],
    "examples": [
      {
        "jp": "ひこうきが とうちゃくしました。",
        "romaji": "hikouki ga touchaku shimashita.",
        "meaning": "비행기가 도착했습니다."
      },
      {
        "jp": "ほてるに とうちゃくするのは よるです。",
        "romaji": "hoteru ni touchaku suru no wa yoru desu.",
        "meaning": "호텔에 도착하는 것은 밤입니다."
      },
      {
        "jp": "まもなく とうちゃくします。",
        "romaji": "mamonaku touchaku shimasu.",
        "meaning": "잠시 후 도착합니다."
      }
    ]
  },
  {
    "id": "v_b018",
    "category": "verb",
    "jp": "ひっこす",
    "kanji": "引っ越す",
    "romaji": "hikkosu",
    "meaning": "이사하다",
    "emoji": "📦",
    "situation": [
      "기본 이동·방향"
    ],
    "level": 3,
    "group": 1,
    "kanjiNote": "1그룹(ひっこします). 引(끌 인)+越(넘을 월).",
    "collocations": [
      {
        "jp": "とうきょうに ひっこす",
        "meaning": "도쿄로 이사하다"
      },
      {
        "jp": "あたらしい いえに ひっこす",
        "meaning": "새 집으로 이사하다"
      }
    ],
    "examples": [
      {
        "jp": "らいげつ とうきょうに ひっこします。",
        "romaji": "raigetsu toukyou ni hikkoshimasu.",
        "meaning": "다음 달에 도쿄로 이사합니다."
      },
      {
        "jp": "えきの ちかくに ひっこしました。",
        "romaji": "eki no chikaku ni hikkoshimashita.",
        "meaning": "역 근처로 이사했습니다."
      },
      {
        "jp": "ひっこす じゅんびをしています。",
        "romaji": "hikkosu junbi o shite imasu.",
        "meaning": "이사 준비를 하고 있습니다."
      }
    ]
  },
  {
    "id": "v_b019",
    "category": "verb",
    "jp": "おきる",
    "kanji": "起きる",
    "romaji": "okiru",
    "meaning": "일어나다",
    "emoji": "⏰",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(おきます). 起(일어날 기).",
    "collocations": [
      {
        "jp": "あさ 7じに おきる",
        "meaning": "아침 7시에 일어나다"
      },
      {
        "jp": "はやく おきる",
        "meaning": "일찍 일어나다"
      }
    ],
    "examples": [
      {
        "jp": "まいあさ 7じに おきます。",
        "romaji": "maiasa shichiji ni okimasu.",
        "meaning": "매일 아침 7시에 일어납니다."
      },
      {
        "jp": "きょうは はやく おきました。",
        "romaji": "kyou wa hayaku okimashita.",
        "meaning": "오늘은 일찍 일어났습니다."
      },
      {
        "jp": "おきる じかんが おそいです。",
        "romaji": "okiru jikan ga osoi desu.",
        "meaning": "일어나는 시간이 늦습니다."
      }
    ]
  },
  {
    "id": "v_b020",
    "category": "verb",
    "jp": "ねる",
    "kanji": "寝る",
    "romaji": "neru",
    "meaning": "자다",
    "emoji": "😴",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(ねます). 寝(잘 침).",
    "collocations": [
      {
        "jp": "はやく ねる",
        "meaning": "일찍 자다"
      },
      {
        "jp": "11じに ねる",
        "meaning": "11시에 자다"
      }
    ],
    "examples": [
      {
        "jp": "よる 11じに ねます。",
        "romaji": "yoru juuichiji ni nemasu.",
        "meaning": "밤 11시에 잡니다."
      },
      {
        "jp": "きのうは よく ねました。",
        "romaji": "kinou wa yoku nemashita.",
        "meaning": "어제는 잘 잤습니다."
      },
      {
        "jp": "ねむいので もう ねます。",
        "romaji": "nemui node mou nemasu.",
        "meaning": "졸려서 이제 잡니다."
      }
    ]
  },
  {
    "id": "v_b021",
    "category": "verb",
    "jp": "あらう",
    "kanji": "洗う",
    "romaji": "arau",
    "meaning": "씻다 / 빨다",
    "emoji": "🧼",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(あらいます). 洗(씻을 세).",
    "collocations": [
      {
        "jp": "てを あらう",
        "meaning": "손을 씻다"
      },
      {
        "jp": "かおを あらう",
        "meaning": "세수하다"
      }
    ],
    "examples": [
      {
        "jp": "ごはんの まえに てを あらいます。",
        "romaji": "gohan no mae ni te o araimasu.",
        "meaning": "밥 먹기 전에 손을 씻습니다."
      },
      {
        "jp": "さらを あらってください。",
        "romaji": "sara o aratte kudasai.",
        "meaning": "접시를 씻어 주세요."
      },
      {
        "jp": "くるまを あらいました。",
        "romaji": "kuruma o araimashita.",
        "meaning": "차를 씻었습니다."
      }
    ]
  },
  {
    "id": "v_b022",
    "category": "verb",
    "jp": "みがく",
    "kanji": "磨く",
    "romaji": "migaku",
    "meaning": "닦다",
    "emoji": "🪥",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(みがきます). 磨(갈 마).",
    "collocations": [
      {
        "jp": "はを みがく",
        "meaning": "이를 닦다"
      },
      {
        "jp": "くつを みがく",
        "meaning": "구두를 닦다"
      }
    ],
    "examples": [
      {
        "jp": "あさ はを みがきます。",
        "romaji": "asa ha o migakimasu.",
        "meaning": "아침에 이를 닦습니다."
      },
      {
        "jp": "ねる まえに はを みがきました。",
        "romaji": "neru mae ni ha o migakimashita.",
        "meaning": "자기 전에 이를 닦았습니다."
      },
      {
        "jp": "くつを きれいに みがきます。",
        "romaji": "kutsu o kirei ni migakimasu.",
        "meaning": "구두를 깨끗이 닦습니다."
      }
    ]
  },
  {
    "id": "v_b023",
    "category": "verb",
    "jp": "あびる",
    "kanji": "浴びる",
    "romaji": "abiru",
    "meaning": "샤워하다 / 뒤집어쓰다",
    "emoji": "🚿",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(あびます). 浴(목욕할 욕).",
    "collocations": [
      {
        "jp": "しゃわーを あびる",
        "meaning": "샤워를 하다"
      },
      {
        "jp": "ひを あびる",
        "meaning": "햇빛을 쬐다"
      }
    ],
    "examples": [
      {
        "jp": "まいにち しゃわーを あびます。",
        "romaji": "mainichi shawaa o abimasu.",
        "meaning": "매일 샤워를 합니다."
      },
      {
        "jp": "あさ しゃわーを あびました。",
        "romaji": "asa shawaa o abimashita.",
        "meaning": "아침에 샤워를 했습니다."
      },
      {
        "jp": "うんどうの あとで あびます。",
        "romaji": "undou no ato de abimasu.",
        "meaning": "운동 후에 샤워합니다."
      }
    ]
  },
  {
    "id": "v_b024",
    "category": "verb",
    "jp": "きる",
    "kanji": "着る",
    "romaji": "kiru",
    "meaning": "입다(상의)",
    "emoji": "👕",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(きます). 着(입을 착). 자르다(切る, 1그룹)와 구별!",
    "collocations": [
      {
        "jp": "しゃつを きる",
        "meaning": "셔츠를 입다"
      },
      {
        "jp": "こーとを きる",
        "meaning": "코트를 입다"
      }
    ],
    "examples": [
      {
        "jp": "あかい しゃつを きています。",
        "romaji": "akai shatsu o kite imasu.",
        "meaning": "빨간 셔츠를 입고 있습니다."
      },
      {
        "jp": "さむいので こーとを きます。",
        "romaji": "samui node kooto o kimasu.",
        "meaning": "추워서 코트를 입습니다."
      },
      {
        "jp": "きものを きてみたいです。",
        "romaji": "kimono o kite mitai desu.",
        "meaning": "기모노를 입어 보고 싶습니다."
      }
    ]
  },
  {
    "id": "v_b025",
    "category": "verb",
    "jp": "はく",
    "kanji": "履く",
    "romaji": "haku",
    "meaning": "입다/신다(하의·신발)",
    "emoji": "👟",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(はきます). 履(신 리).",
    "collocations": [
      {
        "jp": "くつを はく",
        "meaning": "신발을 신다"
      },
      {
        "jp": "ずぼんを はく",
        "meaning": "바지를 입다"
      }
    ],
    "examples": [
      {
        "jp": "あたらしい くつを はきました。",
        "romaji": "atarashii kutsu o hakimashita.",
        "meaning": "새 신발을 신었습니다."
      },
      {
        "jp": "くろい ずぼんを はいています。",
        "romaji": "kuroi zubon o haite imasu.",
        "meaning": "검은 바지를 입고 있습니다."
      },
      {
        "jp": "ここで すりっぱを はいてください。",
        "romaji": "koko de surippa o haite kudasai.",
        "meaning": "여기서 슬리퍼를 신어 주세요."
      }
    ]
  },
  {
    "id": "v_b026",
    "category": "verb",
    "jp": "ぬぐ",
    "kanji": "脱ぐ",
    "romaji": "nugu",
    "meaning": "벗다",
    "emoji": "🧥",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(ぬぎます). 脱(벗을 탈).",
    "collocations": [
      {
        "jp": "くつを ぬぐ",
        "meaning": "신발을 벗다"
      },
      {
        "jp": "うわぎを ぬぐ",
        "meaning": "겉옷을 벗다"
      }
    ],
    "examples": [
      {
        "jp": "ここで くつを ぬいでください。",
        "romaji": "koko de kutsu o nuide kudasai.",
        "meaning": "여기서 신발을 벗어 주세요."
      },
      {
        "jp": "あついので うわぎを ぬぎました。",
        "romaji": "atsui node uwagi o nugimashita.",
        "meaning": "더워서 겉옷을 벗었습니다."
      },
      {
        "jp": "ぼうしを ぬぎます。",
        "romaji": "boushi o nugimasu.",
        "meaning": "모자를 벗습니다."
      }
    ]
  },
  {
    "id": "v_b027",
    "category": "verb",
    "jp": "かける",
    "kanji": "かける",
    "romaji": "kakeru",
    "meaning": "쓰다(안경) / 걸다(전화)",
    "emoji": "👓",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(かけます). 문맥에 따라 뜻이 매우 다양함.",
    "collocations": [
      {
        "jp": "めがねを かける",
        "meaning": "안경을 쓰다"
      },
      {
        "jp": "でんわを かける",
        "meaning": "전화를 걸다"
      }
    ],
    "examples": [
      {
        "jp": "めがねを かけています。",
        "romaji": "megane o kakete imasu.",
        "meaning": "안경을 쓰고 있습니다."
      },
      {
        "jp": "あとで でんわを かけます。",
        "romaji": "ato de denwa o kakemasu.",
        "meaning": "나중에 전화를 걸겠습니다."
      },
      {
        "jp": "かぎを かけてから でかけます。",
        "romaji": "kagi o kakete kara dekakemasu.",
        "meaning": "열쇠를 잠근 뒤 외출합니다."
      }
    ]
  },
  {
    "id": "v_b028",
    "category": "verb",
    "jp": "かぶる",
    "kanji": "被る",
    "romaji": "kaburu",
    "meaning": "쓰다(모자)",
    "emoji": "🧢",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かぶります). 被(입을/덮을 피).",
    "collocations": [
      {
        "jp": "ぼうしを かぶる",
        "meaning": "모자를 쓰다"
      },
      {
        "jp": "へるめっとを かぶる",
        "meaning": "헬멧을 쓰다"
      }
    ],
    "examples": [
      {
        "jp": "あついので ぼうしを かぶります。",
        "romaji": "atsui node boushi o kaburimasu.",
        "meaning": "더워서 모자를 씁니다."
      },
      {
        "jp": "しろい ぼうしを かぶっている ひとです。",
        "romaji": "shiroi boushi o kabutte iru hito desu.",
        "meaning": "하얀 모자를 쓰고 있는 사람입니다."
      },
      {
        "jp": "じてんしゃでは へるめっとを かぶります。",
        "romaji": "jitensha de wa herumetto o kaburimasu.",
        "meaning": "자전거에서는 헬멧을 씁니다."
      }
    ]
  },
  {
    "id": "v_b029",
    "category": "verb",
    "jp": "やすむ",
    "kanji": "休む",
    "romaji": "yasumu",
    "meaning": "쉬다 / 결석하다",
    "emoji": "🛋️",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(やすみます). 休(쉴 휴).",
    "collocations": [
      {
        "jp": "すこし やすむ",
        "meaning": "조금 쉬다"
      },
      {
        "jp": "がっこうを やすむ",
        "meaning": "학교를 쉬다"
      }
    ],
    "examples": [
      {
        "jp": "きょうは がっこうを やすみます。",
        "romaji": "kyou wa gakkou o yasumimasu.",
        "meaning": "오늘은 학교를 쉽니다."
      },
      {
        "jp": "つかれたので すこし やすみましょう。",
        "romaji": "tsukareta node sukoshi yasumimashou.",
        "meaning": "피곤하니 조금 쉽시다."
      },
      {
        "jp": "どようびは しごとを やすみます。",
        "romaji": "doyoubi wa shigoto o yasumimasu.",
        "meaning": "토요일은 일을 쉽니다."
      }
    ]
  },
  {
    "id": "v_b030",
    "category": "verb",
    "jp": "でかける",
    "kanji": "出かける",
    "romaji": "dekakeru",
    "meaning": "외출하다",
    "emoji": "🚶‍♀️",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(でかけます). 出(날 출)+かける.",
    "collocations": [
      {
        "jp": "ともだちと でかける",
        "meaning": "친구와 외출하다"
      },
      {
        "jp": "かいものに でかける",
        "meaning": "쇼핑하러 나가다"
      }
    ],
    "examples": [
      {
        "jp": "にちようびに ともだちと でかけます。",
        "romaji": "nichiyoubi ni tomodachi to dekakemasu.",
        "meaning": "일요일에 친구와 외출합니다."
      },
      {
        "jp": "もうすぐ でかけます。",
        "romaji": "mousugu dekakemasu.",
        "meaning": "곧 외출합니다."
      },
      {
        "jp": "かさを もって でかけてください。",
        "romaji": "kasa o motte dekakete kudasai.",
        "meaning": "우산을 들고 나가세요."
      }
    ]
  },
  {
    "id": "v_b031",
    "category": "verb",
    "jp": "いそぐ",
    "kanji": "急ぐ",
    "romaji": "isogu",
    "meaning": "서두르다",
    "emoji": "⏩",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(いそぎます). 急(급할 급).",
    "collocations": [
      {
        "jp": "えきへ いそぐ",
        "meaning": "역으로 서두르다"
      },
      {
        "jp": "いそいで いく",
        "meaning": "서둘러 가다"
      }
    ],
    "examples": [
      {
        "jp": "じかんが ないので いそぎます。",
        "romaji": "jikan ga nai node isogimasu.",
        "meaning": "시간이 없어서 서두릅니다."
      },
      {
        "jp": "いそいで ください。",
        "romaji": "isoide kudasai.",
        "meaning": "서둘러 주세요."
      },
      {
        "jp": "いそがなくても だいじょうぶです。",
        "romaji": "isoganakute mo daijoubu desu.",
        "meaning": "서두르지 않아도 괜찮습니다."
      }
    ]
  },
  {
    "id": "v_b032",
    "category": "verb",
    "jp": "まつ",
    "kanji": "待つ",
    "romaji": "matsu",
    "meaning": "기다리다",
    "emoji": "⏳",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(まちます). 待(기다릴 대).",
    "collocations": [
      {
        "jp": "ともだちを まつ",
        "meaning": "친구를 기다리다"
      },
      {
        "jp": "ちょっと まつ",
        "meaning": "잠깐 기다리다"
      }
    ],
    "examples": [
      {
        "jp": "ちょっと まってください。",
        "romaji": "chotto matte kudasai.",
        "meaning": "잠깐 기다려 주세요."
      },
      {
        "jp": "えきで ともだちを まっています。",
        "romaji": "eki de tomodachi o matte imasu.",
        "meaning": "역에서 친구를 기다리고 있습니다."
      },
      {
        "jp": "30ぷん まちました。",
        "romaji": "sanjuppun machimashita.",
        "meaning": "30분 기다렸습니다."
      }
    ]
  },
  {
    "id": "v_b033",
    "category": "verb",
    "jp": "おくれる",
    "kanji": "遅れる",
    "romaji": "okureru",
    "meaning": "늦다 / 지각하다",
    "emoji": "⌛",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(おくれます). 遅(늦을 지).",
    "collocations": [
      {
        "jp": "じかんに おくれる",
        "meaning": "시간에 늦다"
      },
      {
        "jp": "でんしゃが おくれる",
        "meaning": "전철이 지연되다"
      }
    ],
    "examples": [
      {
        "jp": "がっこうに おくれました。",
        "romaji": "gakkou ni okuremashita.",
        "meaning": "학교에 지각했습니다."
      },
      {
        "jp": "でんしゃが 10ぷん おくれています。",
        "romaji": "densha ga juppun okurete imasu.",
        "meaning": "전철이 10분 지연되고 있습니다."
      },
      {
        "jp": "おくれて すみません。",
        "romaji": "okurete sumimasen.",
        "meaning": "늦어서 죄송합니다."
      }
    ]
  },
  {
    "id": "v_b034",
    "category": "verb",
    "jp": "すむ",
    "kanji": "住む",
    "romaji": "sumu",
    "meaning": "살다 / 거주하다",
    "emoji": "🏡",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(すみます). 住(살 주). 현재 거주는 すんでいます.",
    "collocations": [
      {
        "jp": "とうきょうに すむ",
        "meaning": "도쿄에 살다"
      },
      {
        "jp": "ひとりで すむ",
        "meaning": "혼자 살다"
      }
    ],
    "examples": [
      {
        "jp": "わたしは うるさんに すんでいます。",
        "romaji": "watashi wa urusan ni sunde imasu.",
        "meaning": "저는 울산에 살고 있습니다."
      },
      {
        "jp": "どこに すんでいますか。",
        "romaji": "doko ni sunde imasu ka.",
        "meaning": "어디에 살고 계신가요?"
      },
      {
        "jp": "にほんに すんでみたいです。",
        "romaji": "nihon ni sunde mitai desu.",
        "meaning": "일본에 살아 보고 싶습니다."
      }
    ]
  },
  {
    "id": "v_b035",
    "category": "verb",
    "jp": "そうじする",
    "kanji": "掃除する",
    "romaji": "souji suru",
    "meaning": "청소하다",
    "emoji": "🧹",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 掃(쓸 소)+除(덜 제).",
    "collocations": [
      {
        "jp": "へやを そうじする",
        "meaning": "방을 청소하다"
      },
      {
        "jp": "まいあさ そうじする",
        "meaning": "매일 아침 청소하다"
      }
    ],
    "examples": [
      {
        "jp": "へやを そうじします。",
        "romaji": "heya o souji shimasu.",
        "meaning": "방을 청소합니다."
      },
      {
        "jp": "しゅうまつに いえを そうじしました。",
        "romaji": "shuumatsu ni ie o souji shimashita.",
        "meaning": "주말에 집을 청소했습니다."
      },
      {
        "jp": "そうじするのが すきです。",
        "romaji": "souji suru no ga suki desu.",
        "meaning": "청소하는 것을 좋아합니다."
      }
    ]
  },
  {
    "id": "v_b036",
    "category": "verb",
    "jp": "せんたくする",
    "kanji": "洗濯する",
    "romaji": "sentaku suru",
    "meaning": "세탁하다 / 빨래하다",
    "emoji": "🧺",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 洗(씻을 세)+濯(빨 탁).",
    "collocations": [
      {
        "jp": "ふくを せんたくする",
        "meaning": "옷을 세탁하다"
      },
      {
        "jp": "きょう せんたくする",
        "meaning": "오늘 빨래하다"
      }
    ],
    "examples": [
      {
        "jp": "きょうは はれたので せんたくします。",
        "romaji": "kyou wa hareta node sentaku shimasu.",
        "meaning": "오늘은 맑아서 빨래합니다."
      },
      {
        "jp": "まいしゅう にちようびに せんたくします。",
        "romaji": "maishuu nichiyoubi ni sentaku shimasu.",
        "meaning": "매주 일요일에 세탁합니다."
      },
      {
        "jp": "たおるを せんたくしました。",
        "romaji": "taoru o sentaku shimashita.",
        "meaning": "수건을 빨았습니다."
      }
    ]
  },
  {
    "id": "v_b037",
    "category": "verb",
    "jp": "かたづける",
    "kanji": "片付ける",
    "romaji": "katazukeru",
    "meaning": "정리하다 / 치우다",
    "emoji": "🗂️",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(かたづけます). 片(조각 편)+付(붙일 부).",
    "collocations": [
      {
        "jp": "つくえを かたづける",
        "meaning": "책상을 정리하다"
      },
      {
        "jp": "へやを かたづける",
        "meaning": "방을 치우다"
      }
    ],
    "examples": [
      {
        "jp": "つくえの うえを かたづけます。",
        "romaji": "tsukue no ue o katazukemasu.",
        "meaning": "책상 위를 정리합니다."
      },
      {
        "jp": "へやを かたづけてください。",
        "romaji": "heya o katazukete kudasai.",
        "meaning": "방을 치워 주세요."
      },
      {
        "jp": "しょっきを かたづけました。",
        "romaji": "shokki o katazukemashita.",
        "meaning": "식기를 치웠습니다."
      }
    ]
  },
  {
    "id": "v_b038",
    "category": "verb",
    "jp": "すてる",
    "kanji": "捨てる",
    "romaji": "suteru",
    "meaning": "버리다",
    "emoji": "🗑️",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(すてます). 捨(버릴 사).",
    "collocations": [
      {
        "jp": "ごみを すてる",
        "meaning": "쓰레기를 버리다"
      },
      {
        "jp": "ふるい ものを すてる",
        "meaning": "오래된 것을 버리다"
      }
    ],
    "examples": [
      {
        "jp": "ごみを ここに すててください。",
        "romaji": "gomi o koko ni sutete kudasai.",
        "meaning": "쓰레기를 여기에 버려 주세요."
      },
      {
        "jp": "あした ごみを すてます。",
        "romaji": "ashita gomi o sutemasu.",
        "meaning": "내일 쓰레기를 버립니다."
      },
      {
        "jp": "いらない ふくを すてました。",
        "romaji": "iranai fuku o sutemashita.",
        "meaning": "안 쓰는 옷을 버렸습니다."
      }
    ]
  },
  {
    "id": "v_b039",
    "category": "verb",
    "jp": "つかれる",
    "kanji": "疲れる",
    "romaji": "tsukareru",
    "meaning": "피곤하다",
    "emoji": "😫",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(つかれます). 疲(지칠 피). 보통 つかれました로 표현.",
    "collocations": [
      {
        "jp": "とても つかれる",
        "meaning": "매우 피곤하다"
      },
      {
        "jp": "あるいて つかれる",
        "meaning": "걸어서 피곤하다"
      }
    ],
    "examples": [
      {
        "jp": "きょうは とても つかれました。",
        "romaji": "kyou wa totemo tsukaremashita.",
        "meaning": "오늘은 매우 피곤했습니다."
      },
      {
        "jp": "しごとで つかれています。",
        "romaji": "shigoto de tsukarete imasu.",
        "meaning": "일로 지쳐 있습니다."
      },
      {
        "jp": "おつかれさまでした。",
        "romaji": "otsukaresama deshita.",
        "meaning": "수고하셨습니다."
      }
    ]
  },
  {
    "id": "v_b040",
    "category": "verb",
    "jp": "とまる",
    "kanji": "泊まる",
    "romaji": "tomaru",
    "meaning": "묵다 / 숙박하다",
    "emoji": "🏨",
    "situation": [
      "일상생활·하루 루틴"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(とまります). 泊(머무를 박). 멈추다(止まる)와 구별!",
    "collocations": [
      {
        "jp": "ほてるに とまる",
        "meaning": "호텔에 묵다"
      },
      {
        "jp": "りょかんに とまる",
        "meaning": "료칸에 묵다"
      }
    ],
    "examples": [
      {
        "jp": "ほてるに とまります。",
        "romaji": "hoteru ni tomarimasu.",
        "meaning": "호텔에 묵습니다."
      },
      {
        "jp": "きょうとで いっぱく とまりました。",
        "romaji": "kyouto de ippaku tomarimashita.",
        "meaning": "교토에서 1박 묵었습니다."
      },
      {
        "jp": "ともだちの いえに とまります。",
        "romaji": "tomodachi no ie ni tomarimasu.",
        "meaning": "친구 집에 묵습니다."
      }
    ]
  },
  {
    "id": "v_b041",
    "category": "verb",
    "jp": "たべる",
    "kanji": "食べる",
    "romaji": "taberu",
    "meaning": "먹다",
    "emoji": "🍚",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹 대표 동사(たべます). 食(먹을 식).",
    "collocations": [
      {
        "jp": "ごはんを たべる",
        "meaning": "밥을 먹다"
      },
      {
        "jp": "すしを たべる",
        "meaning": "초밥을 먹다"
      }
    ],
    "examples": [
      {
        "jp": "あさごはんを たべます。",
        "romaji": "asagohan o tabemasu.",
        "meaning": "아침밥을 먹습니다."
      },
      {
        "jp": "なにを たべたいですか。",
        "romaji": "nani o tabetai desu ka.",
        "meaning": "무엇을 먹고 싶나요?"
      },
      {
        "jp": "おいしい らーめんを たべました。",
        "romaji": "oishii raamen o tabemashita.",
        "meaning": "맛있는 라면을 먹었습니다."
      }
    ]
  },
  {
    "id": "v_b042",
    "category": "verb",
    "jp": "のむ",
    "kanji": "飲む",
    "romaji": "nomu",
    "meaning": "마시다",
    "emoji": "🥤",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(のみます). 飲(마실 음).",
    "collocations": [
      {
        "jp": "みずを のむ",
        "meaning": "물을 마시다"
      },
      {
        "jp": "こーひーを のむ",
        "meaning": "커피를 마시다"
      }
    ],
    "examples": [
      {
        "jp": "つめたい みずを のみます。",
        "romaji": "tsumetai mizu o nomimasu.",
        "meaning": "차가운 물을 마십니다."
      },
      {
        "jp": "あさ こーひーを のみました。",
        "romaji": "asa koohii o nomimashita.",
        "meaning": "아침에 커피를 마셨습니다."
      },
      {
        "jp": "くすりを のんでください。",
        "romaji": "kusuri o nonde kudasai.",
        "meaning": "약을 드세요."
      }
    ]
  },
  {
    "id": "v_b043",
    "category": "verb",
    "jp": "つくる",
    "kanji": "作る",
    "romaji": "tsukuru",
    "meaning": "만들다",
    "emoji": "🍳",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(つくります). 作(지을 작).",
    "collocations": [
      {
        "jp": "ごはんを つくる",
        "meaning": "밥을 만들다"
      },
      {
        "jp": "けーきを つくる",
        "meaning": "케이크를 만들다"
      }
    ],
    "examples": [
      {
        "jp": "ばんごはんを つくります。",
        "romaji": "bangohan o tsukurimasu.",
        "meaning": "저녁밥을 만듭니다."
      },
      {
        "jp": "かれーを つくりました。",
        "romaji": "karee o tsukurimashita.",
        "meaning": "카레를 만들었습니다."
      },
      {
        "jp": "じぶんで おべんとうを つくります。",
        "romaji": "jibun de obentou o tsukurimasu.",
        "meaning": "직접 도시락을 만듭니다."
      }
    ]
  },
  {
    "id": "v_b044",
    "category": "verb",
    "jp": "りょうりする",
    "kanji": "料理する",
    "romaji": "ryouri suru",
    "meaning": "요리하다",
    "emoji": "👨‍🍳",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 料(헤아릴 료)+理(다스릴 리).",
    "collocations": [
      {
        "jp": "まいにち りょうりする",
        "meaning": "매일 요리하다"
      },
      {
        "jp": "いっしょに りょうりする",
        "meaning": "함께 요리하다"
      }
    ],
    "examples": [
      {
        "jp": "まいにち りょうりします。",
        "romaji": "mainichi ryouri shimasu.",
        "meaning": "매일 요리합니다."
      },
      {
        "jp": "にほんりょうりを りょうりします。",
        "romaji": "nihon ryouri o ryouri shimasu.",
        "meaning": "일본 요리를 만듭니다."
      },
      {
        "jp": "りょうりするのが すきです。",
        "romaji": "ryouri suru no ga suki desu.",
        "meaning": "요리하는 것을 좋아합니다."
      }
    ]
  },
  {
    "id": "v_b045",
    "category": "verb",
    "jp": "きる",
    "kanji": "切る",
    "romaji": "kiru",
    "meaning": "자르다 / 썰다",
    "emoji": "🔪",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(きります). 切(끊을 절). 입다(着る, 2그룹)와 구별!",
    "collocations": [
      {
        "jp": "やさいを きる",
        "meaning": "채소를 썰다"
      },
      {
        "jp": "かみを きる",
        "meaning": "머리카락/종이를 자르다"
      }
    ],
    "examples": [
      {
        "jp": "やさいを ちいさく きります。",
        "romaji": "yasai o chiisaku kirimasu.",
        "meaning": "채소를 작게 썹니다."
      },
      {
        "jp": "ぱんを きってください。",
        "romaji": "pan o kitte kudasai.",
        "meaning": "빵을 잘라 주세요."
      },
      {
        "jp": "はさみで かみを きりました。",
        "romaji": "hasami de kami o kirimashita.",
        "meaning": "가위로 종이를 잘랐습니다."
      }
    ]
  },
  {
    "id": "v_b046",
    "category": "verb",
    "jp": "やく",
    "kanji": "焼く",
    "romaji": "yaku",
    "meaning": "굽다",
    "emoji": "🔥",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(やきます). 焼(불사를 소).",
    "collocations": [
      {
        "jp": "にくを やく",
        "meaning": "고기를 굽다"
      },
      {
        "jp": "ぱんを やく",
        "meaning": "빵을 굽다"
      }
    ],
    "examples": [
      {
        "jp": "さかなを やきます。",
        "romaji": "sakana o yakimasu.",
        "meaning": "생선을 굽습니다."
      },
      {
        "jp": "にくを やいて たべます。",
        "romaji": "niku o yaite tabemasu.",
        "meaning": "고기를 구워 먹습니다."
      },
      {
        "jp": "けーきを やきました。",
        "romaji": "keeki o yakimashita.",
        "meaning": "케이크를 구웠습니다."
      }
    ]
  },
  {
    "id": "v_b047",
    "category": "verb",
    "jp": "にる",
    "kanji": "煮る",
    "romaji": "niru",
    "meaning": "삶다 / 조리다",
    "emoji": "🍲",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 3,
    "group": 2,
    "kanjiNote": "2그룹(にます). 煮(삶을 자).",
    "collocations": [
      {
        "jp": "やさいを にる",
        "meaning": "채소를 조리다"
      },
      {
        "jp": "やわらかく にる",
        "meaning": "부드럽게 삶다"
      }
    ],
    "examples": [
      {
        "jp": "じゃがいもを にます。",
        "romaji": "jagaimo o nimasu.",
        "meaning": "감자를 조립니다."
      },
      {
        "jp": "30ぷん ゆっくり にます。",
        "romaji": "sanjuppun yukkuri nimasu.",
        "meaning": "30분 천천히 조립니다."
      },
      {
        "jp": "さかなを しょうゆで にました。",
        "romaji": "sakana o shouyu de nimashita.",
        "meaning": "생선을 간장으로 조렸습니다."
      }
    ]
  },
  {
    "id": "v_b048",
    "category": "verb",
    "jp": "あたためる",
    "kanji": "温める",
    "romaji": "atatameru",
    "meaning": "데우다",
    "emoji": "♨️",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(あたためます). 温(따뜻할 온).",
    "collocations": [
      {
        "jp": "おべんとうを あたためる",
        "meaning": "도시락을 데우다"
      },
      {
        "jp": "ぎゅうにゅうを あたためる",
        "meaning": "우유를 데우다"
      }
    ],
    "examples": [
      {
        "jp": "おべんとうを あたためてください。",
        "romaji": "obentou o atatamete kudasai.",
        "meaning": "도시락을 데워 주세요."
      },
      {
        "jp": "すーぷを あたためます。",
        "romaji": "suupu o atatamemasu.",
        "meaning": "수프를 데웁니다."
      },
      {
        "jp": "れんじで あたためました。",
        "romaji": "renji de atatamemashita.",
        "meaning": "전자레인지로 데웠습니다."
      }
    ]
  },
  {
    "id": "v_b049",
    "category": "verb",
    "jp": "ひやす",
    "kanji": "冷やす",
    "romaji": "hiyasu",
    "meaning": "식히다 / 차갑게 하다",
    "emoji": "🧊",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 3,
    "group": 1,
    "kanjiNote": "1그룹(ひやします). 冷(찰 냉).",
    "collocations": [
      {
        "jp": "れいぞうこで ひやす",
        "meaning": "냉장고에서 차갑게 하다"
      },
      {
        "jp": "のみものを ひやす",
        "meaning": "음료를 식히다"
      }
    ],
    "examples": [
      {
        "jp": "びーるを ひやします。",
        "romaji": "biiru o hiyashimasu.",
        "meaning": "맥주를 차갑게 합니다."
      },
      {
        "jp": "れいぞうこで ひやしてください。",
        "romaji": "reizouko de hiyashite kudasai.",
        "meaning": "냉장고에 넣어 차갑게 해 주세요."
      },
      {
        "jp": "よく ひやした すいかです。",
        "romaji": "yoku hiyashita suika desu.",
        "meaning": "시원하게 식힌 수박입니다."
      }
    ]
  },
  {
    "id": "v_b050",
    "category": "verb",
    "jp": "まぜる",
    "kanji": "混ぜる",
    "romaji": "mazeru",
    "meaning": "섞다",
    "emoji": "🥄",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(まぜます). 混(섞일 혼).",
    "collocations": [
      {
        "jp": "よく まぜる",
        "meaning": "잘 섞다"
      },
      {
        "jp": "たまごを まぜる",
        "meaning": "달걀을 풀다/섞다"
      }
    ],
    "examples": [
      {
        "jp": "よく まぜて たべてください。",
        "romaji": "yoku mazete tabete kudasai.",
        "meaning": "잘 섞어서 드세요."
      },
      {
        "jp": "たまごと ぎゅうにゅうを まぜます。",
        "romaji": "tamago to gyuunyuu o mazemasu.",
        "meaning": "달걀과 우유를 섞습니다."
      },
      {
        "jp": "すぷーんで まぜました。",
        "romaji": "supuun de mazemashita.",
        "meaning": "숟가락으로 섞었습니다."
      }
    ]
  },
  {
    "id": "v_b051",
    "category": "verb",
    "jp": "いれる",
    "kanji": "入れる",
    "romaji": "ireru",
    "meaning": "넣다",
    "emoji": "🫖",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(いれます). 入(들 입).",
    "collocations": [
      {
        "jp": "さとうを いれる",
        "meaning": "설탕을 넣다"
      },
      {
        "jp": "かばんに いれる",
        "meaning": "가방에 넣다"
      }
    ],
    "examples": [
      {
        "jp": "こーひーに さとうを いれます。",
        "romaji": "koohii ni satou o iremasu.",
        "meaning": "커피에 설탕을 넣습니다."
      },
      {
        "jp": "こおりを いれてください。",
        "romaji": "koori o irete kudasai.",
        "meaning": "얼음을 넣어 주세요."
      },
      {
        "jp": "ほんを かばんに いれました。",
        "romaji": "hon o kaban ni iremashita.",
        "meaning": "책을 가방에 넣었습니다."
      }
    ]
  },
  {
    "id": "v_b052",
    "category": "verb",
    "jp": "だす",
    "kanji": "出す",
    "romaji": "dasu",
    "meaning": "꺼내다 / 내다",
    "emoji": "📤",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(だします). 出(날 출).",
    "collocations": [
      {
        "jp": "さいふを だす",
        "meaning": "지갑을 꺼내다"
      },
      {
        "jp": "ごみを だす",
        "meaning": "쓰레기를 내놓다"
      }
    ],
    "examples": [
      {
        "jp": "かばんから さいふを だします。",
        "romaji": "kaban kara saifu o dashimasu.",
        "meaning": "가방에서 지갑을 꺼냅니다."
      },
      {
        "jp": "れぽーとを だしてください。",
        "romaji": "repooto o dashite kudasai.",
        "meaning": "리포트를 제출해 주세요."
      },
      {
        "jp": "てがみを だしました。",
        "romaji": "tegami o dashimashita.",
        "meaning": "편지를 부쳤습니다."
      }
    ]
  },
  {
    "id": "v_b053",
    "category": "verb",
    "jp": "ちゅうもんする",
    "kanji": "注文する",
    "romaji": "chuumon suru",
    "meaning": "주문하다",
    "emoji": "📝",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 注(부을 주)+文(글 문).",
    "collocations": [
      {
        "jp": "らーめんを ちゅうもんする",
        "meaning": "라면을 주문하다"
      },
      {
        "jp": "たぶれっとで ちゅうもんする",
        "meaning": "태블릿으로 주문하다"
      }
    ],
    "examples": [
      {
        "jp": "すみません、ちゅうもんします。",
        "romaji": "sumimasen, chuumon shimasu.",
        "meaning": "저기요, 주문할게요."
      },
      {
        "jp": "おなじ ものを ちゅうもんしました。",
        "romaji": "onaji mono o chuumon shimashita.",
        "meaning": "같은 것을 주문했습니다."
      },
      {
        "jp": "あぷりで ちゅうもんできます。",
        "romaji": "apuri de chuumon dekimasu.",
        "meaning": "앱으로 주문할 수 있습니다."
      }
    ]
  },
  {
    "id": "v_b054",
    "category": "verb",
    "jp": "たのむ",
    "kanji": "頼む",
    "romaji": "tanomu",
    "meaning": "부탁하다 / 주문하다",
    "emoji": "🙋",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(たのみます). 頼(의뢰할 뢰).",
    "collocations": [
      {
        "jp": "こーひーを たのむ",
        "meaning": "커피를 주문하다"
      },
      {
        "jp": "ともだちに たのむ",
        "meaning": "친구에게 부탁하다"
      }
    ],
    "examples": [
      {
        "jp": "あつい おちゃを たのみます。",
        "romaji": "atsui ocha o tanomimasu.",
        "meaning": "따뜻한 차를 주문합니다."
      },
      {
        "jp": "ともだちに たのみました。",
        "romaji": "tomodachi ni tanomimashita.",
        "meaning": "친구에게 부탁했습니다."
      },
      {
        "jp": "もう いっぱい たのんでも いいですか。",
        "romaji": "mou ippai tanonde mo ii desu ka.",
        "meaning": "한 잔 더 시켜도 될까요?"
      }
    ]
  },
  {
    "id": "v_b055",
    "category": "verb",
    "jp": "のこす",
    "kanji": "残す",
    "romaji": "nokosu",
    "meaning": "남기다",
    "emoji": "🍽️",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(のこします). 残(남을 잔).",
    "collocations": [
      {
        "jp": "ごはんを のこす",
        "meaning": "밥을 남기다"
      },
      {
        "jp": "めもを のこす",
        "meaning": "메모를 남기다"
      }
    ],
    "examples": [
      {
        "jp": "のこさず たべます。",
        "romaji": "nokosazu tabemasu.",
        "meaning": "남기지 않고 먹습니다."
      },
      {
        "jp": "やさいを すこし のこしました。",
        "romaji": "yasai o sukoshi nokoshimashita.",
        "meaning": "채소를 조금 남겼습니다."
      },
      {
        "jp": "めもを のこしてください。",
        "romaji": "memo o nokoshite kudasai.",
        "meaning": "메모를 남겨 주세요."
      }
    ]
  },
  {
    "id": "v_b056",
    "category": "verb",
    "jp": "かんぱいする",
    "kanji": "乾杯する",
    "romaji": "kanpai suru",
    "meaning": "건배하다",
    "emoji": "🍻",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 乾(마를 건)+杯(잔 배).",
    "collocations": [
      {
        "jp": "びーるで かんぱいする",
        "meaning": "맥주로 건배하다"
      },
      {
        "jp": "みんなで かんぱいする",
        "meaning": "다 함께 건배하다"
      }
    ],
    "examples": [
      {
        "jp": "みんなで かんぱいしましょう。",
        "romaji": "minna de kanpai shimashou.",
        "meaning": "다 함께 건배합시다."
      },
      {
        "jp": "たんじょうびに かんぱいしました。",
        "romaji": "tanjoubi ni kanpai shimashita.",
        "meaning": "생일에 건배했습니다."
      },
      {
        "jp": "じゅーすで かんぱいします。",
        "romaji": "juusu de kanpai shimasu.",
        "meaning": "주스로 건배합니다."
      }
    ]
  },
  {
    "id": "v_b057",
    "category": "verb",
    "jp": "よやくする",
    "kanji": "予約する",
    "romaji": "yoyaku suru",
    "meaning": "예약하다",
    "emoji": "📅",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 予(미리 예)+約(맺을 약).",
    "collocations": [
      {
        "jp": "ほてるを よやくする",
        "meaning": "호텔을 예약하다"
      },
      {
        "jp": "せきを よやくする",
        "meaning": "자리를 예약하다"
      }
    ],
    "examples": [
      {
        "jp": "れすとらんを よやくしました。",
        "romaji": "resutoran o yoyaku shimashita.",
        "meaning": "레스토랑을 예약했습니다."
      },
      {
        "jp": "ふたりで よやくしたいです。",
        "romaji": "futari de yoyaku shitai desu.",
        "meaning": "두 명으로 예약하고 싶습니다."
      },
      {
        "jp": "ねっとで よやくできます。",
        "romaji": "netto de yoyaku dekimasu.",
        "meaning": "인터넷으로 예약할 수 있습니다."
      }
    ]
  },
  {
    "id": "v_b058",
    "category": "verb",
    "jp": "すう",
    "kanji": "吸う",
    "romaji": "suu",
    "meaning": "들이마시다 / 피우다",
    "emoji": "🌬️",
    "situation": [
      "식사·요리·카페"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(すいます). 吸(마실 흡).",
    "collocations": [
      {
        "jp": "くうきを すう",
        "meaning": "공기를 마시다"
      },
      {
        "jp": "たばこを すう",
        "meaning": "담배를 피우다"
      }
    ],
    "examples": [
      {
        "jp": "しんせんな くうきを すいます。",
        "romaji": "shinsen na kuuki o suimasu.",
        "meaning": "신선한 공기를 마십니다."
      },
      {
        "jp": "ここは たばこを すえません。",
        "romaji": "koko wa tabako o suemasen.",
        "meaning": "여기는 담배를 피울 수 없습니다."
      },
      {
        "jp": "ふかく いきを すってください。",
        "romaji": "fukaku iki o sutte kudasai.",
        "meaning": "깊게 숨을 들이마셔 주세요."
      }
    ]
  },
  {
    "id": "v_b059",
    "category": "verb",
    "jp": "べんきょうする",
    "kanji": "勉強する",
    "romaji": "benkyou suru",
    "meaning": "공부하다",
    "emoji": "📚",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 勉(힘쓸 면)+強(강할 강).",
    "collocations": [
      {
        "jp": "にほんごを べんきょうする",
        "meaning": "일본어를 공부하다"
      },
      {
        "jp": "としょかんで べんきょうする",
        "meaning": "도서관에서 공부하다"
      }
    ],
    "examples": [
      {
        "jp": "まいにち にほんごを べんきょうします。",
        "romaji": "mainichi nihongo o benkyou shimasu.",
        "meaning": "매일 일본어를 공부합니다."
      },
      {
        "jp": "きのう しけんのために べんきょうしました。",
        "romaji": "kinou shiken no tame ni benkyou shimashita.",
        "meaning": "어제 시험을 위해 공부했습니다."
      },
      {
        "jp": "いっしょに べんきょうしましょう。",
        "romaji": "issho ni benkyou shimashou.",
        "meaning": "함께 공부합시다."
      }
    ]
  },
  {
    "id": "v_b060",
    "category": "verb",
    "jp": "ならう",
    "kanji": "習う",
    "romaji": "narau",
    "meaning": "배우다",
    "emoji": "✍️",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(ならいます). 習(익힐 습).",
    "collocations": [
      {
        "jp": "ぴあのを ならう",
        "meaning": "피아노를 배우다"
      },
      {
        "jp": "せんせいに ならう",
        "meaning": "선생님께 배우다"
      }
    ],
    "examples": [
      {
        "jp": "にほんごを ならっています。",
        "romaji": "nihongo o naratte imasu.",
        "meaning": "일본어를 배우고 있습니다."
      },
      {
        "jp": "せんせいに かんじを ならいました。",
        "romaji": "sensei ni kanji o naraimashita.",
        "meaning": "선생님께 한자를 배웠습니다."
      },
      {
        "jp": "おりょうりを ならいたいです。",
        "romaji": "oryouri o naraitai desu.",
        "meaning": "요리를 배우고 싶습니다."
      }
    ]
  },
  {
    "id": "v_b061",
    "category": "verb",
    "jp": "おしえる",
    "kanji": "教える",
    "romaji": "oshieru",
    "meaning": "가르치다 / 알려주다",
    "emoji": "👨‍🏫",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(おしえます). 教(가르칠 교).",
    "collocations": [
      {
        "jp": "みちを おしえる",
        "meaning": "길을 알려주다"
      },
      {
        "jp": "えいごを おしえる",
        "meaning": "영어를 가르치다"
      }
    ],
    "examples": [
      {
        "jp": "みちを おしえてください。",
        "romaji": "michi o oshiete kudasai.",
        "meaning": "길을 알려 주세요."
      },
      {
        "jp": "ともだちに かんじを おしえました。",
        "romaji": "tomodachi ni kanji o oshiemashita.",
        "meaning": "친구에게 한자를 가르쳐 주었습니다."
      },
      {
        "jp": "なまえを おしえていただけますか。",
        "romaji": "namae o oshiete itadakemasu ka.",
        "meaning": "성함을 알려 주시겠습니까?"
      }
    ]
  },
  {
    "id": "v_b062",
    "category": "verb",
    "jp": "よむ",
    "kanji": "読む",
    "romaji": "yomu",
    "meaning": "읽다",
    "emoji": "📖",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(よみます). 読(읽을 독).",
    "collocations": [
      {
        "jp": "ほんを よむ",
        "meaning": "책을 읽다"
      },
      {
        "jp": "しんぶんを よむ",
        "meaning": "신문을 읽다"
      }
    ],
    "examples": [
      {
        "jp": "よる ほんを よみます。",
        "romaji": "yoru hon o yomimasu.",
        "meaning": "밤에 책을 읽습니다."
      },
      {
        "jp": "この まんがを よみましたか。",
        "romaji": "kono manga o yomimashita ka.",
        "meaning": "이 만화를 읽었나요?"
      },
      {
        "jp": "ニュースを よむのが すきです。",
        "romaji": "nyuusu o yomu no ga suki desu.",
        "meaning": "뉴스 읽는 것을 좋아합니다."
      }
    ]
  },
  {
    "id": "v_b063",
    "category": "verb",
    "jp": "かく",
    "kanji": "書く",
    "romaji": "kaku",
    "meaning": "쓰다 / 적다",
    "emoji": "✏️",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(かきます). 書(쓸 서).",
    "collocations": [
      {
        "jp": "なまえを かく",
        "meaning": "이름을 쓰다"
      },
      {
        "jp": "てがみを かく",
        "meaning": "편지를 쓰다"
      }
    ],
    "examples": [
      {
        "jp": "ここに なまえを かいてください。",
        "romaji": "koko ni namae o kaite kudasai.",
        "meaning": "여기에 이름을 적어 주세요."
      },
      {
        "jp": "にっきを かいています。",
        "romaji": "nikki o kaite imasu.",
        "meaning": "일기를 쓰고 있습니다."
      },
      {
        "jp": "ともだちに てがみを かきました。",
        "romaji": "tomodachi ni tegami o kakimashita.",
        "meaning": "친구에게 편지를 썼습니다."
      }
    ]
  },
  {
    "id": "v_b064",
    "category": "verb",
    "jp": "しらべる",
    "kanji": "調べる",
    "romaji": "shiraberu",
    "meaning": "조사하다 / 찾아보다",
    "emoji": "🔍",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(しらべます). 調(고를 조).",
    "collocations": [
      {
        "jp": "じしょで しらべる",
        "meaning": "사전으로 찾아보다"
      },
      {
        "jp": "ねっとで しらべる",
        "meaning": "인터넷으로 조사하다"
      }
    ],
    "examples": [
      {
        "jp": "ことばの いみを しらべます。",
        "romaji": "kotoba no imi o shirabemasu.",
        "meaning": "단어의 뜻을 찾아봅니다."
      },
      {
        "jp": "でんしゃの じかんを しらべました。",
        "romaji": "densha no jikan o shirabemashita.",
        "meaning": "전철 시간을 찾아보았습니다."
      },
      {
        "jp": "あとで しらべて みます。",
        "romaji": "ato de shirabete mimasu.",
        "meaning": "나중에 찾아보겠습니다."
      }
    ]
  },
  {
    "id": "v_b065",
    "category": "verb",
    "jp": "おぼえる",
    "kanji": "覚える",
    "romaji": "oboeru",
    "meaning": "외우다 / 기억하다",
    "emoji": "🧠",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(おぼえます). 覚(깨달을 각).",
    "collocations": [
      {
        "jp": "たんごを おぼえる",
        "meaning": "단어를 외우다"
      },
      {
        "jp": "なまえを おぼえる",
        "meaning": "이름을 기억하다"
      }
    ],
    "examples": [
      {
        "jp": "まいにち たんごを 10こ おぼえます。",
        "romaji": "mainichi tango o jukko oboemasu.",
        "meaning": "매일 단어를 10개 외웁니다."
      },
      {
        "jp": "もう かんじを おぼえましたか。",
        "romaji": "mou kanji o oboemashita ka.",
        "meaning": "벌써 한자를 외웠나요?"
      },
      {
        "jp": "この みちを おぼえています。",
        "romaji": "kono michi o oboete imasu.",
        "meaning": "이 길을 기억하고 있습니다."
      }
    ]
  },
  {
    "id": "v_b066",
    "category": "verb",
    "jp": "わすれる",
    "kanji": "忘れる",
    "romaji": "wasureru",
    "meaning": "잊다 / 잊어버리다",
    "emoji": "🤦",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(わすれます). 忘(잊을 망).",
    "collocations": [
      {
        "jp": "かさを わすれる",
        "meaning": "우산을 두고 오다"
      },
      {
        "jp": "やくそくを わすれる",
        "meaning": "약속을 잊다"
      }
    ],
    "examples": [
      {
        "jp": "かさを わすれました。",
        "romaji": "kasa o wasuremashita.",
        "meaning": "우산을 깜빡했습니다."
      },
      {
        "jp": "わすれないで くださいね。",
        "romaji": "wasurenaide kudasai ne.",
        "meaning": "잊지 말아 주세요."
      },
      {
        "jp": "ぱすわーどを わすれてしまいました。",
        "romaji": "pasuwaado o wasurete shimaimashita.",
        "meaning": "비밀번호를 잊어버렸습니다."
      }
    ]
  },
  {
    "id": "v_b067",
    "category": "verb",
    "jp": "わかる",
    "kanji": "分かる",
    "romaji": "wakaru",
    "meaning": "알다 / 이해하다",
    "emoji": "💡",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(わかります). 分(나눌 분). 보통 ~が わかる.",
    "collocations": [
      {
        "jp": "いみが わかる",
        "meaning": "뜻을 알다"
      },
      {
        "jp": "にほんごが わかる",
        "meaning": "일본어를 이해하다"
      }
    ],
    "examples": [
      {
        "jp": "よく わかりました。",
        "romaji": "yoku wakarimashita.",
        "meaning": "잘 알겠습니다."
      },
      {
        "jp": "この もんだいが わかりません。",
        "romaji": "kono mondai ga wakarimasen.",
        "meaning": "이 문제를 모르겠습니다."
      },
      {
        "jp": "すこし にほんごが わかります。",
        "romaji": "sukoshi nihongo ga wakarimasu.",
        "meaning": "일본어를 조금 압니다."
      }
    ]
  },
  {
    "id": "v_b068",
    "category": "verb",
    "jp": "しる",
    "kanji": "知る",
    "romaji": "shiru",
    "meaning": "알다(인지하다)",
    "emoji": "ℹ️",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(しります). 知(알 지). 상태는 しっています/しりません.",
    "collocations": [
      {
        "jp": "なまえを しる",
        "meaning": "이름을 알다"
      },
      {
        "jp": "よく しっている",
        "meaning": "잘 알고 있다"
      }
    ],
    "examples": [
      {
        "jp": "その ひとを しっていますか。",
        "romaji": "sono hito o shitte imasu ka.",
        "meaning": "그 사람을 알고 있나요?"
      },
      {
        "jp": "いいえ、しりません。",
        "romaji": "iie, shirimasen.",
        "meaning": "아니요, 모릅니다."
      },
      {
        "jp": "いい おみせを しっています。",
        "romaji": "ii omise o shitte imasu.",
        "meaning": "좋은 가게를 알고 있습니다."
      }
    ]
  },
  {
    "id": "v_b069",
    "category": "verb",
    "jp": "しつもんする",
    "kanji": "質問する",
    "romaji": "shitsumon suru",
    "meaning": "질문하다",
    "emoji": "❓",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 質(바탕 질)+問(물을 문).",
    "collocations": [
      {
        "jp": "せんせいに しつもんする",
        "meaning": "선생님께 질문하다"
      },
      {
        "jp": "ちょっと しつもんする",
        "meaning": "잠깐 질문하다"
      }
    ],
    "examples": [
      {
        "jp": "しつもんしても いいですか。",
        "romaji": "shitsumon shite mo ii desu ka.",
        "meaning": "질문해도 될까요?"
      },
      {
        "jp": "せんせいに しつもんしました。",
        "romaji": "sensei ni shitsumon shimashita.",
        "meaning": "선생님께 질문했습니다."
      },
      {
        "jp": "わからない ことは しつもんしてください。",
        "romaji": "wakaranai koto wa shitsumon shite kudasai.",
        "meaning": "모르는 것은 질문해 주세요."
      }
    ]
  },
  {
    "id": "v_b070",
    "category": "verb",
    "jp": "こたえる",
    "kanji": "答える",
    "romaji": "kotaeru",
    "meaning": "대답하다",
    "emoji": "💬",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(こたえます). 答(대답할 답).",
    "collocations": [
      {
        "jp": "しつもんに こたえる",
        "meaning": "질문에 대답하다"
      },
      {
        "jp": "げんきに こたえる",
        "meaning": "씩씩하게 대답하다"
      }
    ],
    "examples": [
      {
        "jp": "しつもんに こたえてください。",
        "romaji": "shitsumon ni kotaete kudasai.",
        "meaning": "질문에 대답해 주세요."
      },
      {
        "jp": "ただしく こたえました。",
        "romaji": "tadashiku kotaemashita.",
        "meaning": "바르게 대답했습니다."
      },
      {
        "jp": "うまく こたえられませんでした。",
        "romaji": "umaku kotaeraremasen deshita.",
        "meaning": "잘 대답하지 못했습니다."
      }
    ]
  },
  {
    "id": "v_b071",
    "category": "verb",
    "jp": "れんしゅうする",
    "kanji": "練習する",
    "romaji": "renshuu suru",
    "meaning": "연습하다",
    "emoji": "🎯",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 練(익힐 련)+習(익힐 습).",
    "collocations": [
      {
        "jp": "はつおんを れんしゅうする",
        "meaning": "발음을 연습하다"
      },
      {
        "jp": "まいにち れんしゅうする",
        "meaning": "매일 연습하다"
      }
    ],
    "examples": [
      {
        "jp": "はつおんを れんしゅうします。",
        "romaji": "hatsuon o renshuu shimasu.",
        "meaning": "발음을 연습합니다."
      },
      {
        "jp": "きのう ぴあのを れんしゅうしました。",
        "romaji": "kinou piano o renshuu shimashita.",
        "meaning": "어제 피아노를 연습했습니다."
      },
      {
        "jp": "たくさん れんしゅうしましょう。",
        "romaji": "takusan renshuu shimashou.",
        "meaning": "많이 연습합시다."
      }
    ]
  },
  {
    "id": "v_b072",
    "category": "verb",
    "jp": "はたらく",
    "kanji": "働く",
    "romaji": "hataraku",
    "meaning": "일하다",
    "emoji": "💼",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(はたらきます). 働(일할 동).",
    "collocations": [
      {
        "jp": "かいしゃで はたらく",
        "meaning": "회사에서 일하다"
      },
      {
        "jp": "いっしょうけんめい はたらく",
        "meaning": "열심히 일하다"
      }
    ],
    "examples": [
      {
        "jp": "かいしゃで はたらいています。",
        "romaji": "kaisha de hataraite imasu.",
        "meaning": "회사에서 일하고 있습니다."
      },
      {
        "jp": "あしたから はたらきます。",
        "romaji": "ashita kara hatarakimasu.",
        "meaning": "내일부터 일합니다."
      },
      {
        "jp": "ぎんこうで はたらいていました。",
        "romaji": "ginkou de hataraite imashita.",
        "meaning": "은행에서 일했었습니다."
      }
    ]
  },
  {
    "id": "v_b073",
    "category": "verb",
    "jp": "つとめる",
    "kanji": "勤める",
    "romaji": "tsutomeru",
    "meaning": "근무하다",
    "emoji": "🏢",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(つとめます). 勤(부지런할 근).",
    "collocations": [
      {
        "jp": "かいしゃに つとめる",
        "meaning": "회사에 근무하다"
      },
      {
        "jp": "がっこうに つとめる",
        "meaning": "학교에 근무하다"
      }
    ],
    "examples": [
      {
        "jp": "ぼうえきかいしゃに つとめています。",
        "romaji": "bouekikaisha ni tsutomete imasu.",
        "meaning": "무역회사에 근무하고 있습니다."
      },
      {
        "jp": "びょういんに つとめています。",
        "romaji": "byouin ni tsutomete imasu.",
        "meaning": "병원에 근무하고 있습니다."
      },
      {
        "jp": "ながい あいだ つとめました。",
        "romaji": "nagai aida tsutomemashita.",
        "meaning": "오랫동안 근무했습니다."
      }
    ]
  },
  {
    "id": "v_b074",
    "category": "verb",
    "jp": "かよう",
    "kanji": "通う",
    "romaji": "kayou",
    "meaning": "다니다(학교·회사)",
    "emoji": "🎒",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かよいます). 通(통할 통).",
    "collocations": [
      {
        "jp": "がっこうに かよう",
        "meaning": "학교에 다니다"
      },
      {
        "jp": "じむに かよう",
        "meaning": "헬스장에 다니다"
      }
    ],
    "examples": [
      {
        "jp": "ばすで がっこうに かよっています。",
        "romaji": "basu de gakkou ni kayotte imasu.",
        "meaning": "버스로 학교에 다니고 있습니다."
      },
      {
        "jp": "にほんごがっこうに かよいます。",
        "romaji": "nihongo gakkou ni kayoimasu.",
        "meaning": "일본어 학원에 다닙니다."
      },
      {
        "jp": "まいにち じむに かよっています。",
        "romaji": "mainichi jimu ni kayotte imasu.",
        "meaning": "매일 헬스장에 다니고 있습니다."
      }
    ]
  },
  {
    "id": "v_b075",
    "category": "verb",
    "jp": "そつぎょうする",
    "kanji": "卒業する",
    "romaji": "sotsugyou suru",
    "meaning": "졸업하다",
    "emoji": "🎓",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 卒(마칠 졸)+業(업 업).",
    "collocations": [
      {
        "jp": "だいがくを そつぎょうする",
        "meaning": "대학을 졸업하다"
      },
      {
        "jp": "らいねん そつぎょうする",
        "meaning": "내년에 졸업하다"
      }
    ],
    "examples": [
      {
        "jp": "きょねん だいがくを そつぎょうしました。",
        "romaji": "kyonen daigaku o sotsugyou shimashita.",
        "meaning": "작년에 대학을 졸업했습니다."
      },
      {
        "jp": "らいねん そつぎょうします。",
        "romaji": "rainen sotsugyou shimasu.",
        "meaning": "내년에 졸업합니다."
      },
      {
        "jp": "こうこうを そつぎょうしたばかりです。",
        "romaji": "koukou o sotsugyou shita bakari desu.",
        "meaning": "고등학교를 막 졸업했습니다."
      }
    ]
  },
  {
    "id": "v_b076",
    "category": "verb",
    "jp": "はじめる",
    "kanji": "始める",
    "romaji": "hajimeru",
    "meaning": "시작하다(타동사)",
    "emoji": "▶️",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(はじめます). 始(비로소 시). 자동사는 はじまる.",
    "collocations": [
      {
        "jp": "しごとを はじめる",
        "meaning": "일을 시작하다"
      },
      {
        "jp": "べんきょうを はじめる",
        "meaning": "공부를 시작하다"
      }
    ],
    "examples": [
      {
        "jp": "いまから はじめましょう。",
        "romaji": "ima kara hajimemashou.",
        "meaning": "지금부터 시작합시다."
      },
      {
        "jp": "にほんごを はじめました。",
        "romaji": "nihongo o hajimemashita.",
        "meaning": "일본어를 시작했습니다."
      },
      {
        "jp": "9じに かいぎを はじめます。",
        "romaji": "kuji ni kaigi o hajimemasu.",
        "meaning": "9시에 회의를 시작합니다."
      }
    ]
  },
  {
    "id": "v_b077",
    "category": "verb",
    "jp": "おわる",
    "kanji": "終わる",
    "romaji": "owaru",
    "meaning": "끝나다",
    "emoji": "🏁",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(おわります). 終(마칠 종).",
    "collocations": [
      {
        "jp": "しごとが おわる",
        "meaning": "일이 끝나다"
      },
      {
        "jp": "じゅぎょうが おわる",
        "meaning": "수업이 끝나다"
      }
    ],
    "examples": [
      {
        "jp": "6じに しごとが おわります。",
        "romaji": "rokuji ni shigoto ga owarimasu.",
        "meaning": "6시에 일이 끝납니다."
      },
      {
        "jp": "えいがが おわりました。",
        "romaji": "eiga ga owarimashita.",
        "meaning": "영화가 끝났습니다."
      },
      {
        "jp": "もうすぐ おわります。",
        "romaji": "mousugu owarimasu.",
        "meaning": "곧 끝납니다."
      }
    ]
  },
  {
    "id": "v_b078",
    "category": "verb",
    "jp": "つづける",
    "kanji": "続ける",
    "romaji": "tsuzukeru",
    "meaning": "계속하다",
    "emoji": "🔁",
    "situation": [
      "공부·학교·업무"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(つづけます). 続(이을 속).",
    "collocations": [
      {
        "jp": "べんきょうを つづける",
        "meaning": "공부를 계속하다"
      },
      {
        "jp": "れんしゅうを つづける",
        "meaning": "연습을 계속하다"
      }
    ],
    "examples": [
      {
        "jp": "にほんごの べんきょうを つづけます。",
        "romaji": "nihongo no benkyou o tsuzukemasu.",
        "meaning": "일본어 공부를 계속합니다."
      },
      {
        "jp": "これからも つづけたいです。",
        "romaji": "kore kara mo tsuzuketai desu.",
        "meaning": "앞으로도 계속하고 싶습니다."
      },
      {
        "jp": "3ねんかん つづけました。",
        "romaji": "sannenkan tsuzukemashita.",
        "meaning": "3년간 계속했습니다."
      }
    ]
  },
  {
    "id": "v_b079",
    "category": "verb",
    "jp": "はなす",
    "kanji": "話す",
    "romaji": "hanasu",
    "meaning": "말하다 / 이야기하다",
    "emoji": "🗣️",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(はなします). 話(말씀 화).",
    "collocations": [
      {
        "jp": "にほんごで はなす",
        "meaning": "일본어로 말하다"
      },
      {
        "jp": "ともだちと はなす",
        "meaning": "친구와 이야기하다"
      }
    ],
    "examples": [
      {
        "jp": "ゆっくり はなしてください。",
        "romaji": "yukkuri hanashite kudasai.",
        "meaning": "천천히 말해 주세요."
      },
      {
        "jp": "ともだちと でんわで はなしました。",
        "romaji": "tomodachi to denwa de hanashimashita.",
        "meaning": "친구와 전화로 이야기했습니다."
      },
      {
        "jp": "えいごが はなせますか。",
        "romaji": "eigo ga hanasemasu ka.",
        "meaning": "영어를 할 수 있나요?"
      }
    ]
  },
  {
    "id": "v_b080",
    "category": "verb",
    "jp": "いう",
    "kanji": "言う",
    "romaji": "iu",
    "meaning": "말하다",
    "emoji": "💬",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(いいます). 言(말씀 언).",
    "collocations": [
      {
        "jp": "もう いちど いう",
        "meaning": "한 번 더 말하다"
      },
      {
        "jp": "ありがとうと いう",
        "meaning": "고맙다고 말하다"
      }
    ],
    "examples": [
      {
        "jp": "もう いちど いってください。",
        "romaji": "mou ichido itte kudasai.",
        "meaning": "한 번 더 말해 주세요."
      },
      {
        "jp": "にほんごで なんと いいますか。",
        "romaji": "nihongo de nan to iimasu ka.",
        "meaning": "일본어로 뭐라고 하나요?"
      },
      {
        "jp": "せんせいが いいと いいました。",
        "romaji": "sensei ga ii to iimashita.",
        "meaning": "선생님이 좋다고 말했습니다."
      }
    ]
  },
  {
    "id": "v_b081",
    "category": "verb",
    "jp": "きく",
    "kanji": "聞く",
    "romaji": "kiku",
    "meaning": "듣다 / 묻다",
    "emoji": "👂",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(ききます). 聞(들을 문).",
    "collocations": [
      {
        "jp": "おんがくを きく",
        "meaning": "음악을 듣다"
      },
      {
        "jp": "せんせいに きく",
        "meaning": "선생님께 묻다"
      }
    ],
    "examples": [
      {
        "jp": "よく おんがくを ききます。",
        "romaji": "yoku ongaku o kikimasu.",
        "meaning": "자주 음악을 듣습니다."
      },
      {
        "jp": "えきいんに ききました。",
        "romaji": "ekiin ni kikimashita.",
        "meaning": "역무원에게 물었습니다."
      },
      {
        "jp": "はなしを きいてください。",
        "romaji": "hanashi o kiite kudasai.",
        "meaning": "이야기를 들어 주세요."
      }
    ]
  },
  {
    "id": "v_b082",
    "category": "verb",
    "jp": "みる",
    "kanji": "見る",
    "romaji": "miru",
    "meaning": "보다",
    "emoji": "👀",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹 대표 동사(みます). 見(볼 견).",
    "collocations": [
      {
        "jp": "えいがを みる",
        "meaning": "영화를 보다"
      },
      {
        "jp": "てれびを みる",
        "meaning": "TV를 보다"
      }
    ],
    "examples": [
      {
        "jp": "しゅうまつに えいがを みます。",
        "romaji": "shuumatsu ni eiga o mimasu.",
        "meaning": "주말에 영화를 봅니다."
      },
      {
        "jp": "しゃしんを みました。",
        "romaji": "shashin o mimashita.",
        "meaning": "사진을 보았습니다."
      },
      {
        "jp": "これを みてください。",
        "romaji": "kore o mite kudasai.",
        "meaning": "이것을 봐 주세요."
      }
    ]
  },
  {
    "id": "v_b083",
    "category": "verb",
    "jp": "みせる",
    "kanji": "見せる",
    "romaji": "miseru",
    "meaning": "보여주다",
    "emoji": "🖼️",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(みせます). 見(볼 견).",
    "collocations": [
      {
        "jp": "ぱすぽーとを みせる",
        "meaning": "여권을 보여주다"
      },
      {
        "jp": "しゃしんを みせる",
        "meaning": "사진을 보여주다"
      }
    ],
    "examples": [
      {
        "jp": "ぱすぽーとを みせてください。",
        "romaji": "pasupooto o misete kudasai.",
        "meaning": "여권을 보여 주세요."
      },
      {
        "jp": "ともだちに しゃしんを みせました。",
        "romaji": "tomodachi ni shashin o misemashita.",
        "meaning": "친구에게 사진을 보여 주었습니다."
      },
      {
        "jp": "ちょっと みせてください。",
        "romaji": "chotto misete kudasai.",
        "meaning": "잠깐 보여 주세요."
      }
    ]
  },
  {
    "id": "v_b084",
    "category": "verb",
    "jp": "あう",
    "kanji": "会う",
    "romaji": "au",
    "meaning": "만나다",
    "emoji": "🤝",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(あいます). 会(모일 회). 대상 뒤에는 に/と.",
    "collocations": [
      {
        "jp": "ともだちに あう",
        "meaning": "친구를 만나다"
      },
      {
        "jp": "えきで あう",
        "meaning": "역에서 만나다"
      }
    ],
    "examples": [
      {
        "jp": "あした ともだちに あいます。",
        "romaji": "ashita tomodachi ni aimasu.",
        "meaning": "내일 친구를 만납니다."
      },
      {
        "jp": "きのう せんせいに あいました。",
        "romaji": "kinou sensei ni aimashita.",
        "meaning": "어제 선생님을 만났습니다."
      },
      {
        "jp": "また あいましょう。",
        "romaji": "mata aimashou.",
        "meaning": "또 만납시다."
      }
    ]
  },
  {
    "id": "v_b085",
    "category": "verb",
    "jp": "よぶ",
    "kanji": "呼ぶ",
    "romaji": "yobu",
    "meaning": "부르다",
    "emoji": "📢",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(よびます). 呼(부를 호).",
    "collocations": [
      {
        "jp": "たくしーを よぶ",
        "meaning": "택시를 부르다"
      },
      {
        "jp": "なまえを よぶ",
        "meaning": "이름을 부르다"
      }
    ],
    "examples": [
      {
        "jp": "たくしーを よびましょう。",
        "romaji": "takushii o yobimashou.",
        "meaning": "택시를 부릅시다."
      },
      {
        "jp": "なまえを よびました。",
        "romaji": "namae o yobimashita.",
        "meaning": "이름을 불렀습니다."
      },
      {
        "jp": "てんいんを よんでください。",
        "romaji": "ten'in o yonde kudasai.",
        "meaning": "점원을 불러 주세요."
      }
    ]
  },
  {
    "id": "v_b086",
    "category": "verb",
    "jp": "しょうかいする",
    "kanji": "紹介する",
    "romaji": "shoukai suru",
    "meaning": "소개하다",
    "emoji": "🙋‍♂️",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 紹(이을 소)+介(낄 개).",
    "collocations": [
      {
        "jp": "ともだちを しょうかいする",
        "meaning": "친구를 소개하다"
      },
      {
        "jp": "じこしょうかいする",
        "meaning": "자기소개하다"
      }
    ],
    "examples": [
      {
        "jp": "ともだちを しょうかいします。",
        "romaji": "tomodachi o shoukai shimasu.",
        "meaning": "친구를 소개합니다."
      },
      {
        "jp": "いい おみせを しょうかいしてもらいました。",
        "romaji": "ii omise o shoukai shite moraimashita.",
        "meaning": "좋은 가게를 소개받았습니다."
      },
      {
        "jp": "じこしょうかいを してください。",
        "romaji": "jikoshoukai o shite kudasai.",
        "meaning": "자기소개를 해 주세요."
      }
    ]
  },
  {
    "id": "v_b087",
    "category": "verb",
    "jp": "れんらくする",
    "kanji": "連絡する",
    "romaji": "renraku suru",
    "meaning": "연락하다",
    "emoji": "📱",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 連(이을 련)+絡(이을 락).",
    "collocations": [
      {
        "jp": "あとで れんらくする",
        "meaning": "나중에 연락하다"
      },
      {
        "jp": "めーるで れんらくする",
        "meaning": "메일로 연락하다"
      }
    ],
    "examples": [
      {
        "jp": "あとで れんらくします。",
        "romaji": "ato de renraku shimasu.",
        "meaning": "나중에 연락하겠습니다."
      },
      {
        "jp": "きのう ともだちに れんらくしました。",
        "romaji": "kinou tomodachi ni renraku shimashita.",
        "meaning": "어제 친구에게 연락했습니다."
      },
      {
        "jp": "なに か あったら れんらくしてください。",
        "romaji": "nanika attara renraku shite kudasai.",
        "meaning": "무슨 일 있으면 연락해 주세요."
      }
    ]
  },
  {
    "id": "v_b088",
    "category": "verb",
    "jp": "せつめいする",
    "kanji": "説明する",
    "romaji": "setsumei suru",
    "meaning": "설명하다",
    "emoji": "📊",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 説(말씀 설)+明(밝을 명).",
    "collocations": [
      {
        "jp": "わかりやすく せつめいする",
        "meaning": "알기 쉽게 설명하다"
      },
      {
        "jp": "りゆうを せつめいする",
        "meaning": "이유를 설명하다"
      }
    ],
    "examples": [
      {
        "jp": "もう一度 せつめいしてください。",
        "romaji": "mou ichido setsumei shite kudasai.",
        "meaning": "한 번 더 설명해 주세요."
      },
      {
        "jp": "つかい方を せつめいします。",
        "romaji": "tsukaikata o setsumei shimasu.",
        "meaning": "사용법을 설명합니다."
      },
      {
        "jp": "ていねいに せつめいしました。",
        "romaji": "teinei ni setsumei shimashita.",
        "meaning": "정중하게 설명했습니다."
      }
    ]
  },
  {
    "id": "v_b089",
    "category": "verb",
    "jp": "おもう",
    "kanji": "思う",
    "romaji": "omou",
    "meaning": "생각하다",
    "emoji": "💭",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(おもいます). 思(생각 사). ~と おもう.",
    "collocations": [
      {
        "jp": "いいと おもう",
        "meaning": "좋다고 생각하다"
      },
      {
        "jp": "そう おもう",
        "meaning": "그렇게 생각하다"
      }
    ],
    "examples": [
      {
        "jp": "わたしも そう おもいます。",
        "romaji": "watashi mo sou omoimasu.",
        "meaning": "저도 그렇게 생각합니다."
      },
      {
        "jp": "あしたは はれると おもいます。",
        "romaji": "ashita wa hareru to omoimasu.",
        "meaning": "내일은 맑을 거라고 생각합니다."
      },
      {
        "jp": "どう おもいますか。",
        "romaji": "dou omoimasu ka.",
        "meaning": "어떻게 생각하나요?"
      }
    ]
  },
  {
    "id": "v_b090",
    "category": "verb",
    "jp": "かんがえる",
    "kanji": "考える",
    "romaji": "kangaeru",
    "meaning": "깊게 생각하다 / 고민하다",
    "emoji": "🤔",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(かんがえます). 考(생각할 고).",
    "collocations": [
      {
        "jp": "よく かんがえる",
        "meaning": "잘 생각하다"
      },
      {
        "jp": "しょうらいを かんがえる",
        "meaning": "장래를 생각하다"
      }
    ],
    "examples": [
      {
        "jp": "もう すこし かんがえます。",
        "romaji": "mou sukoshi kangaemasu.",
        "meaning": "조금 더 생각해 보겠습니다."
      },
      {
        "jp": "よく かんがえて ください。",
        "romaji": "yoku kangaete kudasai.",
        "meaning": "잘 생각해 주세요."
      },
      {
        "jp": "いい アイデアを かんがえました。",
        "romaji": "ii aidea o kangaemashita.",
        "meaning": "좋은 아이디어를 떠올렸습니다."
      }
    ]
  },
  {
    "id": "v_b091",
    "category": "verb",
    "jp": "きめる",
    "kanji": "決める",
    "romaji": "kimeru",
    "meaning": "결정하다 / 정하다",
    "emoji": "✅",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(きめます). 決(정할 결).",
    "collocations": [
      {
        "jp": "じかんを きめる",
        "meaning": "시간을 정하다"
      },
      {
        "jp": "メニューを きめる",
        "meaning": "메뉴를 결정하다"
      }
    ],
    "examples": [
      {
        "jp": "もう きめましたか。",
        "romaji": "mou kimemashita ka.",
        "meaning": "벌써 정했나요?"
      },
      {
        "jp": "あしたの よていを きめます。",
        "romaji": "ashita no yotei o kimemasu.",
        "meaning": "내일 일정을 정합니다."
      },
      {
        "jp": "にほんへ いくと きめました。",
        "romaji": "nihon e iku to kimemashita.",
        "meaning": "일본에 가기로 결정했습니다."
      }
    ]
  },
  {
    "id": "v_b092",
    "category": "verb",
    "jp": "わらう",
    "kanji": "笑う",
    "romaji": "warau",
    "meaning": "웃다",
    "emoji": "😄",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(わらいます). 笑(웃을 소).",
    "collocations": [
      {
        "jp": "おおきな こえで わらう",
        "meaning": "큰 소리로 웃다"
      },
      {
        "jp": "にこにこ わらう",
        "meaning": "방긋 웃다"
      }
    ],
    "examples": [
      {
        "jp": "みんなで わらいました。",
        "romaji": "minna de waraimashita.",
        "meaning": "다 함께 웃었습니다."
      },
      {
        "jp": "かのじょは よく わらいます。",
        "romaji": "kanojo wa yoku waraimasu.",
        "meaning": "그녀는 자주 웃습니다."
      },
      {
        "jp": "わらうと げんきに なります。",
        "romaji": "warau to genki ni narimasu.",
        "meaning": "웃으면 기운이 납니다."
      }
    ]
  },
  {
    "id": "v_b093",
    "category": "verb",
    "jp": "なく",
    "kanji": "泣く",
    "romaji": "naku",
    "meaning": "울다",
    "emoji": "😢",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(なきます). 泣(울 읍).",
    "collocations": [
      {
        "jp": "かなしくて なく",
        "meaning": "슬퍼서 울다"
      },
      {
        "jp": "えいがを みて なく",
        "meaning": "영화를 보고 울다"
      }
    ],
    "examples": [
      {
        "jp": "あかちゃんが ないています。",
        "romaji": "akachan ga naite imasu.",
        "meaning": "아기가 울고 있습니다."
      },
      {
        "jp": "えいがを みて なきました。",
        "romaji": "eiga o mite nakimashita.",
        "meaning": "영화를 보고 울었습니다."
      },
      {
        "jp": "なかないで ください。",
        "romaji": "nakanaide kudasai.",
        "meaning": "울지 마세요."
      }
    ]
  },
  {
    "id": "v_b094",
    "category": "verb",
    "jp": "おこる",
    "kanji": "怒る",
    "romaji": "okoru",
    "meaning": "화내다",
    "emoji": "😠",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(おこります). 怒(성낼 노).",
    "collocations": [
      {
        "jp": "せんせいが おこる",
        "meaning": "선생님이 화내다"
      },
      {
        "jp": "おこらないで",
        "meaning": "화내지 마"
      }
    ],
    "examples": [
      {
        "jp": "おこらないで ください。",
        "romaji": "okoranaide kudasai.",
        "meaning": "화내지 마세요."
      },
      {
        "jp": "おくれて おこられました。",
        "romaji": "okurete okoraremashita.",
        "meaning": "늦어서 혼났습니다."
      },
      {
        "jp": "かれは あまり おこりません。",
        "romaji": "kare wa amari okorimasen.",
        "meaning": "그는 별로 화내지 않습니다."
      }
    ]
  },
  {
    "id": "v_b095",
    "category": "verb",
    "jp": "よろこぶ",
    "kanji": "喜ぶ",
    "romaji": "yorokobu",
    "meaning": "기뻐하다",
    "emoji": "🥳",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(よろこびます). 喜(기쁠 희).",
    "collocations": [
      {
        "jp": "とても よろこぶ",
        "meaning": "매우 기뻐하다"
      },
      {
        "jp": "プレゼントを よろこぶ",
        "meaning": "선물을 기뻐하다"
      }
    ],
    "examples": [
      {
        "jp": "みんな とても よろこびました。",
        "romaji": "minna totemo yorokobimashita.",
        "meaning": "모두 매우 기뻐했습니다."
      },
      {
        "jp": "きっと よろこぶと おもいます。",
        "romaji": "kitto yorokobu to omoimasu.",
        "meaning": "분명 기뻐할 거예요."
      },
      {
        "jp": "ははが よろこんで います。",
        "romaji": "haha ga yorokonde imasu.",
        "meaning": "어머니가 기뻐하고 계십니다."
      }
    ]
  },
  {
    "id": "v_b096",
    "category": "verb",
    "jp": "おどろく",
    "kanji": "驚く",
    "romaji": "odoroku",
    "meaning": "놀라다",
    "emoji": "😲",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(おどろきます). 驚(놀랄 경).",
    "collocations": [
      {
        "jp": "とても おどろく",
        "meaning": "매우 놀라다"
      },
      {
        "jp": "ニュースに おどろく",
        "meaning": "뉴스에 놀라다"
      }
    ],
    "examples": [
      {
        "jp": "その はなしを きいて おどろきました。",
        "romaji": "sono hanashi o kiite odorokimashita.",
        "meaning": "그 이야기를 듣고 놀랐습니다."
      },
      {
        "jp": "きゅうに よばれて おどろきました。",
        "romaji": "kyuu ni yobarete odorokimashita.",
        "meaning": "갑자기 불려서 놀랐습니다."
      },
      {
        "jp": "だれも おどろきませんでした。",
        "romaji": "dare mo odorokimasen deshita.",
        "meaning": "아무도 놀라지 않았습니다."
      }
    ]
  },
  {
    "id": "v_b097",
    "category": "verb",
    "jp": "あやまる",
    "kanji": "謝る",
    "romaji": "ayamaru",
    "meaning": "사과하다",
    "emoji": "🙇",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(あやまります). 謝(사례할 사).",
    "collocations": [
      {
        "jp": "ともだちに あやまる",
        "meaning": "친구에게 사과하다"
      },
      {
        "jp": "すなおに あやまる",
        "meaning": "솔직하게 사과하다"
      }
    ],
    "examples": [
      {
        "jp": "おくれて あやまりました。",
        "romaji": "okurete ayamarimashita.",
        "meaning": "늦어서 사과했습니다."
      },
      {
        "jp": "ちゃんと あやまって ください。",
        "romaji": "chanto ayamatte kudasai.",
        "meaning": "제대로 사과해 주세요."
      },
      {
        "jp": "わるいと おもったら あやまります。",
        "romaji": "warui to omottara ayamarimasu.",
        "meaning": "잘못했다고 생각하면 사과합니다."
      }
    ]
  },
  {
    "id": "v_b098",
    "category": "verb",
    "jp": "しんぱいする",
    "kanji": "心配する",
    "romaji": "shinpai suru",
    "meaning": "걱정하다",
    "emoji": "😟",
    "situation": [
      "소통·감정·생각"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 心(마음 심)+配(나눌 배).",
    "collocations": [
      {
        "jp": "しんぱいしないで",
        "meaning": "걱정하지 마"
      },
      {
        "jp": "しけんを しんぱいする",
        "meaning": "시험을 걱정하다"
      }
    ],
    "examples": [
      {
        "jp": "しんぱいしないで ください。",
        "romaji": "shinpai shinaide kudasai.",
        "meaning": "걱정하지 마세요."
      },
      {
        "jp": "おかあさんが しんぱいしています。",
        "romaji": "okaasan ga shinpai shite imasu.",
        "meaning": "어머니가 걱정하고 계십니다."
      },
      {
        "jp": "げんきだから しんぱいしなくて いいよ。",
        "romaji": "genki dakara shinpai shinakute ii yo.",
        "meaning": "건강하니까 걱정 안 해도 돼."
      }
    ]
  },
  {
    "id": "v_b099",
    "category": "verb",
    "jp": "かう",
    "kanji": "買う",
    "romaji": "kau",
    "meaning": "사다",
    "emoji": "🛍️",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(かいます). 買(살 매).",
    "collocations": [
      {
        "jp": "ふくを かう",
        "meaning": "옷을 사다"
      },
      {
        "jp": "おみやげを かう",
        "meaning": "기념품을 사다"
      }
    ],
    "examples": [
      {
        "jp": "あたらしい くつを かいます。",
        "romaji": "atarashii kutsu o kaimasu.",
        "meaning": "새 신발을 삽니다."
      },
      {
        "jp": "こんびにで おちゃを かいました。",
        "romaji": "konbini de ocha o kaimashita.",
        "meaning": "편의점에서 차를 샀습니다."
      },
      {
        "jp": "おみやげを かいたいです。",
        "romaji": "omiyage o kaitai desu.",
        "meaning": "기념품을 사고 싶습니다."
      }
    ]
  },
  {
    "id": "v_b100",
    "category": "verb",
    "jp": "うる",
    "kanji": "売る",
    "romaji": "uru",
    "meaning": "팔다",
    "emoji": "🏪",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(うります). 売(팔 매).",
    "collocations": [
      {
        "jp": "パンを うる",
        "meaning": "빵을 팔다"
      },
      {
        "jp": "ねっとで うる",
        "meaning": "인터넷으로 팔다"
      }
    ],
    "examples": [
      {
        "jp": "この みせは パンを うっています。",
        "romaji": "kono mise wa pan o utte imasu.",
        "meaning": "이 가게는 빵을 팔고 있습니다."
      },
      {
        "jp": "ふるい ほんを うりました。",
        "romaji": "furui hon o urimashita.",
        "meaning": "헌책을 팔았습니다."
      },
      {
        "jp": "きっぷを うる ところは どこですか。",
        "romaji": "kippu o uru tokoro wa doko desu ka.",
        "meaning": "표를 파는 곳은 어디인가요?"
      }
    ]
  },
  {
    "id": "v_b101",
    "category": "verb",
    "jp": "はらう",
    "kanji": "払う",
    "romaji": "harau",
    "meaning": "지불하다 / 내다",
    "emoji": "💳",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(はらいます). 払(떨칠 불).",
    "collocations": [
      {
        "jp": "おかねを はらう",
        "meaning": "돈을 내다"
      },
      {
        "jp": "カードで はらう",
        "meaning": "카드로 결제하다"
      }
    ],
    "examples": [
      {
        "jp": "カードで はらえますか。",
        "romaji": "kaado de haraemasu ka.",
        "meaning": "카드로 결제할 수 있나요?"
      },
      {
        "jp": "げんきんで はらいました。",
        "romaji": "genkin de haraimashita.",
        "meaning": "현금으로 지불했습니다."
      },
      {
        "jp": "ここで はらってください。",
        "romaji": "koko de haratte kudasai.",
        "meaning": "여기서 계산해 주세요."
      }
    ]
  },
  {
    "id": "v_b102",
    "category": "verb",
    "jp": "かかる",
    "kanji": "かかる",
    "romaji": "kakaru",
    "meaning": "(시간·비용이) 걸리다",
    "emoji": "⏱️",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かかります).",
    "collocations": [
      {
        "jp": "じかんが かかる",
        "meaning": "시간이 걸리다"
      },
      {
        "jp": "おかねが かかる",
        "meaning": "돈이 들다"
      }
    ],
    "examples": [
      {
        "jp": "えきまで 10ぷん かかります。",
        "romaji": "eki made juppun kakarimasu.",
        "meaning": "역까지 10분 걸립니다."
      },
      {
        "jp": "どのくらい かかりますか。",
        "romaji": "donokurai kakarimasu ka.",
        "meaning": "얼마나 걸리나요?"
      },
      {
        "jp": "りょうきんは せんえん かかりました。",
        "romaji": "ryoukin wa sen'en kakarimashita.",
        "meaning": "요금은 천 엔 들었습니다."
      }
    ]
  },
  {
    "id": "v_b103",
    "category": "verb",
    "jp": "かりる",
    "kanji": "借りる",
    "romaji": "kariru",
    "meaning": "빌리다",
    "emoji": "📚",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(かります). 借(빌릴 차). 빌려주다는 かす.",
    "collocations": [
      {
        "jp": "ほんを かりる",
        "meaning": "책을 빌리다"
      },
      {
        "jp": "かさを かりる",
        "meaning": "우산을 빌리다"
      }
    ],
    "examples": [
      {
        "jp": "としょかんで ほんを かります。",
        "romaji": "toshokan de hon o karimasu.",
        "meaning": "도서관에서 책을 빌립니다."
      },
      {
        "jp": "ぺんを かりても いいですか。",
        "romaji": "pen o karite mo ii desu ka.",
        "meaning": "펜을 빌려도 될까요?"
      },
      {
        "jp": "ともだちに おかねを かりました。",
        "romaji": "tomodachi ni okane o karimashita.",
        "meaning": "친구에게 돈을 빌렸습니다."
      }
    ]
  },
  {
    "id": "v_b104",
    "category": "verb",
    "jp": "かす",
    "kanji": "貸す",
    "romaji": "kasu",
    "meaning": "빌려주다",
    "emoji": "🤲",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(かします). 貸(빌릴 대).",
    "collocations": [
      {
        "jp": "かさを かす",
        "meaning": "우산을 빌려주다"
      },
      {
        "jp": "ノートを かす",
        "meaning": "노트를 빌려주다"
      }
    ],
    "examples": [
      {
        "jp": "かさを かしてください。",
        "romaji": "kasa o kashite kudasai.",
        "meaning": "우산을 빌려 주세요."
      },
      {
        "jp": "ともだちに ほんを かしました。",
        "romaji": "tomodachi ni hon o kashimashita.",
        "meaning": "친구에게 책을 빌려주었습니다."
      },
      {
        "jp": "ちょっと じしょを かしてくれますか。",
        "romaji": "chotto jisho o kashite kuremasu ka.",
        "meaning": "잠깐 사전 좀 빌려줄래요?"
      }
    ]
  },
  {
    "id": "v_b105",
    "category": "verb",
    "jp": "かえす",
    "kanji": "返す",
    "romaji": "kaesu",
    "meaning": "돌려주다 / 갚다",
    "emoji": "↩️",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かえします). 返(돌이킬 반).",
    "collocations": [
      {
        "jp": "ほんを かえす",
        "meaning": "책을 돌려주다"
      },
      {
        "jp": "おかねを かえす",
        "meaning": "돈을 갚다"
      }
    ],
    "examples": [
      {
        "jp": "あした ほんを かえします。",
        "romaji": "ashita hon o kaeshimasu.",
        "meaning": "내일 책을 돌려주겠습니다."
      },
      {
        "jp": "かりた かさを かえしました。",
        "romaji": "karita kasa o kaeshimashita.",
        "meaning": "빌린 우산을 돌려주었습니다."
      },
      {
        "jp": "らいしゅうまでに かえしてください。",
        "romaji": "raishuu made ni kaeshite kudasai.",
        "meaning": "다음 주까지 돌려주세요."
      }
    ]
  },
  {
    "id": "v_b106",
    "category": "verb",
    "jp": "えらぶ",
    "kanji": "選ぶ",
    "romaji": "erabu",
    "meaning": "고르다 / 선택하다",
    "emoji": "☑️",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(えらびます). 選(가릴 선).",
    "collocations": [
      {
        "jp": "プレゼントを えらぶ",
        "meaning": "선물을 고르다"
      },
      {
        "jp": "いろを えらぶ",
        "meaning": "색을 고르다"
      }
    ],
    "examples": [
      {
        "jp": "すきな いろを えらんでください。",
        "romaji": "suki na iro o erande kudasai.",
        "meaning": "좋아하는 색을 골라 주세요."
      },
      {
        "jp": "ともだちの たんじょうびプレゼントを えらびます。",
        "romaji": "tomodachi no tanjoubi purezento o erabimasu.",
        "meaning": "친구 생일 선물을 고릅니다."
      },
      {
        "jp": "これと これを えらびました。",
        "romaji": "kore to kore o erabimashita.",
        "meaning": "이것과 이것을 골랐습니다."
      }
    ]
  },
  {
    "id": "v_b107",
    "category": "verb",
    "jp": "こうかんする",
    "kanji": "交換する",
    "romaji": "koukan suru",
    "meaning": "교환하다",
    "emoji": "🔁",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 3,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 交(사귈 교)+換(바꿀 환).",
    "collocations": [
      {
        "jp": "サイズを こうかんする",
        "meaning": "사이즈를 교환하다"
      },
      {
        "jp": "おかねを こうかんする",
        "meaning": "환전하다"
      }
    ],
    "examples": [
      {
        "jp": "サイズを こうかんできますか。",
        "romaji": "saizu o koukan dekimasu ka.",
        "meaning": "사이즈를 교환할 수 있나요?"
      },
      {
        "jp": "れしーとが あれば こうかんできます。",
        "romaji": "reshiito ga areba koukan dekimasu.",
        "meaning": "영수증이 있으면 교환할 수 있습니다."
      },
      {
        "jp": "れんらくさきを こうかんしました。",
        "romaji": "renrakusaki o koukan shimashita.",
        "meaning": "연락처를 교환했습니다."
      }
    ]
  },
  {
    "id": "v_b108",
    "category": "verb",
    "jp": "あげる",
    "kanji": "あげる",
    "romaji": "ageru",
    "meaning": "주다",
    "emoji": "🎁",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(あげます). 내가 남에게/남이 남에게 줄 때.",
    "collocations": [
      {
        "jp": "プレゼントを あげる",
        "meaning": "선물을 주다"
      },
      {
        "jp": "はなを あげる",
        "meaning": "꽃을 주다"
      }
    ],
    "examples": [
      {
        "jp": "ともだちに プレゼントを あげました。",
        "romaji": "tomodachi ni purezento o agemashita.",
        "meaning": "친구에게 선물을 주었습니다."
      },
      {
        "jp": "いもうとに おかしを あげます。",
        "romaji": "imouto ni okashi o agemasu.",
        "meaning": "여동생에게 과자를 줍니다."
      },
      {
        "jp": "ねこに えさを あげます。",
        "romaji": "neko ni esa o agemasu.",
        "meaning": "고양이에게 먹이를 줍니다."
      }
    ]
  },
  {
    "id": "v_b109",
    "category": "verb",
    "jp": "もらう",
    "kanji": "もらう",
    "romaji": "morau",
    "meaning": "받다",
    "emoji": "🎀",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(もらいます). 내가/누군가가 받을 때.",
    "collocations": [
      {
        "jp": "プレゼントを もらう",
        "meaning": "선물을 받다"
      },
      {
        "jp": "てがみを もらう",
        "meaning": "편지를 받다"
      }
    ],
    "examples": [
      {
        "jp": "ともだちに ほんを もらいました。",
        "romaji": "tomodachi ni hon o moraimashita.",
        "meaning": "친구에게 책을 받았습니다."
      },
      {
        "jp": "だれから もらいましたか。",
        "romaji": "dare kara moraimashita ka.",
        "meaning": "누구에게서 받았나요?"
      },
      {
        "jp": "れしーとを もらえますか。",
        "romaji": "reshiito o moraemasu ka.",
        "meaning": "영수증을 받을 수 있을까요?"
      }
    ]
  },
  {
    "id": "v_b110",
    "category": "verb",
    "jp": "くれる",
    "kanji": "くれる",
    "romaji": "kureru",
    "meaning": "(나에게) 주다",
    "emoji": "💝",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(くれます). 남이 나(또는 내 편)에게 줄 때.",
    "collocations": [
      {
        "jp": "おみやげを くれる",
        "meaning": "기념품을 주다"
      },
      {
        "jp": "おしえて くれる",
        "meaning": "알려주다"
      }
    ],
    "examples": [
      {
        "jp": "ともだちが おみやげを くれました。",
        "romaji": "tomodachi ga omiyage o kuremashita.",
        "meaning": "친구가 기념품을 주었습니다."
      },
      {
        "jp": "ははが つくって くれました。",
        "romaji": "haha ga tsukutte kuremashita.",
        "meaning": "어머니가 만들어 주셨습니다."
      },
      {
        "jp": "いい アドバイスを くれました。",
        "romaji": "ii adobaisu o kuremashita.",
        "meaning": "좋은 조언을 해 주었습니다."
      }
    ]
  },
  {
    "id": "v_b111",
    "category": "verb",
    "jp": "おくる",
    "kanji": "送る",
    "romaji": "okuru",
    "meaning": "보내다 / 배웅하다",
    "emoji": "📨",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(おくります). 送(보낼 송).",
    "collocations": [
      {
        "jp": "メールを おくる",
        "meaning": "메일을 보내다"
      },
      {
        "jp": "しゃしんを おくる",
        "meaning": "사진을 보내다"
      }
    ],
    "examples": [
      {
        "jp": "あとで しゃしんを おくります。",
        "romaji": "ato de shashin o okurimasu.",
        "meaning": "나중에 사진을 보내겠습니다."
      },
      {
        "jp": "にほんへ にもつを おくりました。",
        "romaji": "nihon e nimotsu o okurimashita.",
        "meaning": "일본으로 짐을 보냈습니다."
      },
      {
        "jp": "えきまで おくります。",
        "romaji": "eki made okurimasu.",
        "meaning": "역까지 배웅하겠습니다."
      }
    ]
  },
  {
    "id": "v_b112",
    "category": "verb",
    "jp": "うけとる",
    "kanji": "受け取る",
    "romaji": "uketoru",
    "meaning": "수령하다 / 받다",
    "emoji": "📦",
    "situation": [
      "쇼핑·돈·거래"
    ],
    "level": 3,
    "group": 1,
    "kanjiNote": "1그룹(うけとります). 受(받을 수)+取(취할 취).",
    "collocations": [
      {
        "jp": "にもつを うけとる",
        "meaning": "택배를 수령하다"
      },
      {
        "jp": "おつりを うけとる",
        "meaning": "거스름돈을 받다"
      }
    ],
    "examples": [
      {
        "jp": "こんびにで にもつを うけとります。",
        "romaji": "konbini de nimotsu o uketorimasu.",
        "meaning": "편의점에서 택배를 수령합니다."
      },
      {
        "jp": "おつりを うけとってください。",
        "romaji": "otsuri o uketotte kudasai.",
        "meaning": "거스름돈을 받아 주세요."
      },
      {
        "jp": "きのう てがみを うけとりました。",
        "romaji": "kinou tegami o uketorimashita.",
        "meaning": "어제 편지를 받았습니다."
      }
    ]
  },
  {
    "id": "v_b113",
    "category": "verb",
    "jp": "あそぶ",
    "kanji": "遊ぶ",
    "romaji": "asobu",
    "meaning": "놀다",
    "emoji": "🎮",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(あそびます). 遊(놀 유).",
    "collocations": [
      {
        "jp": "ともだちと あそぶ",
        "meaning": "친구와 놀다"
      },
      {
        "jp": "こうえんで あそぶ",
        "meaning": "공원에서 놀다"
      }
    ],
    "examples": [
      {
        "jp": "しゅうまつに ともだちと あそびます。",
        "romaji": "shuumatsu ni tomodachi to asobimasu.",
        "meaning": "주말에 친구와 놉니다."
      },
      {
        "jp": "こどもたちが こうえんで あそんでいます。",
        "romaji": "kodomotachi ga kouen de asonde imasu.",
        "meaning": "아이들이 공원에서 놀고 있습니다."
      },
      {
        "jp": "また あそびに いきます。",
        "romaji": "mata asobi ni ikimasu.",
        "meaning": "또 놀러 가겠습니다."
      }
    ]
  },
  {
    "id": "v_b114",
    "category": "verb",
    "jp": "およぐ",
    "kanji": "泳ぐ",
    "romaji": "oyogu",
    "meaning": "수영하다",
    "emoji": "🏊",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(およぎます). 泳(헤엄칠 영).",
    "collocations": [
      {
        "jp": "うみで およぐ",
        "meaning": "바다에서 수영하다"
      },
      {
        "jp": "プールで およぐ",
        "meaning": "수영장에서 수영하다"
      }
    ],
    "examples": [
      {
        "jp": "なつに うみで およぎます。",
        "romaji": "natsu ni umi de oyogimasu.",
        "meaning": "여름에 바다에서 수영합니다."
      },
      {
        "jp": "プールで 1じかん およぎました。",
        "romaji": "puuru de ichijikan oyogimashita.",
        "meaning": "수영장에서 1시간 수영했습니다."
      },
      {
        "jp": "およぐのが とくいです。",
        "romaji": "oyogu no ga tokui desu.",
        "meaning": "수영하는 것이 특기입니다."
      }
    ]
  },
  {
    "id": "v_b115",
    "category": "verb",
    "jp": "うたう",
    "kanji": "歌う",
    "romaji": "utau",
    "meaning": "노래하다",
    "emoji": "🎤",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(うたいます). 歌(노래 가).",
    "collocations": [
      {
        "jp": "うたを うたう",
        "meaning": "노래를 부르다"
      },
      {
        "jp": "カラオケで うたう",
        "meaning": "노래방에서 부르다"
      }
    ],
    "examples": [
      {
        "jp": "カラオケで うたを うたいます。",
        "romaji": "karaoke de uta o utaimasu.",
        "meaning": "노래방에서 노래를 부릅니다."
      },
      {
        "jp": "にほんの うたを うたいました。",
        "romaji": "nihon no uta o utaimashita.",
        "meaning": "일본 노래를 불렀습니다."
      },
      {
        "jp": "いっしょに うたいましょう。",
        "romaji": "issho ni utaimashou.",
        "meaning": "함께 부릅시다."
      }
    ]
  },
  {
    "id": "v_b116",
    "category": "verb",
    "jp": "ひく",
    "kanji": "弾く",
    "romaji": "hiku",
    "meaning": "(악기를) 연주하다 / 치다",
    "emoji": "🎹",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(ひきます). 弾(탄알/탈 탄). 당기다(引く)와 구별!",
    "collocations": [
      {
        "jp": "ぴあのを ひく",
        "meaning": "피아노를 치다"
      },
      {
        "jp": "ぎたーを ひく",
        "meaning": "기타를 치다"
      }
    ],
    "examples": [
      {
        "jp": "あねは ぴあのを ひきます。",
        "romaji": "ane wa piano o hikimasu.",
        "meaning": "언니는 피아노를 칩니다."
      },
      {
        "jp": "ぎたーを ひくのが すきです。",
        "romaji": "gitaa o hiku no ga suki desu.",
        "meaning": "기타 치는 것을 좋아합니다."
      },
      {
        "jp": "バイオリンを ひけますか。",
        "romaji": "baiorin o hikemasu ka.",
        "meaning": "바이올린을 켤 수 있나요?"
      }
    ]
  },
  {
    "id": "v_b117",
    "category": "verb",
    "jp": "おどる",
    "kanji": "踊る",
    "romaji": "odoru",
    "meaning": "춤추다",
    "emoji": "💃",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(おどります). 踊(뛸 용).",
    "collocations": [
      {
        "jp": "だんすを おどる",
        "meaning": "춤을 추다"
      },
      {
        "jp": "たのしく おどる",
        "meaning": "즐겁게 춤추다"
      }
    ],
    "examples": [
      {
        "jp": "おんがくに あわせて おどります。",
        "romaji": "ongaku ni awasete odorimasu.",
        "meaning": "음악에 맞춰 춤춥니다."
      },
      {
        "jp": "おまつりで おどりました。",
        "romaji": "omatsuri de odorimashita.",
        "meaning": "축제에서 춤을 추었습니다."
      },
      {
        "jp": "みんなで おどりましょう。",
        "romaji": "minna de odorimashou.",
        "meaning": "다 함께 춤춥시다."
      }
    ]
  },
  {
    "id": "v_b118",
    "category": "verb",
    "jp": "とる",
    "kanji": "撮る",
    "romaji": "toru",
    "meaning": "(사진을) 찍다",
    "emoji": "📸",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(とります). 撮(찍을 촬). 잡다(取る)와 구별!",
    "collocations": [
      {
        "jp": "しゃしんを とる",
        "meaning": "사진을 찍다"
      },
      {
        "jp": "どうがを とる",
        "meaning": "동영상을 찍다"
      }
    ],
    "examples": [
      {
        "jp": "しゃしんを とっても いいですか。",
        "romaji": "shashin o totte mo ii desu ka.",
        "meaning": "사진을 찍어도 될까요?"
      },
      {
        "jp": "きれいな さくらを とりました。",
        "romaji": "kirei na sakura o torimashita.",
        "meaning": "예쁜 벚꽃을 찍었습니다."
      },
      {
        "jp": "いっしょに しゃしんを とりましょう。",
        "romaji": "issho ni shashin o torimashou.",
        "meaning": "함께 사진을 찍읍시다."
      }
    ]
  },
  {
    "id": "v_b119",
    "category": "verb",
    "jp": "かく",
    "kanji": "描く",
    "romaji": "kaku",
    "meaning": "(그림을) 그리다",
    "emoji": "🎨",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かきます). 描(그릴 묘). 쓰다(書く)와 구별!",
    "collocations": [
      {
        "jp": "えを かく",
        "meaning": "그림을 그리다"
      },
      {
        "jp": "いらすとを かく",
        "meaning": "일러스트를 그리다"
      }
    ],
    "examples": [
      {
        "jp": "こどもの とき えを かきました。",
        "romaji": "kodomo no toki e o kakimashita.",
        "meaning": "어릴 때 그림을 그렸습니다."
      },
      {
        "jp": "きれいな えを かきますね。",
        "romaji": "kirei na e o kakimasu ne.",
        "meaning": "예쁜 그림을 그리시네요."
      },
      {
        "jp": "タブレットで かいています。",
        "romaji": "taburetto de kaite imasu.",
        "meaning": "태블릿으로 그리고 있습니다."
      }
    ]
  },
  {
    "id": "v_b120",
    "category": "verb",
    "jp": "あつめる",
    "kanji": "集める",
    "romaji": "atsumeru",
    "meaning": "모으다 / 수집하다",
    "emoji": "🗂️",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 2,
    "kanjiNote": "2그룹(あつめます). 集(모일 집).",
    "collocations": [
      {
        "jp": "スタンプを あつめる",
        "meaning": "스탬프를 모으다"
      },
      {
        "jp": "グッズを あつめる",
        "meaning": "굿즈를 모으다"
      }
    ],
    "examples": [
      {
        "jp": "きってを あつめています。",
        "romaji": "kitte o atsumete imasu.",
        "meaning": "우표를 모으고 있습니다."
      },
      {
        "jp": "しゅみは がちゃを あつめる ことです。",
        "romaji": "shumi wa gacha o atsumeru koto desu.",
        "meaning": "취미는 가챠를 모으는 것입니다."
      },
      {
        "jp": "ごみを あつめて ください。",
        "romaji": "gomi o atsumete kudasai.",
        "meaning": "쓰레기를 모아 주세요."
      }
    ]
  },
  {
    "id": "v_b121",
    "category": "verb",
    "jp": "さんぽする",
    "kanji": "散歩する",
    "romaji": "sanpo suru",
    "meaning": "산책하다",
    "emoji": "🐕",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 散(흩을 산)+歩(걸음 보).",
    "collocations": [
      {
        "jp": "こうえんを さんぽする",
        "meaning": "공원을 산책하다"
      },
      {
        "jp": "いぬと さんぽする",
        "meaning": "강아지와 산책하다"
      }
    ],
    "examples": [
      {
        "jp": "あさ こうえんを さんぽします。",
        "romaji": "asa kouen o sanpo shimasu.",
        "meaning": "아침에 공원을 산책합니다."
      },
      {
        "jp": "いぬと いっしょに さんぽしました。",
        "romaji": "inu to issho ni sanpo shimashita.",
        "meaning": "강아지와 함께 산책했습니다."
      },
      {
        "jp": "かわの そばを さんぽしましょう。",
        "romaji": "kawa no soba o sanpo shimashou.",
        "meaning": "강가를 산책합시다."
      }
    ]
  },
  {
    "id": "v_b122",
    "category": "verb",
    "jp": "りょこうする",
    "kanji": "旅行する",
    "romaji": "ryokou suru",
    "meaning": "여행하다",
    "emoji": "✈️",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 旅(나그네 려)+行(갈 행).",
    "collocations": [
      {
        "jp": "にほんを りょこうする",
        "meaning": "일본을 여행하다"
      },
      {
        "jp": "ひとりで りょこうする",
        "meaning": "혼자 여행하다"
      }
    ],
    "examples": [
      {
        "jp": "にほんを りょこうしたいです。",
        "romaji": "nihon o ryokou shitai desu.",
        "meaning": "일본을 여행하고 싶습니다."
      },
      {
        "jp": "なつやすみに ほっかいどうを りょこうしました。",
        "romaji": "natsuyasumi ni hokkaidou o ryokou shimashita.",
        "meaning": "여름방학에 홋카이도를 여행했습니다."
      },
      {
        "jp": "かぞくと りょこうします。",
        "romaji": "kazoku to ryokou shimasu.",
        "meaning": "가족과 여행합니다."
      }
    ]
  },
  {
    "id": "v_b123",
    "category": "verb",
    "jp": "うんどうする",
    "kanji": "運動する",
    "romaji": "undou suru",
    "meaning": "운동하다",
    "emoji": "🏋️",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 運(옮길 운)+動(움직일 동).",
    "collocations": [
      {
        "jp": "まいにち うんどうする",
        "meaning": "매일 운동하다"
      },
      {
        "jp": "じむで うんどうする",
        "meaning": "헬스장에서 운동하다"
      }
    ],
    "examples": [
      {
        "jp": "けんこうの ために うんどうします。",
        "romaji": "kenkou no tame ni undou shimasu.",
        "meaning": "건강을 위해 운동합니다."
      },
      {
        "jp": "しゅうまつに うんどうしました。",
        "romaji": "shuumatsu ni undou shimashita.",
        "meaning": "주말에 운동했습니다."
      },
      {
        "jp": "もっと うんどうしないと いけません。",
        "romaji": "motto undou shinai to ikemasen.",
        "meaning": "더 운동하지 않으면 안 됩니다."
      }
    ]
  },
  {
    "id": "v_b124",
    "category": "verb",
    "jp": "かんこうする",
    "kanji": "観光する",
    "romaji": "kankou suru",
    "meaning": "관광하다",
    "emoji": "🗺️",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 観(볼 관)+光(빛 광).",
    "collocations": [
      {
        "jp": "きょうとを かんこうする",
        "meaning": "교토를 관광하다"
      },
      {
        "jp": "まちを かんこうする",
        "meaning": "도시를 관광하다"
      }
    ],
    "examples": [
      {
        "jp": "あした きょうとを かんこうします。",
        "romaji": "ashita kyouto o kankou shimasu.",
        "meaning": "내일 교토를 관광합니다."
      },
      {
        "jp": "1にちじゅう かんこうしました。",
        "romaji": "ichinichijuu kankou shimashita.",
        "meaning": "하루 종일 관광했습니다."
      },
      {
        "jp": "おすすめのかんこうスポットを おしえてください。",
        "romaji": "osusume no kankou supotto o oshiete kudasai.",
        "meaning": "추천 관광 명소를 알려 주세요."
      }
    ]
  },
  {
    "id": "v_b125",
    "category": "verb",
    "jp": "たのしむ",
    "kanji": "楽しむ",
    "romaji": "tanoshimu",
    "meaning": "즐기다",
    "emoji": "🎉",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(たのしみます). 楽(즐길 락).",
    "collocations": [
      {
        "jp": "りょこうを たのしむ",
        "meaning": "여행을 즐기다"
      },
      {
        "jp": "いまを たのしむ",
        "meaning": "지금을 즐기다"
      }
    ],
    "examples": [
      {
        "jp": "りょこうを たのしんで ください。",
        "romaji": "ryokou o tanoshinde kudasai.",
        "meaning": "여행을 즐기세요."
      },
      {
        "jp": "コンサートを たのしみました。",
        "romaji": "konsaato o tanoshimimashita.",
        "meaning": "콘서트를 즐겼습니다."
      },
      {
        "jp": "しゅみを たのしんでいます。",
        "romaji": "shumi o tanoshinde imasu.",
        "meaning": "취미를 즐기고 있습니다."
      }
    ]
  },
  {
    "id": "v_b126",
    "category": "verb",
    "jp": "さんかする",
    "kanji": "参加する",
    "romaji": "sanka suru",
    "meaning": "참가하다",
    "emoji": "🙋",
    "situation": [
      "여가·취미·운동"
    ],
    "level": 2,
    "group": 3,
    "kanjiNote": "3그룹(する동사). 参(참여할 참)+加(더할 가).",
    "collocations": [
      {
        "jp": "イベントに さんかする",
        "meaning": "이벤트에 참가하다"
      },
      {
        "jp": "パーティーに さんかする",
        "meaning": "파티에 참가하다"
      }
    ],
    "examples": [
      {
        "jp": "パーティーに さんかします。",
        "romaji": "paatii ni sanka shimasu.",
        "meaning": "파티에 참가합니다."
      },
      {
        "jp": "だれでも さんかできます。",
        "romaji": "dare de mo sanka dekimasu.",
        "meaning": "누구나 참가할 수 있습니다."
      },
      {
        "jp": "おまつりに さんかしました。",
        "romaji": "omatsuri ni sanka shimashita.",
        "meaning": "축제에 참가했습니다."
      }
    ]
  },
  {
    "id": "v_b127",
    "category": "verb",
    "jp": "もつ",
    "kanji": "持つ",
    "romaji": "motsu",
    "meaning": "들다 / 가지다",
    "emoji": "👜",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(もちます). 持(가질 지).",
    "collocations": [
      {
        "jp": "にもつを もつ",
        "meaning": "짐을 들다"
      },
      {
        "jp": "かさを もつ",
        "meaning": "우산을 들고 있다"
      }
    ],
    "examples": [
      {
        "jp": "にもつを もちましょうか。",
        "romaji": "nimotsu o mochimashou ka.",
        "meaning": "짐을 들어 드릴까요?"
      },
      {
        "jp": "くるまを もっています。",
        "romaji": "kuruma o motte imasu.",
        "meaning": "자동차를 가지고 있습니다."
      },
      {
        "jp": "これ、もってください。",
        "romaji": "kore, motte kudasai.",
        "meaning": "이거 들어 주세요."
      }
    ]
  },
  {
    "id": "v_b128",
    "category": "verb",
    "jp": "とる",
    "kanji": "取る",
    "romaji": "toru",
    "meaning": "잡다 / 집다 / 취하다",
    "emoji": "✋",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(とります). 取(취할 취). 찍다(撮る)와 구별!",
    "collocations": [
      {
        "jp": "しおを とる",
        "meaning": "소금을 집다"
      },
      {
        "jp": "やすみを とる",
        "meaning": "휴가를 내다"
      }
    ],
    "examples": [
      {
        "jp": "しおを とってください。",
        "romaji": "shio o totte kudasai.",
        "meaning": "소금 좀 건네 주세요."
      },
      {
        "jp": "あした やすみを とります。",
        "romaji": "ashita yasumi o torimasu.",
        "meaning": "내일 휴가를 냅니다."
      },
      {
        "jp": "びざを とりました。",
        "romaji": "biza o torimashita.",
        "meaning": "비자를 취득했습니다."
      }
    ]
  },
  {
    "id": "v_b129",
    "category": "verb",
    "jp": "おく",
    "kanji": "置く",
    "romaji": "oku",
    "meaning": "두다 / 놓다",
    "emoji": "📦",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(おきます). 置(둘 치).",
    "collocations": [
      {
        "jp": "つくえに おく",
        "meaning": "책상에 두다"
      },
      {
        "jp": "ここに おく",
        "meaning": "여기에 놓다"
      }
    ],
    "examples": [
      {
        "jp": "かばんを ここに おいてください。",
        "romaji": "kaban o koko ni oite kudasai.",
        "meaning": "가방을 여기에 두세요."
      },
      {
        "jp": "てーぶるの うえに おきました。",
        "romaji": "teeburu no ue ni okimashita.",
        "meaning": "테이블 위에 놓았습니다."
      },
      {
        "jp": "どこに おきましょうか。",
        "romaji": "doko ni okimashou ka.",
        "meaning": "어디에 둘까요?"
      }
    ]
  },
  {
    "id": "v_b130",
    "category": "verb",
    "jp": "つかう",
    "kanji": "使う",
    "romaji": "tsukau",
    "meaning": "쓰다 / 사용하다",
    "emoji": "💻",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(つかいます). 使(부릴 사).",
    "collocations": [
      {
        "jp": "パソコンを つかう",
        "meaning": "컴퓨터를 쓰다"
      },
      {
        "jp": "カードを つかう",
        "meaning": "카드를 쓰다"
      }
    ],
    "examples": [
      {
        "jp": "この ペンを つかっても いいですか。",
        "romaji": "kono pen o tsukatte mo ii desu ka.",
        "meaning": "이 펜을 써도 될까요?"
      },
      {
        "jp": "まいにち パソコンを つかいます。",
        "romaji": "mainichi pasokon o tsukaimasu.",
        "meaning": "매일 컴퓨터를 사용합니다."
      },
      {
        "jp": "おはしを つかって たべます。",
        "romaji": "ohashi o tsukatte tabemasu.",
        "meaning": "젓가락을 사용해서 먹습니다."
      }
    ]
  },
  {
    "id": "v_b131",
    "category": "verb",
    "jp": "あける",
    "kanji": "開ける",
    "romaji": "akeru",
    "meaning": "열다",
    "emoji": "🚪",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(あけます). 開(열 개). 자동사는 あく.",
    "collocations": [
      {
        "jp": "まどを あける",
        "meaning": "창문을 열다"
      },
      {
        "jp": "ドアを あける",
        "meaning": "문을 열다"
      }
    ],
    "examples": [
      {
        "jp": "あついので まどを あけます。",
        "romaji": "atsui node mado o akemasu.",
        "meaning": "더워서 창문을 엽니다."
      },
      {
        "jp": "ドアを あけてください。",
        "romaji": "doa o akete kudasai.",
        "meaning": "문을 열어 주세요."
      },
      {
        "jp": "はこを あけました。",
        "romaji": "hako o akemashita.",
        "meaning": "상자를 열었습니다."
      }
    ]
  },
  {
    "id": "v_b132",
    "category": "verb",
    "jp": "しめる",
    "kanji": "閉める",
    "romaji": "shimeru",
    "meaning": "닫다",
    "emoji": "🔒",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(しめます). 閉(닫을 폐). 자동사는 しまる.",
    "collocations": [
      {
        "jp": "ドアを しめる",
        "meaning": "문을 닫다"
      },
      {
        "jp": "まどを しめる",
        "meaning": "창문을 닫다"
      }
    ],
    "examples": [
      {
        "jp": "さむいので まどを しめてください。",
        "romaji": "samui node mado o shimete kudasai.",
        "meaning": "추우니까 창문을 닫아 주세요."
      },
      {
        "jp": "ドアを しめます。",
        "romaji": "doa o shimemasu.",
        "meaning": "문을 닫습니다."
      },
      {
        "jp": "みせを しめました。",
        "romaji": "mise o shimemashita.",
        "meaning": "가게를 닫았습니다."
      }
    ]
  },
  {
    "id": "v_b133",
    "category": "verb",
    "jp": "つける",
    "kanji": "つける",
    "romaji": "tsukeru",
    "meaning": "(불·전원을) 켜다 / 붙이다",
    "emoji": "💡",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(つけます). 반의어는 けす(끄다).",
    "collocations": [
      {
        "jp": "でんきを つける",
        "meaning": "불을 켜다"
      },
      {
        "jp": "エアコンを つける",
        "meaning": "에어컨을 켜다"
      }
    ],
    "examples": [
      {
        "jp": "くらいので でんきを つけます。",
        "romaji": "kurai node denki o tsukemasu.",
        "meaning": "어두워서 불을 켭니다."
      },
      {
        "jp": "エアコンを つけても いいですか。",
        "romaji": "eakon o tsukete mo ii desu ka.",
        "meaning": "에어컨을 켜도 될까요?"
      },
      {
        "jp": "テレビを つけました。",
        "romaji": "terebi o tsukemashita.",
        "meaning": "TV를 켰습니다."
      }
    ]
  },
  {
    "id": "v_b134",
    "category": "verb",
    "jp": "けす",
    "kanji": "消す",
    "romaji": "kesu",
    "meaning": "끄다 / 지우다",
    "emoji": "🌑",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(けします). 消(사라질 소).",
    "collocations": [
      {
        "jp": "でんきを けす",
        "meaning": "불을 끄다"
      },
      {
        "jp": "エアコンを けす",
        "meaning": "에어컨을 끄다"
      }
    ],
    "examples": [
      {
        "jp": "ねる まえに でんきを けします。",
        "romaji": "neru mae ni denki o keshimasu.",
        "meaning": "자기 전에 불을 끕니다."
      },
      {
        "jp": "エアコンを けしてください。",
        "romaji": "eakon o keshite kudasai.",
        "meaning": "에어컨을 꺼 주세요."
      },
      {
        "jp": "けしごむで けしました。",
        "romaji": "keshigomu de keshimashita.",
        "meaning": "지우개로 지웠습니다."
      }
    ]
  },
  {
    "id": "v_b135",
    "category": "verb",
    "jp": "おす",
    "kanji": "押す",
    "romaji": "osu",
    "meaning": "누르다 / 밀다",
    "emoji": "🔘",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(おします). 押(누를 압).",
    "collocations": [
      {
        "jp": "ボタンを おす",
        "meaning": "버튼을 누르다"
      },
      {
        "jp": "ドアを おす",
        "meaning": "문을 밀다"
      }
    ],
    "examples": [
      {
        "jp": "この ボタンを おしてください。",
        "romaji": "kono botan o oshite kudasai.",
        "meaning": "이 버튼을 눌러 주세요."
      },
      {
        "jp": "おりるとき ボタンを おします。",
        "romaji": "oriru toki botan o oshimasu.",
        "meaning": "내릴 때 버튼을 누릅니다."
      },
      {
        "jp": "ドアを おして あけました。",
        "romaji": "doa o oshite akemashita.",
        "meaning": "문을 밀어서 열었습니다."
      }
    ]
  },
  {
    "id": "v_b136",
    "category": "verb",
    "jp": "ひく",
    "kanji": "引く",
    "romaji": "hiku",
    "meaning": "당기다",
    "emoji": "🧲",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(ひきます). 引(끌 인).",
    "collocations": [
      {
        "jp": "ドアを ひく",
        "meaning": "문을 당기다"
      },
      {
        "jp": "せんを ひく",
        "meaning": "선을 긋다"
      }
    ],
    "examples": [
      {
        "jp": "ドアを ひいてください。",
        "romaji": "doa o hiite kudasai.",
        "meaning": "문을 당겨 주세요."
      },
      {
        "jp": "じしょを ひきます。",
        "romaji": "jisho o hikimasu.",
        "meaning": "사전을 찾습니다."
      },
      {
        "jp": "かぜを ひきました。",
        "romaji": "kaze o hikimashita.",
        "meaning": "감기에 걸렸습니다."
      }
    ]
  },
  {
    "id": "v_b137",
    "category": "verb",
    "jp": "はこぶ",
    "kanji": "運ぶ",
    "romaji": "hakobu",
    "meaning": "옮기다 / 운반하다",
    "emoji": "🚚",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(はこびます). 運(옮길 운).",
    "collocations": [
      {
        "jp": "にもつを はこぶ",
        "meaning": "짐을 옮기다"
      },
      {
        "jp": "いすを はこぶ",
        "meaning": "의자를 나르다"
      }
    ],
    "examples": [
      {
        "jp": "へやへ にもつを はこびます。",
        "romaji": "heya e nimotsu o hakobimasu.",
        "meaning": "방으로 짐을 옮깁니다."
      },
      {
        "jp": "いすを はこぶのを てつだってください。",
        "romaji": "isu o hakobu no o tetsudatte kudasai.",
        "meaning": "의자 나르는 것을 도와주세요."
      },
      {
        "jp": "おもい はこを はこびました。",
        "romaji": "omoi hako o hakobimashita.",
        "meaning": "무거운 상자를 옮겼습니다."
      }
    ]
  },
  {
    "id": "v_b138",
    "category": "verb",
    "jp": "さがす",
    "kanji": "探す",
    "romaji": "sagasu",
    "meaning": "찾다",
    "emoji": "🔎",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(さがします). 探(찾을 탐).",
    "collocations": [
      {
        "jp": "かぎを さがす",
        "meaning": "열쇠를 찾다"
      },
      {
        "jp": "おみせを さがす",
        "meaning": "가게를 찾다"
      }
    ],
    "examples": [
      {
        "jp": "かぎを さがしています。",
        "romaji": "kagi o sagashite imasu.",
        "meaning": "열쇠를 찾고 있습니다."
      },
      {
        "jp": "おいしい らーめんやを さがしましょう。",
        "romaji": "oishii raamen'ya o sagashimashou.",
        "meaning": "맛있는 라면 가게를 찾읍시다."
      },
      {
        "jp": "あたらしい へやを さがしました。",
        "romaji": "atarashii heya o sagashimashita.",
        "meaning": "새 방을 찾았습니다."
      }
    ]
  },
  {
    "id": "v_b139",
    "category": "verb",
    "jp": "わたす",
    "kanji": "渡す",
    "romaji": "watasu",
    "meaning": "건네주다",
    "emoji": "🤲",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(わたします). 渡(건널 도).",
    "collocations": [
      {
        "jp": "しりょうを わたす",
        "meaning": "자료를 건네주다"
      },
      {
        "jp": "てがみを わたす",
        "meaning": "편지를 전해주다"
      }
    ],
    "examples": [
      {
        "jp": "しりょうを わたしてください。",
        "romaji": "shiryou o watashite kudasai.",
        "meaning": "자료를 건네주세요."
      },
      {
        "jp": "せんせいに てがみを わたしました。",
        "romaji": "sensei ni tegami o watashimashita.",
        "meaning": "선생님께 편지를 전해드렸습니다."
      },
      {
        "jp": "あとで わたしに わたしてください。",
        "romaji": "ato de watashi ni watashite kudasai.",
        "meaning": "나중에 저에게 건네주세요."
      }
    ]
  },
  {
    "id": "v_b140",
    "category": "verb",
    "jp": "なおす",
    "kanji": "直す",
    "romaji": "naosu",
    "meaning": "고치다 / 수정하다",
    "emoji": "🛠️",
    "situation": [
      "동작·물건 다루기"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(なおします). 直(고칠 직).",
    "collocations": [
      {
        "jp": "とけいを なおす",
        "meaning": "시계를 고치다"
      },
      {
        "jp": "まちがいを なおす",
        "meaning": "실수를 고치다"
      }
    ],
    "examples": [
      {
        "jp": "こわれた とけいを なおします。",
        "romaji": "kowareta tokei o naoshimasu.",
        "meaning": "고장 난 시계를 고칩니다."
      },
      {
        "jp": "ぶんしょうを なおしてください。",
        "romaji": "bunshou o naoshite kudasai.",
        "meaning": "문장을 고쳐 주세요."
      },
      {
        "jp": "パソコンを なおしてもらいました。",
        "romaji": "pasokon o naoshite moraimashita.",
        "meaning": "컴퓨터를 고쳐 받았습니다."
      }
    ]
  },
  {
    "id": "v_b141",
    "category": "verb",
    "jp": "ある",
    "kanji": "ある",
    "romaji": "aru",
    "meaning": "(사물이) 있다",
    "emoji": "📦",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(あります). 부정형은 ない(예외!).",
    "collocations": [
      {
        "jp": "じかんが ある",
        "meaning": "시간이 있다"
      },
      {
        "jp": "ほんが ある",
        "meaning": "책이 있다"
      }
    ],
    "examples": [
      {
        "jp": "つくえの うえに ほんが あります。",
        "romaji": "tsukue no ue ni hon ga arimasu.",
        "meaning": "책상 위에 책이 있습니다."
      },
      {
        "jp": "きょうは じかんが ありません。",
        "romaji": "kyou wa jikan ga arimasen.",
        "meaning": "오늘은 시간이 없습니다."
      },
      {
        "jp": "近くに こんびには ありますか。",
        "romaji": "chikaku ni konbini wa arimasu ka.",
        "meaning": "근처에 편의점이 있나요?"
      }
    ]
  },
  {
    "id": "v_b142",
    "category": "verb",
    "jp": "いる",
    "kanji": "いる",
    "romaji": "iru",
    "meaning": "(사람·동물이) 있다",
    "emoji": "👤",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(います). 사람·동물 존재에 사용.",
    "collocations": [
      {
        "jp": "ねこが いる",
        "meaning": "고양이가 있다"
      },
      {
        "jp": "いえに いる",
        "meaning": "집에 있다"
      }
    ],
    "examples": [
      {
        "jp": "うちに ねこが います。",
        "romaji": "uchi ni neko ga imasu.",
        "meaning": "집에 고양이가 있습니다."
      },
      {
        "jp": "いま いえに いますか。",
        "romaji": "ima ie ni imasu ka.",
        "meaning": "지금 집에 있나요?"
      },
      {
        "jp": "そこに ともだちが います。",
        "romaji": "soko ni tomodachi ga imasu.",
        "meaning": "저기에 친구가 있습니다."
      }
    ]
  },
  {
    "id": "v_b143",
    "category": "verb",
    "jp": "する",
    "kanji": "する",
    "romaji": "suru",
    "meaning": "하다",
    "emoji": "⚡",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 3,
    "kanjiNote": "3그룹 불규칙 동사(します·して·しない).",
    "collocations": [
      {
        "jp": "べんきょうする",
        "meaning": "공부하다"
      },
      {
        "jp": "うんどうする",
        "meaning": "운동하다"
      }
    ],
    "examples": [
      {
        "jp": "しゅうまつは なにを しますか。",
        "romaji": "shuumatsu wa nani o shimasu ka.",
        "meaning": "주말에는 무엇을 하나요?"
      },
      {
        "jp": "あした かいものを します。",
        "romaji": "ashita kaimono o shimasu.",
        "meaning": "내일 쇼핑을 합니다."
      },
      {
        "jp": "しずかに してください。",
        "romaji": "shizuka ni shite kudasai.",
        "meaning": "조용히 해 주세요."
      }
    ]
  },
  {
    "id": "v_b144",
    "category": "verb",
    "jp": "なる",
    "kanji": "なる",
    "romaji": "naru",
    "meaning": "되다",
    "emoji": "🔄",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(なります). 성질 변화 표현의 핵심.",
    "collocations": [
      {
        "jp": "げんきに なる",
        "meaning": "건강해지다"
      },
      {
        "jp": "さむく なる",
        "meaning": "추워지다"
      }
    ],
    "examples": [
      {
        "jp": "はるに なりました。",
        "romaji": "haru ni narimashita.",
        "meaning": "봄이 되었습니다."
      },
      {
        "jp": "さむく なりましたね。",
        "romaji": "samuku narimashita ne.",
        "meaning": "추워졌네요."
      },
      {
        "jp": "いしゃに なりたいです。",
        "romaji": "isha ni naritai desu.",
        "meaning": "의사가 되고 싶습니다."
      }
    ]
  },
  {
    "id": "v_b145",
    "category": "verb",
    "jp": "できる",
    "kanji": "できる",
    "romaji": "dekiru",
    "meaning": "할 수 있다 / 생기다",
    "emoji": "👌",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 2,
    "kanjiNote": "2그룹(できます). 가능 표현(~が できる).",
    "collocations": [
      {
        "jp": "にほんごが できる",
        "meaning": "일본어를 할 수 있다"
      },
      {
        "jp": "りょうりが できる",
        "meaning": "요리를 할 수 있다"
      }
    ],
    "examples": [
      {
        "jp": "りょうりが できます。",
        "romaji": "ryouri ga dekimasu.",
        "meaning": "요리를 할 수 있습니다."
      },
      {
        "jp": "カードは できますか。",
        "romaji": "kaado wa dekimasu ka.",
        "meaning": "카드 결제 되나요?"
      },
      {
        "jp": "もうすぐ できますよ。",
        "romaji": "mousugu dekimasu yo.",
        "meaning": "곧 다 됩니다."
      }
    ]
  },
  {
    "id": "v_b146",
    "category": "verb",
    "jp": "たつ",
    "kanji": "立つ",
    "romaji": "tatsu",
    "meaning": "서다",
    "emoji": "🧍",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(たちます). 立(설 립).",
    "collocations": [
      {
        "jp": "いすから たつ",
        "meaning": "의자에서 일어나다"
      },
      {
        "jp": "ここに たつ",
        "meaning": "여기에 서다"
      }
    ],
    "examples": [
      {
        "jp": "ここに たってください。",
        "romaji": "koko ni tatte kudasai.",
        "meaning": "여기에 서 주세요."
      },
      {
        "jp": "でんしゃの なかで たっています。",
        "romaji": "densha no naka de tatte imasu.",
        "meaning": "전철 안에서 서 있습니다."
      },
      {
        "jp": "みんな たちました。",
        "romaji": "minna tachimashita.",
        "meaning": "모두 일어섰습니다."
      }
    ]
  },
  {
    "id": "v_b147",
    "category": "verb",
    "jp": "すわる",
    "kanji": "座る",
    "romaji": "suwaru",
    "meaning": "앉다",
    "emoji": "🪑",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(すわります). 座(앉을 좌).",
    "collocations": [
      {
        "jp": "いすに すわる",
        "meaning": "의자에 앉다"
      },
      {
        "jp": "ここに すわる",
        "meaning": "여기에 앉다"
      }
    ],
    "examples": [
      {
        "jp": "ここに すわっても いいですか。",
        "romaji": "koko ni suwatte mo ii desu ka.",
        "meaning": "여기에 앉아도 될까요?"
      },
      {
        "jp": "どうぞ すわってください。",
        "romaji": "douzo suwatte kudasai.",
        "meaning": "어서 앉아 주세요."
      },
      {
        "jp": "まどの そばに すわりました。",
        "romaji": "mado no soba ni suwarimashita.",
        "meaning": "창가에 앉았습니다."
      }
    ]
  },
  {
    "id": "v_b148",
    "category": "verb",
    "jp": "ふる",
    "kanji": "降る",
    "romaji": "furu",
    "meaning": "(비·눈이) 내리다",
    "emoji": "🌧️",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(ふります). 降(내릴 강).",
    "collocations": [
      {
        "jp": "あめが ふる",
        "meaning": "비가 내리다"
      },
      {
        "jp": "ゆきが ふる",
        "meaning": "눈이 내리다"
      }
    ],
    "examples": [
      {
        "jp": "あめが ふっています。",
        "romaji": "ame ga futte imasu.",
        "meaning": "비가 내리고 있습니다."
      },
      {
        "jp": "あした ゆきが ふるそうです。",
        "romaji": "ashita yuki ga furu sou desu.",
        "meaning": "내일 눈이 내린다고 합니다."
      },
      {
        "jp": "きのうは あめが ふりました。",
        "romaji": "kinou wa ame ga furimashita.",
        "meaning": "어제는 비가 내렸습니다."
      }
    ]
  },
  {
    "id": "v_b149",
    "category": "verb",
    "jp": "かわる",
    "kanji": "変わる",
    "romaji": "kawaru",
    "meaning": "바뀌다 / 변하다",
    "emoji": "🔁",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 2,
    "group": 1,
    "kanjiNote": "1그룹(かわります). 変(변할 변).",
    "collocations": [
      {
        "jp": "てんきが かわる",
        "meaning": "날씨가 바뀌다"
      },
      {
        "jp": "よていが かわる",
        "meaning": "일정이 바뀌다"
      }
    ],
    "examples": [
      {
        "jp": "よていが かわりました。",
        "romaji": "yotei ga kawarimashita.",
        "meaning": "일정이 바뀌었습니다."
      },
      {
        "jp": "きせつが かわりますね。",
        "romaji": "kisetsu ga kawarimasu ne.",
        "meaning": "계절이 바뀌네요."
      },
      {
        "jp": "あたらしく かわりました。",
        "romaji": "atarashiku kawarimashita.",
        "meaning": "새롭게 바뀌었습니다."
      }
    ]
  },
  {
    "id": "v_b150",
    "category": "verb",
    "jp": "はじまる",
    "kanji": "始まる",
    "romaji": "hajimaru",
    "meaning": "시작되다(자동사)",
    "emoji": "🔔",
    "situation": [
      "존재·변화·기타"
    ],
    "level": 1,
    "group": 1,
    "kanjiNote": "1그룹(はじまります). 始(비로소 시). 타동사는 はじめる.",
    "collocations": [
      {
        "jp": "じゅぎょうが はじまる",
        "meaning": "수업이 시작되다"
      },
      {
        "jp": "えいがが はじまる",
        "meaning": "영화가 시작되다"
      }
    ],
    "examples": [
      {
        "jp": "9じに じゅぎょうが はじまります。",
        "romaji": "kuji ni jugyou ga hajimarimasu.",
        "meaning": "9시에 수업이 시작됩니다."
      },
      {
        "jp": "もうすぐ えいがが はじまります。",
        "romaji": "mousugu eiga ga hajimarimasu.",
        "meaning": "곧 영화가 시작됩니다."
      },
      {
        "jp": "なつやすみが はじまりました。",
        "romaji": "natsuyasumi ga hajimarimashita.",
        "meaning": "여름방학이 시작되었습니다."
      }
    ]
  }
];

  const existingSits = Array.isArray(global.VERB_SITUATIONS) ? global.VERB_SITUATIONS : [];
  global.VERB_SITUATIONS = Array.from(new Set([...existingSits, ...situations]));

  global.VERB_LEVELS = Array.isArray(global.VERB_LEVELS) && global.VERB_LEVELS.length > 0
    ? global.VERB_LEVELS
    : levels;

  const existingData = Array.isArray(global.VERB_DATA) ? global.VERB_DATA : [];
  const existingIds = new Set(existingData.map(item => item && item.id).filter(Boolean));
  global.VERB_DATA = [
    ...existingData,
    ...data.filter(item => !existingIds.has(item.id))
  ];
})(window);

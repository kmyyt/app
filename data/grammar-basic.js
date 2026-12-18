// 간단 문법 데이터 (총 20개)
// 입문자가 바로 문장을 조립하는 핵심 뼈대 표현
// 연동: js/grammar-data.js -> js/grammar.js
window.GRAMMAR_BASIC = [
  // ==================== 1. 명사 기본 문형 ====================
  {
    id: 'g_bs_desu',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '명사 + です (~입니다)',
    formula: '명사1 は 명사2 です',
    summary: '명사 뒤에 です를 붙여 정중한 서술문("~입니다")을 만듭니다. 자기소개나 사물 설명의 가장 기본이 되는 문형입니다.',
    compare: [
      { label: '정중형', desc: 'がくせいです (학생입니다)' },
      { label: '반말(보통형)', desc: 'がくせいだ (학생이다) — 친한 사이에 사용' }
    ],
    tip: '일본어 문장은 동사나 です가 항상 맨 뒤에 옵니다.',
    examples: [
      { jp: 'わたしは がくせいです。', romaji: 'watashi wa gakusei desu.', meaning: '저는 학생입니다.' },
      { jp: 'こちらは わたしの ともだちです。', romaji: 'kochira wa watashi no tomodachi desu.', meaning: '이쪽은 제 친구입니다.' },
      { jp: 'きょうは げつようびです。', romaji: 'kyou wa getsuyoubi desu.', meaning: '오늘은 월요일입니다.' }
    ]
  },
  {
    id: 'g_bs_ja_arimasen',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '명사 + ではありません (~이/가 아닙니다)',
    formula: '명사1 は 명사2 ではありません / じゃ ありません',
    summary: '명사 서술문의 부정형입니다. ではありません은 격식 있는 표현, じゃ ありません은 일상 회화에서 더 자주 쓰는 표현입니다.',
    compare: [
      { label: '격식 있는 말투', desc: '〜ではありません (글쓰기·공식 자리)' },
      { label: '회화 말투', desc: '〜じゃ ありません / 〜じゃないです (일상 대화)' }
    ],
    tip: '친근한 정중체로 말할 때는 "〜じゃないです"도 아주 많이 씁니다.',
    examples: [
      { jp: 'わたしは にほんじんでは ありません。', romaji: 'watashi wa nihonjin dewa arimasen.', meaning: '저는 일본인이 아닙니다.' },
      { jp: 'これは わたしの かばんじゃ ありません。', romaji: 'kore wa watashi no kaban ja arimasen.', meaning: '이것은 제 가방이 아닙니다.' },
      { jp: 'あしたは やすみじゃ ないです。', romaji: 'ashita wa yasumi ja nai desu.', meaning: '내일은 휴일이 아닙니다.' }
    ]
  },
  {
    id: 'g_bs_deshita',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'na_adj'],
    title: '명사 + でした (~이었습니다)',
    formula: '과거: 명사 + でした  |  과거부정: 명사 + ではありませんでした',
    summary: '명사나 な형용사의 과거("~이었다")와 과거부정("~이 아니었다")을 나타낼 때 씁니다.',
    compare: [
      { label: '현재 → 과거', desc: 'です → でした' },
      { label: '현재부정 → 과거부정', desc: 'ではありません → ではありませんでした' }
    ],
    tip: 'い형용사 과거형에는 でした를 쓰지 않고 "〜かったです"를 씁니다.',
    examples: [
      { jp: 'きのうは あめでした。', romaji: 'kinou wa ame deshita.', meaning: '어제는 비가 왔습니다(비였습니다).' },
      { jp: 'おとといは やすみでした。', romaji: 'ototoi wa yasumi deshita.', meaning: '그제는 휴일이었습니다.' },
      { jp: 'きのうは ひまでは ありませんでした。', romaji: 'kinou wa hima dewa arimasen deshita.', meaning: '어제는 한가하지 않았습니다.' }
    ]
  },
  {
    id: 'g_bs_desuka',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~ですか (~입니까? / ~인가요?)',
    formula: '문장 + か (끝을 살짝 올려 발음)',
    summary: '문장 끝에 か를 붙이기만 하면 의문문이 됩니다. 일본어 공식 문장에서는 보통 물음표(?) 대신 마침표(。)를 씁니다.',
    compare: [
      { label: '네/아니오 질문', desc: 'がくせいですか (학생인가요?)' },
      { label: '의문사 질문', desc: 'なんですか (무엇인가요?), だれですか (누구인가요?)' }
    ],
    tip: '반말 질문에서는 か를 빼고 문장 끝을 올리기만 합니다 (예: がくせい?).',
    examples: [
      { jp: 'おなまえは なんですか。', romaji: 'onamae wa nan desu ka.', meaning: '성함이 무엇인가요?' },
      { jp: 'これは にほんの おかしですか。', romaji: 'kore wa nihon no okashi desu ka.', meaning: '이것은 일본 과자인가요?' },
      { jp: 'あしたは やすみですか。', romaji: 'ashita wa yasumi desu ka.', meaning: '내일은 휴일인가요?' }
    ]
  },

  // ==================== 2. 지시어 시리즈 ====================
  {
    id: 'g_bs_kore_sore_are',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: 'これ / それ / あれ / どれ (이것/그것/저것/어느 것)',
    formula: 'これ / それ / あれ / どれ + は / が / を',
    summary: '사물을 가리키는 지시대명사입니다. 말하는 사람과 듣는 사람의 거리에 따라 골라 씁니다.',
    compare: [
      { label: 'これ (이것)', desc: '말하는 사람에게 가까운 것' },
      { label: 'それ (그것)', desc: '듣는 사람에게 가까운 것' },
      { label: 'あれ (저것)', desc: '둘 다에게서 먼 것 (どれ = 어느 것?)' }
    ],
    tip: '사람을 가리킬 때는 쓰지 않으며, 사물에만 사용합니다.',
    examples: [
      { jp: 'これは わたしの スマホです。', romaji: 'kore wa watashi no sumaho desu.', meaning: '이것은 제 스마트폰입니다.' },
      { jp: 'それは なんですか。', romaji: 'sore wa nan desu ka.', meaning: '그것은 무엇인가요?' },
      { jp: 'あなたの かばんは どれですか。', romaji: 'anata no kaban wa dore desu ka.', meaning: '당신의 가방은 어느 것인가요?' }
    ]
  },
  {
    id: 'g_bs_kono_sono_ano',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: 'この / その / あの / どの + 명사 (이/그/저/어느)',
    formula: 'この / その / あの / どの + 명사',
    summary: 'これ/それ/あれ와 달리 혼자 쓸 수 없고, 항상 뒤에 명사를 붙여 "이 책", "그 가게"처럼 꾸며 줍니다.',
    compare: [
      { label: 'これ vs この', desc: 'これは ほん(이것은 책) / この ほん(이 책)' },
      { label: '주의점', desc: 'この は~ 처럼 바로 뒤에 조사를 붙일 수 없음' }
    ],
    tip: '식당이나 가게에서 "この メニュー(이 메뉴)", "あの せき(저 자리)"처럼 자주 씁니다.',
    examples: [
      { jp: 'この コーヒーは おいしいです。', romaji: 'kono koohii wa oishii desu.', meaning: '이 커피는 맛있습니다.' },
      { jp: 'その ほんは だれの ですか。', romaji: 'sono hon wa dare no desu ka.', meaning: '그 책은 누구의 것인가요?' },
      { jp: 'あの ひとを しって いますか。', romaji: 'ano hito o shitte imasu ka.', meaning: '저 사람을 알고 있나요?' }
    ]
  },
  {
    id: 'g_bs_koko_soko_asoko',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: 'ここ / そこ / あそこ / どこ (여기/거기/저기/어디)',
    formula: '장소 + は + ここ / そこ / あそこ / どこ です',
    summary: '장소나 위치를 가리키는 지시어입니다. 길을 묻거나 화장실·역 위치를 물어볼 때 필수입니다.',
    compare: [
      { label: 'ここ / そこ / あそこ', desc: '여기(내 근처) / 거기(상대 근처) / 저기(먼 곳)' },
      { label: 'どこ', desc: '어디 (의문사)' }
    ],
    tip: '화장실·역·출구 위치를 물어볼 때 "〜は どこですか" 하나면 충분합니다.',
    examples: [
      { jp: 'トイレは どこですか。', romaji: 'toire wa doko desu ka.', meaning: '화장실은 어디인가요?' },
      { jp: 'ここは しずかな カフェです。', romaji: 'koko wa shizukana kafe desu.', meaning: '여기는 조용한 카페입니다.' },
      { jp: 'えきは あそこです。', romaji: 'eki wa asoko desu.', meaning: '역은 저기입니다.' }
    ]
  },
  {
    id: 'g_bs_kochira',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: 'こちら / そちら / あちら / どちら (이쪽/그쪽/저쪽/어느 쪽)',
    formula: 'こちら / そちら / あちら / どちら + です',
    summary: '방향이나 위치를 가리키는 말이지만, 여기(ここ)·이것(これ)보다 훨씬 정중한 표현입니다. 사람을 소개하거나 출신을 물을 때도 씁니다.',
    compare: [
      { label: '방향·장소', desc: 'でぐちは あちらです (출구는 저쪽입니다)' },
      { label: '정중한 질문', desc: 'ごしゅっしんは どちらですか (고향이 어디세요?)' }
    ],
    tip: '가게 직원이 "こちらへ どうぞ(이쪽으로 오세요)"라고 안내할 때 자주 듣습니다.',
    examples: [
      { jp: 'こちらへ どうぞ。', romaji: 'kochira e douzo.', meaning: '이쪽으로 오세요.' },
      { jp: 'レジは あちらに あります。', romaji: 'reji wa achira ni arimasu.', meaning: '계산대는 저쪽에 있습니다.' },
      { jp: 'おみやげは どちらに しますか。', romaji: 'omiyage wa dochira ni shimasu ka.', meaning: '선물은 어느 쪽으로 하시겠어요?' }
    ]
  },

  // ==================== 3. 존재·위치 표현 ====================
  {
    id: 'g_bs_arimasu',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'verb'],
    title: '~が あります (있다 — 사물·식물)',
    formula: '장소 に 사물 が あります  |  부정: ありません',
    summary: '움직이지 않는 사물, 건물, 식물, 시간, 약속 등이 "있다"고 말할 때 씁니다.',
    compare: [
      { label: '긍정 / 부정', desc: 'あります (있습니다) / ありません (없습니다)' },
      { label: '조사 포인트', desc: '장소 뒤에는 に, 있는 대상 뒤에는 が를 씀' }
    ],
    tip: '"じかんが あります(시간이 있습니다)", "おかねが ありません(돈이 없습니다)"처럼 추상 명사에도 씁니다.',
    examples: [
      { jp: 'えきの まえに コンビニが あります。', romaji: 'eki no mae ni konbini ga arimasu.', meaning: '역 앞에 편의점이 있습니다.' },
      { jp: 'かばんの なかに かぎが あります。', romaji: 'kaban no naka ni kagi ga arimasu.', meaning: '가방 안에 열쇠가 있습니다.' },
      { jp: 'きょうは やくそくが ありません。', romaji: 'kyou wa yakusoku ga arimasen.', meaning: '오늘은 약속이 없습니다.' }
    ]
  },
  {
    id: 'g_bs_imasu',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'verb'],
    title: '~が います (있다 — 사람·동물)',
    formula: '장소 に 사람/동물 が います  |  부정: いません',
    summary: '스스로 움직일 수 있는 사람이나 동물, 곤충 등이 "있다"고 말할 때 씁니다.',
    compare: [
      { label: 'あります vs います', desc: '사물·식물 → あります / 사람·동물 → います' },
      { label: '긍정 / 부정', desc: 'います (있습니다) / いません (없습니다)' }
    ],
    tip: '가족 수를 말할 때도 "あにが いちにん います(형이 한 명 있습니다)"처럼 います를 씁니다.',
    examples: [
      { jp: 'へやに ねこが います。', romaji: 'heya ni neko ga imasu.', meaning: '방에 고양이가 있습니다.' },
      { jp: 'きょうしつに せんせいが います。', romaji: 'kyoushitsu ni sensei ga imasu.', meaning: '교실에 선생님이 있습니다.' },
      { jp: 'いえに だれも いません。', romaji: 'ie ni daremo imasen.', meaning: '집에 아무도 없습니다.' }
    ]
  },
  {
    id: 'g_bs_position',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '위치 표현 (うえ / した / なか / となり / まえ / うしろ)',
    formula: '명사 の 위치명사 に あります / います',
    summary: '위(うえ), 아래(した), 안(なか), 옆(となり), 앞(まえ), 뒤(うしろ)를 명사 뒤에 の로 연결해 위치를 자세히 설명합니다.',
    compare: [
      { label: '위 / 아래 / 안', desc: 'うえ(위), した(아래), なか(안), そと(밖)' },
      { label: '앞 / 뒤 / 옆', desc: 'まえ(앞), うしろ(뒤), となり(바로 옆), ちかく(근처)' }
    ],
    tip: 'となり는 같은 종류가 바로 붙어 있는 옆(예: 편의점 옆 카페), ちかく는 근처를 뜻합니다.',
    examples: [
      { jp: 'つくえの うえに ほんが あります。', romaji: 'tsukue no ue ni hon ga arimasu.', meaning: '책상 위에 책이 있습니다.' },
      { jp: 'いすの したに ねこが います。', romaji: 'isu no shita ni neko ga imasu.', meaning: '의자 아래에 고양이가 있습니다.' },
      { jp: 'ホテルの となりに コンビニが あります。', romaji: 'hoteru no tonari ni konbini ga arimasu.', meaning: '호텔 옆에 편의점이 있습니다.' }
    ]
  },

  // ==================== 4. 형용사 기본 문형 ====================
  {
    id: 'g_bs_i_adj_polite',
    category: 'grammar',
    group: 'basic',
    related: ['i_adj'],
    title: 'い형용사 정중형 (~いです / ~くないです)',
    formula: '긍정: ~いです  |  부정: い → くないです  |  과거: い → かったです',
    summary: 'い로 끝나는 형용사의 기본 활용입니다. 긍정형은 뒤에 です만 붙이고, 부정형은 마지막 い를 く로 바꾼 뒤 ないです를 붙입니다.',
    compare: [
      { label: '현재 부정', desc: 'あつい → あつくないです (덥지 않습니다)' },
      { label: '예외 단어', desc: 'いい(좋다) → よくないです(좋지 않다) / よかったです(좋았다)' }
    ],
    tip: 'おいしくないです 대신 おいしく ありません도 쓸 수 있지만 회화에서는 ~くないです가 더 흔합니다.',
    examples: [
      { jp: 'この ラーメンは おいしいです。', romaji: 'kono raamen wa oishii desu.', meaning: '이 라멘은 맛있습니다.' },
      { jp: 'きょうは さむくないです。', romaji: 'kyou wa samukunai desu.', meaning: '오늘은 춥지 않습니다.' },
      { jp: 'きのうの えいがは おもしろかったです。', romaji: 'kinou no eiga wa omoshirokatta desu.', meaning: '어제 영화는 재미있었습니다.' }
    ]
  },
  {
    id: 'g_bs_na_adj_polite',
    category: 'grammar',
    group: 'basic',
    related: ['na_adj'],
    title: 'な형용사 정중형 (~です / ~ではありません)',
    formula: '긍정: ~です  |  부정: ~ではありません / ~じゃ ないです',
    summary: 'な형용사는 문장 끝에서 명사와 똑같이 변화합니다. です, ではありません, でした를 그대로 붙이면 됩니다.',
    compare: [
      { label: '예외 주의', desc: 'きれい(예쁘다), ゆうめい(유명하다)는 い로 끝나지만 な형용사!' },
      { label: '과거형', desc: 'しずかでした (조용했습니다)' }
    ],
    tip: '부정형을 きれいじゃないです처럼 말하면 자연스러운 일상 회화가 됩니다.',
    examples: [
      { jp: 'この まちは しずかです。', romaji: 'kono machi wa shizuka desu.', meaning: '이 동네는 조용합니다.' },
      { jp: 'かれは あまり ひまじゃ ないです。', romaji: 'kare wa amari hima ja nai desu.', meaning: '그는 별로 한가하지 않습니다.' },
      { jp: 'りょこうは とても きれいでした。', romaji: 'ryokou wa totemo kirei deshita.', meaning: '여행지는 매우 깨끗하고 예뻤습니다.' }
    ]
  },
  {
    id: 'g_bs_adj_noun',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'i_adj', 'na_adj'],
    title: '형용사로 명사 꾸미기 (~い + 명사 / ~な + 명사)',
    formula: 'い형용사 + 명사  |  な형용사 + な + 명사',
    summary: '형용사가 명사 앞에 와서 꾸며 줄 때, い형용사는 그대로 붙이고 な형용사는 반드시 가운데 な를 넣습니다.',
    compare: [
      { label: 'い형용사', desc: 'あかい りんご (빨간 사과), おおきい かばん (큰 가방)' },
      { label: 'な형용사', desc: 'しずかな まち (조용한 동네), きれいな へや (깨끗한 방)' }
    ],
    tip: 'な형용사라는 이름 자체가 명사를 꾸밀 때 な가 붙기 때문에 붙은 이름입니다.',
    examples: [
      { jp: 'つめたい みずを のみたいです。', romaji: 'tsumetai mizu o nomitai desu.', meaning: '차가운 물을 마시고 싶습니다.' },
      { jp: 'ここは ゆうめいな おみせです。', romaji: 'koko wa yuumeina omise desu.', meaning: '여기는 유명한 가게입니다.' },
      { jp: 'やさしい ひとに あいました。', romaji: 'yasashii hito ni aimashita.', meaning: '상냥한 사람을 만났습니다.' }
    ]
  },

  // ==================== 5. 실전 기초 표현 ====================
  {
    id: 'g_bs_kudasai',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '명사 + を ください (~주세요)',
    formula: '명사 + を ください',
    summary: '식당이나 가게에서 물건이나 음식을 주문할 때 가장 먼저 쓰는 필수 표현입니다.',
    compare: [
      { label: '수량 붙이기', desc: 'ビールを ひとつ ください (맥주 하나 주세요)' },
      { label: '보여 달라 할 때', desc: 'メニューを ください (메뉴판 주세요)' }
    ],
    tip: '앞에 "すみません(실례합니다)"을 붙이면 더 자연스럽습니다.',
    examples: [
      { jp: 'すみません、おみずを ください。', romaji: 'sumimasen, omizu o kudasai.', meaning: '실례합니다, 물 좀 주세요.' },
      { jp: 'これと それを ください。', romaji: 'kore to sore o kudasai.', meaning: '이것과 그것을 주세요.' },
      { jp: 'レシートを ください。', romaji: 'reshiito o kudasai.', meaning: '영수증 주세요.' }
    ]
  },
  {
    id: 'g_bs_onegaishimasu',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '명사 + を おねがいします (~부탁드립니다)',
    formula: '명사 + を おねがいします',
    summary: 'ください보다 한결 정중한 표현으로, 물건 주문뿐 아니라 계산·예약·도움을 부탁할 때 폭넓게 씁니다.',
    compare: [
      { label: '주문할 때', desc: 'コーヒーを おねがいします (커피 부탁드립니다)' },
      { label: '서비스 요청', desc: 'おかいけいを おねがいします (계산 부탁드립니다)' }
    ],
    tip: '조사 を를 생략하고 "おかいけい おねがいします"처럼 말해도 자연스럽습니다.',
    examples: [
      { jp: 'おかいけいを おねがいします。', romaji: 'okaikei o onegaishimasu.', meaning: '계산 부탁드립니다.' },
      { jp: 'なまビールを ふたつ おねがいします。', romaji: 'namabiiru o futatsu onegaishimasu.', meaning: '생맥주 두 잔 부탁드립니다.' },
      { jp: 'きんえんせきを おねがいします。', romaji: 'kinenseki o onegaishimasu.', meaning: '금연석으로 부탁드립니다.' }
    ]
  },
  {
    id: 'g_bs_nan_dare_doko_no',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: 'なんの / だれの / どこの (무슨 / 누구의 / 어느 나라·곳의)',
    formula: 'なんの / だれの / どこの + 명사',
    summary: '의문사에 の를 붙여 명사의 종류·소유자·출신/브랜드를 구체적으로 물어보는 표현입니다.',
    compare: [
      { label: 'なんの (무슨)', desc: 'なんの ほん (무슨 책 / 어떤 내용의 책)' },
      { label: 'だれの / どこの', desc: 'だれの かばん (누구 가방) / どこの くに (어느 나라)' }
    ],
    tip: '"何"는 뒤에 の, です 등이 오면 なに가 아니라 なん으로 읽습니다.',
    examples: [
      { jp: 'これは だれの かばんですか。', romaji: 'kore wa dare no kaban desu ka.', meaning: '이것은 누구의 가방인가요?' },
      { jp: 'それは なんの ほんですか。', romaji: 'sore wa nan no hon desu ka.', meaning: '그것은 무슨 책인가요?' },
      { jp: 'その コーヒーは どこの コーヒーですか。', romaji: 'sono koohii wa doko no koohii desu ka.', meaning: '그 커피는 어디(나라·가게) 커피인가요?' }
    ]
  },
  {
    id: 'g_bs_time_day',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '시간·요일 묻기 (なんじですか / なんようびですか)',
    formula: 'いま なんじですか  |  きょうは なんようびですか',
    summary: '현재 시각과 요일을 묻고 답하는 가장 기초적인 생활 문형입니다.',
    compare: [
      { label: '시간', desc: 'いま なんじですか (지금 몇 시인가요?) → さんじです (3시입니다)' },
      { label: '요일', desc: 'なんようびですか (무슨 요일인가요?) → きんようびです (금요일입니다)' }
    ],
    tip: '午前(ごぜん)은 오전, 午後(ごご)는 오후, 半(はん)은 30분을 뜻합니다.',
    examples: [
      { jp: 'すみません、いま なんじですか。', romaji: 'sumimasen, ima nanji desu ka.', meaning: '실례합니다, 지금 몇 시인가요?' },
      { jp: 'いま ごご さんじはんです。', romaji: 'ima gogo sanji han desu.', meaning: '지금 오후 3시 반입니다.' },
      { jp: 'きょうは なんようびですか。', romaji: 'kyou wa nanyoubi desu ka.', meaning: '오늘은 무슨 요일인가요?' }
    ]
  },
  {
    id: 'g_bs_ikura_nansai',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '가격·나이 묻기 (いくらですか / なんさいですか)',
    formula: '대상 は いくらですか  |  おいくつですか / なんさいですか',
    summary: '쇼핑할 때 가격을 묻는 いくらですか와 나이를 묻는 なんさいですか(정중: おいくつですか)입니다.',
    compare: [
      { label: '가격', desc: 'いくらですか (얼마인가요?) → せんえんです (1,000엔입니다)' },
      { label: '나이', desc: 'なんさいですか (몇 살인가요?) / おいくつですか (연세가 어떻게 되시나요?)' }
    ],
    tip: '어른이나 처음 보는 사람에게 나이를 물을 때는 おいくつですか가 더 예의 바릅니다.',
    examples: [
      { jp: 'これは いくらですか。', romaji: 'kore wa ikura desu ka.', meaning: '이것은 얼마인가요?' },
      { jp: 'ぜんぶで にせんえんです。', romaji: 'zenbu de nisenen desu.', meaning: '전부 해서 2,000엔입니다.' },
      { jp: 'おいくつですか。 — にじゅうごさいです。', romaji: 'oikutsu desu ka. — nijuugosai desu.', meaning: '몇 살이신가요? — 25살입니다.' }
    ]
  },
  {
    id: 'g_bs_sou_chigaimasu',
    category: 'grammar',
    group: 'basic',
    related: ['noun', 'verb'],
    title: '맞장구·확인 답하기 (そうです / ちがいます)',
    formula: 'はい、そうです  |  いいえ、ちがいます / そうじゃ ありません',
    summary: '상대의 질문이 맞으면 "そうです(맞습니다)", 틀리면 "ちがいます(아닙니다)"로 짧고 명확하게 답하는 표현입니다.',
    compare: [
      { label: '맞을 때', desc: 'はい、そうです (네, 그렇습니다)' },
      { label: '아닐 때', desc: 'いいえ、ちがいます (아니요, 다릅니다/아닙니다)' }
    ],
    tip: '질문 속 단어를 반복하지 않고 そうです / ちがいます만 써도 아주 자연스럽습니다.',
    examples: [
      { jp: 'かんこくじんですか。 — はい、そうです。', romaji: 'kankokujin desu ka. — hai, sou desu.', meaning: '한국인이신가요? — 네, 맞습니다.' },
      { jp: 'がくせいですか。 — いいえ、ちがいます。', romaji: 'gakusei desu ka. — iie, chigaimasu.', meaning: '학생이신가요? — 아니요, 아닙니다.' },
      { jp: 'あ、そうですか。わかりました。', romaji: 'a, sou desu ka. wakarimashita.', meaning: '아, 그렇군요. 알겠습니다.' }
    ]
  },
  // ==================== 6. 숫자 세기 · 조수사 · 날짜 · 시간 · 가족 ====================
  {
    id: 'g_bs_num_basic',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '기본 숫자 세기 (1~10, 100, 1,000, 10,000)',
    formula: 'いち(1) · に(2) · さん(3) · よん/し(4) · ご(5) · ろく(6) · なな/しち(7) · はち(8) · きゅう/く(9) · じゅう(10)',
    summary: '일본어 숫자의 기본(음독)입니다. 4·7·9는 두 가지 읽는 법이 있으며, 큰 숫자는 백(ひゃく)·천(せん)·만(まん) 단위로 조합합니다.',
    compare: [
      { label: '100 · 1,000 · 10,000', desc: 'ひゃく(100) / せん(1,000) / いちまん(10,000 — 1을 꼭 붙임)' },
      { label: '발음 변하는 숫자', desc: '300(さんびゃく), 600(ろっぴゃく), 800(はっぴゃく), 3,000(さんぜん), 8,000(はっせん)' }
    ],
    tip: '전화번호나 단순 카운팅을 할 때는 4(よん), 7(なな), 9(きゅう)를 쓰는 것이 가장 무난하고 혼동이 없습니다.',
    examples: [
      { jp: 'ぜんぶで さんぜんごひゃくえんです。', romaji: 'zenbu de sanzengohyakuen desu.', meaning: '전부 합쳐 3,500엔입니다.' },
      { jp: '一から 十まで かぞえて ください。', romaji: 'ichi kara juu made kazoete kudasai.', meaning: '1부터 10까지 세어 주세요.' },
      { jp: 'この かばんは いちまんえんです。', romaji: 'kono kaban wa ichimanen desu.', meaning: '이 가방은 10,000엔입니다.' }
    ]
  },
  {
    id: 'g_bs_counter_tsu',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '개수 세기 — 만능 조수사 ~つ (1~10개)',
    formula: 'ひとつ(1) · ふたつ(2) · みっつ(3) · よっつ(4) · いつつ(5) · むっつ(6) · ななつ(7) · やっつ(8) · ここのつ(9) · とお(10)',
    summary: '일본어 고유 숫자(훈독)로, 무엇이든 1개부터 10개까지 두루 셀 수 있는 만능 단위입니다. 식당에서 주문할 때 가장 많이 쓰입니다.',
    compare: [
      { label: '11개 이상', desc: '기본 숫자 + こ(個)로 바꿈 (예: 11個 = じゅういっこ)' },
      { label: '질문하기', desc: 'いくつ (몇 개? / 몇 살?)' }
    ],
    tip: '물건의 조수사가 떠오르지 않을 때는 10개 이하에서 ~つ를 쓰면 거의 다 통합니다.',
    examples: [
      { jp: 'コーヒーを ふたつ ください。', romaji: 'koohii o futatsu kudasai.', meaning: '커피 두 잔(개) 주세요.' },
      { jp: 'りんごを みっつ かいました。', romaji: 'ringo o mittsu kaimashita.', meaning: '사과를 세 개 샀습니다.' },
      { jp: 'おにぎりは いくつ たべますか。', romaji: 'onigiri wa ikutsu tabemasu ka.', meaning: '주먹밥은 몇 개 드시나요?' }
    ]
  },
  {
    id: 'g_bs_counters_common',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '자주 쓰는 조수사 (명 · 마리 · 장 · 권 · 병/자루 · 잔)',
    formula: '사람: ~にん  |  작은 동물: ~ひき  |  얇은 것: ~まい  |  책: ~さつ  |  긴 것: ~ほん  |  잔: ~はい',
    summary: '물건의 모양이나 종류에 따라 뒤에 붙는 단위(조수사)가 달라집니다. 일부 숫자(1, 3, 6, 8, 10)에서는 발음이 바뀌니 주의해야 합니다.',
    compare: [
      { label: '人(사람) / 枚(장)', desc: 'ひとり(1명), ふたり(2명), さんにん(3명), よにん(4명) / いちまい(1장), にまい(2장)' },
      { label: '本(긴 것) / 杯(잔)', desc: 'いっぽん(1), さんぼん(3), ろっぽん(6) / いっぱい(1잔), さんばい(3잔)' },
      { label: '匹(작은 동물) / 冊(책)', desc: 'いっぴき(1마리), さんびき(3마리) / いっさつ(1권), はっさつ(8권)' }
    ],
    tip: '조수사는 문장에서 조사(を, が) 뒤, 동사 앞에 놓는 것이 가장 자연스럽습니다 (예: ペンを さんぼん かいました).',
    examples: [
      { jp: 'かぞくは よにんです。', romaji: 'kazoku wa yonin desu.', meaning: '가족은 네 명입니다.' },
      { jp: 'ビールを いっぱい おねがいします。', romaji: 'biiru o ippai onegaishimasu.', meaning: '맥주 한 잔 부탁드립니다.' },
      { jp: 'しゃしんを ごまい とりました。', romaji: 'shashin o gomai torimashita.', meaning: '사진을 다섯 장 찍었습니다.' }
    ]
  },
  {
    id: 'g_bs_date_month',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '날짜 — 월(月) 말하기 (1월~12월)',
    formula: '숫자 + がつ(月)',
    summary: '몇 월인지를 말할 때는 숫자 뒤에 がつ를 붙입니다. 4월, 7월, 9월의 불규칙 발음만 꼭 기억하면 됩니다.',
    compare: [
      { label: '주의할 월', desc: '4월: しがつ (よんがつ X) / 7월: しちがつ (なながつ X) / 9월: くがつ (きゅうがつ X)' },
      { label: '질문하기', desc: 'なんがつですか (몇 월인가요?)' }
    ],
    tip: '기간(~개월)을 말할 때는 がつ가 아니라 かげつ(か月)를 씁니다 (예: さんかげつ = 3개월).',
    examples: [
      { jp: 'たんじょうびは しがつです。', romaji: 'tanjoubi wa shigatsu desu.', meaning: '생일은 4월입니다.' },
      { jp: 'しちがつに にほんへ いきます。', romaji: 'shichigatsu ni nihon e ikimasu.', meaning: '7월에 일본에 갑니다.' },
      { jp: 'いま なんがつですか。', romaji: 'ima nangatsu desu ka.', meaning: '지금 몇 월인가요?' }
    ]
  },
  {
    id: 'g_bs_date_day',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '날짜 — 일(日) 말하기 (1일~10일, 14·20·24일)',
    formula: '1일(ついたち) ~ 10일(とおか)  |  나머지: 숫자 + にち(日)',
    summary: '1일부터 10일까지는 고유어(훈독)로 특별하게 읽고, 11일부터는 대부분 숫자+にち로 읽되 14·20·24일만 예외로 읽습니다.',
    compare: [
      { label: '1~5일', desc: 'ついたち(1), ふつか(2), みっか(3), よっか(4), いつか(5)' },
      { label: '6~10일', desc: 'むいか(6), なのか(7), ようか(8), ここのか(9), とおか(10)' },
      { label: '추가 예외', desc: '14일(じゅうよっか), 20일(はつか), 24일(にじゅうよっか)' }
    ],
    tip: '날짜(~일)와 기간(~일간)을 세는 발음이 거의 같으며, 기간은 뒤에 かん(間)을 붙이면 됩니다 (예: ふつかかん = 이틀간).',
    examples: [
      { jp: 'きょうは じゅうがつ ついたちです。', romaji: 'kyou wa juugatsu tsuitachi desu.', meaning: '오늘은 10월 1일입니다.' },
      { jp: 'はつかに ともだちに あいます。', romaji: 'hatsuka ni tomodachi ni aimasu.', meaning: '20일에 친구를 만납니다.' },
      { jp: 'りょこうは みっかかんです。', romaji: 'ryokou wa mikkakan desu.', meaning: '여행은 3일간(사흘간)입니다.' }
    ]
  },
  {
    id: 'g_bs_date_weekday',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '요일(曜日) 말하기 (월~일)',
    formula: '月(げつ) · 火(か) · 水(すい) · 木(もく) · 金(きん) · 土(ど) · 日(にち) + ようび',
    summary: '한국어와 한자 순서(월·화·수·목·금·토·일)가 같아 익히기 쉽습니다. 특정 요일에 할 일은 뒤에 に를 붙입니다.',
    compare: [
      { label: '평일', desc: 'げつようび(월), かようび(화), すいようび(수), もくようび(목), きんようび(금)' },
      { label: '주말', desc: 'どようび(토), にちようび(일)' }
    ],
    tip: '요일 뒤에는 시간 조사 に를 붙일 수도 있고 생략해도 자연스럽습니다.',
    examples: [
      { jp: 'げつようびに かいぎが あります。', romaji: 'getsuyoubi ni kaigi ga arimasu.', meaning: '월요일에 회의가 있습니다.' },
      { jp: 'どようびと にちようびは やすみです。', romaji: 'doyoubi to nichiyoubi wa yasumi desu.', meaning: '토요일과 일요일은 휴일입니다.' },
      { jp: 'あしたは きんようびですね。', romaji: 'ashita wa kinyoubi desu ne.', meaning: '내일은 금요일이죠.' }
    ]
  },
  {
    id: 'g_bs_time_hour',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '시간 — 시(時) 말하기 (1시~12시)',
    formula: '숫자 + じ(時)  |  30분: はん(半)',
    summary: '시각을 말할 때 숫자 뒤에 じ를 붙입니다. 4시, 7시, 9시는 불규칙 발음으로 읽으므로 따로 외워 두어야 합니다.',
    compare: [
      { label: '주의할 시간', desc: '4시: よじ (よんじ X) / 7시: しちじ / 9시: くじ (きゅうじ X)' },
      { label: '오전 · 오후 · 반', desc: 'ごぜん(오전), ごご(오후), 〜じはん(〜시 반)' }
    ],
    tip: '시간의 길이(~시간)를 말할 때는 じ 뒤에 かん(間)을 붙입니다 (예: よじかん = 4시간).',
    examples: [
      { jp: 'まいあさ しちじに おきます。', romaji: 'maiasa shichiji ni okimasu.', meaning: '매일 아침 7시에 일어납니다.' },
      { jp: 'ひるやすみは じゅうにじはんからです。', romaji: 'hiruyasumi wa juuniji han kara desu.', meaning: '점심시간은 12시 반부터입니다.' },
      { jp: 'いま ごご よじです。', romaji: 'ima gogo yoji desu.', meaning: '지금 오후 4시입니다.' }
    ]
  },
  {
    id: 'g_bs_time_minute',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '시간 — 분(分) 말하기 (ふん / ぷん 구분)',
    formula: 'ふん: 2·5·7·9  |  ぷん: 1·3·4·6·8·10',
    summary: '앞의 숫자에 따라 ふん(훈)과 ぷん(뿐)으로 나뉩니다. 특히 1·6·8·10분은 앞이 촉음(っ)으로 바뀝니다.',
    compare: [
      { label: 'ふん (2·5·7·9)', desc: 'にふん(2분), ごふん(5분), ななふん(7분), きゅうふん(9분)' },
      { label: 'ぷん (1·3·4·6·8·10)', desc: 'いっぷん(1분), さんぷん(3분), よんぷん(4분), ろっぷん(6분), はっぷん(8분), じゅっぷん(10분)' }
    ],
    tip: '15분(じゅうごふん), 30분(さんじゅっぷん 또는 はん), 45분(よんじゅうごふん)부터 먼저 익혀 두면 실전에서 편합니다.',
    examples: [
      { jp: 'でんしゃは あと ごふんで きます。', romaji: 'densha wa ato gofun de kimasu.', meaning: '전철은 5분 뒤에 옵니다.' },
      { jp: 'えきまで あるいて じゅっぷん かかります。', romaji: 'eki made aruite juppun kakarimasu.', meaning: '역까지 걸어서 10분 걸립니다.' },
      { jp: 'さんぷんだけ まって ください。', romaji: 'sanpun dake matte kudasai.', meaning: '3분만 기다려 주세요.' }
    ]
  },
  {
    id: 'g_bs_family',
    category: 'grammar',
    group: 'basic',
    related: ['noun'],
    title: '가족 호칭 (내 가족 낮춤말 vs 남의 가족 높임말)',
    formula: '내 가족(겸양): ちち · はは · あに · あね · おとうと · いもうと  |  남의 가족(존경): おとうさん · おかあさん · おにいさん · おねえさん',
    summary: '일본어에서는 다른 사람에게 자기 가족을 소개할 때 낮춤말(ちち, はは 등)을 쓰고, 상대방 가족을 부르거나 직접 부를 때는 높임말(おとうさん, おかあさん 등)을 씁니다.',
    compare: [
      { label: '부모님 · 조부모님', desc: 'ちち / おとうさん(아버지), はは / おかあさん(어머니), そふ / おじいさん(할아버지), そぼ / おばあさん(할머니)' },
      { label: '형제자매', desc: 'あに / おにいさん(형·오빠), あね / おねえさん(누나·언니), おとうと / おとうとさん(남동생), いもうと / いもうとさん(여동생)' }
    ],
    tip: '집에서 직접 부모님이나 형·누나를 부를 때는 "おとうさん", "おかあさん", "おにいちゃん"처럼 높임말·애칭을 씁니다.',
    examples: [
      { jp: 'わたしの ちちは かいしゃいんです。', romaji: 'watashi no chichi wa kaishain desu.', meaning: '제 아버지는 회사원입니다.' },
      { jp: 'たなかさんの おかあさんは やさしいですね。', romaji: 'tanakasan no okaasan wa yasashii desu ne.', meaning: '다나카 씨 어머니는 상냥하시네요.' },
      { jp: 'あねが ひとり、おとうとが ひとり います。', romaji: 'ane ga hitori, otouto ga hitori imasu.', meaning: '누나(언니)가 한 명, 남동생이 한 명 있습니다.' }
    ]
  }
];


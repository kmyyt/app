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
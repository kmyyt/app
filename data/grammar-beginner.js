// 초급 문법 데이터 (총 22개)
// JLPT N5~N4 핵심 동사 활용 · 요청/허가/금지 · 희망/경험 · 연결 표현
// 연동: js/grammar-data.js -> js/grammar.js
window.GRAMMAR_BEGINNER = [
  // ==================== 1. 동사 기본 활용 ====================
  {
    id: 'g_bg_masu',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '동사 ます형 (정중형 현재·미래 / 부정 / 과거)',
    formula: '긍정: ~ます  |  부정: ~ません  |  과거: ~ました  |  과거부정: ~ませんでした',
    summary: '동사를 정중하게 말할 때 쓰는 가장 기본적인 형태입니다. 일본어는 현재와 미래를 같은 ~ます형으로 나타냅니다.',
    compare: [
      { label: '1그룹 (う단→い단+ます)', desc: 'いく → いきます / のむ → のみます' },
      { label: '2그룹 (る 탈락+ます)', desc: 'たべる → たべます / みる → みます' },
      { label: '3그룹 (불규칙)', desc: 'する → します / くる → きます' }
    ],
    tip: '오늘·내일·매일 같은 시간 부사를 함께 쓰면 현재 습관인지 미래 예정인지 분명해집니다.',
    examples: [
      { jp: 'まいにち にほんごを べんきょうします。', romaji: 'mainichi nihongo o benkyou shimasu.', meaning: '매일 일본어를 공부합니다.' },
      { jp: 'きのうは あめが ふりました。', romaji: 'kinou wa ame ga furimashita.', meaning: '어제는 비가 왔습니다.' },
      { jp: 'おさけは のみません。', romaji: 'osake wa nomimasen.', meaning: '술은 마시지 않습니다.' }
    ]
  },
  {
    id: 'g_bg_te_form',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '동사 て형 만들기 & 문장 연결 (~하고)',
    formula: '동사1 て형 + 동사2 (동작 순서 나열)',
    summary: 'て형은 "~해 주세요", "~하고 있어요", "~해도 돼요" 등 초급 문법 대부분에 쓰이는 가장 중요한 활용형입니다.',
    compare: [
      { label: '1그룹 규칙', desc: 'う·つ·る→って / む·ぶ·ぬ→んで / く→いて(いく→いって) / ぐ→いで / す→して' },
      { label: '2·3그룹 규칙', desc: '2그룹: る→て / 3그룹: する→して, くる→きて' }
    ],
    tip: '노래 리듬처럼 "우·츠·루→ッテ, 무·부·누→ンデ"로 입에 붙여 두면 훨씬 빨리 외워집니다.',
    examples: [
      { jp: 'あさ おきて、シャワーを あびます。', romaji: 'asa okite, shawaa o abimasu.', meaning: '아침에 일어나서 샤워를 합니다.' },
      { jp: 'えきで でんしゃを おりて、あるきます。', romaji: 'eki de densha o orite, arukimasu.', meaning: '역에서 전철을 내려서 걷습니다.' },
      { jp: 'てを あらって ごはんを たべます。', romaji: 'te o aratte gohan o tabemasu.', meaning: '손을 씻고 밥을 먹습니다.' }
    ]
  },
  {
    id: 'g_bg_nai_form',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '동사 ない형 (반말 부정형 만들기)',
    formula: '1그룹: う단→あ단+ない  |  2그룹: る→ない  |  3그룹: しない / こない',
    summary: '동사의 보통형(반말) 부정입니다. "~하지 말아 주세요", "~하지 않으면 안 된다" 같은 문형의 재료로 쓰입니다.',
    compare: [
      { label: '주의할 1그룹', desc: 'う로 끝나는 동사는 あ가 아니라 わ로 바뀜 (かう → かわない)' },
      { label: '예외 동사', desc: 'ある(있다)의 부정형은 あらない가 아니라 ない(없다)' }
    ],
    tip: 'ない형은 문장 끝에서 い형용사와 똑같이 변화합니다 (예: たべなかった = 먹지 않았다).',
    examples: [
      { jp: 'きょうは がっこうに いかない。', romaji: 'kyou wa gakkou ni ikanai.', meaning: '오늘은 학교에 안 가.' },
      { jp: 'あしたは ざんぎょう しないです。', romaji: 'ashita wa zangyou shinai desu.', meaning: '내일은 야근하지 않을 거예요.' },
      { jp: 'まだ ばんごはんを たべて いない。', romaji: 'mada bangohan o tabete inai.', meaning: '아직 저녁밥을 안 먹었어.' }
    ]
  },
  {
    id: 'g_bg_ta_form',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '동사 た형 (반말 과거형 만들기)',
    formula: 'て형의 て → た / で → だ',
    summary: 'て형만 만들 줄 알면 맨 끝의 て를 た로, で를 だ로 바꾸기만 하면 그대로 과거 보통형(た형)이 됩니다.',
    compare: [
      { label: '변환 예시', desc: 'たべて → たべた / のんで → のんだ / いって → いった' },
      { label: '주요 쓰임', desc: '반말 과거, ~たことがある(~한 적 있다), ~たあとで(~한 후에)' }
    ],
    tip: 'て형 규칙을 따로 두 번 외울 필요 없이 "て→た, で→だ"만 기억하면 됩니다.',
    examples: [
      { jp: 'きのう えいがを みた。', romaji: 'kinou eiga o mita.', meaning: '어제 영화를 봤어.' },
      { jp: 'もう ひるごはんを たべたよ。', romaji: 'mou hirugohan o tabeta yo.', meaning: '벌써 점심 먹었어.' },
      { jp: 'ともだちに てがみを かいた。', romaji: 'tomodachi ni tegami o kaita.', meaning: '친구에게 편지를 썼어.' }
    ]
  },

  // ==================== 2. 요청 · 허가 · 금지 · 의무 ====================
  {
    id: 'g_bg_te_kudasai',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~て ください (~해 주세요)',
    formula: '동사 て형 + ください',
    summary: '상대방에게 정중하게 부탁하거나 지시·안내를 할 때 쓰는 가장 대표적인 요청 표현입니다.',
    compare: [
      { label: '정중한 부탁', desc: 'ここに かいて ください (여기에 써 주세요)' },
      { label: '더 부드럽게', desc: '〜て いただけませんか (~해 주시겠어요?)' }
    ],
    tip: '가게나 길에서 ちょっと まって ください(잠시 기다려 주세요)처럼 바로 쓸 수 있습니다.',
    examples: [
      { jp: 'もう いちど いって ください。', romaji: 'mou ichido itte kudasai.', meaning: '한 번 더 말해 주세요.' },
      { jp: 'ゆっくり はなして ください。', romaji: 'yukkuri hanashite kudasai.', meaning: '천천히 말해 주세요.' },
      { jp: 'ここに なまえを かいて ください。', romaji: 'koko ni namae o kaite kudasai.', meaning: '여기에 이름을 써 주세요.' }
    ]
  },
  {
    id: 'g_bg_naide_kudasai',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~ないで ください (~하지 말아 주세요)',
    formula: '동사 ない형 + で ください',
    summary: '상대에게 어떤 행동을 하지 말아 달라고 부드럽게 부탁할 때 씁니다.',
    compare: [
      { label: '만들기', desc: 'わすれる → わすれないで ください (잊지 말아 주세요)' },
      { label: '강한 금지와 비교', desc: '〜てはいけません(하면 안 됩니다)보다 부드러운 부탁' }
    ],
    tip: '걱정해서 말할 때 "むり しないで ください(무리하지 마세요)"로 자주 씁니다.',
    examples: [
      { jp: 'ここで しゃしんを とらないで ください。', romaji: 'koko de shashin o toranaide kudasai.', meaning: '여기서 사진을 찍지 말아 주세요.' },
      { jp: 'しんぱい しないで ください。', romaji: 'shinpai shinaide kudasai.', meaning: '걱정하지 마세요.' },
      { jp: 'わすれないで ください。', romaji: 'wasurenaide kudasai.', meaning: '잊지 말아 주세요.' }
    ]
  },
  {
    id: 'g_bg_temo_ii',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~ても いいですか (~해도 될까요?)',
    formula: '동사 て형 + も いい(です / ですか)',
    summary: '상대방에게 허락을 구할 때(~해도 될까요?)나 허가할 때(~해도 됩니다) 씁니다.',
    compare: [
      { label: '허락 구하기', desc: 'すわっても いいですか (앉아도 될까요?)' },
      { label: '대답하기', desc: 'はい、いいですよ (네, 괜찮아요) / すみません、ちょっと… (죄송하지만 좀…)' }
    ],
    tip: '회화에서는 조사를 빼고 "〜て いい?"처럼 더 가볍게도 자주 말합니다.',
    examples: [
      { jp: 'ここに すわっても いいですか。', romaji: 'koko ni suwatte mo ii desu ka.', meaning: '여기에 앉아도 될까요?' },
      { jp: 'しゃしんを とっても いいですか。', romaji: 'shashin o totte mo ii desu ka.', meaning: '사진을 찍어도 될까요?' },
      { jp: 'カードで はらっても いいです。', romaji: 'kaado de haratte mo ii desu.', meaning: '카드로 결제해도 됩니다.' }
    ]
  },
  {
    id: 'g_bg_tewa_ikemasen',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~ては いけません (~하면 안 됩니다)',
    formula: '동사 て형 + は いけません (회화: ~ちゃ だめ / ~じゃ だめ)',
    summary: '규칙이나 안전상 금지된 행동을 말할 때 씁니다. 일상 대화에서는 주로 ~ちゃ だめ를 씁니다.',
    compare: [
      { label: '정중한 금지', desc: 'はいっては いけません (들어가면 안 됩니다)' },
      { label: '반말·회화 축약', desc: 'ては → ちゃ / では → じゃ (예: のんじゃ だめ = 마시면 안 돼)' }
    ],
    tip: '질문에 대한 거절을 부드럽게 할 때는 직접 이 표현을 쓰기보다 "ちょっと…"로 돌려서 말합니다.',
    examples: [
      { jp: 'ここに ごみを すてては いけません。', romaji: 'koko ni gomi o sutete wa ikemasen.', meaning: '여기에 쓰레기를 버리면 안 됩니다.' },
      { jp: 'うんてん しながら スマホを みては いけません。', romaji: 'unten shinagara sumaho o mite wa ikemasen.', meaning: '운전하면서 스마트폰을 보면 안 됩니다.' },
      { jp: 'ここで たばこを すっては いけません。', romaji: 'koko de tabako o sutte wa ikemasen.', meaning: '여기서 담배를 피우면 안 됩니다.' }
    ]
  },
  {
    id: 'g_bg_nakereba',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~なければ なりません (~해야 합니다)',
    formula: '동사 ない형(い 탈락) + ければ なりません',
    summary: '꼭 해야 하는 의무나 필요성을 나타냅니다. 일상 회화에서는 ~ないと를 훨씬 짧고 자연스럽게 씁니다.',
    compare: [
      { label: '격식 표현', desc: 'いかないと → いかなければ なりません (가야 합니다)' },
      { label: '일상 회화 축약', desc: '〜ないと / 〜なくちゃ (예: いかなくちゃ = 가야 해)' }
    ],
    tip: '같은 뜻으로 ~なければ いけません도 아주 자주 쓰입니다.',
    examples: [
      { jp: 'あしたは はやく おきなければ なりません。', romaji: 'ashita wa hayaku okinakereba narimasen.', meaning: '내일은 일찍 일어나야 합니다.' },
      { jp: 'くすりを のまなければ いけません。', romaji: 'kusuri o nomanakereba ikemasen.', meaning: '약을 먹어야 합니다.' },
      { jp: 'もう かえらないと。', romaji: 'mou kaeranai to.', meaning: '이제 돌아가야 해.' }
    ]
  },

  // ==================== 3. 진행 · 희망 · 권유 · 경험 ====================
  {
    id: 'g_bg_te_imasu',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~て います (~하고 있습니다 / ~해 있습니다)',
    formula: '동사 て형 + います (회화: ~てる)',
    summary: '지금 진행 중인 동작("~하는 중")과 변화된 후 유지되는 상태("~해 있다", 거주·결혼·직업 등)를 모두 나타냅니다.',
    compare: [
      { label: '진행 동작', desc: 'あめが ふって います (비가 내리고 있습니다)' },
      { label: '현재 상태', desc: 'とうきょうに すんで います (도쿄에 살고 있습니다), けっこんして います (결혼했습니다)' }
    ],
    tip: '회화에서는 い가 빠져 "たべてる(먹고 있어)", "しってる(알고 있어)"처럼 발음합니다.',
    examples: [
      { jp: 'いま ごはんを たべて います。', romaji: 'ima gohan o tabete imasu.', meaning: '지금 밥을 먹고 있습니다.' },
      { jp: 'ソウルに すんで います。', romaji: 'souru ni sunde imasu.', meaning: '서울에 살고 있습니다.' },
      { jp: 'その ひとを しって いますか。', romaji: 'sono hito o shitte imasu ka.', meaning: '그 사람을 알고 있나요?' }
    ]
  },
  {
    id: 'g_bg_tai',
    category: 'grammar',
    group: 'beginner',
    related: ['verb', 'i_adj'],
    title: '~たいです (~하고 싶습니다)',
    formula: '동사 ます형(어간) + たいです',
    summary: '말하는 사람 본인의 희망·바람을 나타냅니다. たい가 붙으면 い형용사와 똑같이 활용합니다.',
    compare: [
      { label: '활용', desc: 'たべたい(먹고 싶다) / たべたくない(먹고 싶지 않다) / たべたかった(먹고 싶었다)' },
      { label: '조사', desc: '을/를 자리에 を와 が를 모두 쓸 수 있음 (みずを/が のみたい)' }
    ],
    tip: '다른 사람(제3자)의 희망을 말할 때는 ~たい 대신 ~たがって います를 씁니다.',
    examples: [
      { jp: 'にほんへ いきたいです。', romaji: 'nihon e ikitai desu.', meaning: '일본에 가고 싶습니다.' },
      { jp: 'おいしい ラーメンが たべたいです。', romaji: 'oishii raamen ga tabetai desu.', meaning: '맛있는 라멘을 먹고 싶습니다.' },
      { jp: 'きょうは でかけたくないです。', romaji: 'kyou wa dekaketakunai desu.', meaning: '오늘은 외출하고 싶지 않습니다.' }
    ]
  },
  {
    id: 'g_bg_mashou_masenka',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~ましょう / ~ませんか (~합시다 / ~하지 않을래요?)',
    formula: '동사 ます형(어간) + ましょう  |  ~ませんか',
    summary: '상대에게 함께 하자고 권유할 때 씁니다. ~ましょう는 적극적인 제안, ~ませんか는 상대 의사를 먼저 묻는 정중한 권유입니다.',
    compare: [
      { label: '~ましょう (합시다)', desc: 'いっしょに たべましょう (같이 먹읍시다)' },
      { label: '~ませんか (안 할래요?)', desc: 'えいがを みませんか (영화 보지 않을래요?)' }
    ],
    tip: '~ましょうか로 물으면 "제가 ~해 드릴까요?"라는 친절한 제안이 됩니다 (예: てつだいましょうか).',
    examples: [
      { jp: 'いっしょに ひるごはんを たべませんか。', romaji: 'issho ni hirugohan o tabemasen ka.', meaning: '같이 점심 먹지 않을래요?' },
      { jp: 'はい、たべましょう。', romaji: 'hai, tabemashou.', meaning: '네, 먹읍시다.' },
      { jp: 'にもつを もちましょうか。', romaji: 'nimotsu o mochimashou ka.', meaning: '짐을 들어 드릴까요?' }
    ]
  },
  {
    id: 'g_bg_ta_koto',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~た ことが あります (~한 적이 있습니다)',
    formula: '동사 た형 + ことが あります / ありません',
    summary: '과거의 경험을 말할 때 씁니다. "일본에 가 본 적이 있다", "낫토를 먹어 본 적이 없다"처럼 표현합니다.',
    compare: [
      { label: '긍정', desc: 'いった ことが あります (간 적이 있습니다)' },
      { label: '부정', desc: 'たべた ことが ありません (먹은 적이 없습니다)' }
    ],
    tip: '보통 "いちど(한 번)", "なんかいも(여러 번)" 같은 횟수 부사와 잘 어울립니다.',
    examples: [
      { jp: 'にほんへ いった ことが あります。', romaji: 'nihon e itta koto ga arimasu.', meaning: '일본에 간 적이 있습니다.' },
      { jp: 'なっとうを たべた ことが ありません。', romaji: 'nattou o tabeta koto ga arimasen.', meaning: '낫토를 먹어 본 적이 없습니다.' },
      { jp: 'すしを つくった ことが ありますか。', romaji: 'sushi o tsukutta koto ga arimasu ka.', meaning: '초밥을 만들어 본 적이 있나요?' }
    ]
  },
  {
    id: 'g_bg_tari',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~たり ~たり します (~하거나 ~하거나 합니다)',
    formula: '동사 た형 + り、동사 た형 + り します',
    summary: '주말이나 일상에서 하는 여러 행동 중 대표적인 몇 가지를 예시로 들 때 씁니다. 문장 끝은 항상 します로 마무리합니다.',
    compare: [
      { label: '만들기', desc: 'たべる → たべたり / のむ → のんだり / いく → いったり' },
      { label: '시제 변화', desc: '과거는 맨 뒤의 します만 しました로 바꿈' }
    ],
    tip: '동사가 한 개만 있어도 "ねたり して います"처럼 자연스럽게 쓸 수 있습니다.',
    examples: [
      { jp: 'しゅうまつは えいがを みたり、かいものを したり します。', romaji: 'shuumatsu wa eiga o mitari, kaimono o shitari shimasu.', meaning: '주말에는 영화를 보거나 쇼핑을 하거나 합니다.' },
      { jp: 'きのうは そうじを したり、ねたり しました。', romaji: 'kinou wa souji o shitari, netari shimashita.', meaning: '어제는 청소를 하거나 잠을 잤습니다.' },
      { jp: 'なつやすみは うみへ いったり したいです。', romaji: 'natsuyasumi wa umi e ittari shitai desu.', meaning: '여름방학에는 바다에 가거나 하고 싶습니다.' }
    ]
  },

  // ==================== 4. 순서 · 가능 · 변화 · 생각 ====================
  {
    id: 'g_bg_te_kara',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~て から (~하고 나서)',
    formula: '동사 て형 + から、문장2',
    summary: '앞의 행동을 완전히 끝낸 다음에 이어서 뒤의 행동을 한다는 순서를 강조합니다.',
    compare: [
      { label: '단순 て 연결', desc: '시간 흐름을 가볍게 나열' },
      { label: 'て から', desc: '앞 동작의 완료 후 다음 동작이라는 점을 강조' }
    ],
    tip: '시제는 항상 맨 마지막 동사에만 맞춥니다.',
    examples: [
      { jp: 'てを あらって から、たべます。', romaji: 'te o aratte kara, tabemasu.', meaning: '손을 씻고 나서 먹습니다.' },
      { jp: 'しごとが おわって から、のみに いきましょう。', romaji: 'shigoto ga owatte kara, nomi ni ikimashou.', meaning: '일이 끝나고 나서 한잔하러 갑시다.' },
      { jp: 'くすりを のんで から、ねました。', romaji: 'kusuri o nonde kara, nemashita.', meaning: '약을 먹고 나서 잤습니다.' }
    ]
  },
  {
    id: 'g_bg_mae_ato',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'verb'],
    title: '~まえに / ~あとで (~하기 전에 / ~한 후에)',
    formula: '동사 사전형 + まえに  |  동사 た형 + あとで',
    summary: '어떤 일의 전(まえに)과 후(あとで)를 나타냅니다. まえに 앞에는 사전형, あとで 앞에는 た형을 쓰는 점만 구분하면 됩니다.',
    compare: [
      { label: '명사와 연결', desc: 'しょくじの まえに (식사 전에) / しごとの あとで (일 후에)' },
      { label: '시제 주의', desc: 'まえに 앞은 항상 사전형(과거 사건을 말해도 사전형!)' }
    ],
    tip: 'ねる まえに(자기 전에)는 가장 자주 쓰이는 생활 표현입니다.',
    examples: [
      { jp: 'ねる まえに、はを みがきます。', romaji: 'neru mae ni, ha o migakimasu.', meaning: '자기 전에 양치를 합니다.' },
      { jp: 'えいがを みた あとで、ごはんを たべました。', romaji: 'eiga o mita ato de, gohan o tabemashita.', meaning: '영화를 본 후에 밥을 먹었습니다.' },
      { jp: 'にほんへ いく まえに、にほんごを べんきょうします。', romaji: 'nihon e iku mae ni, nihongo o benkyou shimasu.', meaning: '일본에 가기 전에 일본어를 공부합니다.' }
    ]
  },
  {
    id: 'g_bg_koto_ga_dekimasu',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'verb'],
    title: '~ことが できます (~할 수 있습니다)',
    formula: '동사 사전형 + ことが できます  |  명사 + が できます',
    summary: '어떤 능력이나 조건상 가능성이 있음("~할 수 있다")을 나타냅니다.',
    compare: [
      { label: '동사 연결', desc: 'およぐ ことが できます (수영할 수 있습니다)' },
      { label: '명사 연결', desc: 'うんてんが できます (운전을 할 수 있습니다)' }
    ],
    tip: '중급으로 가면 동사 자체를 바꾼 가능형(およげます)을 더 많이 씁니다.',
    examples: [
      { jp: 'わたしは かんじを よむ ことが できます。', romaji: 'watashi wa kanji o yomu koto ga dekimasu.', meaning: '저는 한자를 읽을 수 있습니다.' },
      { jp: 'ここで カードを つかう ことが できますか。', romaji: 'koko de kaado o tsukau koto ga dekimasu ka.', meaning: '여기서 카드를 사용할 수 있나요?' },
      { jp: 'じてんしゃに のる ことが できません。', romaji: 'jitensha ni noru koto ga dekimasen.', meaning: '자전거를 탈 수 없습니다.' }
    ]
  },
  {
    id: 'g_bg_narimasu',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'i_adj', 'na_adj'],
    title: '~く なります / ~に なります (~해집니다 / ~이 됩니다)',
    formula: 'い형용사(い→く) + なります  |  な형용사·명사 + に なります',
    summary: '상태나 날씨, 나이, 직업 등이 이전과 다르게 변하는 것을 나타냅니다.',
    compare: [
      { label: 'い형용사', desc: 'あつい → あつく なります (더워집니다) / さむい → さむく なります' },
      { label: 'な형용사 · 명사', desc: 'しずかに なります (조용해집니다) / いしゃに なります (의사가 됩니다)' }
    ],
    tip: '건강을 회복했을 때 "げんきに なりました(건강해졌어요)"라고 자주 씁니다.',
    examples: [
      { jp: 'だんだん あたたかく なりましたね。', romaji: 'dandan atatakaku narimashita ne.', meaning: '점점 따뜻해졌네요.' },
      { jp: 'へやが きれいに なりました。', romaji: 'heya ga kirei ni narimashita.', meaning: '방이 깨끗해졌습니다.' },
      { jp: 'らいげつ 25さいに なります。', romaji: 'raigetsu nijuugosai ni narimasu.', meaning: '다음 달에 25살이 됩니다.' }
    ]
  },
  {
    id: 'g_bg_to_omoimasu',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~と おもいます (~라고 생각합니다)',
    formula: '보통형 + と おもいます (명사·な형용사: ~だと おもいます)',
    summary: '자신의 의견이나 추측을 부드럽게 말할 때 씁니다. 앞에는 항상 정중형(です/ます)이 아닌 보통형이 옵니다.',
    compare: [
      { label: '동사 · い형용사', desc: 'いくと おもいます / おいしいと おもいます' },
      { label: '명사 · な형용사', desc: 'あめだと おもいます / しずかだと おもいます (だ 필수!)' }
    ],
    tip: '확신이 없을 때 "たぶん ~と おもいます(아마 ~일 거라고 생각해요)"처럼 많이 씁니다.',
    examples: [
      { jp: 'あしたは はれると おもいます。', romaji: 'ashita wa hareru to omoimasu.', meaning: '내일은 맑을 거라고 생각합니다.' },
      { jp: 'この えいがは おもしろいと おもいます。', romaji: 'kono eiga wa omoshiroi to omoimasu.', meaning: '이 영화는 재미있다고 생각합니다.' },
      { jp: 'あしたは やすみだと おもいます。', romaji: 'ashita wa yasumi da to omoimasu.', meaning: '내일은 휴일일 거라고 생각합니다.' }
    ]
  },
  {
    id: 'g_bg_n_desu',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~んです / ~のです (~인 거예요 / ~해서요)',
    formula: '동사·い형용사 보통형 + んです  |  명사·な형용사 + なんです',
    summary: '상황에 대한 이유나 사정을 설명하거나, 궁금한 것을 공감하며 물을 때 씁니다. 실제 회화에서 압도적으로 자주 쓰이는 표현입니다.',
    compare: [
      { label: '이유·설명', desc: 'かぜを ひいたんです (감기에 걸렸거든요)' },
      { label: '질문하기', desc: 'どうしたんですか (무슨 일 있어요?)' }
    ],
    tip: '글쓰기나 공식 문서에서는 んです 대신 のです를 씁니다.',
    examples: [
      { jp: 'あたまが いたいんです。', romaji: 'atama ga itai n desu.', meaning: '머리가 아파서요(아픈 거예요).' },
      { jp: 'どうしたんですか。', romaji: 'doushita n desu ka.', meaning: '무슨 일이 있으신가요?' },
      { jp: 'にほんの りょこうは はじめてなんです。', romaji: 'nihon no ryokou wa hajimete na n desu.', meaning: '일본 여행은 처음이거든요.' }
    ]
  },
  {
    id: 'g_bg_tara',
    category: 'grammar',
    group: 'beginner',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~たら (~하면 / ~했을 때)',
    formula: '과거 보통형(た형) + ら',
    summary: '가정("만약 ~라면")과 시간("~하고 나면 / ~했을 때")을 모두 나타내는 만능 조건 표현입니다.',
    compare: [
      { label: '만들기', desc: 'あめ(명사) → あめだったら / あつい → あつかったら / いく → いったら' },
      { label: '장점', desc: '뒷문장에 부탁·제안·의지(~하세요, ~합시다)를 자유롭게 쓸 수 있음' }
    ],
    tip: '조건 표현(と, ば, たら, なら) 중 헷갈리면 대부분 ~たら를 쓰면 가장 자연스럽습니다.',
    examples: [
      { jp: 'あした あめが ふったら、いえに います。', romaji: 'ashita ame ga futtara, ie ni imasu.', meaning: '내일 비가 오면 집에 있을 거예요.' },
      { jp: 'えきに ついたら、でんわして ください。', romaji: 'eki ni tsuitara, denwa shite kudasai.', meaning: '역에 도착하면 전화해 주세요.' },
      { jp: 'じかんが あったら、いきましょう。', romaji: 'jikan ga attara, ikimashou.', meaning: '시간이 있으면 갑시다.' }
    ]
  },
  {
    id: 'g_bg_tsumori',
    category: 'grammar',
    group: 'beginner',
    related: ['verb'],
    title: '~つもりです (~할 생각입니다 / ~할 작정입니다)',
    formula: '동사 사전형 / ない형 + つもりです',
    summary: '말하는 사람의 확실한 계획이나 의도를 말할 때 씁니다. 부정 의도는 ない형+つもりです로 표현합니다.',
    compare: [
      { label: '긍정 의도', desc: 'にほんへ いく つもりです (일본에 갈 생각입니다)' },
      { label: '부정 의도', desc: 'かわない つもりです (안 살 생각입니다)' }
    ],
    tip: '단순한 희망(~たい)보다 실행할 계획이 더 뚜렷할 때 씁니다.',
    examples: [
      { jp: 'らいねん にほんへ いく つもりです。', romaji: 'rainen nihon e iku tsumori desu.', meaning: '내년에 일본에 갈 계획입니다.' },
      { jp: 'きょうは はやく ねる つもりです。', romaji: 'kyou wa hayaku neru tsumori desu.', meaning: '오늘은 일찍 잘 생각입니다.' },
      { jp: 'もう おさけは のまない つもりです。', romaji: 'mou osake wa nomanai tsumori desu.', meaning: '이제 술은 안 마실 생각입니다.' }
    ]
  }
];
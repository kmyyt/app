// 중급 문법 데이터 (총 22개)
// JLPT N4 후반~N3 핵심: 수수표현 · 가능/수동/사역 · 조건 · 목적/변화 · 추측/전달 · 경어 기초
// 연동: js/grammar-data.js -> js/grammar.js
window.GRAMMAR_INTERMEDIATE = [
  // ==================== 1. 수수표현 (주고받기) ====================
  {
    id: 'g_im_agemora_kure',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'verb'],
    title: 'あげる / もらう / くれる (주다 / 받다 / 나에게 주다)',
    formula: '주는 사람 は 받는 사람 に 물건 を あげる·くれる  |  받는 사람 は 주는 사람 に 물건 を もらう',
    summary: '물건을 주고받는 표현입니다. "주다"가 남에게 줄 때는 あげる, 나(또는 내 가족)에게 줄 때는 くれる로 나뉩니다.',
    compare: [
      { label: 'あげる (내가/남이 남에게)', desc: 'わたしは ともだちに プレゼントを あげました (친구에게 선물을 주었습니다)' },
      { label: 'くれる (남이 나에게)', desc: 'ともだちが わたしに ほんを くれました (친구가 저에게 책을 주었습니다)' },
      { label: 'もらう (받다)', desc: 'わたしは ともだちに ほんを もらいました (친구에게 책을 받았습니다)' }
    ],
    tip: '받는 사람이 "나"일 때는 あげる를 절대 쓰지 않고 항상 くれる를 씁니다.',
    examples: [
      { jp: 'ともだちに おみやげを あげました。', romaji: 'tomodachi ni omiyage o agemashita.', meaning: '친구에게 선물을 주었습니다.' },
      { jp: 'せんせいが わたしに じしょを くれました。', romaji: 'sensei ga watashi ni jisho o kuremashita.', meaning: '선생님이 저에게 사전을 주셨습니다.' },
      { jp: 'ははから てがみを もらいました。', romaji: 'haha kara tegami o moraimashita.', meaning: '어머니에게서 편지를 받았습니다.' }
    ]
  },
  {
    id: 'g_im_te_agemorakure',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~て あげる / ~て もらう / ~て くれる (~해 주다 / ~해 받다)',
    formula: '동사 て형 + あげる / もらう / くれる',
    summary: '물건이 아니라 행동(도움·친절)을 주고받을 때 씁니다. 실제 일본어 회화에서 감사나 부탁을 표현할 때 가장 많이 쓰입니다.',
    compare: [
      { label: '~て あげる (~해 주다)', desc: '내가 남에게 해 줄 때 (윗사람에게는 실례가 될 수 있음)' },
      { label: '~て くれる (~해 주다)', desc: '남이 나에게 고맙게 해 줄 때' },
      { label: '~て もらう (~해 주길 받다)', desc: '내가 부탁해서 남이 해 주었을 때' }
    ],
    tip: '정중한 부탁인 "~て いただけますか(~해 주시겠어요?)"는 ~て もらう의 겸양 표현입니다.',
    examples: [
      { jp: 'ともだちが にほんごを おしえて くれました。', romaji: 'tomodachi ga nihongo o oshiete kuremashita.', meaning: '친구가 일본어를 가르쳐 주었습니다.' },
      { jp: 'いもうとの しゅくだいを てつだって あげました。', romaji: 'imouto no shukudai o tetsudatte agemashita.', meaning: '여동생의 숙제를 도와주었습니다.' },
      { jp: 'えきまで くるまで おくって もらいました。', romaji: 'eki made kuruma de okutte moraimashita.', meaning: '역까지 차로 태워다 주셨습니다.' }
    ]
  },

  // ==================== 2. 가능 · 수동 · 사역 · 사역수동 ====================
  {
    id: 'g_im_potential',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '가능형 (~할 수 있다)',
    formula: '1그룹: う단→え단+る  |  2그룹: る→られる  |  3그룹: できる / こられる',
    summary: '~ことが できます보다 훨씬 짧고 자연스럽게 능력·가능성을 말하는 동사 활용입니다.',
    compare: [
      { label: '활용 예시', desc: 'いく → いける / のむ → のめる / たべる → たべられる (회화: たべれる)' },
      { label: '조사 변화', desc: '목적어 を가 が로 바뀌는 경우가 많음 (にほんごが はなせる)' }
    ],
    tip: '2그룹에서 ら를 뺀 たべれる, みれる 형태(ら抜き言葉)는 일상 회화에서 흔히 쓰이지만, 격식 있는 자리나 시험에서는 られる를 쓰는 것이 안전합니다.',
    examples: [
      { jp: 'すこし にほんごが はなせます。', romaji: 'sukoshi nihongo ga hanasemasu.', meaning: '일본어를 조금 말할 수 있습니다.' },
      { jp: 'からい りょうりを たべられますか。', romaji: 'karai ryouri o taberaremasu ka.', meaning: '매운 요리를 드실 수 있나요?' },
      { jp: 'あしたは かいぎに こられません。', romaji: 'ashita wa kaigi ni koraremasen.', meaning: '내일은 회의에 올 수 없습니다.' }
    ]
  },
  {
    id: 'g_im_passive',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '수동형 (~당하다 / ~되다)',
    formula: '1그룹: う단→あ단+れる  |  2그룹: る→られる  |  3그룹: される / こられる',
    summary: '주어가 다른 사람이나 사물로부터 어떤 행동을 당했을 때 씁니다. 일본어 수동형은 주로 난처하거나 피해를 입은 느낌(피해 수동)에 자주 쓰입니다.',
    compare: [
      { label: '행위자 조사', desc: '행동을 한 사람 뒤에 に를 붙임 (せんせいに しかられた = 선생님께 혼났다)' },
      { label: '비·날씨 피해', desc: 'あめに ふられました (비를 맞았습니다)' }
    ],
    tip: 'う로 끝나는 1그룹 동사는 あ가 아니라 わ로 바뀝니다 (例: いう → いわれる).',
    examples: [
      { jp: 'でんしゃの なかで あしを ふまれました。', romaji: 'densha no naka de ashi o fumaremashita.', meaning: '전철 안에서 발을 밟혔습니다.' },
      { jp: 'かえりみちで あめに ふられました。', romaji: 'kaerimichi de ame ni furaremashita.', meaning: '돌아오는 길에 비를 맞았습니다.' },
      { jp: 'ぶちょうに ほめられました。', romaji: 'buchou ni homeraremashita.', meaning: '부장님께 칭찬을 받았습니다.' }
    ]
  },
  {
    id: 'g_im_causative',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '사역형 (~하게 하다 / ~시키다)',
    formula: '1그룹: う단→あ단+せる  |  2그룹: る→させる  |  3그룹: させる / こさせる',
    summary: '다른 사람에게 어떤 행동을 시키거나(강제), 하고 싶어 하는 일을 허락(방임·허가)할 때 씁니다.',
    compare: [
      { label: '강제 vs 허가', desc: 'こどもに やさいを たべさせる (먹게 하다) / すきな ことを やらせる (하게 두다)' },
      { label: '허락 구하기', desc: '〜させて ください (저에게 ~하게 해 주세요)' }
    ],
    tip: '직장이나 회화에서 "ちょっと やすませて ください(잠깐 쉬게 해 주세요)"처럼 ~させて ください 형태로 아주 자주 쓰입니다.',
    examples: [
      { jp: 'ははは こどもに へやを そうじさせました。', romaji: 'haha wa kodomo ni heya o souji sasemashita.', meaning: '어머니는 아이에게 방을 청소하게 했습니다.' },
      { jp: 'あした やすませて ください。', romaji: 'ashita yasumasete kudasai.', meaning: '내일 쉬게 해 주세요.' },
      { jp: 'じこしょうかいを させて いただきます。', romaji: 'jikoshoukai o sasete itadakimasu.', meaning: '자기소개를 하도록 하겠습니다.' }
    ]
  },
  {
    id: 'g_im_causative_passive',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '사역수동형 (~하지 않을 수 없다 / 억지로 ~당하다)',
    formula: '1그룹: あ단+せられる(축약: ~される)  |  2그룹: させられる  |  3그룹: させられる / こさせられる',
    summary: '사역과 수동이 합쳐져, 내 의지와 상관없이 남에 의해 억지로 무언가를 하게 되었을 때 씁니다.',
    compare: [
      { label: '1그룹 축약형', desc: 'のませられる → のまされる / かかせられる → かかされる (す로 끝나는 동사는 축약 안 함)' },
      { label: '감정 뉘앙스', desc: '주로 싫어하는 일, 힘든 일을 억지로 했을 때 사용' }
    ],
    tip: '1그룹은 "〜される" 축약형이 회화에서 훨씬 자주 쓰입니다.',
    examples: [
      { jp: 'せんせいに まいにち かんじを かかされます。', romaji: 'sensei ni mainichi kanji o kakasaremasu.', meaning: '선생님께 매일 한자를 쓰게 됩니다(억지로 씁니다).' },
      { jp: 'のみかいで いっぱい のまされました。', romaji: 'nomikai de ippai nomasaremashita.', meaning: '회식에서 술을 잔뜩 마시게 되었습니다.' },
      { jp: 'さんじゅっぷんも またされました。', romaji: 'sanjuppun mo matasaremashita.', meaning: '30분이나 기다리게 되었습니다.' }
    ]
  },

  // ==================== 3. 조건 · 목적 · 결정 · 습관 ====================
  {
    id: 'g_im_ba',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb', 'i_adj', 'na_adj'],
    title: '~ば (~하면) — 일반적 가정 조건',
    formula: '1그룹: う단→え단+ば  |  2그룹: る→れば  |  い형용사: い→ければ  |  な형용사·명사: なら(ば)',
    summary: '앞의 조건이 충족되면 뒤의 결과가 따른다는 가정 조건입니다. 주로 일반론, 속담, 조언(~すれば いい)에 잘 어울립니다.',
    compare: [
      { label: '조언 표현', desc: 'どう すれば いいですか (어떻게 하면 좋을까요?)' },
      { label: '예외 주의', desc: 'いい(좋다) → よければ / ない → なければ' }
    ],
    tip: '뒤에 개인적인 부탁이나 의지가 올 때는 ~ば보다 ~たら를 쓰는 것이 자연스럽습니다.',
    examples: [
      { jp: 'やすければ かいます。', romaji: 'yasukereba kaimasu.', meaning: '싸면 삽니다.' },
      { jp: 'わからない ときは、せんせいに きけば いいです。', romaji: 'wakaranai toki wa, sensei ni kikeba ii desu.', meaning: '모르는 때는 선생님께 물어보면 됩니다.' },
      { jp: 'はやく ねれば、あした げんきに なります。', romaji: 'hayaku nereba, ashita genki ni narimasu.', meaning: '일찍 자면 내일 건강해집니다.' }
    ]
  },
  {
    id: 'g_im_nara',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~なら (~라면 / ~할 거라면) — 주제·조언 조건',
    formula: '명사·な형용사 + なら  |  동사·い형용사 보통형 + なら',
    summary: '상대방의 말을 받아 "그게 사실이라면", "그걸 할 예정이라면"이라고 화제를 이어받으며 조언이나 제안을 할 때 씁니다.',
    compare: [
      { label: '명사 뒤', desc: 'にほんごなら できます (일본어라면 할 수 있습니다)' },
      { label: '조언하기', desc: 'きょうとに いくなら、あきが おすすめです (교토에 갈 거라면 가을을 추천합니다)' }
    ],
    tip: '대화 중 상대가 꺼낸 주제를 받아쳐 의견을 말할 때 가장 자연스러운 조건 표현입니다.',
    examples: [
      { jp: 'ラーメンを たべるなら、あの おみせが おいしいですよ。', romaji: 'raamen o taberu nara, ano omise ga oishii desu yo.', meaning: '라멘을 드실 거라면 저 가게가 맛있어요.' },
      { jp: 'あした ひまなら、いっしょに えいがを みませんか。', romaji: 'ashita hima nara, issho ni eiga o mimasen ka.', meaning: '내일 한가하다면 같이 영화 보지 않을래요?' },
      { jp: 'りょこうなら ほっかいどうが すきです。', romaji: 'ryokou nara hokkaidou ga suki desu.', meaning: '여행이라면 홋카이도를 좋아합니다.' }
    ]
  },
  {
    id: 'g_im_youni_purpose',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~ように (~하도록 / ~하기 위해) — 상태·가능 목적',
    formula: '동사 사전형(가능형·비의지동사) / ない형 + ように',
    summary: '앞에 오는 동사가 가능형(말할 수 있게), 부정형(잊지 않도록) 등 내 의지대로 즉시 제어하기 어려운 상태일 때 목적을 나타냅니다.',
    compare: [
      { label: '자주 쓰는 형태', desc: 'わすれない ように (잊지 않도록) / わかる ように (알 수 있도록)' },
      { label: 'ために와 차이', desc: 'ように는 가능·부정·상태 / ために는 의지적 행동(합격하기 위해 등)' }
    ],
    tip: '메모나 약속을 강조할 때 "〜ないように きを つけて ください" 형태로 정말 자주 씁니다.',
    examples: [
      { jp: 'にほんごが はなせる ように、まいにち れんしゅうします。', romaji: 'nihongo ga hanaseru you ni, mainichi renshuu shimasu.', meaning: '일본어를 말할 수 있도록 매일 연습합니다.' },
      { jp: 'わすれない ように、メモして おきます。', romaji: 'wasurenai you ni, memo shite okimasu.', meaning: '잊지 않도록 메모해 둡니다.' },
      { jp: 'うしろの ひとにも きこえる ように、おおきな こえで はなします。', romaji: 'ushiro no hito ni mo kikoeru you ni, ookina koe de hanashimasu.', meaning: '뒤의 사람에게도 들리도록 큰 소리로 말합니다.' }
    ]
  },
  {
    id: 'g_im_tameni',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'verb'],
    title: '~ために (~하기 위해 / ~때문에) — 의지적 목적·원인',
    formula: '동사 사전형 + ために  |  명사 + の ために',
    summary: '뚜렷한 의지를 가지고 어떤 목적을 이루려 할 때(~하기 위해) 쓰며, 문맥에 따라 원인(~때문에)을 나타내기도 합니다.',
    compare: [
      { label: '목적 (~위해)', desc: 'にほんへ いく ために おかねを ためます (가기 위해 돈을 모읍니다)' },
      { label: '명사 연결', desc: 'かぞくの ために はたらきます (가족을 위해 일합니다)' }
    ],
    tip: '목적으로 쓸 때는 앞 문장과 뒤 문장의 주어가 보통 같아야 합니다.',
    examples: [
      { jp: 'にほんごの テストに ごうかくする ために べんきょうして います。', romaji: 'nihongo no tesuto ni goukaku suru tame ni benkyou shite imasu.', meaning: '일본어 시험에 합격하기 위해 공부하고 있습니다.' },
      { jp: 'けんこうの ために、まいにち うんどうします。', romaji: 'kenkou no tame ni, mainichi undou shimasu.', meaning: '건강을 위해 매일 운동합니다.' },
      { jp: 'たいふうの ために、でんしゃが とまりました。', romaji: 'taifuu no tame ni, densha ga tomarimashita.', meaning: '태풍 때문에 전철이 멈췄습니다.' }
    ]
  },
  {
    id: 'g_im_koto_ni_suru_naru',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~ことに する / ~ことに なる (~하기로 하다 / ~하기로 되다)',
    formula: '동사 사전형 / ない형 + ことに する · なる',
    summary: '내가 스스로 결심했을 때는 ことに する, 외부 상황이나 타인에 의해 결정되었을 때는 ことに なる를 씁니다.',
    compare: [
      { label: 'ことに する (내 결심)', desc: 'あしたから うんどうする ことに しました (운동하기로 결정했습니다)' },
      { label: 'ことに なる (외부 결정)', desc: 'らいげつ しゅっちょうする ことに なりました (출장 가기로 되었습니다)' }
    ],
    tip: '진행형인 "ことに して います"는 현재 꾸준히 지키고 있는 개인적인 규칙·습관을 뜻합니다.',
    examples: [
      { jp: 'まいにち 30ぷん あるく ことに して います。', romaji: 'mainichi sanjuppun aruku koto ni shite imasu.', meaning: '매일 30분 걷기로 하고 있습니다.' },
      { jp: 'らいねん にほんに りゅうがくする ことに なりました。', romaji: 'rainen nihon ni ryuugaku suru koto ni narimashita.', meaning: '내년에 일본으로 유학 가기로 되었습니다.' },
      { jp: 'きょうは おさけを のまない ことに します。', romaji: 'kyou wa osake o nomanai koto ni shimasu.', meaning: '오늘은 술을 안 마시기로 하겠습니다.' }
    ]
  },
  {
    id: 'g_im_youni_suru_naru',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~ように する / ~ように なる (~하도록 노력하다 / ~하게 되다)',
    formula: '동사 사전형 / ない형 + ように する · なる',
    summary: '습관이 되도록 계속 노력할 때는 ように する, 노력이나 시간 경과로 못하던 게 가능해진 변화는 ように なる로 말합니다.',
    compare: [
      { label: 'ように する (노력·주의)', desc: 'おそく ねない ように します (늦게 자지 않도록 노력합니다)' },
      { label: 'ように なる (능력 변화)', desc: 'かんじが よめる ように なりました (한자를 읽을 수 있게 되었습니다)' }
    ],
    tip: '학습 성과나 변화 과정을 말할 때 ように なりました는 필수 표현입니다.',
    examples: [
      { jp: 'やさいを たくさん たべる ように して います。', romaji: 'yasai o takusan taberu you ni shite imasu.', meaning: '채소를 많이 먹도록 노력하고 있습니다.' },
      { jp: 'すこしずつ にほんごが わかる ように なりました。', romaji: 'sukoshizutsu nihongo ga wakaru you ni narimashita.', meaning: '조금씩 일본어를 이해할 수 있게 되었습니다.' },
      { jp: 'わすれない ように して ください。', romaji: 'wasurenai you ni shite kudasai.', meaning: '잊지 않도록 주의해 주세요.' }
    ]
  },

  // ==================== 4. 추측 · 양태 · 전달 ====================
  {
    id: 'g_im_kamoshiremasen',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~かも しれません (~일지도 모릅니다)',
    formula: '보통형 + かも しれません (명사·な형용사: だ 생략)',
    summary: '확실하지는 않지만 약한 가능성이나 추측을 말할 때 씁니다. 회화에서는 ~かも로 짧게 줄여 말합니다.',
    compare: [
      { label: '접속 주의', desc: '명사·な형용사 뒤에는 だ를 빼고 바로 연결 (あめかも しれません)' },
      { label: '회화 축약', desc: 'おくれるかも (늦을지도 몰라)' }
    ],
    tip: '약 30~50% 정도의 확률 느낌으로 부담 없이 추측할 때 좋습니다.',
    examples: [
      { jp: 'あしたは あめが ふるかも しれません。', romaji: 'ashita wa ame ga furu kamoshiremasen.', meaning: '내일은 비가 올지도 모릅니다.' },
      { jp: 'ちょっと おくれるかも しれません。', romaji: 'chotto okureru kamoshiremasen.', meaning: '조금 늦을지도 모릅니다.' },
      { jp: 'かのじょは もう かえったかも。', romaji: 'kanojo wa mou kaetta kamo.', meaning: '그녀는 벌써 돌아갔을지도.' }
    ]
  },
  {
    id: 'g_im_hazuda',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~はずです (~일 것입니다 / 분명 ~할 것이다)',
    formula: '동사·い형용사 보통형 + はずです  |  명사 + の はず  |  な형용사 + な はず',
    summary: '객관적인 근거나 기억을 바탕으로 "당연히 그럴 것이다"라고 강하게 추측할 때 씁니다.',
    compare: [
      { label: '접속 주의', desc: '명사 → の はず / な형용사 → な はず (예: やすみの はずです)' },
      { label: '부정', desc: '〜はずが ありません (~일 리가 없습니다)' }
    ],
    tip: '기억이 확실하거나 스케줄표로 확인한 내용을 말할 때 잘 어울립니다.',
    examples: [
      { jp: 'かれは きょう くる はずです。', romaji: 'kare wa kyou kuru hazu desu.', meaning: '그는 오늘 올 것입니다(분명 옵니다).' },
      { jp: 'あしたは やすみの はずです。', romaji: 'ashita wa yasumi no hazu desu.', meaning: '내일은 휴일일 것입니다.' },
      { jp: 'もう えきに ついた はずです。', romaji: 'mou eki ni tsuita hazu desu.', meaning: '벌써 역에 도착했을 것입니다.' }
    ]
  },
  {
    id: 'g_im_souda_appearance',
    category: 'grammar',
    group: 'intermediate',
    related: ['i_adj', 'na_adj', 'verb'],
    title: '~そうです (~해 보입니다 / 금방 ~할 것 같다) — 양태',
    formula: '동사 ます형 어간 + そう  |  い형용사(い 탈락) + そう  |  な형용사 + そう',
    summary: '눈으로 보거나 느낀 첫인상을 바탕으로 상태를 짐작해 말할 때 씁니다.',
    compare: [
      { label: '형용사 예외', desc: 'いい → よさそう(좋아 보임) / ない → なさそう(없어 보임)' },
      { label: '동사 직전', desc: 'あめが ふりそう (비가 올 것 같아 / 곧 내릴 듯함)' }
    ],
    tip: '식당에서 음식을 보고 "おいしそう！(맛있겠다!)"라고 할 때 바로 이 양태 そうです입니다.',
    examples: [
      { jp: 'この ケーキ、とても おいしそうですね。', romaji: 'kono keeki, totemo oishisou desu ne.', meaning: '이 케이크, 정말 맛있어 보이네요.' },
      { jp: 'あめが ふりそうですから、かさを もって いきます。', romaji: 'ame ga furisou desu kara, kasa o motte ikimasu.', meaning: '비가 올 것 같아서 우산을 가져갑니다.' },
      { jp: 'きょうは とても いそがしそうです。', romaji: 'kyou wa totemo isogashisou desu.', meaning: '오늘은 매우 바빠 보입니다.' }
    ]
  },
  {
    id: 'g_im_souda_hearsay',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~そうです (~라고 합니다 / ~다고 들었습니다) — 전문',
    formula: '보통형 + そうです (명사·な형용사: ~だそうです)',
    summary: '뉴스, 일기예보, 다른 사람에게 들은 정보를 그대로 전달할 때 씁니다. 앞에는 항상 보통형이 옵니다.',
    compare: [
      { label: '양태 vs 전문', desc: 'おいしい(원형)+そうです = 맛있대요(전문) / おいし(어간)+そうです = 맛있어 보여요(양태)' },
      { label: '명사 연결', desc: 'あしたは あめだそうです (내일은 비가 온대요)' }
    ],
    tip: '일기예보나 소문을 전할 때 "てんきよほうに よると ~そうです"처럼 자주 씁니다.',
    examples: [
      { jp: 'てんきよほうに よると、あしたは さむいそうです。', romaji: 'tenki yohou ni yoru to, ashita wa samui sou desu.', meaning: '일기예보에 따르면 내일은 춥다고 합니다.' },
      { jp: 'あの みせの ラーメンは とても おいしいそうです。', romaji: 'ano mise no raamen wa totemo oishii sou desu.', meaning: '저 가게 라멘은 정말 맛있다고 합니다.' },
      { jp: 'かれは らいげつ けっこんするそうです。', romaji: 'kare wa raigetsu kekkon suru sou desu.', meaning: '그는 다음 달에 결혼한다고 합니다.' }
    ]
  },
  {
    id: 'g_im_rashii_youda',
    category: 'grammar',
    group: 'intermediate',
    related: ['noun', 'i_adj', 'na_adj', 'verb'],
    title: '~らしい / ~ようだ (~인 듯하다 / ~처럼 보인다)',
    formula: '보통형 + らしい (명사: だ 생략)  |  동사·い형용사 보통형 + ようだ (명사 + の, な형용사 + な)',
    summary: '둘 다 추정을 나타내지만, らしい는 들은 정보나 정황에 의한 객관적 추정, ようだ는 내 감각이나 판단에 의한 추정에 가깝습니다.',
    compare: [
      { label: 'らしい (객관·소문)', desc: 'きょうは あめらしいよ (오늘 비 온대 / 비 오는 듯해)' },
      { label: 'ようだ (주관·비유)', desc: 'かぜを ひいた ようです (감기에 걸린 것 같습니다)' }
    ],
    tip: '일상 회화에서는 ようだ 대신 みたいだ를 더 많이 씁니다 (예: かぜみたい = 감기 같아).',
    examples: [
      { jp: 'かれは かんこくが すきらしいです。', romaji: 'kare wa kankoku ga suki rashii desu.', meaning: '그는 한국을 좋아하는 것 같습니다(그렇대요).' },
      { jp: 'そとは かぜが つよい ようです。', romaji: 'soto wa kaze ga tsuyoi you desu.', meaning: '밖은 바람이 센 것 같습니다.' },
      { jp: 'ゆめみたいです。', romaji: 'yume mitai desu.', meaning: '꿈만 같습니다.' }
    ]
  },

  // ==================== 5. 실용 보조동사 3대장 ====================
  {
    id: 'g_im_te_miru',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~て みる (~해 보다)',
    formula: '동사 て형 + みます / みる',
    summary: '경험 삼아 시험적으로 한 번 해 본다는 뜻입니다. 옷을 입어 보거나 음식을 먹어 볼 때 필수입니다.',
    compare: [
      { label: '시도·경험', desc: 'たべて みる (먹어 보다), きて みる (입어 보다)' },
      { label: '부드러운 권유', desc: '〜て みませんか (~해 보지 않을래요?)' }
    ],
    tip: '상점이나 카페에서 먼저 "〜て みます"라고 말하면 자연스럽고 부드럽게 들립니다.',
    examples: [
      { jp: 'この くつを はいて みても いいですか。', romaji: 'kono kutsu o haite mite mo ii desu ka.', meaning: '이 신발을 신어 봐도 될까요?' },
      { jp: 'あたらしい レストランへ いって みました。', romaji: 'atarashii resutoran e itte mimashita.', meaning: '새로운 레스토랑에 가 보았습니다.' },
      { jp: 'いちど つくって みます。', romaji: 'ichido tsukutte mimasu.', meaning: '한 번 만들어 보겠습니다.' }
    ]
  },
  {
    id: 'g_im_te_oku',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~て おく (~해 두다 / 미리 ~하다)',
    formula: '동사 て형 + おきます (회화: ~とく / ~どく)',
    summary: '나중을 위해 미리 준비해 두거나, 현재 상태를 그대로 유지해 둘 때 씁니다.',
    compare: [
      { label: '사전 준비', desc: 'よやくして おく (예약해 두다), しらべて おく (알아 두다)' },
      { label: '회화 축약', desc: 'ておく → とく / でおく → どく (예: かって おく → かっとく)' }
    ],
    tip: '여행 준비나 업무 전에 "かくにんして おきます(확인해 두겠습니다)"는 정말 많이 쓰는 표현입니다.',
    examples: [
      { jp: 'りょこうの まえに ホテルを よやくして おきます。', romaji: 'ryokou no mae ni hoteru o yoyaku shite okimasu.', meaning: '여행 전에 호텔을 예약해 둡니다.' },
      { jp: 'まどは あけて おいて ください。', romaji: 'mado wa akete oite kudasai.', meaning: '창문은 열어 두어 주세요.' },
      { jp: 'かいぎの しりょうを じゅんびして おきました。', romaji: 'kaigi no shiryou o junbi shite okimashita.', meaning: '회의 자료를 준비해 두었습니다.' }
    ]
  },
  {
    id: 'g_im_te_shimau',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '~て しまう (~해 버리다)',
    formula: '동사 て형 + しまいます (회화: ~ちゃう / ~じゃう)',
    summary: '어떤 일을 완전히 끝냈다는 완료의 뜻과, 실수·후회·아쉬움이 담긴 "~해 버렸다"는 뜻을 모두 나타냅니다.',
    compare: [
      { label: '완료', desc: 'ぜんぶ たべて しまいました (전부 다 먹어 버렸습니다)' },
      { label: '실수·후회', desc: 'わすれて しまいました (잊어버렸습니다)' },
      { label: '회화 축약', desc: 'てしまう → ちゃう / でしまう → じゃう (예: のんでしまう → のんじゃう)' }
    ],
    tip: '실수를 사과할 때 "まちがえて しまいました(실수해 버렸습니다)"로 말하면 훨씬 자연스럽습니다.',
    examples: [
      { jp: 'でんしゃに かさを わすれて しまいました。', romaji: 'densha ni kasa o wasurete shimaimashita.', meaning: '전철에 우산을 놓고 내려 버렸습니다.' },
      { jp: 'この ほんは もう ぜんぶ よんで しまいました。', romaji: 'kono hon wa mou zenbu yonde shimaimashita.', meaning: '이 책은 벌써 전부 읽어 버렸습니다.' },
      { jp: 'ねぼう して しまって すみません。', romaji: 'nebou shite shimatte sumimasen.', meaning: '늦잠을 자 버려서 죄송합니다.' }
    ]
  },

  // ==================== 6. 존경어 · 겸양어 기초 ====================
  {
    id: 'g_im_sonkeigo',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '존경어 기초 (상대방의 행동을 높이기)',
    formula: 'お + 동사 ます형 어간 + に なります  |  특수 존경 동사',
    summary: '선생님, 상사, 손님 등 상대방의 행동을 높여 말할 때 씁니다. 자주 쓰는 몇 개는 특수 동사로 따로 외워 두는 것이 좋습니다.',
    compare: [
      { label: 'いらっしゃる', desc: 'いく(가다) · くる(오다) · いる(있다)의 존경어' },
      { label: 'めしあがる / おっしゃる', desc: 'たべる·のむ(드다) / いう(말씀하시다)' },
      { label: 'ごらんに なる / なさる', desc: 'みる(보시다) / する(하시다)' }
    ],
    tip: '가게에서 직원이 하는 "いらっしゃいませ(어서 오세요)", "めしあがりますか(드시겠어요?)"가 대표적인 존경어입니다.',
    examples: [
      { jp: 'しゃちょうは もう おかえりに なりました。', romaji: 'shachou wa mou okaeri ni narimashita.', meaning: '사장님은 벌써 돌아가셨습니다.' },
      { jp: 'なにか おのみものに なりますか。', romaji: 'nanika onomimono ni narimasu ka.', meaning: '무엇인가 드시겠습니까?' },
      { jp: 'しゃしんを ごらんに なりましたか。', romaji: 'shashin o goran ni narimashita ka.', meaning: '사진을 보셨습니까?' }
    ]
  },
  {
    id: 'g_im_kenjougo',
    category: 'grammar',
    group: 'intermediate',
    related: ['verb'],
    title: '겸양어 기초 (내 행동을 낮춰 상대를 높이기)',
    formula: 'お + 동사 ます형 어간 + します  |  특수 겸양 동사',
    summary: '상대방 앞에서 나(또는 우리 회사·가족)의 행동을 낮춤으로써 결과적으로 상대를 존중하는 표현입니다.',
    compare: [
      { label: 'まいる / おる', desc: 'いく·くる(가다·오다) / いる(있다)의 겸양어' },
      { label: 'いただく / もうす', desc: 'たべる·のむ·もらう(먹다·받다) / いう(말씀드리다)' },
      { label: 'はいけんする / うかがう', desc: 'みる(보다) / きく·たずねる(여쭙다·방문하다)' }
    ],
    tip: '자기소개나 식사 인사 "いただきます(잘 먹겠습니다)", "もうします(~라고 합니다)"가 대표 겸양어입니다.',
    examples: [
      { jp: 'キムと もうします。よろしく おねがいします。', romaji: 'kimu to moushimasu. yoroshiku onegaishimasu.', meaning: '김이라고 합니다. 잘 부탁드립니다.' },
      { jp: 'にもつを おもち しましょうか。', romaji: 'nimotsu o omochi shimashou ka.', meaning: '짐을 들어 드릴까요?' },
      { jp: 'あした うかがいます。', romaji: 'ashita ukagaimasu.', meaning: '내일 찾아뵙겠습니다.' }
    ]
  }
];
// 명사 DB Part 3 (201 ~ 300) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_3 = [
    // ==================== 1레벨 (201 ~ 220) ====================
    {
      id: 'n_201', category: 'noun', jp: 'いえ', kanji: '家', romaji: 'ie', meaning: '집', emoji: '🏠',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '家(집 가)',
      collocations: [{ jp: 'いえに かえる', meaning: '집에 돌아가다' }, { jp: 'いえの ちかく', meaning: '집 근처' }],
      examples: [
        { jp: 'いま いえに かえります。', romaji: 'ima ie ni kaerimasu.', meaning: '지금 집에 돌아갑니다.' },
        { jp: 'わたしの いえは えきから ちかいです。', romaji: 'watashi no ie wa eki kara chikai desu.', meaning: '제 집은 역에서 가깝습니다.' },
        { jp: 'しゅうまつは いえで ゆっくり やすみます。', romaji: 'shuumatsu wa ie de yukkuri yasumimasu.', meaning: '주말에는 집에서 푹 쉽니다.' }
      ]
    },
    {
      id: 'n_202', category: 'noun', jp: 'へや', kanji: '部屋', romaji: 'heya', meaning: '방 / 객실', emoji: '🛏️',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '部(나눌 부) + 屋(집 옥)',
      collocations: [{ jp: 'へやに はいる', meaning: '방에 들어가다' }, { jp: 'ホテルの へや', meaning: '호텔 객실' }],
      examples: [
        { jp: 'この へやは あかるくて ひろいです。', romaji: 'kono heya wa akarukute hiroi desu.', meaning: '이 방은 밝고 넓습니다.' },
        { jp: 'ホテルの へやの かぎを もらいました。', romaji: 'hoteru no heya no kagi o moraimashita.', meaning: '호텔 방 열쇠를 받았습니다.' },
        { jp: 'じぶんの へやで にほんごを べんきょうします。', romaji: 'jibun no heya de nihongo o benkyou shimasu.', meaning: '제 방에서 일본어를 공부합니다.' }
      ]
    },
    {
      id: 'n_203', category: 'noun', jp: 'まど', kanji: '窓', romaji: 'mado', meaning: '창문', emoji: '🪟',
      situation: ['일상대화', '지하철에서', '공항'], level: 1,
      kanjiNote: '窓(창 창)',
      collocations: [{ jp: 'まどを あける', meaning: '창문을 열다' }, { jp: 'まどがわ', meaning: '창가 쪽' }],
      examples: [
        { jp: 'あついので まどを あけても いいですか。', romaji: 'atsui node mado o akete mo ii desu ka.', meaning: '더우니까 창문을 열어도 될까요?' },
        { jp: 'ひこうきは まどがわの せきを えらびました。', romaji: 'hikouki wa madogawa no seki o erabimashita.', meaning: '비행기는 창가 쪽 좌석을 선택했습니다.' },
        { jp: 'まどから きれいな けしきが みえます。', romaji: 'mado kara kireina keshiki ga miemasu.', meaning: '창문으로 아름다운 경치가 보입니다.' }
      ]
    },
    {
      id: 'n_204', category: 'noun', jp: 'ドア', kanji: null, romaji: 'doa', meaning: '문 / 출입문', emoji: '🚪',
      situation: ['지하철에서', '일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '가타카나 외래어 (Door)',
      collocations: [{ jp: 'ドアが ひらく', meaning: '문이 열리다' }, { jp: 'ドアが しまる', meaning: '문이 닫히다' }],
      examples: [
        { jp: 'つぎは ひだりがわの ドアが ひらきます。', romaji: 'tsugi wa hidarigawa no doa ga hirakimasu.', meaning: '다음은 왼쪽 문이 열립니다.' },
        { jp: 'ドアが しまりますので ごちゅうい ください。', romaji: 'doa ga shimarimasu node gochuui kudasai.', meaning: '문이 닫히오니 주의해 주세요.' },
        { jp: 'おみせの ドアを おして はいります。', romaji: 'omise no doa o oshite hairimasu.', meaning: '가게 문을 밀고 들어갑니다.' }
      ]
    },
    {
      id: 'n_205', category: 'noun', jp: 'いす', kanji: '椅子', romaji: 'isu', meaning: '의자', emoji: '🪑',
      situation: ['식당·카페', '일상대화'], level: 1,
      kanjiNote: '椅(의자 의) + 子(아들/접미사 자)',
      collocations: [{ jp: 'いすに すわる', meaning: '의자에 앉다' }, { jp: 'あいている いす', meaning: '비어 있는 의자' }],
      examples: [
        { jp: 'どうぞ、こちらの いすに おすわり ください。', romaji: 'douzo, kochira no isu ni osuwari kudasai.', meaning: '어서 이쪽 의자에 앉으세요.' },
        { jp: 'この いすは すわりごこちが いいです。', romaji: 'kono isu wa suwarigokochi ga ii desu.', meaning: '이 의자는 앉는 느낌이 좋습니다.' },
        { jp: 'テーブルと いすが よっつ あります。', romaji: 'teeburu to isu ga yottsu arimasu.', meaning: '테이블과 의자가 네 개 있습니다.' }
      ]
    },
    {
      id: 'n_206', category: 'noun', jp: 'つくえ', kanji: '机', romaji: 'tsukue', meaning: '책상', emoji: '📚',
      situation: ['일상대화'], level: 1,
      kanjiNote: '机(책상 궤)',
      collocations: [{ jp: 'つくえの うえ', meaning: '책상 위' }, { jp: 'べんきょうづくえ', meaning: '공부 책상' }],
      examples: [
        { jp: 'つくえの うえに ほんと ノートが あります。', romaji: 'tsukue no ue ni hon to nooto ga arimasu.', meaning: '책상 위에 책과 노트가 있습니다.' },
        { jp: 'つくえの ひきだしに ペンを いれました。', romaji: 'tsukue no hikidashi ni pen o iremashita.', meaning: '책상 서랍에 펜을 넣었습니다.' },
        { jp: 'まいばん つくえに むかって べんきょうします。', romaji: 'maiban tsukue ni mukatte benkyou shimasu.', meaning: '매일 밤 책상에 앉아 공부합니다.' }
      ]
    },
    {
      id: 'n_207', category: 'noun', jp: 'くるま', kanji: '車', romaji: 'kuruma', meaning: '자동차 / 차', emoji: '🚗',
      situation: ['일상대화', '지하철에서'], level: 1,
      kanjiNote: '車(수레 차)',
      collocations: [{ jp: 'くるまを うんてんする', meaning: '차를 운전하다' }, { jp: 'くるまで いく', meaning: '차로 가다' }],
      examples: [
        { jp: 'ちちは くるまで かいしゃに いきます。', romaji: 'chichi wa kuruma de kaisha ni ikimasu.', meaning: '아버지는 차로 회사에 갑니다.' },
        { jp: 'この みちは くるまが おおいです。', romaji: 'kono michi wa kuruma ga ooi desu.', meaning: '이 길은 차가 많습니다.' },
        { jp: 'れんたかーの くるまを かりて りょこうします。', romaji: 'rentakaa no kuruma o karite ryokou shimasu.', meaning: '렌터카 차량을 빌려서 여행합니다.' }
      ]
    },
    {
      id: 'n_208', category: 'noun', jp: 'じてんしゃ', kanji: '自転車', romaji: 'jitensha', meaning: '자전거', emoji: '🚲',
      situation: ['일상대화'], level: 1,
      kanjiNote: '自(스스로 자) + 転(구를 전) + 車(수레 차)',
      collocations: [{ jp: 'じてんしゃに のる', meaning: '자전거를 타다' }, { jp: 'じてんしゃで いく', meaning: '자전거로 가다' }],
      examples: [
        { jp: 'えきまで じてんしゃで じゅっぷんです。', romaji: 'eki made jitensha de juppun desu.', meaning: '역까지 자전거로 10분입니다.' },
        { jp: 'にほんでは じてんしゃに のる ひとが おおいです。', romaji: 'nihon de wa jitensha ni noru hito ga ooi desu.', meaning: '일본에서는 자전거를 타는 사람이 많습니다.' },
        { jp: 'あめの ひは じてんしゃに のりません。', romaji: 'ame no hi wa jitensha ni norimasen.', meaning: '비 오는 날에는 자전거를 타지 않습니다.' }
      ]
    },
    {
      id: 'n_209', category: 'noun', jp: 'みち', kanji: '道', romaji: 'michi', meaning: '길 / 도로', emoji: '🛣️',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '道(길 도)',
      collocations: [{ jp: 'みちを きく', meaning: '길을 묻다' }, { jp: 'まっすぐな みち', meaning: '곧은 길' }],
      examples: [
        { jp: 'すみません、みちに まよって しまいました。', romaji: 'sumimasen, michi ni mayotte shimaimashita.', meaning: '실례합니다, 길을 잃어버렸습니다.' },
        { jp: 'この みちを まっすぐ いって ください。', romaji: 'kono michi o massugu itte kudasai.', meaning: '이 길을 똑바로 가 주세요.' },
        { jp: 'えきへ いく みちを おしえて ください。', romaji: 'eki e iku michi o oshiete kudasai.', meaning: '역으로 가는 길을 알려 주세요.' }
      ]
    },
    {
      id: 'n_210', category: 'noun', jp: 'うみ', kanji: '海', romaji: 'umi', meaning: '바다', emoji: '🌊',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '海(바다 해)',
      collocations: [{ jp: 'うみに いく', meaning: '바다에 가다' }, { jp: 'あおい うみ', meaning: '푸른 바다' }],
      examples: [
        { jp: 'なつやすみに ともだちと うみに いきました。', romaji: 'natsuyasumi ni tomodachi to umi ni ikimashita.', meaning: '여름방학에 친구와 바다에 갔습니다.' },
        { jp: 'やまより うみの ほうが すきです。', romaji: 'yama yori umi no hou ga suki desu.', meaning: '산보다 바다 쪽을 더 좋아합니다.' },
        { jp: 'うみの ちかくの レストランで さかなを たべました。', romaji: 'umi no chikaku no resutoran de sakana o tabemashita.', meaning: '바다 근처 레스토랑에서 생선을 먹었습니다.' }
      ]
    },
    {
      id: 'n_211', category: 'noun', jp: 'やま', kanji: '山', romaji: 'yama', meaning: '산', emoji: '⛰️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '山(뫼 산)',
      collocations: [{ jp: 'やまに のぼる', meaning: '산에 오르다' }, { jp: 'ふじさん', meaning: '후지산' }],
      examples: [
        { jp: 'しゅみは やまに のぼる ことです。', romaji: 'shumi wa yama ni noboru koto desu.', meaning: '취미는 등산하는 것입니다.' },
        { jp: 'あきには やまの もみじが とても きれいです。', romaji: 'aki ni wa yama no momiji ga totemo kirei desu.', meaning: '가을에는 산의 단풍이 매우 아름답습니다.' },
        { jp: 'にほんの いちばん たかい やまは ふじさんです。', romaji: 'nihon no ichiban takai yama wa fujisan desu.', meaning: '일본에서 가장 높은 산은 후지산입니다.' }
      ]
    },
    {
      id: 'n_212', category: 'noun', jp: 'はな', kanji: '花', romaji: 'hana', meaning: '꽃', emoji: '🌸',
      situation: ['일상대화'], level: 1,
      kanjiNote: '花(꽃 화)',
      collocations: [{ jp: 'さくらのはな', meaning: '벚꽃' }, { jp: 'はなを かう', meaning: '꽃을 사다' }],
      examples: [
        { jp: 'こうえんに きれいな はなが さいて います。', romaji: 'kouen ni kireina hana ga saite imasu.', meaning: '공원에 예쁜 꽃이 피어 있습니다.' },
        { jp: 'ははの ひに はなを プレゼントしました。', romaji: 'haha no hi ni hana o purezento shimashita.', meaning: '어머니날에 꽃을 선물했습니다.' },
        { jp: 'はるになると さくらの はなが まんかいに なります。', romaji: 'haru ni naru to sakura no hana ga mankai ni narimasu.', meaning: '봄이 되면 벚꽃이 만개합니다.' }
      ]
    },
    {
      id: 'n_213', category: 'noun', jp: 'いぬ', kanji: '犬', romaji: 'inu', meaning: '강아지 / 개', emoji: '🐶',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '犬(개 견)',
      collocations: [{ jp: 'いぬを かう', meaning: '강아지를 키우다' }, { jp: 'いぬの さんぽ', meaning: '강아지 산책' }],
      examples: [
        { jp: 'わたしの いえでは しろい いぬを かって います。', romaji: 'watashi no ie de wa shiroi inu o katte imasu.', meaning: '저희 집에서는 흰 강아지를 키우고 있습니다.' },
        { jp: 'まいあさ こうえんで いぬの さんぽを します。', romaji: 'maiasa kouen de inu no sanpo o shimasu.', meaning: '매일 아침 공원에서 강아지 산책을 합니다.' },
        { jp: 'いぬと ねこ、どちらが すきですか。', romaji: 'inu to neko, dochira ga suki desu ka.', meaning: '강아지와 고양이 중 어느 쪽을 좋아하나요?' }
      ]
    },
    {
      id: 'n_214', category: 'noun', jp: 'ねこ', kanji: '猫', romaji: 'neko', meaning: '고양이', emoji: '🐱',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '猫(고양이 묘)',
      collocations: [{ jp: 'ねこカフェ', meaning: '고양이 카페' }, { jp: 'かわいい ねこ', meaning: '귀여운 고양이' }],
      examples: [
        { jp: 'ねこが ソファの うえで ねて います。', romaji: 'neko ga sofa no ue de nete imasu.', meaning: '고양이가 소파 위에서 자고 있습니다.' },
        { jp: 'きのう ともだちと ねこカフェに いきました。', romaji: 'kinou tomodachi to neko kafe ni ikimashita.', meaning: '어제 친구와 고양이 카페에 갔습니다.' },
        { jp: 'わたしは ねこが だいすきです。', romaji: 'watashi wa neko ga daisuki desu.', meaning: '저는 고양이를 매우 좋아합니다.' }
      ]
    },
    {
      id: 'n_215', category: 'noun', jp: 'あさ', kanji: '朝', romaji: 'asa', meaning: '아침', emoji: '🌅',
      situation: ['일상대화'], level: 1,
      kanjiNote: '朝(아침 조)',
      collocations: [{ jp: 'まいあさ', meaning: '매일 아침' }, { jp: 'あさごはん', meaning: '아침 식사' }],
      examples: [
        { jp: 'あさ しちじに おきます。', romaji: 'asa shichiji ni okimasu.', meaning: '아침 7시에 일어납니다.' },
        { jp: 'あさは いつも コーヒーを のみます。', romaji: 'asa wa itsumo koohii o nomimasu.', meaning: '아침에는 항상 커피를 마십니다.' },
        { jp: 'あしたの あさ はやく しゅっぱつします。', romaji: 'ashita no asa hayaku shuppatsu shimasu.', meaning: '내일 아침 일찍 출발합니다.' }
      ]
    },
    {
      id: 'n_216', category: 'noun', jp: 'ひる', kanji: '昼', romaji: 'hiru', meaning: '낮 / 점심', emoji: '☀️',
      situation: ['일상대화', '식당·카페'], level: 1,
      kanjiNote: '昼(낮 주)',
      collocations: [{ jp: 'ひるごはん', meaning: '점심밥' }, { jp: 'ひるやすみ', meaning: '점심시간(휴식)' }],
      examples: [
        { jp: 'ひるごはんは なにを たべますか。', romaji: 'hirugohan wa nani o tabemasu ka.', meaning: '점심밥은 무엇을 먹나요?' },
        { jp: 'じゅうにじから いちじまで ひるやすみです。', romaji: 'juuniji kara ichiji made hiruyasumi desu.', meaning: '12시부터 1시까지 점심시간입니다.' },
        { jp: 'ひるは あたたかいですが、よるは さむくなります。', romaji: 'hiru wa atatakai desu ga, yoru wa samuku narimasu.', meaning: '낮에는 따뜻하지만 밤에는 추워집니다.' }
      ]
    },
    {
      id: 'n_217', category: 'noun', jp: 'よる', kanji: '夜', romaji: 'yoru', meaning: '밤', emoji: '🌙',
      situation: ['일상대화', '이자카야'], level: 1,
      kanjiNote: '夜(밤 야)',
      collocations: [{ jp: 'よるごはん', meaning: '저녁밥' }, { jp: 'よるの まち', meaning: '밤거리' }],
      examples: [
        { jp: 'よる はちじに いざかやで あいましょう。', romaji: 'yoru hachiji ni izakaya de aimashou.', meaning: '밤 8시에 이자카야에서 만납시다.' },
        { jp: 'よるは ほしが きれいに みえます。', romaji: 'yoru wa hoshi ga kirei ni miemasu.', meaning: '밤에는 별이 예쁘게 보입니다.' },
        { jp: 'きのうの よるは じゅうにじに ねました。', romaji: 'kinou no yoru wa juuniji ni nemashita.', meaning: '어젯밤에는 12시에 잤습니다.' }
      ]
    },
    {
      id: 'n_218', category: 'noun', jp: 'まいにち', kanji: '毎日', romaji: 'mainichi', meaning: '매일', emoji: '📆',
      situation: ['일상대화'], level: 1,
      kanjiNote: '毎(매양 매) + 日(날 일)',
      collocations: [{ jp: 'まいにち べんきょうする', meaning: '매일 공부하다' }, { jp: 'まいにち たのしい', meaning: '매일 즐겁다' }],
      examples: [
        { jp: 'まいにち にほんごを すこしずつ べんきょうします。', romaji: 'mainichi nihongo o sukoshizutsu benkyou shimasu.', meaning: '매일 일본어를 조금씩 공부합니다.' },
        { jp: 'まいにち ろっぷんくらい あるいて えきへ いきます。', romaji: 'mainichi roppun kurai aruite eki e ikimasu.', meaning: '매일 6분 정도 걸어서 역에 갑니다.' },
        { jp: 'まいにち いそがしいですが とても じゅうじつして います。', romaji: 'mainichi isogashii desu ga totemo juujitsu shite imasu.', meaning: '매일 바쁘지만 매우 알차게 보내고 있습니다.' }
      ]
    },
    {
      id: 'n_219', category: 'noun', jp: 'かさ', kanji: '傘', romaji: 'kasa', meaning: '우산', emoji: '☂️',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '傘(우산 산)',
      collocations: [{ jp: 'かさを さす', meaning: '우산을 쓰다' }, { jp: 'おりたたみがさ', meaning: '접이식 우산' }],
      examples: [
        { jp: 'あめが ふって きたので コンビニで かさを かいました。', romaji: 'ame ga futte kita node konbini de kasa o kaimashita.', meaning: '비가 내리기 시작해서 편의점에서 우산을 샀습니다.' },
        { jp: 'かばんの なかに いつも おりたたみがさを いれて います。', romaji: 'kaban no naka ni itsumo oritatamigasa o irete imasu.', meaning: '가방 안에 항상 접이식 우산을 넣고 다닙니다.' },
        { jp: 'みせの いりぐちに かさを おいて はいります。', romaji: 'mise no iriguchi ni kasa o oite hairimasu.', meaning: '가게 입구에 우산을 두고 들어갑니다.' }
      ]
    },
    {
      id: 'n_220', category: 'noun', jp: 'くつ', kanji: '靴', romaji: 'kutsu', meaning: '신발 / 구두', emoji: '👟',
      situation: ['쇼핑·편의점', '이자카야', '일상대화'], level: 1,
      kanjiNote: '靴(신 화)',
      collocations: [{ jp: 'くつを ぬぐ', meaning: '신발을 벗다' }, { jp: 'くつを はく', meaning: '신발을 신다' }],
      examples: [
        { jp: 'この おみせは くつを ぬいで あがります。', romaji: 'kono omise wa kutsu o nuide agarimasu.', meaning: '이 가게는 신발을 벗고 들어갑니다.' },
        { jp: 'あるきやすい くつで りょこうに いきます。', romaji: 'arukiyasui kutsu de ryokou ni ikimasu.', meaning: '걷기 편한 신발을 신고 여행을 갑니다.' },
        { jp: 'あたらしい くつを 一足 かいました。', romaji: 'atarashii kutsu o issoku kaimashita.', meaning: '새 신발을 한 켤레 샀습니다.' }
      ]
    },

    // ==================== 2레벨 (221 ~ 240) ====================
    {
      id: 'n_221', category: 'noun', jp: 'ぎんこう', kanji: '銀行', romaji: 'ginkou', meaning: '은행', emoji: '🏦',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '銀(은 은) + 行(갈/기관 행)',
      collocations: [{ jp: 'ぎんこうに いく', meaning: '은행에 가다' }, { jp: 'ぎんこうこうざ', meaning: '은행 계좌' }],
      examples: [
        { jp: 'えきの まえに おおきい ぎんこうが あります。', romaji: 'eki no mae ni ookii ginkou ga arimasu.', meaning: '역 앞에 큰 은행이 있습니다.' },
        { jp: 'ぎんこうは ごご さんじに しまります。', romaji: 'ginkou wa gogo sanji ni shimarimasu.', meaning: '은행은 오후 3시에 문을 닫습니다.' },
        { jp: 'ぎんこうの ATMで おかねを おろしました。', romaji: 'ginkou no eetiiemu de okane o oroshimashita.', meaning: '은행 ATM에서 돈을 인출했습니다.' }
      ]
    },
    {
      id: 'n_222', category: 'noun', jp: 'びょういん', kanji: '病院', romaji: 'byouin', meaning: '병원', emoji: '🏥',
      situation: ['일상대화'], level: 2,
      kanjiNote: '病(병 병) + 院(집 원)',
      collocations: [{ jp: 'びょういんに いく', meaning: '병원에 가다' }, { jp: 'ちかくの びょういん', meaning: '근처 병원' }],
      examples: [
        { jp: 'ぐあいが わるいので びょういんに いきます。', romaji: 'guai ga warui node byouin ni ikimasu.', meaning: '몸 상태가 안 좋아서 병원에 갑니다.' },
        { jp: 'この ちかくに がいこくごが つうじる びょういんは ありますか。', romaji: 'kono chikaku ni gaikokugo ga tsuujiru byouin wa arimasu ka.', meaning: '이 근처에 외국어가 통하는 병원이 있나요?' },
        { jp: 'びょういんで くすりを もらいました。', romaji: 'byouin de kusuri o moraimashita.', meaning: '병원에서 약을 받았습니다.' }
      ]
    },
    {
      id: 'n_223', category: 'noun', jp: 'ゆうびんきょく', kanji: '郵便局', romaji: 'yuubinkyoku', meaning: '우체국', emoji: '📮',
      situation: ['일상대화'], level: 2,
      kanjiNote: '郵(우편 우) + 便(편할 편) + 局(판 국)',
      collocations: [{ jp: 'ゆうびんきょくで おくる', meaning: '우체국에서 보내다' }, { jp: 'きってを かう', meaning: '우표를 사다' }],
      examples: [
        { jp: 'ゆうびんきょくで かんこくへ にもつを おくりました。', romaji: 'yuubinkyoku de kankoku e nimotsu o okurimashita.', meaning: '우체국에서 한국으로 짐을 보냈습니다.' },
        { jp: 'はがきと きってを ゆうびんきょくで かいます。', romaji: 'hagaki to kitte o yuubinkyoku de kaimasu.', meaning: '엽서와 우표를 우체국에서 삽니다.' },
        { jp: 'ゆうびんきょくの ATMは かいがいカードも つかえます。', romaji: 'yuubinkyoku no eetiiemu wa kaigai kaado mo tsukaemasu.', meaning: '우체국 ATM은 해외 카드도 사용할 수 있습니다.' }
      ]
    },
    {
      id: 'n_224', category: 'noun', jp: 'スーパー', kanji: null, romaji: 'suupaa', meaning: '슈퍼마켓', emoji: '🛒',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: 'スーパーマーケット(Supermarket)의 줄임말',
      collocations: [{ jp: 'スーパーで かいものする', meaning: '슈퍼에서 장보다' }, { jp: 'ちかくの スーパー', meaning: '근처 슈퍼' }],
      examples: [
        { jp: 'かえりに スーパーで ばんごはんの ざいりょうを かいます。', romaji: 'kaeri ni suupaa de bangohan no zairyou o kaimasu.', meaning: '돌아가는 길에 슈퍼에서 저녁밥 재료를 삽니다.' },
        { jp: 'スーパーは コンビニより ねだんが やすいです。', romaji: 'suupaa wa konbini yori nedan ga yasui desu.', meaning: '슈퍼는 편의점보다 가격이 쌉니다.' },
        { jp: 'よる はちじすぎに スーパーへ いくと わりびきが おおいです。', romaji: 'yoru hachiji sugi ni suupaa e iku to waribiki ga ooi desu.', meaning: '밤 8시 넘어 슈퍼에 가면 할인 상품이 많습니다.' }
      ]
    },
    {
      id: 'n_225', category: 'noun', jp: 'デパート', kanji: null, romaji: 'depaato', meaning: '백화점', emoji: '🏬',
      situation: ['쇼핑·편의점'], level: 2,
      kanjiNote: 'デパートメントストア(Department Store)의 줄임말',
      collocations: [{ jp: 'デパートの ちか', meaning: '백화점 지하' }, { jp: 'デパートで かいもの', meaning: '백화점에서 쇼핑' }],
      examples: [
        { jp: 'デパートの ちかで おみやげの おかしを かいました。', romaji: 'depaato no chika de omiyage no okashi o kaimashita.', meaning: '백화점 지하에서 선물용 과자를 샀습니다.' },
        { jp: 'しゅうまつは デパートが とても にぎやかです。', romaji: 'shuumatsu wa depaato ga totemo nigiyaka desu.', meaning: '주말에는 백화점이 매우 활기찹니다.' },
        { jp: 'デパートの おくじょうから まちが みわたせます。', romaji: 'depaato no okujou kara machi ga miwatasemasu.', meaning: '백화점 옥상에서 시내를 내려다볼 수 있습니다.' }
      ]
    },
    {
      id: 'n_226', category: 'noun', jp: 'こうえん', kanji: '公園', romaji: 'kouen', meaning: '공원', emoji: '🌳',
      situation: ['일상대화'], level: 2,
      kanjiNote: '公(공평할 공) + 園(동산 원)',
      collocations: [{ jp: 'こうえんを さんぽする', meaning: '공원을 산책하다' }, { jp: 'おおきい こうえん', meaning: '큰 공원' }],
      examples: [
        { jp: 'てんきが いいので こうえんで おべんとうを たべます。', romaji: 'tenki ga ii node kouen de obentou o tabemasu.', meaning: '날씨가 좋으니 공원에서 도시락을 먹습니다.' },
        { jp: 'うえのこうえんは さくらが ゆうめいです。', romaji: 'ueno kouen wa sakura ga yuumei desu.', meaning: '우에노 공원은 벚꽃이 유명합니다.' },
        { jp: 'こうえんの ベンチで すこし やすみましょう。', romaji: 'kouen no benchi de sukoshi yasumimashou.', meaning: '공원 벤치에서 조금 쉽시다.' }
      ]
    },
    {
      id: 'n_227', category: 'noun', jp: 'いざかや', kanji: '居酒屋', romaji: 'izakaya', meaning: '이자카야 (일본식 선술집)', emoji: '🏮',
      situation: ['이자카야', '일상대화'], level: 2,
      kanjiNote: '居(살 거) + 酒(술 주) + 屋(집 옥)',
      collocations: [{ jp: 'いざかやに いく', meaning: '이자카야에 가다' }, { jp: 'えきまえの いざかや', meaning: '역 앞 이자카야' }],
      examples: [
        { jp: 'しごとの あとで どうりょうと いざかやに いきました。', romaji: 'shigoto no ato de douryou to izakaya ni ikimashita.', meaning: '퇴근 후에 동료와 이자카야에 갔습니다.' },
        { jp: 'この いざかやは やきとりと ビールが おいしいです。', romaji: 'kono izakaya wa yakitori to biiru ga oishii desu.', meaning: '이 이자카야는 닭꼬치와 맥주가 맛있습니다.' },
        { jp: 'きんようびの よるは いざかやが どこも いっぱいです。', romaji: 'kinyoubi no yoru wa izakaya ga doko mo ippai desu.', meaning: '금요일 밤에는 이자카야가 어디든 꽉 찹니다.' }
      ]
    },
    {
      id: 'n_228', category: 'noun', jp: 'おべんとう', kanji: 'お弁当', romaji: 'obentou', meaning: '도시락', emoji: '🍱',
      situation: ['쇼핑·편의점', '지하철에서', '식당·카페'], level: 2,
      kanjiNote: 'お + 弁(힘쓸 변) + 当(마땅 당)',
      collocations: [{ jp: 'えきべん', meaning: '역 도시락(에키벤)' }, { jp: 'おべんとうを かう', meaning: '도시락을 사다' }],
      examples: [
        { jp: 'しんかんせんの なかで おべんとうを たべます。', romaji: 'shinkansen no naka de obentou o tabemasu.', meaning: '신칸센 안에서 도시락을 먹습니다.' },
        { jp: 'コンビニの おべんとうは しゅるいが ほうふです。', romaji: 'konbini no obentou wa shurui ga houfu desu.', meaning: '편의점 도시락은 종류가 풍부합니다.' },
        { jp: 'おべんとうを あたためて もらえますか。', romaji: 'obentou o atatamete moraemasu ka.', meaning: '도시락을 데워 주실 수 있나요?' }
      ]
    },
    {
      id: 'n_229', category: 'noun', jp: 'みそしる', kanji: '味噌汁', romaji: 'misoshiru', meaning: '된장국 (미소시루)', emoji: '🥣',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '味(맛 미) + 噌(시끄러울 증/된장 소) + 汁(국물 즙)',
      collocations: [{ jp: 'あたたかい みそしる', meaning: '따뜻한 된장국' }, { jp: 'みそしるを のむ', meaning: '된장국을 마시다' }],
      examples: [
        { jp: 'あさごはんに ごはんと みそしるを たべます。', romaji: 'asagohan ni gohan to misoshiru o tabemasu.', meaning: '아침밥으로 밥과 된장국을 먹습니다.' },
        { jp: 'この ていしょくは みそしるが おかわり じゆうです。', romaji: 'kono teishoku wa misoshiru ga okawari jiyuu desu.', meaning: '이 정식은 된장국 리필이 자유입니다.' },
        { jp: 'とうふと わかめの みそしるが すきです。', romaji: 'toufu to wakame no misoshiru ga suki desu.', meaning: '두부와 미역이 들어간 된장국을 좋아합니다.' }
      ]
    },
    {
      id: 'n_230', category: 'noun', jp: 'すし', kanji: '寿司', romaji: 'sushi', meaning: '초밥 (스시)', emoji: '🍣',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '寿(목숨 수) + 司(맡을 사) — 축복을 기원하는 취음 한자',
      collocations: [{ jp: 'かいてんずし', meaning: '회전초밥' }, { jp: 'おすしを たべる', meaning: '초밥을 먹다' }],
      examples: [
        { jp: 'にほんに きたら おいしい おすしが たべたいです。', romaji: 'nihon ni kitara oishii osushi ga tabetai desu.', meaning: '일본에 오면 맛있는 초밥을 먹고 싶습니다.' },
        { jp: 'かぞくで かいてんずしに いきました。', romaji: 'kazoku de kaitenzushi ni ikimashita.', meaning: '가족끼리 회전초밥집에 갔습니다.' },
        { jp: 'サーモンと まぐろの おすしが いちばん にんきです。', romaji: 'saamon to maguro no osushi ga ichiban ninki desu.', meaning: '연어와 참치 초밥이 가장 인기입니다.' }
      ]
    },
    {
      id: 'n_231', category: 'noun', jp: 'うどん', kanji: null, romaji: 'udon', meaning: '우동', emoji: '🍲',
      situation: ['식당·카페'], level: 2,
      kanjiNote: '보통 히라가나로 표기 (한자: 饂飩)',
      collocations: [{ jp: 'きつねうどん', meaning: '유부우동' }, { jp: 'うどんや', meaning: '우동 가게' }],
      examples: [
        { jp: 'さむい ひには あたたかい うどんが おいしいです。', romaji: 'samui hi ni wa atatakai udon ga oishii desu.', meaning: '추운 날에는 따뜻한 우동이 맛있습니다.' },
        { jp: 'てんぷらうどんを ひとつ おねがいします。', romaji: 'tenpura udon o hitotsu onegaishimasu.', meaning: '튀김우동 하나 부탁드립니다.' },
        { jp: 'この みせの うどんは コシが あって おいしいです。', romaji: 'kono mise no udon wa koshi ga atte oishii desu.', meaning: '이 가게 우동은 면발이 쫄깃해서 맛있습니다.' }
      ]
    },
    {
      id: 'n_232', category: 'noun', jp: 'そば', kanji: '蕎麦', romaji: 'soba', meaning: '메밀국수 (소바)', emoji: '🥢',
      situation: ['식당·카페'], level: 2,
      kanjiNote: '蕎(메밀 교) + 麦(보리 맥) — 보통 히라가나 표기',
      collocations: [{ jp: 'ざるそば', meaning: '판메밀(자루소바)' }, { jp: '年越しそば', meaning: '연말에 먹는 소바' }],
      examples: [
        { jp: 'なつは つめたい ざるそばを よく たべます。', romaji: 'natsu wa tsumetai zarusoba o yoku tabemasu.', meaning: '여름에는 시원한 자루소바를 자주 먹습니다.' },
        { jp: 'えきの ホームに たちぐいそばの みせが あります。', romaji: 'eki no hoomu ni tachiguisoba no mise ga arimasu.', meaning: '역 승강장에 서서 먹는 소바 가게가 있습니다.' },
        { jp: 'そばアレルギーが ある ひとが いるので ちゅういします。', romaji: 'soba arerugii ga aru hito ga iru node chuui shimasu.', meaning: '메밀 알레르기가 있는 사람이 있으므로 주의합니다.' }
      ]
    },
    {
      id: 'n_233', category: 'noun', jp: 'カレー', kanji: null, romaji: 'karee', meaning: '카레', emoji: '🍛',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Curry)',
      collocations: [{ jp: 'カレーライス', meaning: '카레라이스' }, { jp: 'カツカレー', meaning: '돈가스 카레' }],
      examples: [
        { jp: 'ひるごはんに カツカレーを たべました。', romaji: 'hirugohan ni katsukaree o tabemashita.', meaning: '점심밥으로 돈가스 카레를 먹었습니다.' },
        { jp: 'からい カレーと あまい カレー、どちらが いいですか。', romaji: 'karai karee to amai karee, dochira ga ii desu ka.', meaning: '매운 카레와 순한 카레 중 어느 쪽이 좋으세요?' },
        { jp: 'にほんの カレーは こどもから おとなまで にんきです。', romaji: 'nihon no karee wa kodomo kara otona made ninki desu.', meaning: '일본 카레는 어린이부터 어른까지 인기입니다.' }
      ]
    },
    {
      id: 'n_234', category: 'noun', jp: 'ケーキ', kanji: null, romaji: 'keeki', meaning: '케이크', emoji: '🍰',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '가타카나 외래어 (Cake)',
      collocations: [{ jp: 'ケーキセット', meaning: '케이크 세트' }, { jp: 'たんじょうびケーキ', meaning: '생일 케이크' }],
      examples: [
        { jp: 'カフェで コーヒーと ケーキセットを たのみました。', romaji: 'kafe de koohii to keeki setto o tanomimashita.', meaning: '카페에서 커피와 케이크 세트를 시켰습니다.' },
        { jp: 'いちごの ショートケーキが いちばん すきです。', romaji: 'ichigo no shootokeeki ga ichiban suki desu.', meaning: '딸기 쇼트케이크를 가장 좋아합니다.' },
        { jp: 'コンビニの ケーキも レベルが たかいです。', romaji: 'konbini no keeki mo reberu ga takai desu.', meaning: '편의점 케이크도 수준이 높습니다.' }
      ]
    },
    {
      id: 'n_235', category: 'noun', jp: 'ジュース', kanji: null, romaji: 'juusu', meaning: '주스', emoji: '🧃',
      situation: ['식당·카페', '쇼핑·편의점', '이자카야'], level: 2,
      kanjiNote: '가타카나 외래어 (Juice)',
      collocations: [{ jp: 'オレンジジュース', meaning: '오렌지 주스' }, { jp: 'りんごジュース', meaning: '사과 주스' }],
      examples: [
        { jp: 'こどもに オレンジジュースを ひとつ ください。', romaji: 'kodomo ni orenji juusu o hitotsu kudasai.', meaning: '아이에게 줄 오렌지 주스 한 잔 주세요.' },
        { jp: 'じどうはんばいきで つめたい ジュースを かいました。', romaji: 'jidou hanbaiki de tsumetai juusu o kaimashita.', meaning: '자판기에서 시원한 주스를 샀습니다.' },
        { jp: 'この みせの フレッシュジュースは とても おいしいです。', romaji: 'kono mise no furesshu juusu wa totemo oishii desu.', meaning: '이 가게의 생과일 주스는 매우 맛있습니다.' }
      ]
    },
    {
      id: 'n_236', category: 'noun', jp: 'ぎゅうにゅう', kanji: '牛乳', romaji: 'gyuunyuu', meaning: '우유', emoji: '🥛',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: '牛(소 우) + 乳(젖 유)',
      collocations: [{ jp: 'つめたい ぎゅうにゅう', meaning: '차가운 우유' }, { jp: 'コーヒーに ぎゅうにゅうを いれる', meaning: '커피에 우유를 넣다' }],
      examples: [
        { jp: 'まいあさ つめたい ぎゅうにゅうを いっぱい のみます。', romaji: 'maiasa tsumetai gyuunyuu o ippai nomimasu.', meaning: '매일 아침 차가운 우유를 한 잔 마십니다.' },
        { jp: 'おんせんの あとで のむ ぎゅうにゅうは さいこうです。', romaji: 'onsen no ato de nomu gyuunyuu wa saikou desu.', meaning: '온천 후에 마시는 병우유는 최고입니다.' },
        { jp: 'スーパーで ぎゅうにゅうと パンを かいました。', romaji: 'suupaa de gyuunyuu to pan o kaimashita.', meaning: '슈퍼에서 우유와 빵을 샀습니다.' }
      ]
    },
    {
      id: 'n_237', category: 'noun', jp: 'しんかんせん', kanji: '新幹線', romaji: 'shinkansen', meaning: '신칸센 (일본 고속철도)', emoji: '🚅',
      situation: ['지하철에서', '공항'], level: 2,
      kanjiNote: '新(새 신) + 幹(줄기 간) + 線(줄 선)',
      collocations: [{ jp: 'しんかんせんに のる', meaning: '신칸센을 타다' }, { jp: 'しんかんせんの きっぷ', meaning: '신칸센 승차권' }],
      examples: [
        { jp: 'とうきょうから きょうとまで しんかんせんで いきました。', romaji: 'toukyou kara kyouto made shinkansen de ikimashita.', meaning: '도쿄에서 교토까지 신칸센으로 갔습니다.' },
        { jp: 'しんかんせんは はやくて とても かいてきです。', romaji: 'shinkansen wa hayakute totemo kaiteki desu.', meaning: '신칸센은 빠르고 매우 쾌적합니다.' },
        { jp: 'していせきの しんかんせんの きっぷを よやくしました。', romaji: 'shiteiseki no shinkansen no kippu o yoyaku shimashita.', meaning: '지정석 신칸센 표를 예약했습니다.' }
      ]
    },
    {
      id: 'n_238', category: 'noun', jp: 'かぞく / きょうだい', kanji: '兄弟', romaji: 'kyoudai', meaning: '형제 / 남매 / 자매', emoji: '👫',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '兄(맏 형) + 弟(아우 제)',
      collocations: [{ jp: 'きょうだいが いる', meaning: '형제자매가 있다' }, { jp: 'ひとりっこ', meaning: '외동' }],
      examples: [
        { jp: 'きょうだいは いますか。', romaji: 'kyoudai wa imasu ka.', meaning: '형제자매가 있나요?' },
        { jp: 'あにと いもうとが ひとりずつ います。', romaji: 'ani to imouto ga hitorizutsu imasu.', meaning: '오빠(형)와 여동생이 한 명씩 있습니다.' },
        { jp: 'わたしたち きょうだいは とても なかが いいです。', romaji: 'watashitachi kyoudai wa totemo naka ga ii desu.', meaning: '우리 형제자매는 사이가 매우 좋습니다.' }
      ]
    },
    {
      id: 'n_239', category: 'noun', jp: 'たんじょうび', kanji: '誕生日', romaji: 'tanjoubi', meaning: '생일', emoji: '🎂',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '誕(낳을 탄) + 生(날 생) + 日(날 일)',
      collocations: [{ jp: 'たんじょうびおめでとう', meaning: '생일 축하해' }, { jp: 'たんじょうびパーティー', meaning: '생일 파티' }],
      examples: [
        { jp: 'たんじょうびは いつですか。', romaji: 'tanjoubi wa itsu desu ka.', meaning: '생일이 언제인가요?' },
        { jp: 'らいしゅうの どようびは ともだちの たんじょうびです。', romaji: 'raishuu no doyoubi wa tomodachi no tanjoubi desu.', meaning: '다음 주 토요일은 친구 생일입니다.' },
        { jp: 'おたんじょうび おめでとうございます！', romaji: 'otanjoubi omedetou gozaimasu!', meaning: '생일 축하드립니다!' }
      ]
    },
    {
      id: 'n_240', category: 'noun', jp: 'プレゼント', kanji: null, romaji: 'purezento', meaning: '선물', emoji: '🎁',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '가타카나 외래어 (Present)',
      collocations: [{ jp: 'プレゼントを おくる', meaning: '선물을 보내다' }, { jp: 'プレゼントを えらぶ', meaning: '선물을 고르다' }],
      examples: [
        { jp: 'ともだちに たんじょうびプレゼントを かいました。', romaji: 'tomodachi ni tanjoubi purezento o kaimashita.', meaning: '친구에게 줄 생일 선물을 샀습니다.' },
        { jp: 'すてきな プレゼントを ありがとうございます。', romaji: 'sutekina purezento o arigatou gozaimasu.', meaning: '멋진 선물 감사합니다.' },
        { jp: 'プレゼントように きれいに つつんで ください。', romaji: 'purezentoyou ni kirei ni tsutsunde kudasai.', meaning: '선물용으로 예쁘게 포장해 주세요.' }
      ]
    },

    // ==================== 3레벨 (241 ~ 260) ====================
    {
      id: 'n_241', category: 'noun', jp: 'せんぱい', kanji: '先輩', romaji: 'senpai', meaning: '선배', emoji: '🧑‍🎓',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '先(먼저 선) + 輩(무리 배)',
      collocations: [{ jp: 'だいがくの せんぱい', meaning: '대학 선배' }, { jp: 'かいしゃの せんぱい', meaning: '회사 선배' }],
      examples: [
        { jp: 'たなかさんは わたしより にねん まえに はいった せんぱいです。', romaji: 'tanakasan wa watashi yori ninen mae ni haitta senpai desu.', meaning: '다나카 씨는 저보다 2년 먼저 들어온 선배입니다.' },
        { jp: 'わからない ことは せんぱいに そうだんします。', romaji: 'wakaranai koto wa senpai ni soudan shimasu.', meaning: '모르는 것은 선배에게 상의합니다.' },
        { jp: 'せんぱいが ランチを おごって くれました。', romaji: 'senpai ga ranchi o ogotte kuremashita.', meaning: '선배가 점심을 사 주었습니다.' }
      ]
    },
    {
      id: 'n_242', category: 'noun', jp: 'こうはい', kanji: '後輩', romaji: 'kouhai', meaning: '후배', emoji: '🙋‍♂️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '後(뒤 후) + 輩(무리 배)',
      collocations: [{ jp: 'かわいい こうはい', meaning: '귀여운 후배' }, { jp: 'こうはいの めんどうを みる', meaning: '후배를 챙기다' }],
      examples: [
        { jp: 'かれは わたしの だいがくの こうはいです。', romaji: 'kare wa watashi no daigaku no kouhai desu.', meaning: '그는 제 대학 후배입니다.' },
        { jp: 'あたらしく はいった こうはいに しごとを おしえます。', romaji: 'atarashiku haitta kouhai ni shigoto o oshiemasu.', meaning: '새로 들어온 후배에게 일을 가르칩니다.' },
        { jp: 'こうはいと いっしょに いざかやへ いきます。', romaji: 'kouhai to issho ni izakaya e ikimasu.', meaning: '후배와 함께 이자카야에 갑니다.' }
      ]
    },
    {
      id: 'n_243', category: 'noun', jp: 'どうりょう', kanji: '同僚', romaji: 'douryou', meaning: '동료 (직장 동료)', emoji: '🤝',
      situation: ['새로운 만남·자기소개', '일상대화', '이자카야'], level: 3,
      kanjiNote: '同(같을 동) + 僚(동료 료)',
      collocations: [{ jp: 'かいしゃの どうりょう', meaning: '회사 동료' }, { jp: 'どうりょうと のみに いく', meaning: '동료와 한잔하러 가다' }],
      examples: [
        { jp: 'しごとが おわってから どうりょうと ばんごはんを たべます。', romaji: 'shigoto ga owatte kara douryou to bangohan o tabemasu.', meaning: '일이 끝난 뒤 동료와 저녁밥을 먹습니다.' },
        { jp: 'しんせつな どうりょうが 多くて たすかって います。', romaji: 'shinsetsuna douryou ga ookute tasukatte imasu.', meaning: '친절한 동료가 많아서 큰 도움이 됩니다.' },
        { jp: 'どうりょうの けっこんしきに しゅっせきしました。', romaji: 'douryou no kekkonshiki ni shusseki shimashita.', meaning: '동료의 결혼식에 참석했습니다.' }
      ]
    },
    {
      id: 'n_244', category: 'noun', jp: 'てんいん', kanji: '店員', romaji: 'tenin', meaning: '점원 / 매장 직원', emoji: '🧑‍💼',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 3,
      kanjiNote: '店(가게 점) + 員(인원 원)',
      collocations: [{ jp: 'てんいんに きく', meaning: '점원에게 묻다' }, { jp: 'コンビニの てんいん', meaning: '편의점 직원' }],
      examples: [
        { jp: 'わからない ことが あれば てんいんに きいて ください。', romaji: 'wakaranai koto ga areba tenin ni kiite kudasai.', meaning: '모르는 것이 있으면 점원에게 물어보세요.' },
        { jp: 'その おみせの てんいんは とても ていねいでした。', romaji: 'sono omise no tenin wa totemo teinei deshita.', meaning: '그 가게 점원은 매우 정중했습니다.' },
        { jp: 'てんいんさんに おすすめの メニューを ききました。', romaji: 'teninsan ni osusume no menyuu o kikimashita.', meaning: '점원분께 추천 메뉴를 물었습니다.' }
      ]
    },
    {
      id: 'n_245', category: 'noun', jp: 'えきいん', kanji: '駅員', romaji: 'ekiin', meaning: '역무원', emoji: '👮‍♂️',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '駅(역 역) + 員(인원 원)',
      collocations: [{ jp: 'えきいんに たずねる', meaning: '역무원에게 묻다' }, { jp: 'えきいんしつ', meaning: '역무실' }],
      examples: [
        { jp: 'のりかえが わからないので えきいんに ききました。', romaji: 'norikae ga wakaranai node ekiin ni kikimashita.', meaning: '환승을 몰라서 역무원에게 물었습니다.' },
        { jp: 'きっぷを なくした ときは かいさつの えきいんに はなします。', romaji: 'kippu o nakushita toki wa kaisatsu no ekiin ni hanashimasu.', meaning: '표를 잃어버렸을 때는 개찰구 역무원에게 말합니다.' },
        { jp: 'えきいんさんが しんせつに あんないして くれました。', romaji: 'ekiinsan ga shinsetsu ni annai shite kuremashita.', meaning: '역무원분이 친절하게 안내해 주셨습니다.' }
      ]
    },
    {
      id: 'n_246', category: 'noun', jp: 'じどうはんばいき', kanji: '自動販売機', romaji: 'jidou hanbaiki', meaning: '자동판매기 (자판기)', emoji: '🥤',
      situation: ['지하철에서', '일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '自(스스로 자) + 動(움직일 동) + 販(팔 판) + 売(팔 매) + 機(틀 기)',
      collocations: [{ jp: 'じどうはんばいきで かう', meaning: '자판기에서 사다' }, { jp: 'のみものの じどうはんばいき', meaning: '음료 자판기' }],
      examples: [
        { jp: 'にほんは どこにでも じどうはんばいきが あります。', romaji: 'nihon wa doko ni demo jidou hanbaiki ga arimasu.', meaning: '일본은 어디에나 자동판매기가 있습니다.' },
        { jp: 'じどうはんばいきで あたたかい おちゃを かいました。', romaji: 'jidou hanbaiki de atatakai ocha o kaimashita.', meaning: '자판기에서 따뜻한 차를 샀습니다.' },
        { jp: 'さいきんは ICカードが つかえる じどうはんばいきが おおいです。', romaji: 'saikin wa aishii kaado ga tsukaeru jidou hanbaiki ga ooi desu.', meaning: '최근에는 교통카드를 쓸 수 있는 자판기가 많습니다.' }
      ]
    },
    {
      id: 'n_247', category: 'noun', jp: 'エスカレーター', kanji: null, romaji: 'esukareetaa', meaning: '에스컬레이터', emoji: '🪜',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Escalator)',
      collocations: [{ jp: 'エスカレーターに のる', meaning: '에스컬레이터를 타다' }, { jp: 'くだりエスカレーター', meaning: '내려가는 에스컬레이터' }],
      examples: [
        { jp: 'スーツケースが おもいので エスカレーターを つかいます。', romaji: 'suutsukeesu ga omoi node esukareetaa o tsukaimasu.', meaning: '캐리어가 무거우니 에스컬레이터를 이용합니다.' },
        { jp: 'エスカレーターでは あるかずに たちどまって のります。', romaji: 'esukareetaa de wa arukazu ni tachidomatte norimasu.', meaning: '에스컬레이터에서는 걷지 않고 서서 탑니다.' },
        { jp: 'みぎがわの エスカレーターで にかいへ あがります。', romaji: 'migigawa no esukareetaa de nikai e agarimasu.', meaning: '오른쪽 에스컬레이터로 2층으로 올라갑니다.' }
      ]
    },
    {
      id: 'n_248', category: 'noun', jp: 'エレベーター', kanji: null, romaji: 'erebeetaa', meaning: '엘리베이터', emoji: '🛗',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Elevator)',
      collocations: [{ jp: 'エレベーターで いく', meaning: '엘리베이터로 가다' }, { jp: 'エレベーターの まえ', meaning: '엘리베이터 앞' }],
      examples: [
        { jp: 'おおきい にもつが ある ときは エレベーターが べんりです。', romaji: 'ookii nimotsu ga aru toki wa erebeetaa ga benri desu.', meaning: '큰 짐이 있을 때는 엘리베이터가 편리합니다.' },
        { jp: 'かいさつを でて ひだりに エレベーターが あります。', romaji: 'kaisatsu o dete hidari ni erebeetaa ga arimasu.', meaning: '개찰구를 나와 왼쪽에 엘리베이터가 있습니다.' },
        { jp: 'エレベーターで ごかいまで あがって ください。', romaji: 'erebeetaa de gokai made agatte kudasai.', meaning: '엘리베이터로 5층까지 올라가 주세요.' }
      ]
    },
    {
      id: 'n_249', category: 'noun', jp: 'かいだん', kanji: '階段', romaji: 'kaidan', meaning: '계단', emoji: '🪜',
      situation: ['지하철에서', '일상대화'], level: 3,
      kanjiNote: '階(섬돌 계) + 段(층계 단)',
      collocations: [{ jp: 'かいだんを のぼる', meaning: '계단을 올라가다' }, { jp: 'かいだんを おりる', meaning: '계단을 내려가다' }],
      examples: [
        { jp: 'けんこうの ために なるべく かいだんを つかいます。', romaji: 'kenkou no tame ni narubeku kaidan o tsukaimasu.', meaning: '건강을 위해 가급적 계단을 이용합니다.' },
        { jp: 'この かいだんを おりると ホームに でます。', romaji: 'kono kaidan o oriru to hoomu ni demasu.', meaning: '이 계단을 내려가면 승강장이 나옵니다.' },
        { jp: 'あしもとに きを つけて かいだんを おりて ください。', romaji: 'ashimoto ni ki o tsukete kaidan o orite kudasai.', meaning: '발밑을 조심해서 계단을 내려가 주세요.' }
      ]
    },
    {
      id: 'n_250', category: 'noun', jp: 'おうだんほどう', kanji: '横断歩道', romaji: 'oudan hodou', meaning: '횡단보도', emoji: '🚶',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '横(가로 횡) + 断(끊을 단) + 歩(걸음 보) + 道(길 도)',
      collocations: [{ jp: 'おうだんほどうを わたる', meaning: '횡단보도를 건너다' }, { jp: 'まえの おうだんほどう', meaning: '앞쪽 횡단보도' }],
      examples: [
        { jp: 'えきの まえの おうだんほどうを わたります。', romaji: 'eki no mae no oudan hodou o watarimasu.', meaning: '역 앞 횡단보도를 건넙니다.' },
        { jp: 'しんごうが あおに なってから おうだんほどうを わたって ください。', romaji: 'shingou ga ao ni natte kara oudan hodou o watatte kudasai.', meaning: '신호등이 초록불이 된 뒤에 횡단보도를 건너 주세요.' },
        { jp: 'おうだんほどうの むこうに カフェが あります。', romaji: 'oudan hodou no mukou ni kafe ga arimasu.', meaning: '횡단보도 건너편에 카페가 있습니다.' }
      ]
    },
    {
      id: 'n_251', category: 'noun', jp: 'しんごう', kanji: '信号', romaji: 'shingou', meaning: '신호등 / 신호', emoji: '🚦',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '信(믿을 신) + 号(부르짖을/기호 호)',
      collocations: [{ jp: 'しんごうを まがる', meaning: '신호등에서 돌다' }, { jp: 'あおしんごう', meaning: '초록불' }],
      examples: [
        { jp: 'ふたつめの しんごうを みぎに まがって ください。', romaji: 'futatsume no shingou o migi ni magatte kudasai.', meaning: '두 번째 신호등에서 오른쪽으로 돌아 주세요.' },
        { jp: 'しんごうが あかに かわりました。', romaji: 'shingou ga aka ni kawarimashita.', meaning: '신호등이 빨간불로 바뀌었습니다.' },
        { jp: 'あの しんごうの かどに コンビニが あります。', romaji: 'ano shingou no kado ni konbini ga arimasu.', meaning: '저 신호등 모퉁이에 편의점이 있습니다.' }
      ]
    },
    {
      id: 'n_252', category: 'noun', jp: 'かど', kanji: '角', romaji: 'kado', meaning: '모퉁이 / 코너', emoji: '📐',
      situation: ['일상대화', '지하철에서'], level: 3,
      kanjiNote: '角(뿔/모서리 각)',
      collocations: [{ jp: 'かどを まがる', meaning: '모퉁이를 돌다' }, { jp: 'かどの おみせ', meaning: '모퉁이 가게' }],
      examples: [
        { jp: 'つぎの かどを ひだりに まがると えきが みえます。', romaji: 'tsugi no kado o hidari ni magaru to eki ga miemasu.', meaning: '다음 모퉁이에서 왼쪽으로 돌면 역이 보입니다.' },
        { jp: 'かどに ある パンやは いつも いい においが します。', romaji: 'kado ni aru panya wa itsumo ii nioi ga shimasu.', meaning: '모퉁이에 있는 빵집은 항상 좋은 냄새가 납니다.' },
        { jp: 'テーブルの かどに あたまを ぶつけないように して ください。', romaji: 'teeburu no kado ni atama o butsukenai you ni shite kudasai.', meaning: '테이블 모서리에 머리를 부딪치지 않도록 조심하세요.' }
      ]
    },
    {
      id: 'n_253', category: 'noun', jp: 'まちあいしつ', kanji: '待合室', romaji: 'machiaishitsu', meaning: '대합실 / 대기실', emoji: '🛋️',
      situation: ['공항', '지하철에서'], level: 3,
      kanjiNote: '待(기다릴 대) + 合(합할 합) + 室(방 실)',
      collocations: [{ jp: 'えきの まちあいしつ', meaning: '역 대합실' }, { jp: 'まちあいしつで まつ', meaning: '대합실에서 기다리다' }],
      examples: [
        { jp: 'さむいので まちあいしつで でんしゃを まちましょう。', romaji: 'samui node machiaishitsu de densha o machimashou.', meaning: '추우니까 대합실에서 전철을 기다립시다.' },
        { jp: 'とうじょうぐちの まえの まちあいしつに います。', romaji: 'toujouguchi no mae no machiaishitsu ni imasu.', meaning: '탑승구 앞 대기실에 있습니다.' },
        { jp: 'まちあいしつには むりょうの Wi-Fiが あります。', romaji: 'machiaishitsu ni wa muryou no waifai ga arimasu.', meaning: '대합실에는 무료 와이파이가 있습니다.' }
      ]
    },
    {
      id: 'n_254', category: 'noun', jp: 'れんらくバス / シャトルバス', kanji: null, romaji: 'shatoru basu', meaning: '셔틀버스 (연결 버스)', emoji: '🚐',
      situation: ['공항', '지하철에서'], level: 3,
      kanjiNote: '가타카나 외래어 (Shuttle Bus)',
      collocations: [{ jp: 'むりょうシャトルバス', meaning: '무료 셔틀버스' }, { jp: 'ターミナルかん シャトルバス', meaning: '터미널 간 셔틀버스' }],
      examples: [
        { jp: 'くうこうと ホテルの あいだに むりょうシャトルバスが あります。', romaji: 'kuukou to hoteru no aida ni muryou shatoru basu ga arimasu.', meaning: '공항과 호텔 사이에 무료 셔틀버스가 있습니다.' },
        { jp: 'シャトルバスは にじゅっぷんおきに でて います。', romaji: 'shatoru basu wa nijuppun oki ni dete imasu.', meaning: '셔틀버스는 20분 간격으로 운행합니다.' },
        { jp: 'だいにターミナルへは シャトルバスで いどうします。', romaji: 'daini taaminaru e wa shatoru basu de idou shimasu.', meaning: '제2터미널로는 셔틀버스로 이동합니다.' }
      ]
    },
    {
      id: 'n_255', category: 'noun', jp: 'おしらせ / アナウンス', kanji: null, romaji: 'anaunsu', meaning: '안내 방송 / 공지', emoji: '📢',
      situation: ['공항', '지하철에서', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Announce)',
      collocations: [{ jp: 'くうこうの アナウンス', meaning: '공항 안내 방송' }, { jp: 'アナウンスを きく', meaning: '안내 방송을 듣다' }],
      examples: [
        { jp: 'ただいま とうじょうの アナウンスが ながれました。', romaji: 'tadaima toujou no anaunsu ga nagaremashita.', meaning: '방금 탑승 안내 방송이 나왔습니다.' },
        { jp: 'えきの アナウンスを よく きいて ください。', romaji: 'eki no anaunsu o yoku kiite kudasai.', meaning: '역 안내 방송을 잘 들어 주세요.' },
        { jp: 'かんこくごの アナウンスも ながれるので あんしんです。', romaji: 'kankokugo no anaunsu mo nagareru node anshin desu.', meaning: '한국어 안내 방송도 나오기 때문에 안심됩니다.' }
      ]
    },
    {
      id: 'n_256', category: 'noun', jp: 'グラス', kanji: null, romaji: 'gurasu', meaning: '유리잔 / 맥주잔', emoji: '🥛',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '가타카나 외래어 (Glass)',
      collocations: [{ jp: 'グラスビール', meaning: '잔맥주' }, { jp: 'グラスを こうかんする', meaning: '잔을 교환하다' }],
      examples: [
        { jp: 'なまビールは ジョッキと グラス、どちらに しますか。', romaji: 'namabiiru wa jokki to gurasu, dochira ni shimasu ka.', meaning: '생맥주는 큰 잔(조끼)과 작은 잔(글라스) 중 어느 쪽으로 하시겠어요?' },
        { jp: 'すみません、あたらしい グラスを ひとつ ください。', romaji: 'sumimasen, atarashii gurasu o hitotsu kudasai.', meaning: '실례합니다, 새 유리잔 하나 주세요.' },
        { jp: 'ひえた グラスに ビールを そそぎます。', romaji: 'hieta gurasu ni biiru o sosogimasu.', meaning: '차갑게 식힌 잔에 맥주를 따릅니다.' }
      ]
    },
    {
      id: 'n_257', category: 'noun', jp: 'ジョッキ', kanji: null, romaji: 'jokki', meaning: '생맥주 큰 잔 (손잡이 잔)', emoji: '🍺',
      situation: ['이자카야'], level: 3,
      kanjiNote: '가타카나 외래어 (Jug에서 유래)',
      collocations: [{ jp: 'なまビール中ジョッキ', meaning: '생맥주 중간 크기 잔' }, { jp: 'キンキンに ひえた ジョッキ', meaning: '꽁꽁 얼린 맥주잔' }],
      examples: [
        { jp: 'なまビールの ちゅうジョッキを みっつ おねがいします。', romaji: 'namabiiru no chuu jokki o mittsu onegaishimasu.', meaning: '생맥주 중(中) 사이즈 세 잔 부탁드립니다.' },
        { jp: 'キンキンに ひえた ジョッキの ビールは さいこうです。', romaji: 'kinkin ni hieta jokki no biiru wa saikou desu.', meaning: '아주 차갑게 식힌 잔에 담긴 맥주는 최고입니다.' },
        { jp: 'だいジョッキは とても おおきくて おもいです。', romaji: 'dai jokki wa totemo ookikute omoi desu.', meaning: '대(大) 사이즈 잔은 매우 크고 무겁습니다.' }
      ]
    },
    {
      id: 'n_258', category: 'noun', jp: 'さかな / つまみ / おかず', kanji: 'おかず', romaji: 'okazu', meaning: '반찬', emoji: '🍱',
      situation: ['식당·카페', '쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '보통 히라가나로 표기',
      collocations: [{ jp: 'ごはんの おかず', meaning: '밥반찬' }, { jp: 'おそうざい', meaning: '마트·편의점 반찬 코너' }],
      examples: [
        { jp: 'スーパーで ばんごはんの おかずを かいました。', romaji: 'suupaa de bangohan no okazu o kaimashita.', meaning: '슈퍼에서 저녁 반찬을 샀습니다.' },
        { jp: 'この やきざかなは ごはんの おかずに ぴったりです。', romaji: 'kono yakizakana wa gohan no okazu ni pittari desu.', meaning: '이 생선구이는 밥반찬으로 딱입니다.' },
        { jp: 'おべんとうの おかずを まいあさ つくります。', romaji: 'obentou no okazu o maiasa tsukurimasu.', meaning: '도시락 반찬을 매일 아침 만듭니다.' }
      ]
    },
    {
      id: 'n_259', category: 'noun', jp: 'デザート', kanji: null, romaji: 'dezaato', meaning: '디저트 / 후식', emoji: '🍨',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Dessert)',
      collocations: [{ jp: 'しょくごの デザート', meaning: '식후 디저트' }, { jp: 'デザートメニュー', meaning: '디저트 메뉴' }],
      examples: [
        { jp: 'しょくごに デザートは いかがですか。', romaji: 'shokugo ni dezaato wa ikaga desu ka.', meaning: '식사 후에 디저트는 어떠신가요?' },
        { jp: 'おなかいっぱいですが、デザートは べつばらです。', romaji: 'onaka ippai desu ga, dezaato wa betsubara desu.', meaning: '배가 부르지만 디저트 배는 따로 있습니다.' },
        { jp: 'まっちゃアイスの デザートを たのみました。', romaji: 'maccha aisu no dezaato o tanomimashita.', meaning: '말차 아이스크림 디저트를 시켰습니다.' }
      ]
    },
    {
      id: 'n_260', category: 'noun', jp: 'おみやげや', kanji: 'お土産屋', romaji: 'omiyageya', meaning: '기념품 가게', emoji: '🏪',
      situation: ['쇼핑·편의점', '공항'], level: 3,
      kanjiNote: 'お + 土(흙 토) + 産(낳을 산) + 屋(집 옥)',
      collocations: [{ jp: 'くうこうの おみやげや', meaning: '공항 기념품 가게' }, { jp: 'えきの おみやげや', meaning: '역 기념품 가게' }],
      examples: [
        { jp: 'えきの なかに おおきい おみやげやが あります。', romaji: 'eki no naka ni ookii omiyageya ga arimasu.', meaning: '역 안에 큰 기념품 가게가 있습니다.' },
        { jp: 'ひこうきに のる まえに おみやげやに よります。', romaji: 'hikouki ni noru mae ni omiyageya ni yorimasu.', meaning: '비행기 타기 전에 기념품 가게에 들릅니다.' },
        { jp: 'おみやげやで とうきょうばななを かいました。', romaji: 'omiyageya de toukyou banana o kaimashita.', meaning: '기념품 가게에서 도쿄 바나나를 샀습니다.' }
      ]
    },

    // ==================== 4레벨 (261 ~ 280) ====================
    {
      id: 'n_261', category: 'noun', jp: 'かんこうきゃく', kanji: '観光客', romaji: 'kankoukyaku', meaning: '관광객', emoji: '📸',
      situation: ['공항', '지하철에서', '일상대화'], level: 4,
      kanjiNote: '観(볼 관) + 光(빛 광) + 客(손 객)',
      collocations: [{ jp: 'がいこくじん かんこうきゃく', meaning: '외국인 관광객' }, { jp: 'かんこうきゃくで にぎわう', meaning: '관광객으로 붐비다' }],
      examples: [
        { jp: 'きょうとは いちねんじゅう かんこうきゃくが おおいです。', romaji: 'kyouto wa ichinenjuu kankoukyaku ga ooi desu.', meaning: '교토는 일 년 내내 관광객이 많습니다.' },
        { jp: 'かんこうきゃくむけの パンフレットが おいて あります。', romaji: 'kankoukyaku muke no panfuretto ga oite arimasu.', meaning: '관광객을 위한 안내 팸플릿이 놓여 있습니다.' },
        { jp: 'さいきんは かんこくからの かんこうきゃくが ふえて います。', romaji: 'saikin wa kankoku kara no kankoukyaku ga fuete imasu.', meaning: '최근에는 한국에서 오는 관광객이 늘고 있습니다.' }
      ]
    },
    {
      id: 'n_262', category: 'noun', jp: 'がいこくじん', kanji: '外国人', romaji: 'gaikokujin', meaning: '외국인', emoji: '🌐',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 4,
      kanjiNote: '外(바깥 외) + 国(나라 국) + 人(사람 인)',
      collocations: [{ jp: 'がいこくじんりょこうしゃ', meaning: '외국인 여행자' }, { jp: 'がいこくじんの ともだち', meaning: '외국인 친구' }],
      examples: [
        { jp: 'この まちには がいこくじんが たくさん すんで います。', romaji: 'kono machi ni wa gaikokujin ga takusan sunde imasu.', meaning: '이 동네에는 외국인이 많이 살고 있습니다.' },
        { jp: 'がいこくじんにも わかりやすい あんないばんが あります。', romaji: 'gaikokujin ni mo wakariyasui annaiban ga arimasu.', meaning: '외국인에게도 알기 쉬운 안내판이 있습니다.' },
        { jp: 'がいこくじんの ともだちと にほんごで はなします。', romaji: 'gaikokujin no tomodachi to nihongo de hanashimasu.', meaning: '외국인 친구와 일본어로 대화합니다.' }
      ]
    },
    {
      id: 'n_263', category: 'noun', jp: 'りゅうがくせい', kanji: '留学生', romaji: 'ryuugakusei', meaning: '유학생', emoji: '🎓',
      situation: ['새로운 만남·자기소개'], level: 4,
      kanjiNote: '留(머무를 류) + 学(배울 학) + 生(날 생)',
      collocations: [{ jp: 'かんこくからの りゅうがくせい', meaning: '한국에서 온 유학생' }, { jp: 'りゅうがくせいせいかつ', meaning: '유학생 생활' }],
      examples: [
        { jp: 'わたしは とうきょうの だいがくの りゅうがくせいです。', romaji: 'watashi wa toukyou no daigaku no ryuugakusei desu.', meaning: '저는 도쿄의 대학 유학생입니다.' },
        { jp: 'りゅうがくせいの こうりゅうかいが らいしゅう あります。', romaji: 'ryuugakusei no kouryūkai ga raishuu arimasu.', meaning: '유학생 교류회가 다음 주에 있습니다.' },
        { jp: 'りゅうがくせいは びじゅつかんが むりょうに なる ことが あります。', romaji: 'ryuugakusei wa bijutsukan ga muryou ni naru koto ga arimasu.', meaning: '유학생은 미술관이 무료가 되는 경우가 있습니다.' }
      ]
    },
    {
      id: 'n_264', category: 'noun', jp: 'じゅうしょ', kanji: '住所', romaji: 'juusho', meaning: '주소', emoji: '📍',
      situation: ['공항', '일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: '住(살 주) + 所(곳 소)',
      collocations: [{ jp: 'じゅうしょを かく', meaning: '주소를 적다' }, { jp: 'ホテルの じゅうしょ', meaning: '호텔 주소' }],
      examples: [
        { jp: 'ここに おなまえと ごじゅうしょを おかき ください。', romaji: 'koko ni onamae to gojuusho o okaki kudasai.', meaning: '여기에 성함과 주소를 적어 주세요.' },
        { jp: 'タクシーの うんてんしゅに ホテルの じゅうしょを みせます。', romaji: 'takushii no untenshu ni hoteru no juusho o misemasu.', meaning: '택시 운전기사에게 호텔 주소를 보여줍니다.' },
        { jp: 'ひっこしを したので じゅうしょが かわりました。', romaji: 'hikkoshi o shita node juusho ga kawarimashita.', meaning: '이사를 해서 주소가 바뀌었습니다.' }
      ]
    },
    {
      id: 'n_265', category: 'noun', jp: 'ばんごう', kanji: '番号', romaji: 'bangou', meaning: '번호', emoji: '🔢',
      situation: ['일상대화', '식당·카페', '공항'], level: 4,
      kanjiNote: '番(차례 번) + 号(부르짖을/번호 호)',
      collocations: [{ jp: 'ばんごうふだ', meaning: '번호표' }, { jp: 'でんわばんごう', meaning: '전화번호' }],
      examples: [
        { jp: 'ばんごうを よばれるまで こちらで おまち ください。', romaji: 'bangou o yobareru made kochira de omachi kudasai.', meaning: '번호가 불릴 때까지 이쪽에서 기다려 주세요.' },
        { jp: 'とうじょうけんの ざせきばんごうを かくにんします。', romaji: 'toujouken no zaseki bangou o kakunin shimasu.', meaning: '탑승권의 좌석 번호를 확인합니다.' },
        { jp: 'ばんごうふだを もって せきに すわります。', romaji: 'bangoufuda o motte seki ni suwarimasu.', meaning: '번호표를 들고 자리에 앉습니다.' }
      ]
    },
    {
      id: 'n_266', category: 'noun', jp: 'りょうきん', kanji: '料金', romaji: 'ryoukin', meaning: '요금 / 이용료', emoji: '💰',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 4,
      kanjiNote: '料(헤아릴 료) + 金(돈 금)',
      collocations: [{ jp: 'りようりょうきん', meaning: '이용 요금' }, { jp: 'ついか料金', meaning: '추가 요금' }],
      examples: [
        { jp: 'コインロッカーの りょうきんは いちにち ろっぴゃくえんです。', romaji: 'koin rokkaa no ryoukin wa ichinichi roppyakuen desu.', meaning: '코인 로커 요금은 하루 600엔입니다.' },
        { jp: 'にもつの おもさが オーバーすると ついかりょうきんが かかります。', romaji: 'nimotsu no omosa ga oobaa suru to tsuika ryoukin ga kakarimasu.', meaning: '수하물 무게가 초과되면 추가 요금이 듭니다.' },
        { jp: 'しゅうやは タクシーの りょうきんが すこし たかく なります。', romaji: 'shinya wa takushii no ryoukin ga sukoshi takaku narimasu.', meaning: '심야에는 택시 요금이 조금 비싸집니다.' }
      ]
    },
    {
      id: 'n_267', category: 'noun', jp: 'むりょう', kanji: '無料', romaji: 'muryou', meaning: '무료 / 공짜', emoji: '🆓',
      situation: ['쇼핑·편의점', '공항', '식당·카페'], level: 4,
      kanjiNote: '無(없을 무) + 料(헤아릴 료)',
      collocations: [{ jp: 'むりょうWi-Fi', meaning: '무료 와이파이' }, { jp: 'にゅうじょうむりょう', meaning: '입장 무료' }],
      examples: [
        { jp: 'この ホテルは ちょうしょくが むりょうで ついて います。', romaji: 'kono hoteru wa choushoku ga muryou de tsuite imasu.', meaning: '이 호텔은 조식이 무료로 포함되어 있습니다.' },
        { jp: 'くうこうの なかでは むりょうWi-Fiが つかえます。', romaji: 'kuukou no naka de wa muryou waifai ga tsukaemasu.', meaning: '공항 안에서는 무료 와이파이를 쓸 수 있습니다.' },
        { jp: 'おおもりへの へんこうは むりょうです。', romaji: 'oomori e no henkou wa muryou desu.', meaning: '곱빼기(대 사이즈) 변경은 무료입니다.' }
      ]
    },
    {
      id: 'n_268', category: 'noun', jp: 'ゆうりょう', kanji: '有料', romaji: 'yuuryou', meaning: '유료', emoji: '💳',
      situation: ['쇼핑·편의점', '공항', '지하철에서'], level: 4,
      kanjiNote: '有(있을 유) + 料(헤아릴 료)',
      collocations: [{ jp: 'ゆうりょうレジぶくろ', meaning: '유료 비닐봉투' }, { jp: 'ゆうりょうどうろ', meaning: '유료 도로' }],
      examples: [
        { jp: 'レジぶくろは ゆうりょうで いちまい ごえんです。', romaji: 'rejibukuro wa yuuryou de ichimai goen desu.', meaning: '비닐봉투는 유료이며 한 장에 5엔입니다.' },
        { jp: 'ここから さきは ゆうりょうの エリアに なります。', romaji: 'koko kara saki wa yuuryou no eria ni narimasu.', meaning: '여기서부터 앞쪽은 유료 구역입니다.' },
        { jp: 'きないでの インターネットは ゆうりょうサービスです。', romaji: 'kinai de no intaanetto wa yuuryou saabisu desu.', meaning: '기내 인터넷은 유료 서비스입니다.' }
      ]
    },
    {
      id: 'n_269', category: 'noun', jp: 'けっこん', kanji: '結婚', romaji: 'kekkon', meaning: '결혼', emoji: '💍',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '結(맺을 결) + 婚(혼인할 혼)',
      collocations: [{ jp: 'けっこんして いる', meaning: '결혼했다' }, { jp: 'けっこんしき', meaning: '결혼식' }],
      examples: [
        { jp: 'ごけっこん おめでとうございます。', romaji: 'gokekkon omedetou gozaimasu.', meaning: '결혼 축하드립니다.' },
        { jp: 'あには きょねん けっこんしました。', romaji: 'ani wa kyonen kekkon shimashita.', meaning: '형(오빠)은 작년에 결혼했습니다.' },
        { jp: 'らいげつ ともだちの けっこんしきに いきます。', romaji: 'raigetsu tomodachi no kekkonshiki ni ikimasu.', meaning: '다음 달에 친구 결혼식에 갑니다.' }
      ]
    },
    {
      id: 'n_270', category: 'noun', jp: 'こくせき', kanji: '国籍', romaji: 'kokuseki', meaning: '국적', emoji: '🛂',
      situation: ['공항', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '国(나라 국) + 籍(호적 적)',
      collocations: [{ jp: 'こくせきを かく', meaning: '국적을 적다' }, { jp: 'かんこくせき', meaning: '한국 국적' }],
      examples: [
        { jp: 'しんこくしょに こくせきと パスポートばんごうを かきます。', romaji: 'shinkokusho ni kokuseki to pasupooto bangou o kakimasu.', meaning: '신고서에 국적과 여권 번호를 적습니다.' },
        { jp: 'こくせきは かんこくですが、にほんで そだちました。', romaji: 'kokuseki wa kankoku desu ga, nihon de sodachimashita.', meaning: '국적은 한국이지만 일본에서 자랐습니다.' },
        { jp: 'こくせきに かんけいなく だれでも さんか できます。', romaji: 'kokuseki ni kankeinaku dare demo sanka dekimasu.', meaning: '국적에 관계없이 누구나 참가할 수 있습니다.' }
      ]
    },
    {
      id: 'n_271', category: 'noun', jp: 'おおもり', kanji: '大盛り', romaji: 'oomori', meaning: '곱빼기 / 대 사이즈', emoji: '🍚',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: '大(큰 대) + 盛(담을 성)',
      collocations: [{ jp: 'ごはん おおもり', meaning: '밥 곱빼기' }, { jp: 'おおもり むりょう', meaning: '곱빼기 무료' }],
      examples: [
        { jp: 'ラーメンを おおもりに して ください。', romaji: 'raamen o oomori ni shite kudasai.', meaning: '라멘을 곱빼기로 해 주세요.' },
        { jp: 'ランチタイムは ごはんの おおもりが むりょうです。', romaji: 'ranchitaimu wa gohan no oomori ga muryou desu.', meaning: '점심시간에는 밥 곱빼기가 무료입니다.' },
        { jp: 'おなかが すいて いたので おおもりを たのみました。', romaji: 'onaka ga suite ita node oomori o tanomimashita.', meaning: '배가 고팠기 때문에 곱빼기를 시켰습니다.' }
      ]
    },
    {
      id: 'n_272', category: 'noun', jp: 'おかわり', kanji: 'お代わり', romaji: 'okawari', meaning: '리필 / 한 그릇 더 추가', emoji: '🍚',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: 'お + 代(대신할 대)',
      collocations: [{ jp: 'おかわり じゆう', meaning: '무한 리필' }, { jp: 'おかわりを おねがいします', meaning: '한 그릇 더 부탁합니다' }],
      examples: [
        { jp: 'すみません、おみずの おかわりを おねがいします。', romaji: 'sumimasen, omizu no okawari o onegaishimasu.', meaning: '실례합니다, 물 리필 부탁드립니다.' },
        { jp: 'この みせは ごはんと キャベツが おかわり じゆうです。', romaji: 'kono mise wa gohan to kyabetsu ga okawari jiyuu desu.', meaning: '이 가게는 밥과 양배추가 무한 리필입니다.' },
        { jp: 'おいしかったので もう いっぱい おかわりしました。', romaji: 'oishikatta node mou ippai okawari shimashita.', meaning: '맛있었기 때문에 한 잔 더 추가했습니다.' }
      ]
    },
    {
      id: 'n_273', category: 'noun', jp: 'もりあわせ', kanji: '盛り合わせ', romaji: 'moriawase', meaning: '모둠 (여러 종류를 한 접시에 담음)', emoji: '🍢',
      situation: ['이자카야', '식당·카페'], level: 4,
      kanjiNote: '盛(담을 성) + 合(합할 합)',
      collocations: [{ jp: 'やきとりの もりあわせ', meaning: '닭꼬치 모둠' }, { jp: 'さしみの もりあわせ', meaning: '모둠회' }],
      examples: [
        { jp: 'まよったら まず やきとりの もりあわせを たのみましょう。', romaji: 'mayottara mazu yakitori no moriawase o tanomimashou.', meaning: '고민된다면 우선 닭꼬치 모둠을 시킵시다.' },
        { jp: 'てんぷらの もりあわせを みんなで わけて たべます。', romaji: 'tenpura no moriawase o minna de wakete tabemasu.', meaning: '튀김 모둠을 다 함께 나누어 먹습니다.' },
        { jp: 'きせつの くだものの もりあわせが きました。', romaji: 'kisetsu no kudamono no moriawase ga kimashita.', meaning: '제철 과일 모둠이 나왔습니다.' }
      ]
    },
    {
      id: 'n_274', category: 'noun', jp: 'うけつけ', kanji: '受付', romaji: 'uketsuke', meaning: '접수처 / 안내 데스크', emoji: '💁‍♀️',
      situation: ['공항', '일상대화', '식당·카페'], level: 4,
      kanjiNote: '受(받을 수) + 付(붙을 부)',
      collocations: [{ jp: 'うけつけで なまえを いう', meaning: '접수처에서 이름을 말하다' }, { jp: 'うけつけじかん', meaning: '접수 시간' }],
      examples: [
        { jp: 'まず いっかいの うけつけで てつづきを して ください。', romaji: 'mazu ikkai no uketsuke de tetsuzuki o shite kudasai.', meaning: '먼저 1층 접수처에서 절차를 밟아 주세요.' },
        { jp: 'うけつけの ひとに よやくばんごうを みせます。', romaji: 'uketsuke no hito ni yoyaku bangou o misemasu.', meaning: '접수처 직원에게 예약 번호를 보여줍니다.' },
        { jp: 'よやくの うけつけは ぜんじつまでです。', romaji: 'yoyaku no uketsuke wa zenjitsu made desu.', meaning: '예약 접수는 전날까지입니다.' }
      ]
    },
    {
      id: 'n_275', category: 'noun', jp: 'あんぜん', kanji: '安全', romaji: 'anzen', meaning: '안전', emoji: '🛡️',
      situation: ['공항', '지하철에서', '일상대화'], level: 4,
      kanjiNote: '安(편안 안) + 全(온전 전)',
      collocations: [{ jp: 'あんぜんだいいち', meaning: '안전 제일' }, { jp: 'あんぜんベルト', meaning: '안전벨트' }],
      examples: [
        { jp: 'あんぜんのために シートベルトを おしめ ください。', romaji: 'anzen no tame ni shiitoberuto o oshime kudasai.', meaning: '안전을 위해 좌석 벨트를 매 주세요.' },
        { jp: 'にほんは よるでも ひとりで あるける ほど あんぜんです。', romaji: 'nihon wa yoru demo hitori de arukeru hodo anzen desu.', meaning: '일본은 밤에도 혼자 걸을 수 있을 정도로 안전합니다.' },
        { jp: 'あんぜんを かくにんしてから わたります。', romaji: 'anzen o kakunin shite kara watarimasu.', meaning: '안전을 확인한 뒤에 건넙니다.' }
      ]
    },
    {
      id: 'n_276', category: 'noun', jp: 'ていしゃ', kanji: '停車', romaji: 'teisha', meaning: '정차 (역에 섬)', emoji: '🚉',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '停(머무를 정) + 車(수레 차)',
      collocations: [{ jp: 'ていしゃえき', meaning: '정차역' }, { jp: 'いちじていしゃ', meaning: '일시 정차' }],
      examples: [
        { jp: 'つぎの ていしゃえきは しぶやです。', romaji: 'tsugi no teishaeki wa shibuya desu.', meaning: '다음 정차역은 시부야입니다.' },
        { jp: 'この でんしゃは おおさかえきに ていしゃしますか。', romaji: 'kono densha wa oosaka eki ni teisha shimasu ka.', meaning: '이 전철은 오사카역에 정차하나요?' },
        { jp: 'しんごうまちの ため いちじていしゃ いたします。', romaji: 'shingoumachi no tame ichiji teisha itashimasu.', meaning: '신호 대기로 인해 일시 정차하겠습니다.' }
      ]
    },
    {
      id: 'n_277', category: 'noun', jp: 'つうか', kanji: '通過', romaji: 'tsuuka', meaning: '통과 (무정차 통과 · 게이트 통과)', emoji: '💨',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '通(통할 통) + 過(지날 과)',
      collocations: [{ jp: 'えきを つうかする', meaning: '역을 무정차 통과하다' }, { jp: 'ほあんけんさを つうかする', meaning: '보안 검색을 통과하다' }],
      examples: [
        { jp: 'きゅうこうなので この えきは つうかします。', romaji: 'kyuukou nanode kono eki wa tsuuka shimasu.', meaning: '급행이기 때문에 이 역은 무정차 통과합니다.' },
        { jp: 'ぶじに しゅっこくしんさを つうかしました。', romaji: 'buji ni shukkoku shinsa o tsuuka shimashita.', meaning: '무사히 출국 심사를 통과했습니다.' },
        { jp: 'つうかでんしゃに ごちゅうい ください。', romaji: 'tsuuka densha ni gochuui kudasai.', meaning: '통과 열차에 주의해 주세요.' }
      ]
    },
    {
      id: 'n_278', category: 'noun', jp: 'きげん', kanji: '期限', romaji: 'kigen', meaning: '기한 / 유효기간', emoji: '⏳',
      situation: ['쇼핑·편의점', '공항'], level: 4,
      kanjiNote: '期(기약할 기) + 限(한정할 한)',
      collocations: [{ jp: 'しょうみきげん', meaning: '유통기한(상미기한)' }, { jp: 'ゆうこうきげん', meaning: '유효기간' }],
      examples: [
        { jp: 'パスポートの ゆうこうきげんを たしかめます。', romaji: 'pasupooto no yuukoukigen o tashikamemasu.', meaning: '여권의 유효기간을 확인합니다.' },
        { jp: 'この おかしの しょうみきげんは らいげつまでです。', romaji: 'kono okashi no shoumikigen wa raigetsu made desu.', meaning: '이 과자의 유통기한은 다음 달까지입니다.' },
        { jp: 'クーポンの きげんが きれて しまいました。', romaji: 'kuupon no kigen ga kirete shimaimashita.', meaning: '쿠폰 기한이 만료되어 버렸습니다.' }
      ]
    },
    {
      id: 'n_279', category: 'noun', jp: 'せいひん / ひんしつ', kanji: '品質', romaji: 'hinshitsu', meaning: '품질', emoji: '🏅',
      situation: ['쇼핑·편의점'], level: 4,
      kanjiNote: '品(물건 품) + 質(바탕 질)',
      collocations: [{ jp: 'ひんしつが いい', meaning: '품질이 좋다' }, { jp: 'こうひんしつ', meaning: '고품질' }],
      examples: [
        { jp: 'にほんの せいひんは ひんしつが とても いいです。', romaji: 'nihon no seihin wa hinshitsu ga totemo ii desu.', meaning: '일본 제품은 품질이 매우 좋습니다.' },
        { jp: 'ねだんは すこし たかいですが ひんしつは まちがいないです。', romaji: 'nedan wa sukoshi takai desu ga hinshitsu wa machigainai desu.', meaning: '가격은 조금 비싸지만 품질은 틀림없습니다.' },
        { jp: 'ひんしつを たいせつに して つくられて います。', romaji: 'hinshitsu o taisetsu ni shite tsukurarete imasu.', meaning: '품질을 소중히 여겨 만들어지고 있습니다.' }
      ]
    },
    {
      id: 'n_280', category: 'noun', jp: 'おきゃくさま', kanji: 'お客様', romaji: 'okyakusama', meaning: '손님 / 고객님', emoji: '🙇',
      situation: ['쇼핑·편의점', '식당·카페', '공항', '지하철에서'], level: 4,
      kanjiNote: 'お + 客(손 객) + 様(모양/존칭 양)',
      collocations: [{ jp: 'おきゃくさまを ごあんないする', meaning: '손님을 안내하다' }, { jp: 'おきゃくさまセンター', meaning: '고객센터' }],
      examples: [
        { jp: 'おきゃくさま、おまちどおさまでした。', romaji: 'okyakusama, omachidoosama deshita.', meaning: '손님, 오래 기다리셨습니다.' },
        { jp: 'おきゃくさまの おにもつは こちらで おあずかりします。', romaji: 'okyakusama no onimotsu wa kochira de oazukari shimasu.', meaning: '고객님의 짐은 이쪽에서 보관해 드리겠습니다.' },
        { jp: 'おきゃくさまの まえでは いつも えがおで はなします。', romaji: 'okyakusama no mae de wa itsumo egao de hanashimasu.', meaning: '손님 앞에서는 항상 미소로 이야기합니다.' }
      ]
    },

    // ==================== 5레벨 (281 ~ 300) ====================
    {
      id: 'n_281', category: 'noun', jp: 'おもてなし', kanji: 'おもてなし', romaji: 'omotenashi', meaning: '극진한 환대 / 정성 어린 접대', emoji: '🍵',
      situation: ['식당·카페', '일상대화', '공항'], level: 5,
      kanjiNote: '表(겉 표) + 無(없을 무)에서 유래 — 표리 없이 진심으로 대접함',
      collocations: [{ jp: 'あたたかい おもてなし', meaning: '따뜻한 환대' }, { jp: 'にほんの おもてなし', meaning: '일본의 접객 문화' }],
      examples: [
        { jp: 'りょかんの あたたかい おもてなしに かんどうしました。', romaji: 'ryokan no atatakai omotenashi ni kandou shimashita.', meaning: '료칸의 따뜻한 환대에 감동했습니다.' },
        { jp: 'にほんの おもてなしの こころは せかいじゅうで ゆうめいです。', romaji: 'nihon no omotenashi no kokoro wa sekaijuu de yuumei desu.', meaning: '일본의 환대 정신은 전 세계적으로 유명합니다.' },
        { jp: 'おきゃくさまを さいこうの おもてなしで おむかえします。', romaji: 'okyakusama o saikou no omotenashi de omukae shimasu.', meaning: '손님을 최고의 정성으로 맞이합니다.' }
      ]
    },
    {
      id: 'n_282', category: 'noun', jp: 'えんりょ', kanji: '遠慮', romaji: 'enryo', meaning: '사양 / 조심스러움 / 눈치 봄', emoji: '🙇‍♂️',
      situation: ['일상대화', '이자카야', '식당·카페'], level: 5,
      kanjiNote: '遠(멀 원) + 慮(생각할 려) — 멀리 내다보고 삼감',
      collocations: [{ jp: 'えんりょしないで', meaning: '사양하지 말고' }, { jp: 'えんりょする', meaning: '사양하다/조심스러워하다' }],
      examples: [
        { jp: 'えんりょしないで たくさん めしあがって ください。', romaji: 'enryo shinaide takusan meshiagatte kudasai.', meaning: '사양하지 마시고 많이 드세요.' },
        { jp: 'なにか こまった ことが あれば えんりょなく いって ください。', romaji: 'nanika komatta koto ga areba enryo naku itte kudasai.', meaning: '곤란한 일이 있으면 사양 말고 말씀해 주세요.' },
        { jp: 'さいごの ひとつは みんな えんりょして なかなか とりません。', romaji: 'saigo no hitotsu wa minna enryo shite nakanaka torimasen.', meaning: '마지막 한 조각은 모두 눈치 보느라 좀처럼 집지 않습니다.' }
      ]
    },
    {
      id: 'n_283', category: 'noun', jp: 'ほんね', kanji: '本音', romaji: 'honne', meaning: '속마음 / 진심', emoji: '💭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '本(근본 본) + 音(소리 음)',
      collocations: [{ jp: 'ほんねを いう', meaning: '속마음을 말하다' }, { jp: 'ほんねと たてまえ', meaning: '속마음과 겉마음' }],
      examples: [
        { jp: 'おさけを のむと ほんねで はなせる ことが おおいです。', romaji: 'osake o nomu to honne de hanaseru koto ga ooi desu.', meaning: '술을 마시면 속마음으로 이야기할 수 있는 경우가 많습니다.' },
        { jp: 'しんゆうには なんでも ほんねを うちあけられます。', romaji: 'shinyuu ni wa nandemo honne o uchiakeraremasu.', meaning: '절친에게는 무엇이든 속마음을 털어놓을 수 있습니다.' },
        { jp: 'ほんねを いうと、きょうは すこし つかれて います。', romaji: 'honne o iu to, kyou wa sukoshi tsukarete imasu.', meaning: '솔직한 속마음을 말하자면, 오늘은 조금 피곤합니다.' }
      ]
    },
    {
      id: 'n_284', category: 'noun', jp: 'たてまえ', kanji: '建前', romaji: 'tatemae', meaning: '겉마음 / 사회적 명분·예의상 표현', emoji: '🎭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '建(세울 건) + 前(앞 전)',
      collocations: [{ jp: 'ほんねと たてまえ', meaning: '속마음과 겉마음' }, { jp: 'たてまえじょう', meaning: '명분상/겉으로는' }],
      examples: [
        { jp: 'にほんの ぶんかを りかいするには ほんねと たてまえを しると いいです。', romaji: 'nihon no bunka o rikai suru ni wa honne to tatemae o shiru to ii desu.', meaning: '일본 문화를 이해하려면 혼네와 다테마에를 알면 좋습니다.' },
        { jp: 'それは たてまえで、じっさいには べつの りゆうが あります。', romaji: 'sore wa tatemae de, jissai ni wa betsu no riyuu ga arimasu.', meaning: '그것은 겉으로 내세운 말이고, 실제로는 다른 이유가 있습니다.' },
        { jp: 'たてまえの しゃこうじれいを まに うけないように します。', romaji: 'tatemae no shakoujirei o ma ni ukenai you ni shimasu.', meaning: '예의상 건네는 빈말을 곧이곧대로 받아들이지 않도록 합니다.' }
      ]
    },
    {
      id: 'n_285', category: 'noun', jp: 'じょうしき', kanji: '常識', romaji: 'joushiki', meaning: '상식', emoji: '🧠',
      situation: ['일상대화'], level: 5,
      kanjiNote: '常(항상 상) + 識(알 식)',
      collocations: [{ jp: 'しゃかいの じょうしき', meaning: '사회 상식' }, { jp: 'じょうしきが ある', meaning: '상식이 있다' }],
      examples: [
        { jp: 'くにが ちがえば じょうしきも ちがう ことが あります。', romaji: 'kuni ga chigaeba joushiki mo chigau koto ga arimasu.', meaning: '나라가 다르면 상식도 다른 경우가 있습니다.' },
        { jp: 'でんしゃの なかで でんわを しないのは にほんの じょうしきです。', romaji: 'densha no naka de denwa o shinai no wa nihon no joushiki desu.', meaning: '전철 안에서 전화 통화를 하지 않는 것은 일본의 상식입니다.' },
        { jp: 'これまでの じょうしきに とらわれずに かんがえます。', romaji: 'kore made no joushiki ni torawarezu ni kangaemasu.', meaning: '지금까지의 상식에 얽매이지 않고 생각합니다.' }
      ]
    },
    {
      id: 'n_286', category: 'noun', jp: 'マナー', kanji: null, romaji: 'manaa', meaning: '예절 / 매너', emoji: '✨',
      situation: ['이자카야', '지하철에서', '일상대화'], level: 5,
      kanjiNote: '가타카나 외래어 (Manners)',
      collocations: [{ jp: 'しょくじの マナー', meaning: '식사 예절' }, { jp: 'マナーモード', meaning: '진동/무음 모드' }],
      examples: [
        { jp: 'でんしゃに のったら スマホを マナーモードに します。', romaji: 'densha ni nottara sumaho o manaa moodo ni shimasu.', meaning: '전철을 타면 스마트폰을 매너 모드로 바꿉니다.' },
        { jp: 'にほんの しょくじの マナーを まなびました。', romaji: 'nihon no shokuji no manaa o manabimashita.', meaning: '일본의 식사 예절을 배웠습니다.' },
        { jp: 'おたがいに きもちよく すごす ために マナーを まもります。', romaji: 'otagai ni kimochiyoku sugosu tame ni manaa o mamorimasu.', meaning: '서로 기분 좋게 지내기 위해 매너를 지킵니다.' }
      ]
    },
    {
      id: 'n_287', category: 'noun', jp: 'ぶんか', kanji: '文化', romaji: 'bunka', meaning: '문화', emoji: '🎎',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '文(글월 문) + 化(될 화)',
      collocations: [{ jp: 'にほんの ぶんか', meaning: '일본 문화' }, { jp: 'ぶんかの ちがい', meaning: '문화 차이' }],
      examples: [
        { jp: 'にほんの でんとうぶんかに きょうみが あります。', romaji: 'nihon no dentou bunka ni kyoumi ga arimasu.', meaning: '일본의 전통문화에 관심이 있습니다.' },
        { jp: 'かんこくと にほんの ぶんかの ちがいを はなしました。', romaji: 'kankoku to nihon no bunka no chigai o hanashimashita.', meaning: '한국과 일본의 문화 차이를 이야기했습니다.' },
        { jp: 'しょくぶんかを つうじて その くにを しる ことが できます。', romaji: 'shokubunka o tsuujite sono kuni o shiru koto ga dekimasu.', meaning: '식문화를 통해 그 나라를 알 수 있습니다.' }
      ]
    },
    {
      id: 'n_288', category: 'noun', jp: 'しゅうかん', kanji: '習慣', romaji: 'shuukan', meaning: '습관 / 관습', emoji: '🔄',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '習(익힐 습) + 慣(익숙할 관)',
      collocations: [{ jp: 'まいにちの しゅうかん', meaning: '매일의 습관' }, { jp: 'せいかつしゅうかん', meaning: '생활 습관' }],
      examples: [
        { jp: 'にほんには くつを ぬいで いえに はいる しゅうかんが あります。', romaji: 'nihon ni wa kutsu o nuide ie ni hairu shuukan ga arimasu.', meaning: '일본에는 신발을 벗고 집에 들어가는 관습이 있습니다.' },
        { jp: 'あさ おきて すぐ みずを のむのが しゅうかんです。', romaji: 'asa okite sugu mizu o nomu no ga shuukan desu.', meaning: '아침에 일어나자마자 물을 마시는 것이 습관입니다.' },
        { jp: 'あたらしい しゅうかんを みにつけるのは たいへんです。', romaji: 'atarashii shuukan o mi ni tsukeru no wa taihen desu.', meaning: '새로운 습관을 몸에 익히는 것은 힘듭니다.' }
      ]
    },
    {
      id: 'n_289', category: 'noun', jp: 'ふんいき', kanji: '雰囲気', romaji: 'funiki', meaning: '분위기', emoji: '🕯️',
      situation: ['식당·카페', '이자카야', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '雰(안개 분) + 囲(둘레 위) + 気(기운 기)',
      collocations: [{ jp: 'ふんいきが いい', meaning: '분위기가 좋다' }, { jp: 'おちついた ふんいき', meaning: '차분한 분위기' }],
      examples: [
        { jp: 'この カフェは とても おちついた ふんいきですね。', romaji: 'kono kafe wa totemo ochitsuita funiki desu ne.', meaning: '이 카페는 매우 차분한 분위기네요.' },
        { jp: 'むかしながらの いざかやの ふんいきが すきです。', romaji: 'mukashinagara no izakaya no funiki ga suki desu.', meaning: '옛날 느낌 그대로인 이자카야 분위기를 좋아합니다.' },
        { jp: 'その ばの ふんいきを たいせつに します。', romaji: 'sono ba no funiki o taisetsu ni shimasu.', meaning: '그 자리의 분위기를 소중히 여깁니다.' }
      ]
    },
    {
      id: 'n_290', category: 'noun', jp: 'けしき', kanji: '景色', romaji: 'keshiki', meaning: '경치 / 풍경', emoji: '🏞️',
      situation: ['일상대화', '지하철에서'], level: 5,
      kanjiNote: '景(볕/경치 경) + 色(빛 색)',
      collocations: [{ jp: 'きれいな けしき', meaning: '아름다운 경치' }, { jp: 'けしきを ながめる', meaning: '경치를 바라보다' }],
      examples: [
        { jp: 'でんしゃの まどから きれいな うみの けしきが みえました。', romaji: 'densha no mado kara kireina umi no keshiki ga miemashita.', meaning: '전철 창문으로 아름다운 바다 경치가 보였습니다.' },
        { jp: 'やまの うえからの けしきは わすれられません。', romaji: 'yama no ue kara no keshiki wa wasureraremasen.', meaning: '산 정상에서 본 경치는 잊을 수 없습니다.' },
        { jp: 'けしきの いい せきで コーヒーを のみます。', romaji: 'keshiki no ii seki de koohii o nomimasu.', meaning: '경치가 좋은 자리에서 커피를 마십니다.' }
      ]
    },
    {
      id: 'n_291', category: 'noun', jp: 'じゅんび', kanji: '準備', romaji: 'junbi', meaning: '준비', emoji: '🧳',
      situation: ['공항', '일상대화'], level: 5,
      kanjiNote: '準(준할 준) + 備(갖출 비)',
      collocations: [{ jp: 'りょこうの じゅんび', meaning: '여행 준비' }, { jp: 'じゅんびが できる', meaning: '준비가 되다' }],
      examples: [
        { jp: 'あしたの りょこうの じゅんびは もう おわりましたか。', romaji: 'ashita no ryokou no junbi wa mou owarimashita ka.', meaning: '내일 여행 준비는 벌써 끝났나요?' },
        { jp: 'パスポートと げんきんの じゅんびを わすれないで ください。', romaji: 'pasupooto to genkin no junbi o wasurenaide kudasai.', meaning: '여권과 현금 준비를 잊지 마세요.' },
        { jp: 'じゅんびが できたら すぐ しゅっぱつしましょう。', romaji: 'junbi ga dekitara sugu shuppatsu shimashou.', meaning: '준비가 끝나면 바로 출발합시다.' }
      ]
    },
    {
      id: 'n_292', category: 'noun', jp: 'かくにん', kanji: '確認', romaji: 'kakunin', meaning: '확인', emoji: '✅',
      situation: ['공항', '쇼핑·편의점', '식당·카페'], level: 5,
      kanjiNote: '確(굳을 확) + 認(알 인)',
      collocations: [{ jp: 'かくにんを する', meaning: '확인하다' }, { jp: 'ごかくにん ください', meaning: '확인해 주세요' }],
      examples: [
        { jp: 'おつりと レシートを ごかくにん ください。', romaji: 'otsuri to reshiito o gokakunin kudasai.', meaning: '거스름돈과 영수증을 확인해 주세요.' },
        { jp: 'しゅっぱつの まえに じかんを もう一度 かくにんします。', romaji: 'shuppatsu no mae ni jikan o mou ichido kakunin shimasu.', meaning: '출발 전에 시간을 한 번 더 확인합니다.' },
        { jp: 'よやくの ないようを メールで かくにんしました。', romaji: 'yoyaku no naiyou o meeru de kakunin shimashita.', meaning: '예약 내용을 이메일로 확인했습니다.' }
      ]
    },
    {
      id: 'n_293', category: 'noun', jp: 'そうだん', kanji: '相談', romaji: 'soudan', meaning: '상담 / 의논', emoji: '🗣️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '相(서로 상) + 談(말씀 담)',
      collocations: [{ jp: 'そうだんに のる', meaning: '상담을 들어주다' }, { jp: 'ともだちに そうだんする', meaning: '친구에게 의논하다' }],
      examples: [
        { jp: 'ひとりでは きめられないので せんせいに そうだんします。', romaji: 'hitori de wa kimerarenai node sensei ni soudan shimasu.', meaning: '혼자서는 결정할 수 없어서 선생님께 상담합니다.' },
        { jp: 'いつでも そうだんに のりますよ。', romaji: 'itsudemo soudan ni norimasu yo.', meaning: '언제든지 상담해 드릴게요.' },
        { jp: 'みんなで そうだんして いきたい ばしょを きめました。', romaji: 'minna de soudan shite ikitai basho o kimemashita.', meaning: '모두 함께 의논해서 가고 싶은 장소를 정했습니다.' }
      ]
    },
    {
      id: 'n_294', category: 'noun', jp: 'せつめい', kanji: '説明', romaji: 'setsumei', meaning: '설명', emoji: '📋',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 5,
      kanjiNote: '説(말씀 설) + 明(밝을 명)',
      collocations: [{ jp: 'せつめいを きく', meaning: '설명을 듣다' }, { jp: 'せつめいしょ', meaning: '설명서' }],
      examples: [
        { jp: 'てんいんさんが しょうひんの つかいかたを せつめいして くれました。', romaji: 'teninsan ga shouhin no tsukaikata o setsumei shite kuremashita.', meaning: '점원분이 상품 사용법을 설명해 주셨습니다.' },
        { jp: 'もう少し ゆっくり せつめいして いただけますか。', romaji: 'mou sukoshi yukkuri setsumei shite itadakemasu ka.', meaning: '조금만 더 천천히 설명해 주실 수 있나요?' },
        { jp: 'わかりやすい せつめいで よく わかりました。', romaji: 'wakariyasui setsumei de yoku wakarimashita.', meaning: '알기 쉬운 설명 덕분에 잘 이해했습니다.' }
      ]
    },
    {
      id: 'n_295', category: 'noun', jp: 'あんしん', kanji: '安心', romaji: 'anshin', meaning: '안심', emoji: '😌',
      situation: ['일상대화', '공항', '지하철에서'], level: 5,
      kanjiNote: '安(편안 안) + 心(마음 심)',
      collocations: [{ jp: 'あんしんする', meaning: '안심하다' }, { jp: 'あんしんかん', meaning: '안도감' }],
      examples: [
        { jp: 'かんこくごの メニューが あって あんしんしました。', romaji: 'kankokugo no menyuu ga atte anshin shimashita.', meaning: '한국어 메뉴판이 있어서 안심했습니다.' },
        { jp: 'にもつが ぶじに とうちゃくして あんしんしました。', romaji: 'nimotsu ga buji ni touchaku shite anshin shimashita.', meaning: '수하물이 무사히 도착해서 안심했습니다.' },
        { jp: 'えきいんさんが いっしょに きて くれたので あんしんでした。', romaji: 'ekiinsan ga issho ni kite kureta node anshin deshita.', meaning: '역무원분이 함께 와 주셔서 안심이 되었습니다.' }
      ]
    },
    {
      id: 'n_296', category: 'noun', jp: 'しんぱい', kanji: '心配', romaji: 'shinpai', meaning: '걱정 / 염려', emoji: '😟',
      situation: ['일상대화', '공항'], level: 5,
      kanjiNote: '心(마음 심) + 配(나눌 배)',
      collocations: [{ jp: 'しんぱいしないで', meaning: '걱정하지 마' }, { jp: 'しんぱいを かける', meaning: '걱정을 끼치다' }],
      examples: [
        { jp: 'しんぱいしないで ください、だいじょうぶです。', romaji: 'shinpai shinaide kudasai, daijoubu desu.', meaning: '걱정하지 마세요, 괜찮습니다.' },
        { jp: 'はじめての ひとりりょこうなので すこし しんぱいです。', romaji: 'hajimete no hitori ryokou nanode sukoshi shinpai desu.', meaning: '첫 혼자 여행이라서 조금 걱정됩니다.' },
        { jp: 'かぞくに しんぱいを かけないように れんらくします。', romaji: 'kazoku ni shinpai o kakenai you ni renraku shimasu.', meaning: '가족에게 걱정을 끼치지 않도록 연락합니다.' }
      ]
    },
    {
      id: 'n_297', category: 'noun', jp: 'さきん / さがく', kanji: '差額', romaji: 'sagaku', meaning: '차액 (금액 차이)', emoji: '💴',
      situation: ['지하철에서', '쇼핑·편의점'], level: 5,
      kanjiNote: '差(다를 차) + 額(액수 액)',
      collocations: [{ jp: 'さがくを はらう', meaning: '차액을 지불하다' }, { jp: 'うんちんの さがく', meaning: '운임 차액' }],
      examples: [
        { jp: 'のりこした ぶんの さがくを せいさんきで はらいます。', romaji: 'norikoshita bun no sagaku o seisanki de haraimasu.', meaning: '지나친 구간의 차액을 정산기에서 지불합니다.' },
        { jp: 'たかい しょうひんと こうかんする ばあいは さがくが ひつようです。', romaji: 'takai shouhin to koukan suru baai wa sagaku ga hitsuyou desu.', meaning: '더 비싼 상품으로 교환할 경우에는 차액이 필요합니다.' },
        { jp: 'さがくは にひゃくえんです。', romaji: 'sagaku wa nihyakuen desu.', meaning: '차액은 200엔입니다.' }
      ]
    },
    {
      id: 'n_298', category: 'noun', jp: 'てつづき', kanji: '手続き', romaji: 'tetsuzuki', meaning: '절차 / 수속', emoji: '📑',
      situation: ['공항', '쇼핑·편의점'], level: 5,
      kanjiNote: '手(손 수) + 続(이을 속)',
      collocations: [{ jp: 'めんぜいの てつづき', meaning: '면세 수속' }, { jp: 'てつづきを する', meaning: '절차를 밟다' }],
      examples: [
        { jp: 'めんぜいの てつづきは とうじつ中に おこなって ください。', romaji: 'menzei no tetsuzuki wa toujitsuchuu ni okonatte kudasai.', meaning: '면세 수속은 당일 중에 진행해 주세요.' },
        { jp: 'チェックインの てつづきが すぐに おわりました。', romaji: 'chekkuin no tetsuzuki ga sugu ni owarimashita.', meaning: '체크인 수속이 금방 끝났습니다.' },
        { jp: 'てつづきに ひつような しょるいを じゅんびします。', romaji: 'tetsuzuki ni hitsuyou na shorui o junbi shimasu.', meaning: '절차에 필요한 서류를 준비합니다.' }
      ]
    },
    {
      id: 'n_299', category: 'noun', jp: 'とっきゅう', kanji: '特急', romaji: 'tokkyuu', meaning: '특급 열차', emoji: '🚄',
      situation: ['지하철에서', '공항'], level: 5,
      kanjiNote: '特(특별할 특) + 急(급할 급)',
      collocations: [{ jp: 'くうこうとっきゅう', meaning: '공항 특급 열차' }, { jp: 'とっきゅうけん', meaning: '특급권' }],
      examples: [
        { jp: 'くうこうまで とっきゅうでんしゃで よんじゅっぷんです。', romaji: 'kuukou made tokkyuu densha de yonjuppun desu.', meaning: '공항까지 특급 열차로 40분입니다.' },
        { jp: 'とっきゅうに のるには じょうしゃけんの ほかに とっきゅうけんが いります。', romaji: 'tokkyuu ni noru ni wa joushaken no hoka ni tokkyuuken ga irimasu.', meaning: '특급을 타려면 승차권 외에 특급권이 필요합니다.' },
        { jp: 'とっきゅうは ぜんせきしていの でんしゃも あります。', romaji: 'tokkyuu wa zenseki shitei no densha mo arimasu.', meaning: '특급은 전 좌석 지정제인 열차도 있습니다.' }
      ]
    },
    {
      id: 'n_300', category: 'noun', jp: 'しゅうてん', kanji: '終点', romaji: 'shuuten', meaning: '종점 (마지막 역)', emoji: '🏁',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '終(마칠 종) + 点(점 점)',
      collocations: [{ jp: 'しゅうてんまで のる', meaning: '종점까지 타다' }, { jp: 'しゅうてんに つく', meaning: '종점에 도착하다' }],
      examples: [
        { jp: 'この バスは とうきょうえきが しゅうてんです。', romaji: 'kono basu wa toukyou eki ga shuuten desu.', meaning: '이 버스는 도쿄역이 종점입니다.' },
        { jp: 'しゅうてんまで いくので ねて しまっても だいじょうぶです。', romaji: 'shuuten made iku node nete shimatte mo daijoubu desu.', meaning: '종점까지 가기 때문에 잠들어 버려도 괜찮습니다.' },
        { jp: 'まもなく しゅうてん、なりたくうこうに とうちゃくいたします。', romaji: 'mamonaku shuuten, narita kuukou ni touchaku itashimasu.', meaning: '잠시 후 종점, 나리타 공항에 도착하겠습니다.' }
      ]
    }
  ];

  global.NOUN_DATA = (global.NOUN_DATA || []).concat(PART_3);
})(window);
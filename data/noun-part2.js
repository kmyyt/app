// 명사 DB Part 2 (101 ~ 200) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_2 = [
    // ==================== 1레벨 (101 ~ 120) ====================
    {
      id: 'n_101', category: 'noun', jp: 'かぞく', kanji: '家族', romaji: 'kazoku', meaning: '가족', emoji: '👨‍👩‍👧‍👦',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '家(집 가) + 族(겨레 족)',
      collocations: [{ jp: 'かぞくと すむ', meaning: '가족과 살다' }, { jp: 'かぞくの しゃしん', meaning: '가족 사진' }],
      examples: [
        { jp: 'かぞくは よにんです。', romaji: 'kazoku wa yonin desu.', meaning: '가족은 네 명입니다.' },
        { jp: 'かぞくと いっしょに りょこうに きました。', romaji: 'kazoku to issho ni ryokou ni kimashita.', meaning: '가족과 함께 여행하러 왔습니다.' },
        { jp: 'しゅうまつは かぞくで ごはんを たべます。', romaji: 'shuumatsu wa kazoku de gohan o tabemasu.', meaning: '주말에는 가족끼리 식사를 합니다.' }
      ]
    },
    {
      id: 'n_102', category: 'noun', jp: 'せんせい', kanji: '先生', romaji: 'sensei', meaning: '선생님', emoji: '👩‍🏫',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '先(먼저 선) + 生(날 생)',
      collocations: [{ jp: 'にほんごの せんせい', meaning: '일본어 선생님' }, { jp: 'せんせいに きく', meaning: '선생님께 묻다' }],
      examples: [
        { jp: 'たなかさんは にほんごの せんせいです。', romaji: 'tanakasan wa nihongo no sensei desu.', meaning: '다나카 씨는 일본어 선생님입니다.' },
        { jp: 'わからない ときは せんせいに しつもんします。', romaji: 'wakaranai toki wa sensei ni shitsumon shimasu.', meaning: '모를 때는 선생님께 질문합니다.' },
        { jp: 'せんせい、きょうも よろしく おねがいします。', romaji: 'sensei, kyou mo yoroshiku onegaishimasu.', meaning: '선생님, 오늘도 잘 부탁드립니다.' }
      ]
    },
    {
      id: 'n_103', category: 'noun', jp: 'きょう', kanji: '今日', romaji: 'kyou', meaning: '오늘', emoji: '📅',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 1,
      kanjiNote: '今(이제 금) + 日(날 일) — 숙자훈으로 きょう라고 읽음',
      collocations: [{ jp: 'きょうの よてい', meaning: '오늘 일정' }, { jp: 'きょうは ありがとう', meaning: '오늘 고마워' }],
      examples: [
        { jp: 'きょうは なんようびですか。', romaji: 'kyou wa nanyoubi desu ka.', meaning: '오늘은 무슨 요일인가요?' },
        { jp: 'きょうは とても あたたかいですね。', romaji: 'kyou wa totemo atatakai desu ne.', meaning: '오늘은 매우 따뜻하네요.' },
        { jp: 'きょうの よる いっしょに のみませんか。', romaji: 'kyou no yoru issho ni nomimasen ka.', meaning: '오늘 밤에 함께 한잔하지 않을래요?' }
      ]
    },
    {
      id: 'n_104', category: 'noun', jp: 'あした', kanji: '明日', romaji: 'ashita', meaning: '내일', emoji: '🌅',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '明(밝을 명) + 日(날 일) — 정중하게는 あす',
      collocations: [{ jp: 'あした あう', meaning: '내일 만나다' }, { jp: 'また あした', meaning: '내일 또 봐' }],
      examples: [
        { jp: 'あしたは やすみです。', romaji: 'ashita wa yasumi desu.', meaning: '내일은 휴일입니다.' },
        { jp: 'あしたの あさ くうこうへ いきます。', romaji: 'ashita no asa kuukou e ikimasu.', meaning: '내일 아침 공항에 갑니다.' },
        { jp: 'それでは、また あした あいましょう。', romaji: 'soredewa, mata ashita aimashou.', meaning: '그럼 내일 또 만납시다.' }
      ]
    },
    {
      id: 'n_105', category: 'noun', jp: 'きのう', kanji: '昨日', romaji: 'kinou', meaning: '어제', emoji: '⏪',
      situation: ['일상대화'], level: 1,
      kanjiNote: '昨(어제 작) + 日(날 일)',
      collocations: [{ jp: 'きのうの よる', meaning: '어젯밤' }, { jp: 'きのう つく', meaning: '어제 도착하다' }],
      examples: [
        { jp: 'きのう にほんに つきました。', romaji: 'kinou nihon ni tsukimashita.', meaning: '어제 일본에 도착했습니다.' },
        { jp: 'きのうは あめが ふりました。', romaji: 'kinou wa ame ga furimashita.', meaning: '어제는 비가 내렸습니다.' },
        { jp: 'きのう たべた ラーメンが おいしかったです。', romaji: 'kinou tabeta raamen ga oishikatta desu.', meaning: '어제 먹은 라멘이 맛있었습니다.' }
      ]
    },
    {
      id: 'n_106', category: 'noun', jp: 'にく', kanji: '肉', romaji: 'niku', meaning: '고기', emoji: '🥩',
      situation: ['식당·카페', '이자카야'], level: 1,
      kanjiNote: '肉(고기 육)',
      collocations: [{ jp: 'ぎゅうにく', meaning: '소고기' }, { jp: 'ぶたにく', meaning: '돼지고기' }],
      examples: [
        { jp: 'わたしは にくが だいすきです。', romaji: 'watashi wa niku ga daisuki desu.', meaning: '저는 고기를 매우 좋아합니다.' },
        { jp: 'この おみせは にくが やわらかいです。', romaji: 'kono omise wa niku ga yawarakai desu.', meaning: '이 가게는 고기가 부드럽습니다.' },
        { jp: 'さかなより にくの ほうが すきです。', romaji: 'sakana yori niku no hou ga suki desu.', meaning: '생선보다 고기 쪽을 더 좋아합니다.' }
      ]
    },
    {
      id: 'n_107', category: 'noun', jp: 'さかな', kanji: '魚', romaji: 'sakana', meaning: '생선 / 물고기', emoji: '🐟',
      situation: ['식당·카페', '이자카야'], level: 1,
      kanjiNote: '魚(물고기 어)',
      collocations: [{ jp: 'やきざかな', meaning: '생선구이' }, { jp: 'しんせんな さかな', meaning: '신선한 생선' }],
      examples: [
        { jp: 'にほんの さかなは とても しんせんです。', romaji: 'nihon no sakana wa totemo shinsen desu.', meaning: '일본의 생선은 매우 신선합니다.' },
        { jp: 'いざかやで やきざかなを たのみました。', romaji: 'izakaya de yakizakana o tanomimashita.', meaning: '이자카야에서 생선구이를 시켰습니다.' },
        { jp: 'まいしゅう いちどは さかなを たべます。', romaji: 'maishuu ichido wa sakana o tabemasu.', meaning: '매주 한 번은 생선을 먹습니다.' }
      ]
    },
    {
      id: 'n_108', category: 'noun', jp: 'たまご', kanji: '卵', romaji: 'tamago', meaning: '달걀 / 계란', emoji: '🥚',
      situation: ['식당·카페', '쇼핑·편의점', '이자카야'], level: 1,
      kanjiNote: '卵(알 란)',
      collocations: [{ jp: 'たまごやき', meaning: '계란말이' }, { jp: 'なまたまご', meaning: '날달걀' }],
      examples: [
        { jp: 'あまい たまごやきを ひとつ ください。', romaji: 'amai tamagoyaki o hitotsu kudasai.', meaning: '달콤한 계란말이 하나 주세요.' },
        { jp: 'ラーメンに たまごを いれます。', romaji: 'raamen ni tamago o iremasu.', meaning: '라멘에 달걀을 넣습니다.' },
        { jp: 'コンビニで たまごサンドを かいました。', romaji: 'konbini de tamagosando o kaimashita.', meaning: '편의점에서 에그 샌드위치를 샀습니다.' }
      ]
    },
    {
      id: 'n_109', category: 'noun', jp: 'やさい', kanji: '野菜', romaji: 'yasai', meaning: '채소 / 야채', emoji: '🥬',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '野(들 야) + 菜(나물 채)',
      collocations: [{ jp: 'やさいサラダ', meaning: '야채 샐러드' }, { jp: 'やさいを たべる', meaning: '채소를 먹다' }],
      examples: [
        { jp: 'けんこうの ために やさいを たくさん たべます。', romaji: 'kenkou no tame ni yasai o takusan tabemasu.', meaning: '건강을 위해 채소를 많이 먹습니다.' },
        { jp: 'スーパーで しんせんな やさいを かいました。', romaji: 'suupaa de shinsen na yasai o kaimashita.', meaning: '슈퍼에서 신선한 채소를 샀습니다.' },
        { jp: 'この カレーには やさいが たっぷり はいって います。', romaji: 'kono karee ni wa yasai ga tappuri haitte imasu.', meaning: '이 카레에는 채소가 듬뿍 들어 있습니다.' }
      ]
    },
    {
      id: 'n_110', category: 'noun', jp: 'くだもの', kanji: '果物', romaji: 'kudamono', meaning: '과일', emoji: '🍎',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '果(열매 과) + 物(물건 물)',
      collocations: [{ jp: 'あまい くだもの', meaning: '달콤한 과일' }, { jp: 'きせつの くだもの', meaning: '제철 과일' }],
      examples: [
        { jp: 'どんな くだものが いちばん すきですか。', romaji: 'donna kudamono ga ichiban suki desu ka.', meaning: '어떤 과일을 가장 좋아하시나요?' },
        { jp: 'しょくじの あとで くだものを たべます。', romaji: 'shokuji no ato de kudamono o tabemasu.', meaning: '식사 후에 과일을 먹습니다.' },
        { jp: 'にほんの くだものは とても あまいです。', romaji: 'nihon no kudamono wa totemo amai desu.', meaning: '일본의 과일은 매우 달콤합니다.' }
      ]
    },
    {
      id: 'n_111', category: 'noun', jp: 'みぎ', kanji: '右', romaji: 'migi', meaning: '오른쪽', emoji: '➡️',
      situation: ['지하철에서', '일상대화', '공항'], level: 1,
      kanjiNote: '右(오른 우)',
      collocations: [{ jp: 'みぎに まがる', meaning: '오른쪽으로 돌다' }, { jp: 'みぎがわ', meaning: '오른쪽 편' }],
      examples: [
        { jp: 'つぎの かどを みぎに まがって ください。', romaji: 'tsugi no kado o migi ni magatte kudasai.', meaning: '다음 모퉁이에서 오른쪽으로 돌아 주세요.' },
        { jp: 'えきは みぎがわに あります。', romaji: 'eki wa migigawa ni arimasu.', meaning: '역은 오른쪽에 있습니다.' },
        { jp: 'みぎの ドアが ひらきます。', romaji: 'migi no doa ga hirakimasu.', meaning: '오른쪽 문이 열립니다.' }
      ]
    },
    {
      id: 'n_112', category: 'noun', jp: 'ひだり', kanji: '左', romaji: 'hidari', meaning: '왼쪽', emoji: '⬅️',
      situation: ['지하철에서', '일상대화', '공항'], level: 1,
      kanjiNote: '左(왼 좌)',
      collocations: [{ jp: 'ひだりに まがる', meaning: '왼쪽으로 돌다' }, { jp: 'ひだりがわ', meaning: '왼쪽 편' }],
      examples: [
        { jp: 'しんごうを ひだりに まがると ぎんこうが あります。', romaji: 'shingou o hidari ni magaru to ginkou ga arimasu.', meaning: '신호등에서 왼쪽으로 돌면 은행이 있습니다.' },
        { jp: 'トイレは ひだりがわの おくです。', romaji: 'toire wa hidarigawa no oku desu.', meaning: '화장실은 왼쪽 안쪽입니다.' },
        { jp: 'ひだりの てで にもつを もちます。', romaji: 'hidari no te de nimotsu o mochimasu.', meaning: '왼손으로 짐을 듭니다.' }
      ]
    },
    {
      id: 'n_113', category: 'noun', jp: 'まえ', kanji: '前', romaji: 'mae', meaning: '앞 / 전', emoji: '⬆️',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '前(앞 전)',
      collocations: [{ jp: 'えきの まえ', meaning: '역 앞' }, { jp: 'じゅっぷん まえ', meaning: '10분 전' }],
      examples: [
        { jp: 'ホテルの まえで タクシーに のります。', romaji: 'hoteru no mae de takushii ni norimasu.', meaning: '호텔 앞에서 택시를 탑니다.' },
        { jp: 'かいさつの まえで まって います。', romaji: 'kaisatsu no mae de matte imasu.', meaning: '개찰구 앞에서 기다리고 있습니다.' },
        { jp: 'しゅっぱつの いちじかん まえに つきました。', romaji: 'shuppatsu no ichijikan mae ni tsukimashita.', meaning: '출발 1시간 전에 도착했습니다.' }
      ]
    },
    {
      id: 'n_114', category: 'noun', jp: 'うしろ', kanji: '後ろ', romaji: 'ushiro', meaning: '뒤', emoji: '⬇️',
      situation: ['지하철에서', '일상대화'], level: 1,
      kanjiNote: '後(뒤 후)',
      collocations: [{ jp: 'うしろに ならぶ', meaning: '뒤에 줄 서다' }, { jp: 'うしろの せき', meaning: '뒷좌석' }],
      examples: [
        { jp: 'わたしの うしろに ともだちが います。', romaji: 'watashi no ushiro ni tomodachi ga imasu.', meaning: '제 뒤에 친구가 있습니다.' },
        { jp: 'れつの いちばん うしろに ならびます。', romaji: 'retsu no ichiban ushiro ni narabimasu.', meaning: '줄의 맨 뒤에 섭니다.' },
        { jp: 'うしろの ドアから おりて ください。', romaji: 'ushiro no doa kara orite kudasai.', meaning: '뒷문으로 내려 주세요.' }
      ]
    },
    {
      id: 'n_115', category: 'noun', jp: 'なか', kanji: '中', romaji: 'naka', meaning: '안 / 속', emoji: '📥',
      situation: ['공항', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '中(가운데 중)',
      collocations: [{ jp: 'かばんの なか', meaning: '가방 안' }, { jp: 'へやの なか', meaning: '방 안' }],
      examples: [
        { jp: 'かばんの なかに さいふが あります。', romaji: 'kaban no naka ni saifu ga arimasu.', meaning: '가방 안에 지갑이 있습니다.' },
        { jp: 'あついので みせの なかに はいりましょう。', romaji: 'atsui node mise no naka ni hairimashou.', meaning: '더우니 가게 안으로 들어갑시다.' },
        { jp: 'はこの なかに なにが はいって いますか。', romaji: 'hako no naka ni nani ga haitte imasu ka.', meaning: '상자 안에 무엇이 들어 있나요?' }
      ]
    },
    {
      id: 'n_116', category: 'noun', jp: 'そと', kanji: '外', romaji: 'soto', meaning: '밖 / 바깥', emoji: '🌤️',
      situation: ['일상대화', '식당·카페'], level: 1,
      kanjiNote: '外(바깥 외)',
      collocations: [{ jp: 'そとに でる', meaning: '밖으로 나가다' }, { jp: 'そとで たべる', meaning: '외식하다' }],
      examples: [
        { jp: 'きょうは そとで ごはんを たべます。', romaji: 'kyou wa soto de gohan o tabemasu.', meaning: '오늘은 밖에서 밥을 먹습니다.' },
        { jp: 'そとは とても さむいです。', romaji: 'soto wa totemo samui desu.', meaning: '밖은 매우 춥습니다.' },
        { jp: 'ちょっと そとの くうきを すいに いきます。', romaji: 'chotto soto no kuuki o sui ni ikimasu.', meaning: '잠깐 바깥 공기를 쐬러 나갑니다.' }
      ]
    },
    {
      id: 'n_117', category: 'noun', jp: 'ホテル', kanji: null, romaji: 'hoteru', meaning: '호텔', emoji: '🏨',
      situation: ['공항', '지하철에서', '일상대화'], level: 1,
      kanjiNote: '가타카나 외래어 (Hotel)',
      collocations: [{ jp: 'ホテルに とまる', meaning: '호텔에 묵다' }, { jp: 'ホテルの ロビー', meaning: '호텔 로비' }],
      examples: [
        { jp: 'えきの ちかくの ホテルに とまります。', romaji: 'eki no chikaku no hoteru ni tomarimasu.', meaning: '역 근처 호텔에 묵습니다.' },
        { jp: 'ホテルまで タクシーで じゅっぷんです。', romaji: 'hoteru made takushii de juppun desu.', meaning: '호텔까지 택시로 10분입니다.' },
        { jp: 'ホテルの フロントで にもつを あずけました。', romaji: 'hoteru no furonto de nimotsu o azukemashita.', meaning: '호텔 프런트에서 짐을 맡겼습니다.' }
      ]
    },
    {
      id: 'n_118', category: 'noun', jp: 'スマホ', kanji: null, romaji: 'sumaho', meaning: '스마트폰', emoji: '📱',
      situation: ['일상대화', '쇼핑·편의점', '지하철에서'], level: 1,
      kanjiNote: 'スマートフォン의 줄임말',
      collocations: [{ jp: 'スマホを みる', meaning: '스마트폰을 보다' }, { jp: 'スマホで とる', meaning: '스마트폰으로 찍다' }],
      examples: [
        { jp: 'スマホで しゃしんを とりました。', romaji: 'sumaho de shashin o torimashita.', meaning: '스마트폰으로 사진을 찍었습니다.' },
        { jp: 'スマホの じゅうでんが きれそうです。', romaji: 'sumaho no juuden ga kiresou desu.', meaning: '스마트폰 배터리가 다 될 것 같습니다.' },
        { jp: 'レジで スマホの がめんを みせます。', romaji: 'reji de sumaho no gamen o misemasu.', meaning: '계산대에서 스마트폰 화면을 보여줍니다.' }
      ]
    },
    {
      id: 'n_119', category: 'noun', jp: 'しゃしん', kanji: '写真', romaji: 'shashin', meaning: '사진', emoji: '📷',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '写(베낄 사) + 真(참 진)',
      collocations: [{ jp: 'しゃしんを とる', meaning: '사진을 찍다' }, { jp: 'しゃしんを みせる', meaning: '사진을 보여주다' }],
      examples: [
        { jp: 'すみません、しゃしんを とって ください。', romaji: 'sumimasen, shashin o totte kudasai.', meaning: '실례합니다, 사진 좀 찍어 주세요.' },
        { jp: 'いっしょに しゃしんを とりませんか。', romaji: 'issho ni shashin o torimasen ka.', meaning: '함께 사진 찍지 않을래요?' },
        { jp: 'りょこうの しゃしんを ともだちに おくりました。', romaji: 'ryokou no shashin o tomodachi ni okurimashita.', meaning: '여행 사진을 친구에게 보냈습니다.' }
      ]
    },
    {
      id: 'n_120', category: 'noun', jp: 'ほん', kanji: '本', romaji: 'hon', meaning: '책', emoji: '📚',
      situation: ['새로운 만남·자기소개', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '本(근본/책 본)',
      collocations: [{ jp: 'ほんを よむ', meaning: '책을 읽다' }, { jp: 'ほんや', meaning: '서점' }],
      examples: [
        { jp: 'しゅみは ほんを よむ ことです。', romaji: 'shumi wa hon o yomu koto desu.', meaning: '취미는 책을 읽는 것입니다.' },
        { jp: 'でんしゃの なかで ほんを よみます。', romaji: 'densha no naka de hon o yomimasu.', meaning: '전철 안에서 책을 읽습니다.' },
        { jp: 'ほんやで にほんごの ほんを かいました。', romaji: 'honya de nihongo no hon o kaimashita.', meaning: '서점에서 일본어 책을 샀습니다.' }
      ]
    },

    // ==================== 2레벨 (121 ~ 140) ====================
    {
      id: 'n_121', category: 'noun', jp: 'だいがく', kanji: '大学', romaji: 'daigaku', meaning: '대학교', emoji: '🏫',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '大(큰 대) + 学(배울 학)',
      collocations: [{ jp: 'だいがくに かよう', meaning: '대학에 다니다' }, { jp: 'だいがくの ともだち', meaning: '대학 친구' }],
      examples: [
        { jp: 'だいがくで けいざいを べんきょうして います。', romaji: 'daigaku de keizai o benkyou shite imasu.', meaning: '대학에서 경제를 공부하고 있습니다.' },
        { jp: 'らいねん だいがくを そつぎょうします。', romaji: 'rainen daigaku o sotsugyou shimasu.', meaning: '내년에 대학을 졸업합니다.' },
        { jp: 'とうきょうの だいがくに りゅうがくしたいです。', romaji: 'toukyou no daigaku ni ryuugaku shitai desu.', meaning: '도쿄의 대학으로 유학 가고 싶습니다.' }
      ]
    },
    {
      id: 'n_122', category: 'noun', jp: 'せんもん', kanji: '専門', romaji: 'senmon', meaning: '전공 / 전문', emoji: '📖',
      situation: ['새로운 만남·자기소개'], level: 2,
      kanjiNote: '専(오로지 전) + 門(문 문)',
      collocations: [{ jp: 'せんもんは なんですか', meaning: '전공이 무엇인가요?' }, { jp: 'せんもんてん', meaning: '전문점' }],
      examples: [
        { jp: 'だいがくでの せんもんは なんですか。', romaji: 'daigaku de no senmon wa nan desu ka.', meaning: '대학에서의 전공은 무엇인가요?' },
        { jp: 'わたしの せんもんは デザインです。', romaji: 'watashi no senmon wa dezain desu.', meaning: '제 전공은 디자인입니다.' },
        { jp: 'ここは やきとりの せんもんてんです。', romaji: 'koko wa yakitori no senmonten desu.', meaning: '여기는 닭꼬치 전문점입니다.' }
      ]
    },
    {
      id: 'n_123', category: 'noun', jp: 'りょこう', kanji: '旅行', romaji: 'ryokou', meaning: '여행', emoji: '🧳',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 2,
      kanjiNote: '旅(나그네 려) + 行(갈 행)',
      collocations: [{ jp: 'りょこうに いく', meaning: '여행을 가다' }, { jp: 'ひとりりょこう', meaning: '혼자 여행' }],
      examples: [
        { jp: 'しゅみは かいがいりょこうです。', romaji: 'shumi wa kaigai ryokou desu.', meaning: '취미는 해외여행입니다.' },
        { jp: 'なつやすみに おおさかへ りょこうに いきます。', romaji: 'natsuyasumi ni oosaka e ryokou ni ikimasu.', meaning: '여름방학에 오사카로 여행을 갑니다.' },
        { jp: 'たのしい りょこうに なりました。', romaji: 'tanoshii ryokou ni narimashita.', meaning: '즐거운 여행이 되었습니다.' }
      ]
    },
    {
      id: 'n_124', category: 'noun', jp: 'えいが', kanji: '映画', romaji: 'eiga', meaning: '영화', emoji: '🎬',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '映(비칠 영) + 画(그림 화)',
      collocations: [{ jp: 'えいがを みる', meaning: '영화를 보다' }, { jp: 'えいがかん', meaning: '영화관' }],
      examples: [
        { jp: 'しゅうまつに えいがを みに いきます。', romaji: 'shuumatsu ni eiga o mi ni ikimasu.', meaning: '주말에 영화를 보러 갑니다.' },
        { jp: 'にほんの えいがを よく みますか。', romaji: 'nihon no eiga o yoku mimasu ka.', meaning: '일본 영화를 자주 보시나요?' },
        { jp: 'きのう みた えいがは とても かんどうてきでした。', romaji: 'kinou mita eiga wa totemo kandouteki deshita.', meaning: '어제 본 영화는 매우 감동적이었습니다.' }
      ]
    },
    {
      id: 'n_125', category: 'noun', jp: 'おんがく', kanji: '音楽', romaji: 'ongaku', meaning: '음악', emoji: '🎵',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '音(소리 음) + 楽(풍류 악)',
      collocations: [{ jp: 'おんがくを きく', meaning: '음악을 듣다' }, { jp: 'すきな おんがく', meaning: '좋아하는 음악' }],
      examples: [
        { jp: 'どんな おんがくを よく ききますか。', romaji: 'donna ongaku o yoku kikimasu ka.', meaning: '어떤 음악을 자주 들으시나요?' },
        { jp: 'あるきながら おんがくを ききます。', romaji: 'arukinagara ongaku o kikimasu.', meaning: '걸으면서 음악을 듣습니다.' },
        { jp: 'かんこくの おんがくが にほんで にんきです。', romaji: 'kankoku no ongaku ga nihon de ninki desu.', meaning: '한국 음악이 일본에서 인기입니다.' }
      ]
    },
    {
      id: 'n_126', category: 'noun', jp: 'りょうり', kanji: '料理', romaji: 'ryouri', meaning: '요리 / 음식', emoji: '🍳',
      situation: ['식당·카페', '이자카야', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '料(헤아릴 료) + 理(다스릴 리)',
      collocations: [{ jp: 'にほんりょうり', meaning: '일본 요리' }, { jp: 'りょうりを つくる', meaning: '요리를 만들다' }],
      examples: [
        { jp: 'にほんりょうりの なかで なにが すきですか。', romaji: 'nihon ryouri no naka de nani ga suki desu ka.', meaning: '일본 요리 중에서 무엇을 좋아하나요?' },
        { jp: 'この みせは どの りょうりも おいしいです。', romaji: 'kono mise wa dono ryouri mo oishii desu.', meaning: '이 가게는 어느 요리든 맛있습니다.' },
        { jp: 'じぶんで りょうりを つくるのが すきです。', romaji: 'jibun de ryouri o tsukuru no ga suki desu.', meaning: '직접 요리를 만드는 것을 좋아합니다.' }
      ]
    },
    {
      id: 'n_127', category: 'noun', jp: 'えだまめ', kanji: '枝豆', romaji: 'edamame', meaning: '풋콩 (삶은 완두콩 안주)', emoji: '🫛',
      situation: ['이자카야'], level: 2,
      kanjiNote: '枝(가지 지) + 豆(콩 두)',
      collocations: [{ jp: 'ビールと えだまめ', meaning: '맥주와 풋콩' }, { jp: 'えだまめを たのむ', meaning: '풋콩을 시키다' }],
      examples: [
        { jp: 'まず ビールと えだまめを おねがいします。', romaji: 'mazu biiru to edamame o onegaishimasu.', meaning: '먼저 맥주와 풋콩 부탁드립니다.' },
        { jp: 'えだまめは すぐに でて くるので べんりです。', romaji: 'edamame wa sugu ni dete kuru node benri desu.', meaning: '풋콩은 금방 나오기 때문에 편리합니다.' },
        { jp: 'しおあじの えだまめが ビールに よく あいます。', romaji: 'shioaji no edamame ga biiru ni yoku aimasu.', meaning: '소금 간이 된 풋콩이 맥주와 잘 어울립니다.' }
      ]
    },
    {
      id: 'n_128', category: 'noun', jp: 'からあげ', kanji: '唐揚げ', romaji: 'karaage', meaning: '가라아게 (일본식 닭튀김)', emoji: '🍗',
      situation: ['이자카야', '식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '唐(당나라 당) + 揚(오를/튀길 양)',
      collocations: [{ jp: 'とりの からあげ', meaning: '닭고기 가라아게' }, { jp: 'あげたての からあげ', meaning: '갓 튀긴 가라아게' }],
      examples: [
        { jp: 'とりの からあげを ひとつ ください。', romaji: 'tori no karaage o hitotsu kudasai.', meaning: '닭고기 가라아게 하나 주세요.' },
        { jp: 'コンビニの からあげも とても おいしいです。', romaji: 'konbini no karaage mo totemo oishii desu.', meaning: '편의점 가라아게도 매우 맛있습니다.' },
        { jp: 'レモンを かけて からあげを たべます。', romaji: 'remon o kakete karaage o tabemasu.', meaning: '레몬을 뿌려서 가라아게를 먹습니다.' }
      ]
    },
    {
      id: 'n_129', category: 'noun', jp: 'ハイボール', kanji: null, romaji: 'haibooru', meaning: '하이볼 (위스키+탄산수)', emoji: '🥃',
      situation: ['이자카야'], level: 2,
      kanjiNote: '가타카나 외래어 (Highball)',
      collocations: [{ jp: 'ハイボールを のむ', meaning: '하이볼을 마시다' }, { jp: 'かくハイボール', meaning: '가쿠 하이볼' }],
      examples: [
        { jp: 'つぎは ハイボールを おねがいします。', romaji: 'tsugi wa haibooru o onegaishimasu.', meaning: '다음은 하이볼 부탁드립니다.' },
        { jp: 'にほんで ハイボールが だいすきに なりました。', romaji: 'nihon de haibooru ga daisuki ni narimashita.', meaning: '일본에서 하이볼을 정말 좋아하게 되었습니다.' },
        { jp: 'つめたい ハイボールと やきとりは さいこうです。', romaji: 'tsumetai haibooru to yakitori wa saikou desu.', meaning: '시원한 하이볼과 닭꼬치는 최고입니다.' }
      ]
    },
    {
      id: 'n_130', category: 'noun', jp: 'おしぼり', kanji: 'お絞り', romaji: 'oshibori', meaning: '물수건 / 물티슈', emoji: '🧻',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: 'お + 絞(짤 교) — 물기를 꼭 짠 수건에서 유래',
      collocations: [{ jp: 'おしぼりで てを ふく', meaning: '물수건으로 손을 닦다' }, { jp: 'あたたかい おしぼり', meaning: '따뜻한 물수건' }],
      examples: [
        { jp: 'すみません、おしぼりを もう ひとつ ください。', romaji: 'sumimasen, oshibori o mou hitotsu kudasai.', meaning: '실례합니다, 물수건 하나 더 주세요.' },
        { jp: 'たべる まえに おしぼりで てを ふきます。', romaji: 'taberu mae ni oshibori de te o fukimasu.', meaning: '먹기 전에 물수건으로 손을 닦습니다.' },
        { jp: 'ふゆに あたたかい おしぼりが でると うれしいです。', romaji: 'fuyu ni atatakai oshibori ga deru to ureshii desu.', meaning: '겨울에 따뜻한 물수건이 나오면 기쁩니다.' }
      ]
    },
    {
      id: 'n_131', category: 'noun', jp: 'おはし', kanji: 'お箸', romaji: 'ohashi', meaning: '젓가락', emoji: '🥢',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 2,
      kanjiNote: 'お + 箸(젓가락 저)',
      collocations: [{ jp: 'おはしを つかう', meaning: '젓가락을 쓰다' }, { jp: 'わりばし', meaning: '나무젓가락' }],
      examples: [
        { jp: 'すみません、おはしを おとして しまいました。', romaji: 'sumimasen, ohashi o otoshite shimaimashita.', meaning: '실례합니다, 젓가락을 떨어뜨리고 말았습니다.' },
        { jp: 'コンビニで おはしを いれて もらいました。', romaji: 'konbini de ohashi o irete moraimashita.', meaning: '편의점에서 젓가락을 챙겨 받았습니다.' },
        { jp: 'おみやげに きれいな おはしを かいました。', romaji: 'omiyage ni kireina ohashi o kaimashita.', meaning: '기념품으로 예쁜 젓가락을 샀습니다.' }
      ]
    },
    {
      id: 'n_132', category: 'noun', jp: 'ラーメン', kanji: null, romaji: 'raamen', meaning: '라멘', emoji: '🍜',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '가타카나 표기 (중화풍 면 요리)',
      collocations: [{ jp: 'とんこつラーメン', meaning: '돈코츠 라멘' }, { jp: 'ラーメンや', meaning: '라멘 가게' }],
      examples: [
        { jp: 'ひるごはんに ラーメンを たべました。', romaji: 'hirugohan ni raamen o tabemashita.', meaning: '점심밥으로 라멘을 먹었습니다.' },
        { jp: 'この ラーメンやは いつも ぎょうれつが できて います。', romaji: 'kono raamenya wa itsumo gyouretsu ga dekite imasu.', meaning: '이 라멘 가게는 항상 줄이 서 있습니다.' },
        { jp: 'みそラーメンと しょうゆラーメン、どちらが すきですか。', romaji: 'miso raamen to shouyu raamen, dochira ga suki desu ka.', meaning: '미소 라멘과 소유 라멘 중 어느 쪽을 좋아하나요?' }
      ]
    },
    {
      id: 'n_133', category: 'noun', jp: 'おにぎり', kanji: 'お握り', romaji: 'onigiri', meaning: '주먹밥 / 삼각김밥', emoji: '🍙',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: 'お + 握(쥘 악) — 손으로 쥔 밥',
      collocations: [{ jp: 'しゃけの おにぎり', meaning: '연어 삼각김밥' }, { jp: 'おにぎりを あたためる', meaning: '주먹밥을 데우다' }],
      examples: [
        { jp: 'あさごはんに コンビニの おにぎりを たべます。', romaji: 'asagohan ni konbini no onigiri o tabemasu.', meaning: '아침밥으로 편의점 주먹밥을 먹습니다.' },
        { jp: 'ツナマヨの おにぎりが いちばん すきです。', romaji: 'tsunamayo no onigiri ga ichiban suki desu.', meaning: '참치마요 삼각김밥을 가장 좋아합니다.' },
        { jp: 'この おにぎりは あたためますか。', romaji: 'kono onigiri wa atatamemasu ka.', meaning: '이 주먹밥 데워 드릴까요?' }
      ]
    },
    {
      id: 'n_134', category: 'noun', jp: 'ホーム', kanji: null, romaji: 'hoomu', meaning: '승강장 (플랫폼)', emoji: '🚉',
      situation: ['지하철에서'], level: 2,
      kanjiNote: 'プラットフォーム(Platform)의 줄임말',
      collocations: [{ jp: 'いちばんせんの ホーム', meaning: '1번선 승강장' }, { jp: 'ホームに おりる', meaning: '승강장으로 내려가다' }],
      examples: [
        { jp: 'やまのてせんの ホームは どこですか。', romaji: 'yamanotesen no hoomu wa doko desu ka.', meaning: '야마노테선 승강장은 어디인가요?' },
        { jp: 'かいだんを おりて さんばんせんの ホームへ いきます。', romaji: 'kaidan o orite sanbansen no hoomu e ikimasu.', meaning: '계단을 내려가 3번선 승강장으로 갑니다.' },
        { jp: 'ホームの きいろい せんの うちがわで おまち ください。', romaji: 'hoomu no kiiroi sen no uchigawa de omachi kudasai.', meaning: '승강장의 노란 선 안쪽에서 기다려 주세요.' }
      ]
    },
    {
      id: 'n_135', category: 'noun', jp: 'ちかてつ', kanji: '地下鉄', romaji: 'chikatetsu', meaning: '지하철', emoji: '🚇',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '地(땅 지) + 下(아래 하) + 鉄(쇠 철)',
      collocations: [{ jp: 'ちかてつに のる', meaning: '지하철을 타다' }, { jp: 'とうきょうメトロ', meaning: '도쿄 메트로' }],
      examples: [
        { jp: 'とうきょうでは ちかてつが とても べんりです。', romaji: 'toukyou de wa chikatetsu ga totemo benri desu.', meaning: '도쿄에서는 지하철이 매우 편리합니다.' },
        { jp: 'ちかてつの ろせんずを みます。', romaji: 'chikatetsu no rosenzu o mimasu.', meaning: '지하철 노선도를 봅니다.' },
        { jp: 'ちかてつで にじゅっぷんくらい かかります。', romaji: 'chikatetsu de nijuppun kurai kakarimasu.', meaning: '지하철로 20분 정도 걸립니다.' }
      ]
    },
    {
      id: 'n_136', category: 'noun', jp: 'タクシー', kanji: null, romaji: 'takushii', meaning: '택시', emoji: '🚕',
      situation: ['지하철에서', '공항', '일상대화'], level: 2,
      kanjiNote: '가타카나 외래어 (Taxi)',
      collocations: [{ jp: 'タクシーを よぶ', meaning: '택시를 부르다' }, { jp: 'タクシーに のる', meaning: '택시를 타다' }],
      examples: [
        { jp: 'にもつが おおいので タクシーで いきましょう。', romaji: 'nimotsu ga ooi node takushii de ikimashou.', meaning: '짐이 많으니 택시로 갑시다.' },
        { jp: 'にほんの タクシーは ドアが じどうで あきます。', romaji: 'nihon no takushii wa doa ga jidou de akimasu.', meaning: '일본 택시는 문이 자동으로 열립니다.' },
        { jp: 'この じゅうしょまで おねがいします。', romaji: 'kono juusho made onegaishimasu.', meaning: '이 주소까지 부탁드립니다.' }
      ]
    },
    {
      id: 'n_137', category: 'noun', jp: 'スーツケース', kanji: null, romaji: 'suutsukeesu', meaning: '캐리어 / 여행용 트렁크', emoji: '🧳',
      situation: ['공항', '지하철에서'], level: 2,
      kanjiNote: '가타카나 외래어 (Suitcase)',
      collocations: [{ jp: 'おおきい スーツケース', meaning: '큰 캐리어' }, { jp: 'スーツケースを あずける', meaning: '캐리어를 맡기다' }],
      examples: [
        { jp: 'スーツケースを ロッカーに いれます。', romaji: 'suutsukeesu o rokkaa ni iremasu.', meaning: '캐리어를 물품보관함에 넣습니다.' },
        { jp: 'スーツケースが おもくて もちあげられません。', romaji: 'suutsukeesu ga omokute mochiageraremasen.', meaning: '캐리어가 무거워서 들어 올릴 수 없습니다.' },
        { jp: 'おみやげで スーツケースが いっぱいに なりました。', romaji: 'omiyage de suutsukeesu ga ippai ni narimashita.', meaning: '기념품으로 캐리어가 가득 찼습니다.' }
      ]
    },
    {
      id: 'n_138', category: 'noun', jp: 'コインロッカー', kanji: null, romaji: 'koin rokkaa', meaning: '코인 로커 (물품보관함)', emoji: '🔐',
      situation: ['지하철에서', '공항'], level: 2,
      kanjiNote: '가타카나 외래어 (Coin Locker)',
      collocations: [{ jp: 'コインロッカーを さがす', meaning: '코인 로커를 찾다' }, { jp: 'あいている コインロッカー', meaning: '비어 있는 코인 로커' }],
      examples: [
        { jp: 'えきの コインロッカーに にもつを あずけました。', romaji: 'eki no koin rokkaa ni nimotsu o azukemashita.', meaning: '역 코인 로커에 짐을 맡겼습니다.' },
        { jp: 'おおきい コインロッカーは どこに ありますか。', romaji: 'ookii koin rokkaa wa doko ni arimasu ka.', meaning: '큰 코인 로커는 어디에 있나요?' },
        { jp: 'コインロッカーの かぎを なくさないで ください。', romaji: 'koin rokkaa no kagi o nakusanaide kudasai.', meaning: '코인 로커 열쇠를 잃어버리지 마세요.' }
      ]
    },
    {
      id: 'n_139', category: 'noun', jp: 'ねだん', kanji: '値段', romaji: 'nedan', meaning: '가격 / 값', emoji: '💲',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: '値(값 치) + 段(층계 단)',
      collocations: [{ jp: 'ねだんを みる', meaning: '가격을 보다' }, { jp: 'ねだんが やすい', meaning: '가격이 싸다' }],
      examples: [
        { jp: 'この バッグの ねだんは いくらですか。', romaji: 'kono baggu no nedan wa ikura desu ka.', meaning: '이 가방의 가격은 얼마인가요?' },
        { jp: 'ねだんが やすくて びっくりしました。', romaji: 'nedan ga yasukute bikkuri shimashita.', meaning: '가격이 싸서 깜짝 놀랐습니다.' },
        { jp: 'ねだんと 品質を くらべて かいます。', romaji: 'nedan to hinshitsu o kurabete kaimasu.', meaning: '가격과 품질을 비교해서 삽니다.' }
      ]
    },
    {
      id: 'n_140', category: 'noun', jp: 'サイズ', kanji: null, romaji: 'saizu', meaning: '사이즈 / 크기', emoji: '📏',
      situation: ['쇼핑·편의점', '식당·카페'], level: 2,
      kanjiNote: '가타카나 외래어 (Size)',
      collocations: [{ jp: 'おおきい サイズ', meaning: '큰 사이즈' }, { jp: 'S・M・Lサイズ', meaning: 'S·M·L 사이즈' }],
      examples: [
        { jp: 'もう すこし おおきい サイズは ありますか。', romaji: 'mou sukoshi ookii saizu wa arimasu ka.', meaning: '조금 더 큰 사이즈는 있나요?' },
        { jp: 'コーヒーは Mサイズで おねがいします。', romaji: 'koohii wa emu saizu de onegaishimasu.', meaning: '커피는 M사이즈로 부탁드립니다.' },
        { jp: 'この くつは サイズが ぴったりです。', romaji: 'kono kutsu wa saizu ga pittari desu.', meaning: '이 신발은 사이즈가 딱 맞습니다.' }
      ]
    },

    // ==================== 3레벨 (141 ~ 160) ====================
    {
      id: 'n_141', category: 'noun', jp: 'しょうらい', kanji: '将来', romaji: 'shourai', meaning: '장래 / 미래', emoji: '🚀',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '将(장수 장) + 来(올 래)',
      collocations: [{ jp: 'しょうらいの ゆめ', meaning: '장래 희망(꿈)' }, { jp: 'しょうらい にほんで はたらく', meaning: '장래에 일본에서 일하다' }],
      examples: [
        { jp: 'しょうらいの ゆめは なんですか。', romaji: 'shourai no yume wa nan desu ka.', meaning: '장래 희망이 무엇인가요?' },
        { jp: 'しょうらい にほんの かいしゃで はたらきたいです。', romaji: 'shourai nihon no kaisha de hatarakitai desu.', meaning: '장래에 일본 회사에서 일하고 싶습니다.' },
        { jp: 'しょうらいの ために いま にほんごを べんきょうして います。', romaji: 'shourai no tame ni ima nihongo o benkyou shite imasu.', meaning: '미래를 위해 지금 일본어를 공부하고 있습니다.' }
      ]
    },
    {
      id: 'n_142', category: 'noun', jp: 'けいけん', kanji: '経験', romaji: 'keiken', meaning: '경험', emoji: '🧭',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '経(지날 경) + 験(시험 험)',
      collocations: [{ jp: 'いい けいけん', meaning: '좋은 경험' }, { jp: 'けいけんが ある', meaning: '경험이 있다' }],
      examples: [
        { jp: 'にほんでの せいかつは とても いい けいけんに なりました。', romaji: 'nihon de no seikatsu wa totemo ii keiken ni narimashita.', meaning: '일본에서의 생활은 매우 좋은 경험이 되었습니다.' },
        { jp: 'アルバイトの けいけんが ありますか。', romaji: 'arubaito no keiken ga arimasu ka.', meaning: '아르바이트 경험이 있나요?' },
        { jp: 'いろいろな けいけんを して みたいです。', romaji: 'iroirona keiken o shite mitai desu.', meaning: '여러 가지 경험을 해 보고 싶습니다.' }
      ]
    },
    {
      id: 'n_143', category: 'noun', jp: 'わだい', kanji: '話題', romaji: 'wadai', meaning: '화제 / 이야기 주제', emoji: '💬',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '話(말씀 화) + 題(제목 제)',
      collocations: [{ jp: 'わだいを かえる', meaning: '화제를 바꾸다' }, { jp: 'わだいの おみせ', meaning: '화제의 가게' }],
      examples: [
        { jp: 'たべものの わだいは だれとでも もりあがります。', romaji: 'tabemono no wadai wa dare to demo moriagarimasu.', meaning: '음식 이야기는 누구와도 분위기가 무르익습니다.' },
        { jp: 'いま SNSで わだいの カフェに いきました。', romaji: 'ima esuenuesu de wadai no kafe ni ikimashita.', meaning: '지금 SNS에서 화제인 카페에 갔습니다.' },
        { jp: 'つぎの わだいに うつりましょう。', romaji: 'tsugi no wadai ni utsurimashou.', meaning: '다음 화제로 넘어갑시다.' }
      ]
    },
    {
      id: 'n_144', category: 'noun', jp: 'いみ', kanji: '意味', romaji: 'imi', meaning: '의미 / 뜻', emoji: '💡',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '意(뜻 의) + 味(맛 미)',
      collocations: [{ jp: 'ことばの いみ', meaning: '단어의 뜻' }, { jp: 'いみが わかる', meaning: '의미를 알다' }],
      examples: [
        { jp: 'この かんじの いみを おしえて ください。', romaji: 'kono kanji no imi o oshiete kudasai.', meaning: '이 한자의 뜻을 알려 주세요.' },
        { jp: 'いみは わかりますが、はつおんが むずかしいです。', romaji: 'imi wa wakarimasu ga, hatsuon ga muzukashii desu.', meaning: '뜻은 알지만 발음이 어렵습니다.' },
        { jp: 'どういう いみですか。', romaji: 'dou iu imi desu ka.', meaning: '무슨 뜻인가요?' }
      ]
    },
    {
      id: 'n_145', category: 'noun', jp: 'へんじ', kanji: '返事', romaji: 'henji', meaning: '대답 / 답장', emoji: '📩',
      situation: ['일상대화'], level: 3,
      kanjiNote: '返(돌려보낼 반) + 事(일 사)',
      collocations: [{ jp: 'へんじを する', meaning: '답장하다' }, { jp: 'へんじを まつ', meaning: '답장을 기다리다' }],
      examples: [
        { jp: 'メッセージの へんじが おそくなって すみません。', romaji: 'messeeji no henji ga osoku natte sumimasen.', meaning: '메시지 답장이 늦어져서 미안합니다.' },
        { jp: 'ともだちからの へんじを まって います。', romaji: 'tomodachi kara no henji o matte imasu.', meaning: '친구에게서 올 답장을 기다리고 있습니다.' },
        { jp: 'なまえを よばれたら げんきに へんじを します。', romaji: 'namae o yobaretara genki ni henji o shimasu.', meaning: '이름이 불리면 활기차게 대답합니다.' }
      ]
    },
    {
      id: 'n_146', category: 'noun', jp: 'さしみ', kanji: '刺身', romaji: 'sashimi', meaning: '생선회', emoji: '🍣',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '刺(찌를 자) + 身(몸 신)',
      collocations: [{ jp: 'さしみの もりあわせ', meaning: '모둠회' }, { jp: 'さしみを たべる', meaning: '회를 먹다' }],
      examples: [
        { jp: 'さしみの もりあわせを ににんまえ おねがいします。', romaji: 'sashimi no moriawase o nininmae onegaishimasu.', meaning: '모둠회 2인분 부탁드립니다.' },
        { jp: 'わさびと しょうゆで さしみを たべます。', romaji: 'wasabi to shouyu de sashimi o tabemasu.', meaning: '와사비와 간장으로 생선회를 먹습니다.' },
        { jp: 'この いざかやは さしみが ゆうめいです。', romaji: 'kono izakaya wa sashimi ga yuumei desu.', meaning: '이 이자카야는 생선회가 유명합니다.' }
      ]
    },
    {
      id: 'n_147', category: 'noun', jp: 'かんぱい', kanji: '乾杯', romaji: 'kanpai', meaning: '건배', emoji: '🥂',
      situation: ['이자카야', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '乾(마를 건) + 杯(잔 배) — 잔을 비운다는 뜻',
      collocations: [{ jp: 'かんぱいを する', meaning: '건배하다' }, { jp: 'ビールで かんぱい', meaning: '맥주로 건배' }],
      examples: [
        { jp: 'みんな グラスを もって、かんぱい！', romaji: 'minna gurasu o motte, kanpai!', meaning: '모두 잔을 들고, 건배!' },
        { jp: 'さいしょに かんぱいの あいさつを します。', romaji: 'saisho ni kanpai no aisatsu o shimasu.', meaning: '먼저 건배 인사를 합니다.' },
        { jp: 'きょうの であいに かんぱいしましょう。', romaji: 'kyou no deai ni kanpai shimashou.', meaning: '오늘의 만남을 위해 건배합시다.' }
      ]
    },
    {
      id: 'n_148', category: 'noun', jp: 'ソフトドリンク', kanji: null, romaji: 'sofutodorinku', meaning: '무알코올 음료 (소프트드링크)', emoji: '🥤',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '가타카나 외래어 (Soft Drink)',
      collocations: [{ jp: 'ソフトドリンクメニュー', meaning: '음료 메뉴' }, { jp: 'ソフトドリンクに する', meaning: '무알코올 음료로 하다' }],
      examples: [
        { jp: 'おさけが のめないので ソフトドリンクに します。', romaji: 'osake ga nomenai node sofutodorinku ni shimasu.', meaning: '술을 못 마시니까 소프트드링크로 하겠습니다.' },
        { jp: 'ソフトドリンクは どれでも さんびゃくえんです。', romaji: 'sofutodorinku wa doredemo sanbyakuen desu.', meaning: '무알코올 음료는 어느 것이든 300엔입니다.' },
        { jp: 'こどもは ソフトドリンクを たのみました。', romaji: 'kodomo wa sofutodorinku o tanomimashita.', meaning: '아이는 탄산·주스 음료를 시켰습니다.' }
      ]
    },
    {
      id: 'n_149', category: 'noun', jp: 'ていしょく', kanji: '定食', romaji: 'teishoku', meaning: '정식 (밥·국·반찬 세트)', emoji: '🍱',
      situation: ['식당·카페'], level: 3,
      kanjiNote: '定(정할 정) + 食(밥 식)',
      collocations: [{ jp: 'ランチていしょく', meaning: '점심 정식' }, { jp: 'ていしょくや', meaning: '백반집/정식집' }],
      examples: [
        { jp: 'ひるは やきざかなていしょくを たべました。', romaji: 'hiru wa yakizakana teishoku o tabemashita.', meaning: '점심은 생선구이 정식을 먹었습니다.' },
        { jp: 'ていしょくは ごはんと みそしるが ついて います。', romaji: 'teishoku wa gohan to misoshiru ga tsuite imasu.', meaning: '정식에는 밥과 된장국이 포함되어 있습니다.' },
        { jp: 'この ていしょくやは やすくて おなかいっぱいに なります。', romaji: 'kono teishokuya wa yasukute onaka ippai ni narimasu.', meaning: '이 정식집은 싸고 배부르게 먹을 수 있습니다.' }
      ]
    },
    {
      id: 'n_150', category: 'noun', jp: 'ぎょうれつ', kanji: '行列', romaji: 'gyouretsu', meaning: '대기 줄 / 행렬', emoji: '🧍‍♂️🧍‍♀️',
      situation: ['식당·카페', '쇼핑·편의점', '공항'], level: 3,
      kanjiNote: '行(갈 행) + 列(벌릴 렬)',
      collocations: [{ jp: 'ぎょうれつに ならぶ', meaning: '줄을 서다' }, { jp: 'ぎょうれつが できる', meaning: '줄이 생기다' }],
      examples: [
        { jp: 'おみせの まえに ながい ぎょうれつが できて います。', romaji: 'omise no mae ni nagai gyouretsu ga dekite imasu.', meaning: '가게 앞에 긴 대기 줄이 서 있습니다.' },
        { jp: 'さんじゅっぷん ぎょうれつに ならんで はいりました。', romaji: 'sanjuppun gyouretsu ni narande hairimashita.', meaning: '30분 동안 줄을 서서 들어갔습니다.' },
        { jp: 'ぎょうれつが できる ほどの にんきてんです。', romaji: 'gyouretsu ga dekiru hodo no ninkiten desu.', meaning: '줄이 생길 정도의 인기 매장입니다.' }
      ]
    },
    {
      id: 'n_151', category: 'noun', jp: 'ろせんず', kanji: '路線図', romaji: 'rosenzu', meaning: '노선도', emoji: '🗺️',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '路(길 로) + 線(줄 선) + 図(그림 도)',
      collocations: [{ jp: 'ちかてつの ろせんず', meaning: '지하철 노선도' }, { jp: 'ろせんずを みる', meaning: '노선도를 보다' }],
      examples: [
        { jp: 'ろせんずで のりかえの えきを しらべます。', romaji: 'rosenzu de norikae no eki o shirabemasu.', meaning: '노선도로 환승역을 찾아봅니다.' },
        { jp: 'とうきょうの ろせんずは せんが おおくて ふくざつです。', romaji: 'toukyou no rosenzu wa sen ga ookute fukuzatsu desu.', meaning: '도쿄의 노선도는 노선이 많아서 복잡합니다.' },
        { jp: 'えきの けんばいきの うえに ろせんずが あります。', romaji: 'eki no kenbaiki no ue ni rosenzu ga arimasu.', meaning: '역 발매기 위에 노선도가 있습니다.' }
      ]
    },
    {
      id: 'n_152', category: 'noun', jp: 'けんばいき', kanji: '券売機', romaji: 'kenbaiki', meaning: '자동 발매기 (티켓 머신)', emoji: '🏧',
      situation: ['지하철에서', '식당·카페'], level: 3,
      kanjiNote: '券(문서 권) + 売(팔 매) + 機(틀 기)',
      collocations: [{ jp: 'けんばいきで きっぷを かう', meaning: '발매기에서 표를 사다' }, { jp: 'しょっけんけんばいき', meaning: '식권 발매기' }],
      examples: [
        { jp: 'けんばいきで かんこくごを えらぶ ことが できます。', romaji: 'kenbaiki de kankokugo o erabu koto ga dekimasu.', meaning: '발매기에서 한국어를 선택할 수 있습니다.' },
        { jp: 'けんばいきに ICカードを いれて チャージします。', romaji: 'kenbaiki ni aishii kaado o irete chaaji shimasu.', meaning: '발매기에 교통카드를 넣어 충전합니다.' },
        { jp: 'ラーメンやの いりぐちの けんばいきで しょっけんを かいます。', romaji: 'raamenya no iriguchi no kenbaiki de shokken o kaimasu.', meaning: '라멘 가게 입구의 발매기에서 식권을 삽니다.' }
      ]
    },
    {
      id: 'n_153', category: 'noun', jp: 'チャージ', kanji: null, romaji: 'chaaji', meaning: '충전 (교통카드·선불카드)', emoji: '💳',
      situation: ['지하철에서', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Charge)',
      collocations: [{ jp: 'カードを チャージする', meaning: '카드를 충전하다' }, { jp: 'ざんだかチャージ', meaning: '잔액 충전' }],
      examples: [
        { jp: 'コンビニの レジでも スイカに チャージ できます。', romaji: 'konbini no reji demo suika ni chaaji dekimasu.', meaning: '편의점 계산대에서도 스이카를 충전할 수 있습니다.' },
        { jp: 'ざんだかが たりないので せんえん チャージします。', romaji: 'zandaka ga tarinai node senen chaaji shimasu.', meaning: '잔액이 부족해서 천 엔 충전합니다.' },
        { jp: 'チャージは げんきんのみで かのうです。', romaji: 'chaaji wa genkin nomi de kanou desu.', meaning: '충전은 현금으로만 가능합니다.' }
      ]
    },
    {
      id: 'n_154', category: 'noun', jp: 'てにもつ', kanji: '手荷物', romaji: 'tenimotsu', meaning: '기내 수하물 / 휴대품', emoji: '🎒',
      situation: ['공항'], level: 3,
      kanjiNote: '手(손 수) + 荷(짐 하) + 物(물건 물)',
      collocations: [{ jp: 'てにもつけんさ', meaning: '수하물 검사' }, { jp: 'あずけてにもつ', meaning: '위탁 수하물' }],
      examples: [
        { jp: 'てにもつの おもさを はかります。', romaji: 'tenimotsu no omosa o hakarimasu.', meaning: '수하물의 무게를 잽니다.' },
        { jp: 'てにもつうけとりじょで スーツケースを とります。', romaji: 'tenimotsu uketorijo de suutsukeesu o torimasu.', meaning: '수하물 수취대에서 캐리어를 찾습니다.' },
        { jp: 'きないに もちこむ てにもつは ひとつだけです。', romaji: 'kinai ni mochikomu tenimotsu wa hitotsu dake desu.', meaning: '기내에 반입하는 수하물은 하나뿐입니다.' }
      ]
    },
    {
      id: 'n_155', category: 'noun', jp: 'しゅっぱつ', kanji: '出発', romaji: 'shuppatsu', meaning: '출발', emoji: '🛫',
      situation: ['공항', '지하철에서'], level: 3,
      kanjiNote: '出(날 출) + 発(필 발)',
      collocations: [{ jp: 'しゅっぱつじかん', meaning: '출발 시각' }, { jp: 'しゅっぱつロビー', meaning: '출발 로비' }],
      examples: [
        { jp: 'しゅっぱつの にじかん まえに くうこうへ いきます。', romaji: 'shuppatsu no nijikan mae ni kuukou e ikimasu.', meaning: '출발 2시간 전에 공항에 갑니다.' },
        { jp: 'しゅっぱつロビーは さんかいに あります。', romaji: 'shuppatsu robii wa sankai ni arimasu.', meaning: '출발 로비는 3층에 있습니다.' },
        { jp: 'でんしゃは もうすぐ しゅっぱつします。', romaji: 'densha wa mousugu shuppatsu shimasu.', meaning: '전철은 곧 출발합니다.' }
      ]
    },
    {
      id: 'n_156', category: 'noun', jp: 'とうちゃく', kanji: '到着', romaji: 'touchaku', meaning: '도착', emoji: '🛬',
      situation: ['공항', '지하철에서'], level: 3,
      kanjiNote: '到(이를 도) + 着(붙을 착)',
      collocations: [{ jp: 'とうちゃくじかん', meaning: '도착 시각' }, { jp: 'とうちゃくロビー', meaning: '도착 로비' }],
      examples: [
        { jp: 'くうこうに ついたら れんらくして ください。', romaji: 'kuukou ni tsuitara renraku shite kudasai.', meaning: '공항에 도착하면 연락해 주세요.' },
        { jp: 'とうちゃくロビーで ガイドが まっています。', romaji: 'touchaku robii de gaido ga matte imasu.', meaning: '도착 로비에서 가이드가 기다리고 있습니다.' },
        { jp: 'とうちゃくが にじゅっぷんほど おくれました。', romaji: 'touchaku ga nijuppun hodo okuremashita.', meaning: '도착이 20분가량 늦어졌습니다.' }
      ]
    },
    {
      id: 'n_157', category: 'noun', jp: 'レジ', kanji: null, romaji: 'reji', meaning: '계산대 / 카운터', emoji: '🖥️',
      situation: ['쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: 'キャッシュレジスター(Cash Register)의 줄임말',
      collocations: [{ jp: 'レジに ならぶ', meaning: '계산대에 줄 서다' }, { jp: 'セルフレジ', meaning: '무인 계산대' }],
      examples: [
        { jp: 'おかいけいは あちらの レジで おねがいします。', romaji: 'okaikei wa achira no reji de onegaishimasu.', meaning: '계산은 저쪽 계산대에서 부탁드립니다.' },
        { jp: 'さいきんは セルフレジが ある コンビニが おおいです。', romaji: 'saikin wa serufureji ga aru konbini ga ooi desu.', meaning: '최근에는 무인 계산대가 있는 편의점이 많습니다.' },
        { jp: 'レジの よこに あったかい にくまんが あります。', romaji: 'reji no yoko ni attakai nikuman ga arimasu.', meaning: '계산대 옆에 따뜻한 호빵이 있습니다.' }
      ]
    },
    {
      id: 'n_158', category: 'noun', jp: 'しょうひん', kanji: '商品', romaji: 'shouhin', meaning: '상품 / 물품', emoji: '🛍️',
      situation: ['쇼핑·편의점'], level: 3,
      kanjiNote: '商(장사 상) + 品(물건 품)',
      collocations: [{ jp: 'にんきしょうひん', meaning: '인기 상품' }, { jp: 'しょうひんを えらぶ', meaning: '상품을 고르다' }],
      examples: [
        { jp: 'この しょうひんは ひとり ふたつまで かえます。', romaji: 'kono shouhin wa hitori futatsu made kaemasu.', meaning: '이 상품은 1인당 2개까지 살 수 있습니다.' },
        { jp: 'あたらしい しょうひんが たくさん ならんで います。', romaji: 'atarashii shouhin ga takusan narande imasu.', meaning: '새로운 상품이 많이 진열되어 있습니다.' },
        { jp: 'おかいあげの しょうひんを こちらに おいれ します。', romaji: 'okaiage no shouhin o kochira ni oire shimasu.', meaning: '구매하신 상품을 여기에 넣어 드리겠습니다.' }
      ]
    },
    {
      id: 'n_159', category: 'noun', jp: 'セール', kanji: null, romaji: 'seeru', meaning: '세일 / 할인 행사', emoji: '🏷️',
      situation: ['쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Sale)',
      collocations: [{ jp: 'タイムセール', meaning: '타임 세일' }, { jp: 'セールちゅう', meaning: '세일 중' }],
      examples: [
        { jp: 'いま デパートで なつの セールを やって います。', romaji: 'ima depaato de natsu no seeru o yatte imasu.', meaning: '지금 백화점에서 여름 세일을 하고 있습니다.' },
        { jp: 'セールで ようふくを やすく かいました。', romaji: 'seeru de youfuku o yasukukaimashita.', meaning: '세일 기간에 옷을 싸게 샀습니다.' },
        { jp: 'ゆうがたから タイムセールが はじまります。', romaji: 'yuugata kara taimuseeru ga hajimarimasu.', meaning: '저녁부터 타임 세일이 시작됩니다.' }
      ]
    },
    {
      id: 'n_160', category: 'noun', jp: 'あんない', kanji: '案内', romaji: 'annai', meaning: '안내', emoji: '💁',
      situation: ['공항', '지하철에서', '쇼핑·편의점'], level: 3,
      kanjiNote: '案(책상/생각 안) + 内(안 내)',
      collocations: [{ jp: 'あんないじょ', meaning: '안내소' }, { jp: 'ごあんないします', meaning: '안내해 드리겠습니다' }],
      examples: [
        { jp: 'えきの あんないじょで ちずを もらいました。', romaji: 'eki no annaijo de chizu o moraimashita.', meaning: '역 안내소에서 지도를 받았습니다.' },
        { jp: 'おせきまで ごあんない いたします。', romaji: 'oseki made goannai itashimasu.', meaning: '자리까지 안내해 드리겠습니다.' },
        { jp: 'くうこうの あんないばんを みて ゲートへ いきます。', romaji: 'kuukou no annaiban o mite geeto e ikimasu.', meaning: '공항 안내판을 보고 게이트로 갑니다.' }
      ]
    },

    // ==================== 4레벨 (161 ~ 180) ====================
    {
      id: 'n_161', category: 'noun', jp: 'しょうたい', kanji: '招待', romaji: 'shoutai', meaning: '초대', emoji: '✉️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '招(부를 초) + 待(기다릴 대)',
      collocations: [{ jp: 'いえに しょうたいする', meaning: '집에 초대하다' }, { jp: 'しょうたいじょう', meaning: '초대장' }],
      examples: [
        { jp: 'にほんじんの ともだちが いえに しょうたいして くれました。', romaji: 'nihonjin no tomodachi ga ie ni shoutai shite kuremashita.', meaning: '일본인 친구가 집에 초대해 주었습니다.' },
        { jp: 'パーティーに しょうたいして いただき ありがとうございます。', romaji: 'paatii ni shoutai shite itadaki arigatou gozaimasu.', meaning: '파티에 초대해 주셔서 감사합니다.' },
        { jp: 'しょうたいされた ときは てみやげを もって いきます。', romaji: 'shoutai sareta toki wa temiyage o motte ikimasu.', meaning: '초대받았을 때는 작은 선물을 들고 갑니다.' }
      ]
    },
    {
      id: 'n_162', category: 'noun', jp: 'めいし', kanji: '名刺', romaji: 'meishi', meaning: '명함', emoji: '🪪',
      situation: ['새로운 만남·자기소개'], level: 4,
      kanjiNote: '名(이름 명) + 刺(찌를/명함 자)',
      collocations: [{ jp: 'めいしこうかん', meaning: '명함 교환' }, { jp: 'めいしを わたす', meaning: '명함을 건네다' }],
      examples: [
        { jp: 'はじめまして、こちらが わたしの めいしです。', romaji: 'hajimemashite, kochira ga watashi no meishi desu.', meaning: '처음 뵙겠습니다, 이쪽이 제 명함입니다.' },
        { jp: 'にほんでは りょうてで めいしを わたすのが マナーです。', romaji: 'nihon de wa ryoute de meishi o watasu no ga manaa desu.', meaning: '일본에서는 두 손으로 명함을 건네는 것이 예절입니다.' },
        { jp: 'めいしを きらして しまい もうしわけありません。', romaji: 'meishi o kirashite shimai moushiwake arimasen.', meaning: '명함이 다 떨어져서 죄송합니다.' }
      ]
    },
    {
      id: 'n_163', category: 'noun', jp: 'かんけい', kanji: '関係', romaji: 'kankei', meaning: '관계', emoji: '🔗',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '関(빗장 관) + 係(맬 계)',
      collocations: [{ jp: 'にんげんかんけい', meaning: '인간관계' }, { jp: 'かんけいが ある', meaning: '관계가 있다' }],
      examples: [
        { jp: 'これからも いい かんけいを つづけて いきたいです。', romaji: 'korekara mo ii kankei o tsuzukete ikitai desu.', meaning: '앞으로도 좋은 관계를 이어 나가고 싶습니다.' },
        { jp: 'しごとの かんけいで にほんに よく きます。', romaji: 'shigoto no kankei de nihon ni yoku kimasu.', meaning: '업무 관계로 일본에 자주 옵니다.' },
        { jp: 'それは わたしたちには かんけい ありません。', romaji: 'sore wa watashitachi ni wa kankei arimasen.', meaning: '그것은 우리와는 상관없습니다.' }
      ]
    },
    {
      id: 'n_164', category: 'noun', jp: 'かんそう', kanji: '感想', romaji: 'kansou', meaning: '소감 / 감상', emoji: '💭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '感(느낄 감) + 想(생각 상)',
      collocations: [{ jp: 'かんそうを きく', meaning: '소감을 묻다' }, { jp: 'かんそうを いう', meaning: '소감을 말하다' }],
      examples: [
        { jp: 'はじめて にほんに きた かんそうは どうですか。', romaji: 'hajimete nihon ni kita kansou wa dou desu ka.', meaning: '처음 일본에 온 소감은 어떠신가요?' },
        { jp: 'えいがを みた かんそうを ともだちと はなしました。', romaji: 'eiga o mita kansou o tomodachi to hanashimashita.', meaning: '영화를 본 감상을 친구와 이야기했습니다.' },
        { jp: 'しょうじきな かんそうを おしえて ください。', romaji: 'shoujikina kansou o oshiete kudasai.', meaning: '솔직한 소감을 알려 주세요.' }
      ]
    },
    {
      id: 'n_165', category: 'noun', jp: 'なまもの', kanji: '生もの', romaji: 'namamono', meaning: '날것 (회·육회 등 익히지 않은 음식)', emoji: '🍣',
      situation: ['이자카야', '식당·카페'], level: 4,
      kanjiNote: '生(날 생) + 物(물건 물)',
      collocations: [{ jp: 'なまものが にがて', meaning: '날것을 잘 못 먹음' }, { jp: 'なまものを さける', meaning: '날것을 피하다' }],
      examples: [
        { jp: 'すみません、なまものが すこし にがてです。', romaji: 'sumimasen, namamono ga sukoshi nigate desu.', meaning: '실례합니다, 날것을 조금 잘 못 먹습니다.' },
        { jp: 'なつは なまものに きを つけて ください。', romaji: 'natsu wa namamono ni ki o tsukete kudasai.', meaning: '여름에는 날음식을 조심해 주세요.' },
        { jp: 'なまもの いがいの メニューも たくさん あります。', romaji: 'namamono igai no menyuu mo takusan arimasu.', meaning: '날것 이외의 메뉴도 많이 있습니다.' }
      ]
    },
    {
      id: 'n_166', category: 'noun', jp: 'ちょうみりょう', kanji: '調味料', romaji: 'choumiryou', meaning: '조미료 / 양념', emoji: '🧂',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '調(고를 조) + 味(맛 미) + 料(헤아릴 료)',
      collocations: [{ jp: 'テーブルの ちょうみりょう', meaning: '테이블 위 조미료' }, { jp: 'にほんの ちょうみりょう', meaning: '일본 조미료' }],
      examples: [
        { jp: 'テーブルの うえに いろいろな ちょうみりょうが おいて あります。', romaji: 'teeburu no ue ni iroirona choumiryou ga oite arimasu.', meaning: '테이블 위에 여러 가지 조미료가 놓여 있습니다.' },
        { jp: 'スーパーで にほんの ちょうみりょうを おみやげに かいました。', romaji: 'suupaa de nihon no choumiryou o omiyage ni kaimashita.', meaning: '슈퍼에서 일본 조미료를 기념품으로 샀습니다.' },
        { jp: 'おこのみで ちょうみりょうを かけて めしあがって ください。', romaji: 'okonomi de choumiryou o kakete meshiagatte kudasai.', meaning: '취향에 맞게 조미료를 뿌려 드세요.' }
      ]
    },
    {
      id: 'n_167', category: 'noun', jp: 'ていきゅうび', kanji: '定休日', romaji: 'teikyuubi', meaning: '정기 휴무일', emoji: '🚫',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '定(정할 정) + 休(쉴 휴) + 日(날 일)',
      collocations: [{ jp: 'ていきゅうびを しらべる', meaning: '정기 휴무일을 확인하다' }, { jp: 'すいようびが ていきゅうび', meaning: '수요일이 정기 휴일' }],
      examples: [
        { jp: 'せっかく いったのに きょうは おみせの ていきゅうびでした。', romaji: 'sekkaku itta noni kyou wa omise no teikyuubi deshita.', meaning: '모처럼 갔는데 오늘은 가게 정기 휴무일이었습니다.' },
        { jp: 'いく まえに ていきゅうびと えいぎょうじかんを かくにんします。', romaji: 'iku mae ni teikyuubi to eigyou jikan o kakunin shimasu.', meaning: '가기 전에 정기 휴무일과 영업시간을 확인합니다.' },
        { jp: 'この レストランは まいしゅう げつようびが ていきゅうびです。', romaji: 'kono resutoran wa maishuu getsuyoubi ga teikyuubi desu.', meaning: '이 레스토랑은 매주 월요일이 정기 휴일입니다.' }
      ]
    },
    {
      id: 'n_168', category: 'noun', jp: 'えいぎょうじかん', kanji: '営業時間', romaji: 'eigyou jikan', meaning: '영업시간', emoji: '🕒',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '営(경영할 영) + 業(업 업) + 時(때 시) + 間(사이 간)',
      collocations: [{ jp: 'えいぎょうじかんない', meaning: '영업시간 내' }, { jp: 'えいぎょうじかんが おわる', meaning: '영업시간이 끝나다' }],
      examples: [
        { jp: 'えいぎょうじかんは あさ じゅうじから よる くじまでです。', romaji: 'eigyou jikan wa asa juuji kara yoru kuji made desu.', meaning: '영업시간은 아침 10시부터 밤 9시까지입니다.' },
        { jp: 'ねんまつねんしは えいぎょうじかんが かわります。', romaji: 'nenmatsu nenshi wa eigyou jikan ga kawarimasu.', meaning: '연말연시에는 영업시간이 바뀝니다.' },
        { jp: 'もう えいぎょうじかんが すぎて しまいました。', romaji: 'mou eigyou jikan ga sugite shimaimashita.', meaning: '이미 영업시간이 지나 버렸습니다.' }
      ]
    },
    {
      id: 'n_169', category: 'noun', jp: 'かいすうけん / いちにちじょうしゃけん', kanji: '一日乗車券', romaji: 'ichinichi joushaken', meaning: '1일 승차권 (원데이 패스)', emoji: '🎟️',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '一(한 일) + 日(날 일) + 乗(탈 승) + 車(수레 차) + 券(문서 권)',
      collocations: [{ jp: 'ちかてつ いちにちじょうしゃけん', meaning: '지하철 1일 승차권' }, { jp: 'いちにちじょうしゃけんを かう', meaning: '1일권을 사다' }],
      examples: [
        { jp: 'かんこうする ときは いちにちじょうしゃけんが おとくです。', romaji: 'kankou suru toki wa ichinichi joushaken ga otoku desu.', meaning: '관광할 때는 1일 승차권이 이득입니다.' },
        { jp: 'けんばいきで ちかてつの いちにちじょうしゃけんを かいました。', romaji: 'kenbaiki de chikatetsu no ichinichi joushaken o kaimashita.', meaning: '발매기에서 지하철 1일 승차권을 샀습니다.' },
        { jp: 'いちにちじょうしゃけんが あれば なんかいでも のりおり できます。', romaji: 'ichinichi joushaken ga areba nankai de mo noriori dekimasu.', meaning: '1일 승차권이 있으면 몇 번이든 타고 내릴 수 있습니다.' }
      ]
    },
    {
      id: 'n_170', category: 'noun', jp: 'うんちん', kanji: '運賃', romaji: 'unchin', meaning: '운임 / 교통 요금', emoji: '💴',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '運(옮길 운) + 賃(품삯 임)',
      collocations: [{ jp: 'うんちんひょう', meaning: '운임표' }, { jp: 'うんちんを はらう', meaning: '요금을 내다' }],
      examples: [
        { jp: 'とうきょうえきまでの うんちんは いくらですか。', romaji: 'toukyou eki made no unchin wa ikura desu ka.', meaning: '도쿄역까지 운임은 얼마인가요?' },
        { jp: 'うえの うんちんひょうで きんがくを たしかめます。', romaji: 'ue no unchinhyou de kingaku o tashikamemasu.', meaning: '위의 운임표에서 금액을 확인합니다.' },
        { jp: 'こどもは おとなの はんがくの うんちんです。', romaji: 'kodomo wa otona no hangaku no unchin desu.', meaning: '어린이는 어른의 반액 운임입니다.' }
      ]
    },
    {
      id: 'n_171', category: 'noun', jp: 'じこくひょう', kanji: '時刻表', romaji: 'jikokuhyou', meaning: '시간표 (열차·버스)', emoji: '🕰️',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '時(때 시) + 刻(새길 각) + 表(겉/표 표)',
      collocations: [{ jp: 'バスの じこくひょう', meaning: '버스 시간표' }, { jp: 'じこくひょうを みる', meaning: '시간표를 보다' }],
      examples: [
        { jp: 'バスていの じこくひょうを しゃしんに とりました。', romaji: 'basutei no jikokuhyou o shashin ni torimashita.', meaning: '버스 정류장의 시간표를 사진으로 찍었습니다.' },
        { jp: 'へいじつと どにちでは じこくひょうが ちがいます。', romaji: 'heijitsu to donichi de wa jikokuhyou ga chigaimasu.', meaning: '평일과 주말에는 시간표가 다릅니다.' },
        { jp: 'スマホの アプリで かんたんに じこくひょうが みられます。', romaji: 'sumaho no apuri de kantan ni jikokuhyou ga miraremasu.', meaning: '스마트폰 앱으로 간단히 시간표를 볼 수 있습니다.' }
      ]
    },
    {
      id: 'n_172', category: 'noun', jp: 'ゆうせんせき', kanji: '優先席', romaji: 'yuusenseki', meaning: '노약자석 (우선석)', emoji: '💺',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '優(넉넉할 우) + 先(먼저 선) + 席(자리 석)',
      collocations: [{ jp: 'ゆうせんせきを ゆずる', meaning: '노약자석을 양보하다' }, { jp: 'ゆうせんせきふきん', meaning: '노약자석 부근' }],
      examples: [
        { jp: 'ゆうせんせきは おとしよりや にんぷさんの ための せきです。', romaji: 'yuusenseki wa otoshiyori ya ninpusan no tame no seki desu.', meaning: '우선석은 어르신이나 임산부를 위한 자리입니다.' },
        { jp: 'ゆうせんせきの ちかくでは けいたいの マナーに きを つけます。', romaji: 'yuusenseki no chikaku de wa keitai no manaa ni ki o tsukemasu.', meaning: '노약자석 근처에서는 휴대폰 예절을 지킵니다.' },
        { jp: 'こんで いる ときは ゆうせんせきを あけて おきます。', romaji: 'konde iru toki wa yuusenseki o akete okimasu.', meaning: '붐빌 때는 우선석을 비워 둡니다.' }
      ]
    },
    {
      id: 'n_173', category: 'noun', jp: 'とうじょうてつづき', kanji: '搭乗手続き', romaji: 'toujou tetsuzuki', meaning: '탑승 수속 (체크인)', emoji: '🛂',
      situation: ['공항'], level: 4,
      kanjiNote: '搭(탈 탑) + 乗(탈 승) + 手(손 수) + 続(이을 속)',
      collocations: [{ jp: 'とうじょうてつづきを する', meaning: '탑승 수속을 하다' }, { jp: 'じどうとうじょうてつづきき', meaning: '무인 체크인 기기' }],
      examples: [
        { jp: 'カウンターで とうじょうてつづきを おこないます。', romaji: 'kauntaa de toujou tetsuzuki o okonaimasu.', meaning: '카운터에서 탑승 수속을 진행합니다.' },
        { jp: 'とうじょうてつづきは しゅっぱつの いちじかん まえに しめきります。', romaji: 'toujou tetsuzuki wa shuppatsu no ichijikan mae ni shimekirimasu.', meaning: '탑승 수속은 출발 1시간 전에 마감합니다.' },
        { jp: 'オンラインで とうじょうてつづきを すませました。', romaji: 'onrain de toujou tetsuzuki o sumasemashita.', meaning: '온라인으로 탑승 수속을 마쳤습니다.' }
      ]
    },
    {
      id: 'n_174', category: 'noun', jp: 'こくないせん', kanji: '国内線', romaji: 'kokunaisen', meaning: '국내선', emoji: '🛩️',
      situation: ['공항'], level: 4,
      kanjiNote: '国(나라 국) + 内(안 내) + 線(줄 선)',
      collocations: [{ jp: 'こくないせんターミナル', meaning: '국내선 터미널' }, { jp: 'こくないせんに のりかえる', meaning: '국내선으로 갈아타다' }],
      examples: [
        { jp: 'こくないせんの ターミナルは あちらです。', romaji: 'kokunaisen no taaminaru wa achira desu.', meaning: '국내선 터미널은 저쪽입니다.' },
        { jp: 'とうきょうから さっぽろまで こくないせんで いきました。', romaji: 'toukyou kara sapporo made kokunaisen de ikimashita.', meaning: '도쿄에서 삿포로까지 국내선으로 갔습니다.' },
        { jp: 'こくないせんは こくさいせんより てつづきが かんたんです。', romaji: 'kokunaisen wa kokusaisen yori tetsuzuki ga kantan desu.', meaning: '국내선은 국제선보다 절차가 간단합니다.' }
      ]
    },
    {
      id: 'n_175', category: 'noun', jp: 'こくさいせん', kanji: '国際線', romaji: 'kokusaisen', meaning: '국제선', emoji: '🌐',
      situation: ['공항'], level: 4,
      kanjiNote: '国(나라 국) + 際(즈음 제) + 線(줄 선)',
      collocations: [{ jp: 'こくさいせんターミナル', meaning: '국제선 터미널' }, { jp: 'こくさいせんに のる', meaning: '국제선을 타다' }],
      examples: [
        { jp: 'こくさいせんは だいいちターミナルから しゅっぱつします。', romaji: 'kokusaisen wa daiichi taaminaru kara shuppatsu shimasu.', meaning: '국제선은 제1터미널에서 출발합니다.' },
        { jp: 'こくさいせんの めんぜいてんで おかしを かいました。', romaji: 'kokusaisen no menzeiten de okashi o kaimashita.', meaning: '국제선 면세점에서 과자를 샀습니다.' },
        { jp: 'こくないせんから こくさいせんへ バスで いどうします。', romaji: 'kokunaisen kara kokusaisen e basu de idou shimasu.', meaning: '국내선에서 국제선으로 버스로 이동합니다.' }
      ]
    },
    {
      id: 'n_176', category: 'noun', jp: 'きないしょく', kanji: '機内食', romaji: 'kinaishoku', meaning: '기내식', emoji: '🍱',
      situation: ['공항'], level: 4,
      kanjiNote: '機(틀 기) + 内(안 내) + 食(밥 식)',
      collocations: [{ jp: 'きないしょくが でる', meaning: '기내식이 나오다' }, { jp: 'とくべつきないしょく', meaning: '특별 기내식' }],
      examples: [
        { jp: 'きょうの きないしょくは わしょくと ようしょくが ありました。', romaji: 'kyou no kinaishoku wa washoku to youshoku ga arimashita.', meaning: '오늘 기내식은 일식과 양식이 있었습니다.' },
        { jp: 'ひこうきに のって いちじかんほどで きないしょくが でました。', romaji: 'hikouki ni notte ichijikan hodo de kinaishoku ga demashita.', meaning: '비행기에 타고 1시간 정도 지나자 기내식이 나왔습니다.' },
        { jp: 'みじかい フライトなので きないしょくは ありません。', romaji: 'mijikai furaito nanode kinaishoku wa arimasen.', meaning: '짧은 비행이라서 기내식은 없습니다.' }
      ]
    },
    {
      id: 'n_177', category: 'noun', jp: 'しょうひぜい', kanji: '消費税', romaji: 'shouhizei', meaning: '소비세 (부가가치세)', emoji: '🧾',
      situation: ['쇼핑·편의점', '식당·카페'], level: 4,
      kanjiNote: '消(사라질 소) + 費(쓸 비) + 税(세금 세)',
      collocations: [{ jp: 'しょうひぜいこみ', meaning: '소비세 포함' }, { jp: 'しょうひぜいべつ', meaning: '소비세 별도' }],
      examples: [
        { jp: 'この ねだんには しょうひぜいが ふくまれて いますか。', romaji: 'kono nedan ni wa shouhizei ga fukumarete imasu ka.', meaning: '이 가격에는 소비세가 포함되어 있나요?' },
        { jp: 'にほんの しょうひぜいは じゅっぱーせんとです。', romaji: 'nihon no shouhizei wa juppaasento desu.', meaning: '일본의 소비세는 10%입니다.' },
        { jp: 'がいこくじん かんこうきゃくは しょうひぜいが めんじょされます。', romaji: 'gaikokujin kankoukyaku wa shouhizei ga menjo saremasu.', meaning: '외국인 관광객은 소비세가 면제됩니다.' }
      ]
    },
    {
      id: 'n_178', category: 'noun', jp: 'ぜいこみ', kanji: '税込み', romaji: 'zeikomi', meaning: '세금 포함', emoji: '💴',
      situation: ['쇼핑·편의점', '식당·카페'], level: 4,
      kanjiNote: '税(세금 세) + 込(붐빌/포함할 곰)',
      collocations: [{ jp: 'ぜいこみかかく', meaning: '세금 포함 가격' }, { jp: 'ぜいこみ せんえん', meaning: '세금 포함 1,000엔' }],
      examples: [
        { jp: 'ぜんぶで ぜいこみ にせんごひゃくえんです。', romaji: 'zenbu de zeikomi nisengohyakuen desu.', meaning: '전부 합쳐 세금 포함 2,500엔입니다.' },
        { jp: 'この おみせは すべて ぜいこみひょうじです。', romaji: 'kono omise wa subete zeikomi hyouji desu.', meaning: '이 가게는 모두 세금 포함 가격 표시입니다.' },
        { jp: 'ぜいこみ いくらか けいさんして みます。', romaji: 'zeikomi ikura ka keisan shite mimasu.', meaning: '세금 포함 얼마인지 계산해 봅니다.' }
      ]
    },
    {
      id: 'n_179', category: 'noun', jp: 'こうかん', kanji: '交換', romaji: 'koukan', meaning: '교환', emoji: '🔁',
      situation: ['쇼핑·편의점', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '交(사귈 교) + 換(바꿀 환)',
      collocations: [{ jp: 'サイズを こうかんする', meaning: '사이즈를 교환하다' }, { jp: 'れんらくさきを こうかんする', meaning: '연락처를 교환하다' }],
      examples: [
        { jp: 'ちがう いろに こうかんして もらえますか。', romaji: 'chigau iro ni koukan shite moraemasu ka.', meaning: '다른 색깔로 교환해 주실 수 있나요?' },
        { jp: 'ふりょうひんだったので あたらしい ものと こうかんしました。', romaji: 'furyouhin datta node atarashii mono to koukan shimashita.', meaning: '불량품이었기 때문에 새 물건으로 교환했습니다.' },
        { jp: 'おたがいの ばんごうを こうかんしましょう。', romaji: 'otagai no bangou o koukan shimashou.', meaning: '서로의 번호를 교환합시다.' }
      ]
    },
    {
      id: 'n_180', category: 'noun', jp: 'おさいふ / さいふ', kanji: '財布', romaji: 'saifu', meaning: '지갑', emoji: '👛',
      situation: ['쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '財(재물 재) + 布(베 포)',
      collocations: [{ jp: 'さいふを わすれる', meaning: '지갑을 잊고 오다' }, { jp: 'さいふから だす', meaning: '지갑에서 꺼내다' }],
      examples: [
        { jp: 'あ、いえに さいふを わすれて しまいました。', romaji: 'a, ie ni saifu o wasurete shimaimashita.', meaning: '앗, 집에 지갑을 두고 와 버렸습니다.' },
        { jp: 'さいふの なかに こぜにが たくさん あります。', romaji: 'saifu no naka ni kozeni ga takusan arimasu.', meaning: '지갑 안에 잔돈이 많이 있습니다.' },
        { jp: 'たんじょうびに あたらしい さいふを もらいました。', romaji: 'tanjoubi ni atarashii saifu o moraimashita.', meaning: '생일에 새 지갑을 선물 받았습니다.' }
      ]
    },

    // ==================== 5레벨 (181 ~ 200) ====================
    {
      id: 'n_181', category: 'noun', jp: 'たちば', kanji: '立場', romaji: 'tachiba', meaning: '입장 / 처지', emoji: '⚖️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '立(설 립) + 場(마당 장)',
      collocations: [{ jp: 'あいての たちばに たつ', meaning: '상대방 입장에 서다' }, { jp: 'たちばが ちがう', meaning: '입장이 다르다' }],
      examples: [
        { jp: 'あいての たちばに なって かんがえる ことが たいせつです。', romaji: 'aite no tachiba ni natte kangaeru koto ga taisetsu desu.', meaning: '상대방 입장이 되어 생각하는 것이 중요합니다.' },
        { jp: 'わたしは いま それを きめる たちばでは ありません。', romaji: 'watashi wa ima sore o kimeru tachiba de wa arimasen.', meaning: '저는 지금 그것을 결정할 입장이 아닙니다.' },
        { jp: 'おなじ たちばの ひとと はなすと ほっと します。', romaji: 'onaji tachiba no hito to hanasu to hotto shimasu.', meaning: '같은 처지의 사람과 이야기하면 안심이 됩니다.' }
      ]
    },
    {
      id: 'n_182', category: 'noun', jp: 'きっかき / きっかけ', kanji: null, romaji: 'kikkake', meaning: '계기 / 동기', emoji: '🌱',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '보통 히라가나로 표기 (한자: 切っ掛け)',
      collocations: [{ jp: 'きっかけに なる', meaning: '계기가 되다' }, { jp: 'にほんごを はじめた きっかけ', meaning: '일본어를 시작한 계기' }],
      examples: [
        { jp: 'にほんごを べんきょうしはじめた きっかけは アニメです。', romaji: 'nihongo o benkyou shihajimeta kikkake wa anime desu.', meaning: '일본어를 공부하기 시작한 계기는 애니메이션입니다.' },
        { jp: 'この りょこうが きっかけで にほんが だいすきに なりました。', romaji: 'kono ryokou ga kikkake de nihon ga daisuki ni narimashita.', meaning: '이 여행이 계기가 되어 일본을 매우 좋아하게 되었습니다.' },
        { jp: 'なにか いい きっかけが あれば ちょうせんしたいです。', romaji: 'nanika ii kikkake ga areba chousen shitai desu.', meaning: '뭔가 좋은 계기가 있다면 도전하고 싶습니다.' }
      ]
    },
    {
      id: 'n_183', category: 'noun', jp: 'ひょうばん', kanji: '評判', romaji: 'hyouban', meaning: '평판 / 소문', emoji: '⭐',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 5,
      kanjiNote: '評(평할 평) + 判(판단할 판)',
      collocations: [{ jp: 'ひょうばんが いい', meaning: '평판이 좋다' }, { jp: 'ひょうばんの おみせ', meaning: '입소문 난 가게' }],
      examples: [
        { jp: 'この みせは じもとの ひとの あいだで ひょうばんが いいです。', romaji: 'kono mise wa jimoto no hito no aida de hyouban ga ii desu.', meaning: '이 가게는 현지인들 사이에서 평판이 좋습니다.' },
        { jp: 'おいしいと ひょうばんの ラーメンやに いって みました。', romaji: 'oishii to hyouban no raamenya ni itte mimashita.', meaning: '맛있다고 소문난 라멘 가게에 가 보았습니다.' },
        { jp: 'あの ホテルは サービスが ていねいだと ひょうばんです。', romaji: 'ano hoteru wa saabisu ga teinei da to hyouban desu.', meaning: '저 호텔은 서비스가 정중하다고 평판이 나 있습니다.' }
      ]
    },
    {
      id: 'n_184', category: 'noun', jp: 'あじつけ', kanji: '味付け', romaji: 'ajitsuke', meaning: '간 / 양념 배합', emoji: '🍲',
      situation: ['식당·카페', '이자카야'], level: 5,
      kanjiNote: '味(맛 미) + 付(붙을 부)',
      collocations: [{ jp: 'やさしい あじつけ', meaning: '순한 간' }, { jp: 'こい あじつけ', meaning: '진한 간' }],
      examples: [
        { jp: 'この りょうりは あじつけが ちょうど いいです。', romaji: 'kono ryouri wa ajitsuke ga choudo ii desu.', meaning: '이 요리는 간이 딱 좋습니다.' },
        { jp: 'かんとうと かんさいでは うどんの あじつけが ちがいます。', romaji: 'kantou to kansai de wa udon no ajitsuke ga chigaimasu.', meaning: '간토와 간사이에서는 우동 간이 다릅니다.' },
        { jp: 'すこし うすめの あじつけに して もらえますか。', romaji: 'sukoshi usume no ajitsuke ni shite moraemasu ka.', meaning: '조금 싱겁게 간을 해 주실 수 있나요?' }
      ]
    },
    {
      id: 'n_185', category: 'noun', jp: 'たべほうだい', kanji: '食べ放題', romaji: 'tabehoudai', meaning: '뷔페 / 음식 무제한', emoji: '🍖',
      situation: ['식당·카페', '이자카야'], level: 5,
      kanjiNote: '食(먹을 식) + 放(놓을 방) + 題(제목 제)',
      collocations: [{ jp: 'やきにく たべほうだい', meaning: '야키니쿠 무한리필' }, { jp: 'たべのみほうだい', meaning: '음식·음료 모두 무제한' }],
      examples: [
        { jp: 'きょうは やきにくの たべほうだいに いきましょう。', romaji: 'kyou wa yakiniku no tabehoudai ni ikimashou.', meaning: '오늘은 야키니쿠 무한리필에 갑시다.' },
        { jp: 'きゅうじゅっぷんの たべのみほうだいコースを えらびました。', romaji: 'kyuujuppun no tabenomihoudai koosu o erabimashita.', meaning: '90분 음식·음료 무제한 코스를 선택했습니다.' },
        { jp: 'たべほうだいでは のこさないように ちゅうもんしましょう。', romaji: 'tabehoudai de wa nokosanai you ni chuumon shimashou.', meaning: '무한리필에서는 남기지 않도록 주문합시다.' }
      ]
    },
    {
      id: 'n_186', category: 'noun', jp: 'こしき / こしつ', kanji: '個室', romaji: 'koshitsu', meaning: '개별 룸 (프라이빗 룸)', emoji: '🚪',
      situation: ['이자카야', '식당·카페'], level: 5,
      kanjiNote: '個(낱 개) + 室(방 실)',
      collocations: [{ jp: 'こしきを よやくする', meaning: '개별 룸을 예약하다' }, { jp: 'かんぜんこしつ', meaning: '완전 분리형 룸' }],
      examples: [
        { jp: 'しずかに はなしたいので こしつを よやくしました。', romaji: 'shizuka ni hanashitai node koshitsu o yoyaku shimashita.', meaning: '조용히 이야기하고 싶어서 개별 룸을 예약했습니다.' },
        { jp: 'ろくにん はいれる こしつは あいて いますか。', romaji: 'rokunin haireru koshitsu wa aite imasu ka.', meaning: '6명이 들어갈 수 있는 개별 룸이 비어 있나요?' },
        { jp: 'この いざかやは ぜんせき こしつなので ゆっくり できます。', romaji: 'kono izakaya wa zenseki koshitsu nanode yukkuri dekimasu.', meaning: '이 이자카야는 전 좌석 개별 룸이라 느긋하게 있을 수 있습니다.' }
      ]
    },
    {
      id: 'n_187', category: 'noun', jp: 'ほろよい', kanji: 'ほろ酔い', romaji: 'horoyoi', meaning: '알딸딸하게 취함 (기분 좋은 취기)', emoji: '🥴',
      situation: ['이자카야', '일상대화'], level: 5,
      kanjiNote: 'ほろ(살짝) + 酔(취할 취)',
      collocations: [{ jp: 'ほろよいきぶん', meaning: '알딸딸한 기분' }, { jp: 'ほろよいに なる', meaning: '살짝 취기가 오르다' }],
      examples: [
        { jp: 'ビールを にほん のんで ちょうど いい ほろよいです。', romaji: 'biiru o nihon nonde choudo ii horoyoi desu.', meaning: '맥주를 두 병 마셔서 딱 기분 좋게 취했습니다.' },
        { jp: 'ほろよいきぶんで よぞらを みながら あるきます。', romaji: 'horoyoi kibun de yozora o minagara arukimasu.', meaning: '알딸딸한 기분으로 밤하늘을 보며 걷습니다.' },
        { jp: 'のみすぎないで ほろよいで やめて おきましょう。', romaji: 'nomisuginaide horoyoi de yamete okimashou.', meaning: '과음하지 말고 기분 좋게 취했을 때 멈춥시다.' }
      ]
    },
    {
      id: 'n_188', category: 'noun', jp: '二日酔い / ふつかよい', kanji: '二日酔い', romaji: 'futsukayoi', meaning: '숙취', emoji: '🤕',
      situation: ['이자카야', '일상대화'], level: 5,
      kanjiNote: '二(두 이) + 日(날 일) + 酔(취할 취) — 다음 날까지 이어지는 취기',
      collocations: [{ jp: 'ふつかよいに なる', meaning: '숙취가 생기다' }, { jp: 'ふつかよいたいさく', meaning: '숙취 해소 대책' }],
      examples: [
        { jp: 'きのう のみすぎて きょうは ひどい ふつかよいです。', romaji: 'kinou nomisugite kyou wa hidoi futsukayoi desu.', meaning: '어제 과음해서 오늘은 심한 숙취입니다.' },
        { jp: 'ふつかよいを ふせぐ ために みずを たくさん のみます。', romaji: 'futsukayoi o fusegu tame ni mizu o takusan nomimasu.', meaning: '숙취를 막기 위해 물을 많이 마십니다.' },
        { jp: 'ふつかよいの あさは あたたかい みそしるが のみたいです。', romaji: 'futsukayoi no asa wa atatakai misoshiru ga nomitai desu.', meaning: '숙취가 있는 아침에는 따뜻한 된장국이 마시고 싶습니다.' }
      ]
    },
    {
      id: 'n_189', category: 'noun', jp: 'しはらいほうほう', kanji: '支払い方法', romaji: 'shiharai houhou', meaning: '결제 수단 / 지불 방법', emoji: '💳',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 5,
      kanjiNote: '支(지탱할 지) + 払(떨칠/지불할 불) + 方(방법 방) + 法(법 법)',
      collocations: [{ jp: 'しはらいほうほうを えらぶ', meaning: '결제 수단을 선택하다' }, { jp: 'キャッシュレスしはらい', meaning: '비현금 결제' }],
      examples: [
        { jp: 'しはらいほうほうは どう なさいますか。', romaji: 'shiharai houhou wa dou nasaimasu ka.', meaning: '결제는 어떤 방법으로 하시겠습니까?' },
        { jp: 'クレジットカードや でんしマネーなど いろいろな しはらいほうほうが あります。', romaji: 'kurejitto kaado ya denshi manee nado iroirona shiharai houhou ga arimasu.', meaning: '신용카드나 전자화폐 등 여러 가지 결제 수단이 있습니다.' },
        { jp: 'がめんの しはらいほうほうを タッチして ください。', romaji: 'gamen no shiharai houhou o tacchi shite kudasai.', meaning: '화면의 결제 수단을 터치해 주세요.' }
      ]
    },
    {
      id: 'n_190', category: 'noun', jp: 'わすれもの', kanji: '忘れ物', romaji: 'wasuremono', meaning: '분실물 / 두고 내린 물건', emoji: '🧤',
      situation: ['지하철에서', '공항', '식당·카페'], level: 5,
      kanjiNote: '忘(잊을 망) + 物(물건 물)',
      collocations: [{ jp: 'わすれものを する', meaning: '물건을 두고 내리다' }, { jp: 'わすれものセンター', meaning: '분실물 센터' }],
      examples: [
        { jp: 'でんしゃの なかに かさを わすれて しまいました。', romaji: 'densha no naka ni kasa o wasurete shimaimashita.', meaning: '전철 안에 우산을 두고 내려 버렸습니다.' },
        { jp: 'えきの わすれものセンターに といあわせます。', romaji: 'eki no wasuremono sentaa ni toiawasemasu.', meaning: '역 분실물 센터에 문의합니다.' },
        { jp: 'おりる ときは わすれものが ないか たしかめて ください。', romaji: 'oriru toki wa wasuremono ga nai ka tashikamete kudasai.', meaning: '내릴 때는 두고 내리는 물건이 없는지 확인해 주세요.' }
      ]
    },
    {
      id: 'n_191', category: 'noun', jp: 'うんてんみあわせ', kanji: '運転見合わせ', romaji: 'unten miawase', meaning: '운행 일시 중단', emoji: '🛑',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '運(옮길 운) + 転(구를 전) + 見(볼 견) + 合(합할 합)',
      collocations: [{ jp: 'うんてんみあわせに なる', meaning: '운행이 일시 중단되다' }, { jp: 'うんてんさいかい', meaning: '운행 재개' }],
      examples: [
        { jp: 'おおあめの ため でんしゃは うんてんみあわせに なりました。', romaji: 'ooame no tame densha wa unten miawase ni narimashita.', meaning: '폭우로 인해 전철 운행이 일시 중단되었습니다.' },
        { jp: 'うんてんさいかいの みこみは まだ たって いません。', romaji: 'unten saikai no mikomi wa mada tatte imasen.', meaning: '운행 재개 전망은 아직 서지 않았습니다.' },
        { jp: 'うんてんみあわせの ときは ほかの ろせんを つかいます。', romaji: 'unten miawase no toki wa hoka no rosen o tsukaimasu.', meaning: '운행이 중단될 때는 다른 노선을 이용합니다.' }
      ]
    },
    {
      id: 'n_192', category: 'noun', jp: 'せいさんき', kanji: '精算機', romaji: 'seisanki', meaning: '운임 정산기 (개찰구 앞 기계)', emoji: '🏧',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '精(정밀할 정) + 算(셈 산) + 機(틀 기)',
      collocations: [{ jp: 'のりこしせいさんき', meaning: '추가 구간 정산기' }, { jp: 'せいさんきで はらう', meaning: '정산기에서 내다' }],
      examples: [
        { jp: 'ざんだかが たりない ときは かいさつの まえの せいさんきを つかいます。', romaji: 'zandaka ga tarinai toki wa kaisatsu no mae no seisanki o tsukaimasu.', meaning: '잔액이 부족할 때는 개찰구 앞의 정산기를 사용합니다.' },
        { jp: 'せいさんきに きっぷを いれて さきんを はらいます。', romaji: 'seisanki ni kippu o irete sakin o haraimasu.', meaning: '정산기에 표를 넣고 차액을 지불합니다.' },
        { jp: 'せいさんきで チャージしてから かいさつを とおります。', romaji: 'seisanki de chaaji shite kara kaisatsu o toorimasu.', meaning: '정산기에서 충전한 뒤 개찰구를 통과합니다.' }
      ]
    },
    {
      id: 'n_193', category: 'noun', jp: 'じょうしゃいん / しゃしょう', kanji: '車掌', romaji: 'shashou', meaning: '차장 (열차 승무원)', emoji: '👮',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '車(수레 차) + 掌(손바닥/맡을 장)',
      collocations: [{ jp: 'しゃしょうの ほうそう', meaning: '차장의 안내 방송' }, { jp: 'しゃしょうに きく', meaning: '차장에게 묻다' }],
      examples: [
        { jp: 'しゃしょうの しゃないほうそうが ながれました。', romaji: 'shashou no shanai housou ga nagaremashita.', meaning: '차장의 차내 안내 방송이 나왔습니다.' },
        { jp: 'わからない ことが あれば えきいんや しゃしょうに ききます。', romaji: 'wakaranai koto ga areba ekiin ya shashou ni kikimasu.', meaning: '모르는 것이 있으면 역무원이나 차장에게 묻습니다.' },
        { jp: 'しゃしょうが ドアの あんぜんを かくにんして います。', romaji: 'shashou ga doa no anzen o kakunin shite imasu.', meaning: '차장이 출입문 안전을 확인하고 있습니다.' }
      ]
    },
    {
      id: 'n_194', category: 'noun', jp: 'きないもちこみ', kanji: '機内持ち込み', romaji: 'kinai mochikomi', meaning: '기내 반입', emoji: '🧳',
      situation: ['공항'], level: 5,
      kanjiNote: '機(틀 기) + 内(안 내) + 持(가질 지) + 込(들일 곰)',
      collocations: [{ jp: 'きないもちこみサイズ', meaning: '기내 반입 사이즈' }, { jp: 'きないもちこみきんし', meaning: '기내 반입 금지' }],
      examples: [
        { jp: 'この スーツケースは きないもちこみが できる サイズです。', romaji: 'kono suutsukeesu wa kinai mochikomi ga dekiru saizu desu.', meaning: '이 캐리어는 기내 반입이 가능한 사이즈입니다.' },
        { jp: 'モバイルバッテリーは きないもちこみのみ かのうです。', romaji: 'mobairu batterii wa kinai mochikomi nomi kanou desu.', meaning: '보조배터리는 기내 반입만 가능합니다.' },
        { jp: 'きないもちこみの せいげんを じぜんに しらべます。', romaji: 'kinai mochikomi no seigen o jizen ni shirabemasu.', meaning: '기내 반입 제한 규정을 사전에 확인합니다.' }
      ]
    },
    {
      id: 'n_195', category: 'noun', jp: 'じさ', kanji: '時差', romaji: 'jisa', meaning: '시차', emoji: '🌍',
      situation: ['공항', '일상대화'], level: 5,
      kanjiNote: '時(때 시) + 差(다를 차)',
      collocations: [{ jp: 'じさボケ', meaning: '시차 적응 피로(시차병)' }, { jp: 'じさが ない', meaning: '시차가 없다' }],
      examples: [
        { jp: 'かんこくと にほんは じさが まったく ありません。', romaji: 'kankoku to nihon wa jisa ga mattaku arimasen.', meaning: '한국과 일본은 시차가 전혀 없습니다.' },
        { jp: 'ヨーロッパへ いくと じさボケで ねむく なります。', romaji: 'yooroppa e iku to jisaboke de nemuku narimasu.', meaning: '유럽에 가면 시차 때문에 졸리게 됩니다.' },
        { jp: 'じさを けいさんして げんちの じかんを かくにんします。', romaji: 'jisa o keisan shite genchi no jikan o kakunin shimasu.', meaning: '시차를 계산해서 현지 시각을 확인합니다.' }
      ]
    },
    {
      id: 'n_196', category: 'noun', jp: 'たいざい', kanji: '滞在', romaji: 'taizai', meaning: '체류 / 머무름', emoji: '🏨',
      situation: ['공항', '일상대화'], level: 5,
      kanjiNote: '滞(머무를 체) + 在(있을 재)',
      collocations: [{ jp: 'たいざいきかん', meaning: '체류 기간' }, { jp: 'たいざいさき', meaning: '체류지(숙소 주소)' }],
      examples: [
        { jp: 'にほんへの たいざいきかんは いつかかんです。', romaji: 'nihon e no taizai kikan wa itsukakan desu.', meaning: '일본 체류 기간은 5일간입니다.' },
        { jp: 'しんこくしょに たいざいさきの ホテルの じゅうしょを かきます。', romaji: 'shinkokusho ni taizaisaki no hoteru no juusho o kakimasu.', meaning: '신고서에 체류할 호텔 주소를 적습니다.' },
        { jp: 'かいてきな にほんたいざいに なりました。', romaji: 'kaitekina nihon taizai ni narimashita.', meaning: '쾌적한 일본 체류가 되었습니다.' }
      ]
    },
    {
      id: 'n_197', category: 'noun', jp: 'しなぎれ', kanji: '品切れ', romaji: 'shinagire', meaning: '품절 / 매진', emoji: '🚫',
      situation: ['쇼핑·편의점', '식당·카페'], level: 5,
      kanjiNote: '品(물건 품) + 切(끊을 절)',
      collocations: [{ jp: 'しなぎれちゅう', meaning: '품절 중' }, { jp: 'にんきで しなぎれに なる', meaning: '인기가 많아 품절되다' }],
      examples: [
        { jp: 'もうしわけありません、その しょうひんは ただいま しなぎれです。', romaji: 'moushiwake arimasen, sono shouhin wa tadaima shinagire desu.', meaning: '죄송합니다, 그 상품은 지금 품절입니다.' },
        { jp: 'つぎの にゅうかは あしたの ごごの よていです。', romaji: 'tsugi no nyuuka wa ashita no gogo no yotei desu.', meaning: '다음 입고는 내일 오후 예정입니다.' },
        { jp: 'ゆうがたに いくと おべんとうが しなぎれに なって いました。', romaji: 'yuugata ni iku to obentou ga shinagire ni natte imashita.', meaning: '저녁에 가니 도시락이 품절되어 있었습니다.' }
      ]
    },
    {
      id: 'n_198', category: 'noun', jp: 'うりば', kanji: '売り場', romaji: 'uriba', meaning: '매장 / 판매 코너', emoji: '🏬',
      situation: ['쇼핑·편의점'], level: 5,
      kanjiNote: '売(팔 매) + 場(마당 장)',
      collocations: [{ jp: 'おかしうりば', meaning: '과자 코너' }, { jp: 'ちかしょくひんうりば', meaning: '지하 식품관' }],
      examples: [
        { jp: 'けしょうひんの うりばは いっかいに あります。', romaji: 'keshouhin no uriba wa ikkai ni arimasu.', meaning: '화장품 매장은 1층에 있습니다.' },
        { jp: 'デパートの ちかしょくひんうりばは とても にぎやかです。', romaji: 'depaato no chika shokuhin uriba wa totemo nigiyaka desu.', meaning: '백화점 지하 식품 매장은 매우 활기찹니다.' },
        { jp: 'すみません、おみやげうりばは どちらですか。', romaji: 'sumimasen, omiyage uriba wa dochira desu ka.', meaning: '실례합니다, 기념품 코너는 어느 쪽인가요?' }
      ]
    },
    {
      id: 'n_199', category: 'noun', jp: 'ほうそう / ラッピング', kanji: '包装', romaji: 'housou', meaning: '포장 (선물 포장)', emoji: '🎀',
      situation: ['쇼핑·편의점'], level: 5,
      kanjiNote: '包(쌀 포) + 装(꾸밀 장)',
      collocations: [{ jp: 'プレゼントようの ほうそう', meaning: '선물용 포장' }, { jp: 'かんいほうそう', meaning: '간이 포장' }],
      examples: [
        { jp: 'プレゼントようなので きれいに ほうそうして いただけますか。', romaji: 'purezentoyou nanode kirei ni housou shite itadakemasu ka.', meaning: '선물용이라서 예쁘게 포장해 주실 수 있나요?' },
        { jp: 'じぶんようなので かんいほうそうで だいじょうぶです。', romaji: 'jibunyou nanode kani housou de daijoubu desu.', meaning: '제 것이니까 간이 포장으로 괜찮습니다.' },
        { jp: 'にほんの おみせは ほうそうが とても ていねいです。', romaji: 'nihon no omise wa housou ga totemo teinei desu.', meaning: '일본 가게는 포장이 매우 정성스럽습니다.' }
      ]
    },
    {
      id: 'n_200', category: 'noun', jp: 'てみやげ', kanji: '手土産', romaji: 'temiyage', meaning: '빈손으로 가지 않기 위해 들고 가는 작은 선물', emoji: '🎁',
      situation: ['일상대화', '새로운 만남·자기소개', '쇼핑·편의점'], level: 5,
      kanjiNote: '手(손 수) + 土(흙 토) + 産(낳을 산)',
      collocations: [{ jp: 'てみやげを もって いく', meaning: '작은 선물을 들고 가다' }, { jp: 'てみやげを えらぶ', meaning: '방문 선물을 고르다' }],
      examples: [
        { jp: 'ともだちの いえに いく とき おかしの てみやげを かいました。', romaji: 'tomodachi no ie ni iku toki okashi no temiyage o kaimashita.', meaning: '친구 집에 갈 때 과자 선물을 샀습니다.' },
        { jp: 'これは つまらない ものですが、どうぞ てみやげです。', romaji: 'kore wa tsumaranai mono desu ga, douzo temiyage desu.', meaning: '변변치 않은 것이지만 받으세요, 작은 선물입니다.' },
        { jp: 'にほんでは ほうもんするとき てみやげを もって いく しゅうかんが あります。', romaji: 'nihon de wa houmon suru toki temiyage o motte iku shuukan ga arimasu.', meaning: '일본에서는 방문할 때 작은 선물을 들고 가는 습관이 있습니다.' }
      ]
    }
  ];

  global.NOUN_DATA = (global.NOUN_DATA || []).concat(PART_2);
})(window);
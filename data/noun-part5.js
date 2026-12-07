// 명사 DB Part 5 (401 ~ 500) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_5 = [
    // ==================== 1레벨 (401 ~ 420) ====================
    {
      id: 'n_401', category: 'noun', jp: 'あに', kanji: '兄', romaji: 'ani', meaning: '형 / 오빠 (나의 형·오빠)', emoji: '👦',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '兄(맏 형) — 남의 형·오빠는 おにいさん',
      collocations: [{ jp: 'あにと おとうと', meaning: '형과 남동생' }, { jp: 'あにの くるま', meaning: '형(오빠)의 차' }],
      examples: [
        { jp: 'わたしには あにが ひとり います。', romaji: 'watashi ni wa ani ga hitori imasu.', meaning: '저에게는 형(오빠)이 한 명 있습니다.' },
        { jp: 'あには とうきょうで はたらいて います。', romaji: 'ani wa toukyou de hataraite imasu.', meaning: '형(오빠)은 도쿄에서 일하고 있습니다.' },
        { jp: 'あにと いっしょに サッカーを みます。', romaji: 'ani to issho ni sakkaa o mimasu.', meaning: '형(오빠)과 함께 축구를 봅니다.' }
      ]
    },
    {
      id: 'n_402', category: 'noun', jp: 'あね', kanji: '姉', romaji: 'ane', meaning: '누나 / 언니 (나의 누나·언니)', emoji: '👧',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '姉(손윗누이 자) — 남의 누나·언니는 おねえさん',
      collocations: [{ jp: 'あねと いもうと', meaning: '언니(누나)와 여동생' }, { jp: 'あねの いえ', meaning: '언니(누나) 집' }],
      examples: [
        { jp: 'あねは おんがくが とても すきです。', romaji: 'ane wa ongaku ga totemo suki desu.', meaning: '언니(누나)는 음악을 매우 좋아합니다.' },
        { jp: 'きのう あねと かいものに いきました。', romaji: 'kinou ane to kaimono ni ikimashita.', meaning: '어제 언니(누나)와 쇼핑하러 갔습니다.' },
        { jp: 'あねは びょういんで はたらいて います。', romaji: 'ane wa byouin de hataraite imasu.', meaning: '언니(누나)는 병원에서 일하고 있습니다.' }
      ]
    },
    {
      id: 'n_403', category: 'noun', jp: 'おとうと', kanji: '弟', romaji: 'otouto', meaning: '남동생', emoji: '👦',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '弟(아우 제)',
      collocations: [{ jp: 'おとうとと あそぶ', meaning: '남동생과 놀다' }, { jp: 'したの おとうと', meaning: '아래 남동생' }],
      examples: [
        { jp: 'おとうとは こうこうせいです。', romaji: 'otouto wa koukousei desu.', meaning: '남동생은 고등학생입니다.' },
        { jp: 'おとうとは せが とても たかいです。', romaji: 'otouto wa se ga totemo takai desu.', meaning: '남동생은 키가 매우 큽니다.' },
        { jp: 'おとうとに にほんの おかしを かって かえります。', romaji: 'otouto ni nihon no okashi o katte kaerimasu.', meaning: '남동생에게 줄 일본 과자를 사서 돌아갑니다.' }
      ]
    },
    {
      id: 'n_404', category: 'noun', jp: 'いもうと', kanji: '妹', romaji: 'imouto', meaning: '여동생', emoji: '👧',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '妹(손아랫누이 매)',
      collocations: [{ jp: 'かわいい いもうと', meaning: '귀여운 여동생' }, { jp: 'いもうとと はなす', meaning: '여동생과 이야기하다' }],
      examples: [
        { jp: 'いもうとは えを かくのが じょうずです。', romaji: 'imouto wa e o kaku no ga jouzu desu.', meaning: '여동생은 그림을 잘 그립니다.' },
        { jp: 'いもうとと まいにち LINEで はなします。', romaji: 'imouto to mainichi rain de hanashimasu.', meaning: '여동생과 매일 라인으로 대화합니다.' },
        { jp: 'いもうとは らいねん だいがくに はいります。', romaji: 'imouto wa rainen daigaku ni hairimasu.', meaning: '여동생은 내년에 대학에 입학합니다.' }
      ]
    },
    {
      id: 'n_405', category: 'noun', jp: 'くに', kanji: '国', romaji: 'kuni', meaning: '나라 / 국가', emoji: '🌏',
      situation: ['새로운 만남·자기소개', '공항', '일상대화'], level: 1,
      kanjiNote: '国(나라 국) — 정중하게는 おくに',
      collocations: [{ jp: 'おくには どちらですか', meaning: '어느 나라에서 오셨어요?' }, { jp: 'いろいろな くに', meaning: '여러 나라' }],
      examples: [
        { jp: 'おくには どちらですか。', romaji: 'okuni wa dochira desu ka.', meaning: '어느 나라에서 오셨나요?' },
        { jp: 'いろいろな くにの りょうりを たべて みたいです。', romaji: 'iroirona kuni no ryouri o tabete mitai desu.', meaning: '여러 나라의 요리를 먹어 보고 싶습니다.' },
        { jp: 'くにへ かえる まえに ともだちに あいます。', romaji: 'kuni e kaeru mae ni tomodachi ni aimasu.', meaning: '고국으로 돌아가기 전에 친구를 만납니다.' }
      ]
    },
    {
      id: 'n_406', category: 'noun', jp: 'まち', kanji: '町', romaji: 'machi', meaning: '마을 / 도시 / 거리', emoji: '🏘️',
      situation: ['일상대화', '지하철에서'], level: 1,
      kanjiNote: '町(밭두둑/마을 정)',
      collocations: [{ jp: 'しずかな まち', meaning: '조용한 마을' }, { jp: 'まちを あるく', meaning: '거리를 걷다' }],
      examples: [
        { jp: 'きょうとは れきしが ある きれいな まちです。', romaji: 'kyouto wa rekishi ga aru kireina machi desu.', meaning: '교토는 역사가 있는 아름다운 도시입니다.' },
        { jp: 'あたらしい まちを さんぽするのが たのしいです。', romaji: 'atarashii machi o sanpo suru no ga tanoshii desu.', meaning: '새로운 동네를 산책하는 것이 즐겁습니다.' },
        { jp: 'この まちは よるも あかるくて にぎやかです。', romaji: 'kono machi wa yoru mo akarukute nigiyaka desu.', meaning: '이 거리는 밤에도 밝고 활기찹니다.' }
      ]
    },
    {
      id: 'n_407', category: 'noun', jp: 'がっこう', kanji: '学校', romaji: 'gakkou', meaning: '학교', emoji: '🏫',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 1,
      kanjiNote: '学(배울 학) + 校(학교 교)',
      collocations: [{ jp: 'がっこうに いく', meaning: '학교에 가다' }, { jp: 'にほんごがっこう', meaning: '일본어 학교' }],
      examples: [
        { jp: 'わたしは とうきょうの にほんごがっこうに かよって います。', romaji: 'watashi wa toukyou no nihongo gakkou ni kayotte imasu.', meaning: '저는 도쿄의 일본어 학교에 다니고 있습니다.' },
        { jp: 'がっこうは くじから はじまります。', romaji: 'gakkou wa kuji kara hajimarimasu.', meaning: '학교는 9시부터 시작합니다.' },
        { jp: 'えきから がっこうまで あるいて じゅっぷんです。', romaji: 'eki kara gakkou made aruite juppun desu.', meaning: '역에서 학교까지 걸어서 10분입니다.' }
      ]
    },
    {
      id: 'n_408', category: 'noun', jp: 'としょかん', kanji: '図書館', romaji: 'toshokan', meaning: '도서관', emoji: '📖',
      situation: ['일상대화'], level: 1,
      kanjiNote: '図(그림 도) + 書(글 서) + 館(집 관)',
      collocations: [{ jp: 'としょかんで べんきょうする', meaning: '도서관에서 공부하다' }, { jp: 'ほんを かりる', meaning: '책을 빌리다' }],
      examples: [
        { jp: 'としょかんで ほんを さんさつ かりました。', romaji: 'toshokan de hon o sansatsu karimashita.', meaning: '도서관에서 책을 세 권 빌렸습니다.' },
        { jp: 'しずかな としょかんで しゅくだいを します。', romaji: 'shizukana toshokan de shukudai o shimasu.', meaning: '조용한 도서관에서 숙제를 합니다.' },
        { jp: 'としょかんは げつようびが やすみです。', romaji: 'toshokan wa getsuyoubi ga yasumi desu.', meaning: '도서관은 월요일이 휴관일입니다.' }
      ]
    },
    {
      id: 'n_409', category: 'noun', jp: 'テーブル', kanji: null, romaji: 'teeburu', meaning: '테이블 / 식탁', emoji: '🪵',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 1,
      kanjiNote: '가타카나 외래어 (Table)',
      collocations: [{ jp: 'テーブルせき', meaning: '테이블 좌석' }, { jp: 'テーブルの うえ', meaning: '테이블 위' }],
      examples: [
        { jp: 'よにんなので テーブルせきを おねがいします。', romaji: 'yonin nanode teeburu seki o onegaishimasu.', meaning: '4명이라서 테이블 좌석으로 부탁드립니다.' },
        { jp: 'テーブルの うえに おみずが おいて あります。', romaji: 'teeburu no ue ni omizu ga oite arimasu.', meaning: '테이블 위에 물이 놓여 있습니다.' },
        { jp: 'あちらの テーブルへ どうぞ。', romaji: 'achira no teeburu e douzo.', meaning: '저쪽 테이블로 안내해 드리겠습니다.' }
      ]
    },
    {
      id: 'n_410', category: 'noun', jp: 'ベッド', kanji: null, romaji: 'beddo', meaning: '침대', emoji: '🛏️',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '가타카나 외래어 (Bed)',
      collocations: [{ jp: 'ツインベッド', meaning: '트윈 침대' }, { jp: 'ベッドで ねる', meaning: '침대에서 자다' }],
      examples: [
        { jp: 'ホテルの ベッドが とても ふかふかでした。', romaji: 'hoteru no beddo ga totemo fukafuka deshita.', meaning: '호텔 침대가 매우 푹신푹신했습니다.' },
        { jp: 'つかれたので はやく ベッドに はいって ねます。', romaji: 'tsukareta node hayaku beddo ni haitte nemasu.', meaning: '피곤하니 일찍 침대에 들어가 자겠습니다.' },
        { jp: 'シングルベッドが ふたつ ある へやを よやくしました。', romaji: 'shinguru beddo ga futatsu aru heya o yoyaku shimashita.', meaning: '싱글 침대가 두 개 있는 방을 예약했습니다.' }
      ]
    },
    {
      id: 'n_411', category: 'noun', jp: 'ペン', kanji: null, romaji: 'pen', meaning: '펜 / 볼펜', emoji: '🖊️',
      situation: ['공항', '일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '가타카나 외래어 (Pen)',
      collocations: [{ jp: 'ペンを かす', meaning: '펜을 빌려주다' }, { jp: 'くろい ペン', meaning: '검은색 펜' }],
      examples: [
        { jp: 'すみません、ちょっと ペンを かして ください。', romaji: 'sumimasen, chotto pen o kashite kudasai.', meaning: '실례합니다, 잠깐 펜 좀 빌려주세요.' },
        { jp: 'ひこうきの なかで しんこくしょを かく ペンが いります。', romaji: 'hikouki no naka de shinkokusho o kaku pen ga irimasu.', meaning: '비행기 안에서 신고서를 적을 펜이 필요합니다.' },
        { jp: 'ぶんぼうぐやで きれいな ペンを かいました。', romaji: 'bunbouguya de kireina pen o kaimashita.', meaning: '문구점에서 예쁜 펜을 샀습니다.' }
      ]
    },
    {
      id: 'n_412', category: 'noun', jp: 'かみ', kanji: '紙', romaji: 'kami', meaning: '종이', emoji: '📄',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '紙(종이 지)',
      collocations: [{ jp: 'しろい かみ', meaning: '흰 종이' }, { jp: 'かみに かく', meaning: '종이에 적다' }],
      examples: [
        { jp: 'この かみに じゅうしょを かいて ください。', romaji: 'kono kami ni juusho o kaite kudasai.', meaning: '이 종이에 주소를 적어 주세요.' },
        { jp: 'かみの ふくろに いれて ください。', romaji: 'kami no fukuro ni irete kudasai.', meaning: '종이봉투에 넣어 주세요.' },
        { jp: 'メモようの かみを いちまい もらいました。', romaji: 'memoyou no kami o ichimai moraimashita.', meaning: '메모용 종이를 한 장 받았습니다.' }
      ]
    },
    {
      id: 'n_413', category: 'noun', jp: 'ノート', kanji: null, romaji: 'nooto', meaning: '노트 / 공책', emoji: '📓',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '가타카나 외래어 (Notebook)',
      collocations: [{ jp: 'ノートに かく', meaning: '노트에 적다' }, { jp: 'にほんごの ノート', meaning: '일본어 노트' }],
      examples: [
        { jp: 'あたらしい たんごを ノートに メモします。', romaji: 'atarashii tango o nooto ni memo shimasu.', meaning: '새로운 단어를 노트에 메모합니다.' },
        { jp: 'コンビニで ノートと ペンを かいました。', romaji: 'konbini de nooto to pen o kaimashita.', meaning: '편의점에서 노트와 펜을 샀습니다.' },
        { jp: 'かばんの なかに ノートが にさつ あります。', romaji: 'kaban no naka ni nooto ga nisatsu arimasu.', meaning: '가방 안에 노트가 두 권 있습니다.' }
      ]
    },
    {
      id: 'n_414', category: 'noun', jp: 'きょうかしょ', kanji: '教科書', romaji: 'kyoukasho', meaning: '교과서 / 교재', emoji: '📘',
      situation: ['일상대화'], level: 1,
      kanjiNote: '教(가르칠 교) + 科(과목 과) + 書(글 서)',
      collocations: [{ jp: 'にほんごの きょうかしょ', meaning: '일본어 교재' }, { jp: 'きょうかしょを ひらく', meaning: '교과서를 펴다' }],
      examples: [
        { jp: 'きょうかしょの じゅっページを ひらいて ください。', romaji: 'kyoukasho no juppeeji o hiraite kudasai.', meaning: '교과서 10페이지를 펴 주세요.' },
        { jp: 'ほんやで にほんごの きょうかしょを さがしています。', romaji: 'honya de nihongo no kyoukasho o sagashite imasu.', meaning: '서점에서 일본어 교재를 찾고 있습니다.' },
        { jp: 'きょうかしょの CDを ききながら れんしゅうします。', romaji: 'kyoukasho no shiidii o kikinagara renshuu shimasu.', meaning: '교재 음원을 들으면서 연습합니다.' }
      ]
    },
    {
      id: 'n_415', category: 'noun', jp: 'じしょ', kanji: '辞書', romaji: 'jisho', meaning: '사전', emoji: '📕',
      situation: ['일상대화'], level: 1,
      kanjiNote: '辞(말씀 사) + 書(글 서)',
      collocations: [{ jp: 'じしょで しらべる', meaning: '사전에서 찾아보다' }, { jp: 'でんしじしょ', meaning: '전자사전' }],
      examples: [
        { jp: 'わからない ことばは じしょで しらべます。', romaji: 'wakaranai kotoba wa jisho de shirabemasu.', meaning: '모르는 단어는 사전으로 찾아봅니다.' },
        { jp: 'スマホの じしょアプリを よく つかいます。', romaji: 'sumaho no jisho apuri o yoku tsukaimasu.', meaning: '스마트폰 사전 앱을 자주 사용합니다.' },
        { jp: 'この じしょは れいぶんが 多くて べんりです。', romaji: 'kono jisho wa reibun ga ookute benri desu.', meaning: '이 사전은 예문이 많아서 편리합니다.' }
      ]
    },
    {
      id: 'n_416', category: 'noun', jp: 'りんご', kanji: '林檎', romaji: 'ringo', meaning: '사과', emoji: '🍎',
      situation: ['쇼핑·편의점', '식당·카페'], level: 1,
      kanjiNote: '보통 히라가나로 표기',
      collocations: [{ jp: 'あかい りんご', meaning: '빨간 사과' }, { jp: 'りんごジュース', meaning: '사과 주스' }],
      examples: [
        { jp: 'あさごはんに りんごを はんぶん たべました。', romaji: 'asagohan ni ringo o hanbun tabemashita.', meaning: '아침밥으로 사과를 반 개 먹었습니다.' },
        { jp: 'あおもりけんは りんごが とても ゆうめいです。', romaji: 'aomoriken wa ringo ga totemo yuumei desu.', meaning: '아오모리현은 사과가 매우 유명합니다.' },
        { jp: 'スーパーで おおきい りんごを みっつ かいました。', romaji: 'suupaa de ookii ringo o mittsu kaimashita.', meaning: '슈퍼에서 큰 사과를 세 개 샀습니다.' }
      ]
    },
    {
      id: 'n_417', category: 'noun', jp: 'バナナ', kanji: null, romaji: 'banana', meaning: '바나나', emoji: '🍌',
      situation: ['쇼핑·편의점', '식당·카페'], level: 1,
      kanjiNote: '가타카나 외래어 (Banana)',
      collocations: [{ jp: 'バナナジュース', meaning: '바나나 주스' }, { jp: 'とうきょうばなな', meaning: '도쿄 바나나(유명 과자)' }],
      examples: [
        { jp: 'コンビニで バナナを いっぽん かいました。', romaji: 'konbini de banana o ippon kaimashita.', meaning: '편의점에서 바나나를 한 개 샀습니다.' },
        { jp: 'ヨーグルトに バナナを いれて たべます。', romaji: 'yooguruto ni banana o irete tabemasu.', meaning: '요거트에 바나나를 넣어서 먹습니다.' },
        { jp: 'おみやげに とうきょうばななを ひとつ ください。', romaji: 'omiyage ni toukyou banana o hitotsu kudasai.', meaning: '기념품으로 도쿄 바나나 한 상자 주세요.' }
      ]
    },
    {
      id: 'n_418', category: 'noun', jp: 'おちゃ / こうちゃ', kanji: '紅茶', romaji: 'koucha', meaning: '홍차', emoji: '🫖',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '紅(붉을 홍) + 茶(차 다)',
      collocations: [{ jp: 'レモンティー', meaning: '레몬티' }, { jp: 'ミルクティー', meaning: '밀크티' }],
      examples: [
        { jp: 'コーヒーより こうちゃの ほうが すきです。', romaji: 'koohii yori koucha no hou ga suki desu.', meaning: '커피보다 홍차 쪽을 더 좋아합니다.' },
        { jp: 'ケーキと いっしょに あたたかい こうちゃを のみます。', romaji: 'keeki to issho ni atatakai koucha o nomimasu.', meaning: '케이크와 함께 따뜻한 홍차를 마십니다.' },
        { jp: 'こうちゃに ミルクを いれて のみます。', romaji: 'koucha ni miruku o irete nomimasu.', meaning: '홍차에 우유를 넣어서 마십니다.' }
      ]
    },
    {
      id: 'n_419', category: 'noun', jp: 'しお', kanji: '塩', romaji: 'shio', meaning: '소금', emoji: '🧂',
      situation: ['식당·카페', '이자카야'], level: 1,
      kanjiNote: '塩(소금 염)',
      collocations: [{ jp: 'しおあじ', meaning: '소금 간(소금 맛)' }, { jp: 'しおラーメン', meaning: '시오 라멘(소금 라멘)' }],
      examples: [
        { jp: 'やきとりは しおで おねがいします。', romaji: 'yakitori wa shio de onegaishimasu.', meaning: '닭꼬치는 소금구이로 부탁드립니다.' },
        { jp: 'すみません、しおを とって ください。', romaji: 'sumimasen, shio o totte kudasai.', meaning: '실례합니다, 소금 좀 건네주세요.' },
        { jp: 'えだまめに しおを すこし かけます。', romaji: 'edamame ni shio o sukoshi kakemasu.', meaning: '풋콩에 소금을 조금 뿌립니다.' }
      ]
    },
    {
      id: 'n_420', category: 'noun', jp: 'さとう', kanji: '砂糖', romaji: 'satou', meaning: '설탕', emoji: '🍬',
      situation: ['식당·카페', '쇼핑·편의점'], level: 1,
      kanjiNote: '砂(모래 사) + 糖(엿 당)',
      collocations: [{ jp: 'さとうを いれる', meaning: '설탕을 넣다' }, { jp: 'さとうなし', meaning: '무가당(설탕 없이)' }],
      examples: [
        { jp: 'コーヒーに さとうを いれますか。', romaji: 'koohii ni satou o iremasu ka.', meaning: '커피에 설탕을 넣으시나요?' },
        { jp: 'わたしは いつも さとうなしで ブラックコーヒーを のみます。', romaji: 'watashi wa itsumo satou nashi de burakku koohii o nomimasu.', meaning: '저는 항상 설탕 없이 블랙커피를 마십니다.' },
        { jp: 'この おかしは さとうが ひかえめで おいしいです。', romaji: 'kono okashi wa satou ga hikaeme de oishii desu.', meaning: '이 과자는 설탕이 적당해서 맛있습니다.' }
      ]
    },

    // ==================== 2레벨 (421 ~ 440) ====================
    {
      id: 'n_421', category: 'noun', jp: 'しょうゆ', kanji: '醤油', romaji: 'shouyu', meaning: '간장', emoji: '🍶',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 2,
      kanjiNote: '醤(장 장) + 油(기름 유)',
      collocations: [{ jp: 'しょうゆをつける', meaning: '간장을 찍다' }, { jp: 'しょうゆラーメン', meaning: '간장 라멘' }],
      examples: [
        { jp: 'おすしに しょうゆを すこし つけて たべます。', romaji: 'osushi ni shouyu o sukoshi tsukete tabemasu.', meaning: '초밥에 간장을 조금 찍어서 먹습니다.' },
        { jp: 'すみません、しょうゆは どこに ありますか。', romaji: 'sumimasen, shouyu wa doko ni arimasu ka.', meaning: '실례합니다, 간장은 어디에 있나요?' },
        { jp: 'にほんの しょうゆは とても かおりが いいです。', romaji: 'nihon no shouyu wa totemo kaori ga ii desu.', meaning: '일본 간장은 향이 매우 좋습니다.' }
      ]
    },
    {
      id: 'n_422', category: 'noun', jp: 'わさび', kanji: '山葵', romaji: 'wasabi', meaning: '고추냉이 (와사비)', emoji: '🌿',
      situation: ['식당·카페', '이자카야'], level: 2,
      kanjiNote: '보통 히라가나로 표기',
      collocations: [{ jp: 'わさびぬき', meaning: '와사비 빼고' }, { jp: 'わさびいり', meaning: '와사비 포함' }],
      examples: [
        { jp: 'すみません、おすしは わさびぬきで おねがいします。', romaji: 'sumimasen, osushi wa wasabinuki de onegaishimasu.', meaning: '실례합니다, 초밥은 와사비 빼고 부탁드립니다.' },
        { jp: 'こどもようは ぜんぶ わさびぬきに して ください。', romaji: 'kodomoyou wa zenbu wasabinuki ni shite kudasai.', meaning: '어린이용은 전부 와사비를 빼 주세요.' },
        { jp: 'さしみには わさびが かかせません。', romaji: 'sashimi ni wa wasabi ga kakasemasen.', meaning: '생선회에는 와사비가 빠질 수 없습니다.' }
      ]
    },
    {
      id: 'n_423', category: 'noun', jp: 'こおり', kanji: '氷', romaji: 'koori', meaning: '얼음', emoji: '🧊',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 2,
      kanjiNote: '氷(얼음 빙)',
      collocations: [{ jp: 'こおりなし', meaning: '얼음 빼고' }, { jp: 'こおりを いれる', meaning: '얼음을 넣다' }],
      examples: [
        { jp: 'ジュースは こおりなしで おねがいします。', romaji: 'juusu wa koori nashi de onegaishimasu.', meaning: '주스는 얼음 빼고 부탁드립니다.' },
        { jp: 'なつは グラスに こおりを たくさん いれます。', romaji: 'natsu wa gurasu ni koori o takusan iremasu.', meaning: '여름에는 잔에 얼음을 많이 넣습니다.' },
        { jp: 'コンビニで カップの こおりを かいました。', romaji: 'konbini de kappu no koori o kaimashita.', meaning: '편의점에서 컵 얼음을 샀습니다.' }
      ]
    },
    {
      id: 'n_424', category: 'noun', jp: 'おゆ', kanji: 'お湯', romaji: 'oyu', meaning: '뜨거운 물 / 온수', emoji: '♨️',
      situation: ['식당·카페', '쇼핑·편의점', '이자카야'], level: 2,
      kanjiNote: 'お + 湯(끓일 탕)',
      collocations: [{ jp: 'おゆを わかす', meaning: '물을 끓이다' }, { jp: 'おゆわり', meaning: '소주 등에 뜨거운 물을 탄 술' }],
      examples: [
        { jp: 'コンビニで カップラーメンに おゆを いれます。', romaji: 'konbini de kappuraamen ni oyu o iremasu.', meaning: '편의점에서 컵라면에 뜨거운 물을 붓습니다.' },
        { jp: 'しょうちゅうの おゆわりを ひとつ ください。', romaji: 'shouchuu no oyuwari o hitotsu kudasai.', meaning: '소주 온수 믹스 한 잔 주세요.' },
        { jp: 'ホテルの へやの ポットで おゆを わかします。', romaji: 'hoteru no heya no potto de oyu o wakashimasu.', meaning: '호텔 방 전기포트로 물을 끓입니다.' }
      ]
    },
    {
      id: 'n_425', category: 'noun', jp: 'ばんごはん', kanji: '晩ご飯', romaji: 'bangohan', meaning: '저녁밥 / 저녁 식사', emoji: '🍛',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 2,
      kanjiNote: '晩(저녁 만) + ご飯(밥 반)',
      collocations: [{ jp: 'ばんごはんを たべる', meaning: '저녁밥을 먹다' }, { jp: 'きょうの ばんごはん', meaning: '오늘 저녁 메뉴' }],
      examples: [
        { jp: 'きょうの ばんごはんは なにに しましょうか。', romaji: 'kyou no bangohan wa nani ni shimashou ka.', meaning: '오늘 저녁밥은 무엇으로 할까요?' },
        { jp: 'しちじごろ ともだちと ばんごはんを たべます。', romaji: 'shichijigoro tomodachi to bangohan o tabemasu.', meaning: '7시쯤 친구와 저녁밥을 먹습니다.' },
        { jp: 'ばんごはんの あとで デザートを たべました。', romaji: 'bangohan no ato de dezaato o tabemashita.', meaning: '저녁 식사 후에 디저트를 먹었습니다.' }
      ]
    },
    {
      id: 'n_426', category: 'noun', jp: 'あさごはん', kanji: '朝ご飯', romaji: 'asagohan', meaning: '아침밥 / 조식', emoji: '🍳',
      situation: ['식당·카페', '일상대화', '공항'], level: 2,
      kanjiNote: '朝(아침 조) + ご飯(밥 반)',
      collocations: [{ jp: 'あさごはんを たべる', meaning: '아침밥을 먹다' }, { jp: 'ホテルの あさごはん', meaning: '호텔 조식' }],
      examples: [
        { jp: 'まいにち かならず あさごはんを たべます。', romaji: 'mainichi kanarazu asagohan o tabemasu.', meaning: '매일 반드시 아침밥을 먹습니다.' },
        { jp: 'ホテルの あさごはんは しちじから くじまでです。', romaji: 'hoteru no asagohan wa shichiji kara kuji made desu.', meaning: '호텔 조식은 7시부터 9시까지입니다.' },
        { jp: 'カフェで あさごはんの モーニングセットを たのみました。', romaji: 'kafe de asagohan no mooningu setto o tanomimashita.', meaning: '카페에서 아침 모닝 세트를 시켰습니다.' }
      ]
    },
    {
      id: 'n_427', category: 'noun', jp: 'カフェ', kanji: null, romaji: 'kafe', meaning: '카페 / 찻집', emoji: '☕',
      situation: ['식당·카페', '일상대화'], level: 2,
      kanjiNote: '가타카나 외래어 (Café)',
      collocations: [{ jp: 'カフェに はいる', meaning: '카페에 들어가다' }, { jp: 'おしゃれな カフェ', meaning: '세련된 카페' }],
      examples: [
        { jp: 'あるきつかれたので カフェで すこし やすみましょう。', romaji: 'arukitsukareta node kafe de sukoshi yasumimashou.', meaning: '걸어서 피곤하니 카페에서 조금 쉽시다.' },
        { jp: 'えきの まえに きれいな カフェが オープンしました。', romaji: 'eki no mae ni kireina kafe ga oopun shimashita.', meaning: '역 앞에 예쁜 카페가 오픈했습니다.' },
        { jp: 'カフェで ケーキと コーヒーを たのしみます。', romaji: 'kafe de keeki to koohii o tanoshimimasu.', meaning: '카페에서 케이크와 커피를 즐깁니다.' }
      ]
    },
    {
      id: 'n_428', category: 'noun', jp: 'レストラン', kanji: null, romaji: 'resutoran', meaning: '레스토랑 / 식당', emoji: '🍽️',
      situation: ['식당·카페'], level: 2,
      kanjiNote: '가타카나 외래어 (Restaurant)',
      collocations: [{ jp: 'ファミリーレストラン', meaning: '패밀리 레스토랑' }, { jp: 'レストランを よやくする', meaning: '레스토랑을 예약하다' }],
      examples: [
        { jp: 'デパートの じゅっかいに いろいろな レストランが あります。', romaji: 'depaato no jukkai ni iroirona resutoran ga arimasu.', meaning: '백화점 10층에 여러 레스토랑이 있습니다.' },
        { jp: 'たんじょうびに おいしい レストランで しょくじしました。', romaji: 'tanjoubi ni oishii resutoran de shokuji shimashita.', meaning: '생일에 맛있는 레스토랑에서 식사했습니다.' },
        { jp: 'その レストランは よやくしないと はいれません。', romaji: 'sono resutoran wa yoyaku shinai to hairemasen.', meaning: '그 레스토랑은 예약하지 않으면 들어갈 수 없습니다.' }
      ]
    },
    {
      id: 'n_429', category: 'noun', jp: 'ほんや', kanji: '本屋', romaji: 'honya', meaning: '서점 / 책방', emoji: '📚',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '本(책 본) + 屋(집 옥)',
      collocations: [{ jp: 'えきの ほんや', meaning: '역 서점' }, { jp: 'ほんやに よる', meaning: '서점에 들르다' }],
      examples: [
        { jp: 'かえりに えきの ほんやに よって ざっしを かいました。', romaji: 'kaeri ni eki no honya ni yotte zasshi o kaimashita.', meaning: '돌아가는 길에 역 서점에 들러 잡지를 샀습니다.' },
        { jp: 'おおきい ほんやで りょこうの ガイドブックを みます。', romaji: 'ookii honya de ryokou no gaidobukku o mimasu.', meaning: '큰 서점에서 여행 가이드북을 봅니다.' },
        { jp: 'この まちには むかしからの ほんやが あります。', romaji: 'kono machi ni wa mukashikara no honya ga arimasu.', meaning: '이 동네에는 예전부터 있던 책방이 있습니다.' }
      ]
    },
    {
      id: 'n_430', category: 'noun', jp: 'くすりや / ドラッグストア', kanji: '薬屋', romaji: 'doraggusutoa', meaning: '약국 / 드럭스토어', emoji: '💊',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '가타카나 외래어 (Drugstore) — 일본 쇼핑 필수 매장',
      collocations: [{ jp: 'ドラッグストアで かいもの', meaning: '드럭스토어에서 쇼핑' }, { jp: 'めんぜいドラッグストア', meaning: '면세 드럭스토어' }],
      examples: [
        { jp: 'ドラッグストアで けしょうひんと おかしを かいました。', romaji: 'doraggusutoa de keshouhin to okashi o kaimashita.', meaning: '드럭스토어에서 화장품과 과자를 샀습니다.' },
        { jp: 'えきの まえの ドラッグストアは めんぜいに たいおうして います。', romaji: 'eki no mae no doraggusutoa wa menzei ni taiou shite imasu.', meaning: '역 앞 드럭스토어는 면세 지원이 됩니다.' },
        { jp: 'あたまが いたいので ドラッグストアで くすりを かいます。', romaji: 'atama ga itai node doraggusutoa de kusuri o kaimasu.', meaning: '머리가 아파서 드럭스토어에서 약을 삽니다.' }
      ]
    },
    {
      id: 'n_431', category: 'noun', jp: 'ばんごう / ばんせん', kanji: '番線', romaji: 'bansen', meaning: '번선 (열차 탑승 플랫폼 번호)', emoji: '🚉',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '番(차례 번) + 線(줄 선)',
      collocations: [{ jp: 'いちばんせん', meaning: '1번선' }, { jp: 'なんばんせん', meaning: '몇 번선' }],
      examples: [
        { jp: 'しぶやゆきの でんしゃは なんばんせんですか。', romaji: 'shibuyayuki no densha wa nanbansen desu ka.', meaning: '시부야행 전철은 몇 번선인가요?' },
        { jp: 'にばんせんに でんしゃが まいります。', romaji: 'nibansen ni densha ga mairimasu.', meaning: '2번선으로 열차가 들어옵니다.' },
        { jp: 'さんばんせんの ホームへ おりて ください。', romaji: 'sanbansen no hoomu e orite kudasai.', meaning: '3번선 승강장으로 내려가 주세요.' }
      ]
    },
    {
      id: 'n_432', category: 'noun', jp: 'きたぐち', kanji: '北口', romaji: 'kitaguchi', meaning: '북쪽 출구 (북문)', emoji: '⬆️',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '北(북녘 북) + 口(입 구)',
      collocations: [{ jp: 'えきの きたぐち', meaning: '역 북쪽 출구' }, { jp: 'きたぐちロータリー', meaning: '북쪽 출구 광장' }],
      examples: [
        { jp: 'きたぐちを でると すぐに バスていが あります。', romaji: 'kitaguchi o deru to sugu ni basutei ga arimasu.', meaning: '북쪽 출구로 나오면 바로 버스 정류장이 있습니다.' },
        { jp: 'ともだちと きたぐちの まえで まちあわせします。', romaji: 'tomodachi to kitaguchi no mae de machiawase shimasu.', meaning: '친구와 북쪽 출구 앞에서 만납니다.' },
        { jp: 'すみません、きたぐちは どちらですか。', romaji: 'sumimasen, kitaguchi wa dochira desu ka.', meaning: '실례합니다, 북쪽 출구는 어느 쪽인가요?' }
      ]
    },
    {
      id: 'n_433', category: 'noun', jp: 'みなみぐち', kanji: '南口', romaji: 'minamiguchi', meaning: '남쪽 출구 (남문)', emoji: '⬇️',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '南(남녘 남) + 口(입 구)',
      collocations: [{ jp: 'えきの みなみぐち', meaning: '역 남쪽 출구' }, { jp: 'みなみぐちから でる', meaning: '남쪽 출구로 나가다' }],
      examples: [
        { jp: 'ホテルへ いく なら みなみぐちが いちばん ちかいです。', romaji: 'hoteru e iku nara minamiguchi ga ichiban chikai desu.', meaning: '호텔에 가려면 남쪽 출구가 가장 가깝습니다.' },
        { jp: 'みなみぐちの かいさつを でて ひだりへ いって ください。', romaji: 'minamiguchi no kaisatsu o dete hidari e itte kudasai.', meaning: '남쪽 출구 개찰구를 나와 왼쪽으로 가 주세요.' },
        { jp: 'みなみぐちには おおきい デパートが あります。', romaji: 'minamiguchi ni wa ookii depaato ga arimasu.', meaning: '남쪽 출구에는 큰 백화점이 있습니다.' }
      ]
    },
    {
      id: 'n_434', category: 'noun', jp: 'ひがしぐち', kanji: '東口', romaji: 'higashiguchi', meaning: '동쪽 출구 (동문)', emoji: '➡️',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '東(동녘 동) + 口(입 구)',
      collocations: [{ jp: 'しんじゅく ひがしぐち', meaning: '신주쿠 동쪽 출구' }, { jp: 'ひがしぐちで あう', meaning: '동쪽 출구에서 만나다' }],
      examples: [
        { jp: 'ひがしぐちの まえに おおきい テレビが あります。', romaji: 'higashiguchi no mae ni ookii terebi ga arimasu.', meaning: '동쪽 출구 앞에 큰 전광판 TV가 있습니다.' },
        { jp: 'ひがしぐちから あるいて さんぷんの ところに いざかやが あります。', romaji: 'higashiguchi kara aruite sanpun no tokoro ni izakaya ga arimasu.', meaning: '동쪽 출구에서 걸어서 3분 거리에 이자카야가 있습니다.' },
        { jp: 'にしぐちではなく ひがしぐちに きて ください。', romaji: 'nishiguchi de wa naku higashiguchi ni kite kudasai.', meaning: '서쪽 출구가 아니라 동쪽 출구로 와 주세요.' }
      ]
    },
    {
      id: 'n_435', category: 'noun', jp: 'にしぐち', kanji: '西口', romaji: 'nishiguchi', meaning: '서쪽 출구 (서문)', emoji: '⬅️',
      situation: ['지하철에서'], level: 2,
      kanjiNote: '西(서녘 서) + 口(입 구)',
      collocations: [{ jp: 'にしぐちバスターミナル', meaning: '서쪽 출구 버스터미널' }, { jp: 'にしぐちへ むかう', meaning: '서쪽 출구로 향하다' }],
      examples: [
        { jp: 'くうこうゆきの バスは にしぐちから しゅっぱつします。', romaji: 'kuukouyuki no basu wa nishiguchi kara shuppatsu shimasu.', meaning: '공항행 버스는 서쪽 출구에서 출발합니다.' },
        { jp: 'にしぐちの ほうに ラーメンやが たくさん ならんで います。', romaji: 'nishiguchi no hou ni raamenya ga takusan narande imasu.', meaning: '서쪽 출구 쪽에 라멘 가게가 많이 늘어서 있습니다.' },
        { jp: 'にしぐちの こうばんの まえで まって います。', romaji: 'nishiguchi no kouban no mae de matte imasu.', meaning: '서쪽 출구 파출소 앞에서 기다리고 있습니다.' }
      ]
    },
    {
      id: 'n_436', category: 'noun', jp: 'ゲート', kanji: null, romaji: 'geeto', meaning: '게이트 / 탑승구', emoji: '🛫',
      situation: ['공항'], level: 2,
      kanjiNote: '가타카나 외래어 (Gate)',
      collocations: [{ jp: 'とうじょうゲート', meaning: '탑승 게이트' }, { jp: 'ゲートばんごう', meaning: '게이트 번호' }],
      examples: [
        { jp: 'とうじょうけんで ゲートばんごうを たしかめます。', romaji: 'toujouken de geeto bangou o tashikamemasu.', meaning: '탑승권에서 게이트 번호를 확인합니다.' },
        { jp: 'にじゅうばんの ゲートは こちらで あって いますか。', romaji: 'nijuuban no geeto wa kochira de atte imasu ka.', meaning: '20번 게이트는 이쪽이 맞나요?' },
        { jp: 'しゅっぱつの さんじゅっぷん まえまでに ゲートへ いきます。', romaji: 'shuppatsu no sanjuppun mae made ni geeto e ikimasu.', meaning: '출발 30분 전까지 게이트로 갑니다.' }
      ]
    },
    {
      id: 'n_437', category: 'noun', jp: 'シート', kanji: null, romaji: 'shiito', meaning: '좌석 / 시트', emoji: '💺',
      situation: ['공항', '지하철에서'], level: 2,
      kanjiNote: '가타카나 외래어 (Seat)',
      collocations: [{ jp: 'シートベルト', meaning: '안전벨트' }, { jp: 'シートを たおす', meaning: '등받이를 젖히다' }],
      examples: [
        { jp: 'シートベルトを しっかり おしめ ください。', romaji: 'shiitoberuto o shikkari oshime kudasai.', meaning: '좌석 벨트를 단단히 매 주세요.' },
        { jp: 'うしろの ひとに ひとこと いってから シートを たおします。', romaji: 'ushiro no hito ni hitokoto itte kara shiito o taoshimasu.', meaning: '뒷사람에게 한마디 말한 뒤에 의자를 젖힙니다.' },
        { jp: 'この ひこうきは シートが ひろくて らくです。', romaji: 'kono hikouki wa shiito ga hirokute raku desu.', meaning: '이 비행기는 좌석이 넓어서 편합니다.' }
      ]
    },
    {
      id: 'n_438', category: 'noun', jp: 'フライト', kanji: null, romaji: 'furaito', meaning: '비행 / 항공편', emoji: '✈️',
      situation: ['공항'], level: 2,
      kanjiNote: '가타카나 외래어 (Flight)',
      collocations: [{ jp: 'にじかんの フライト', meaning: '2시간 비행' }, { jp: 'フライトじかん', meaning: '비행 시간' }],
      examples: [
        { jp: 'ソウルから とうきょうまで にじかんはんの フライトです。', romaji: 'souru kara toukyou made nijikan han no furaito desu.', meaning: '서울에서 도쿄까지 2시간 반 비행입니다.' },
        { jp: 'かいてきな フライトを おたのしみ ください。', romaji: 'kaitekina furaito o otanoshimi kudasai.', meaning: '쾌적한 비행 되시기 바랍니다.' },
        { jp: 'あさ はやい フライトなので まえの ひに はやく ねます。', romaji: 'asa hayai furaito nanode mae no hi ni hayaku nemasu.', meaning: '이른 아침 비행편이라서 전날 일찍 잡니다.' }
      ]
    },
    {
      id: 'n_439', category: 'noun', jp: 'いろ', kanji: '色', romaji: 'iro', meaning: '색깔 / 색상', emoji: '🎨',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '色(빛 색)',
      collocations: [{ jp: 'ほかの いろ', meaning: '다른 색상' }, { jp: 'すきな いろ', meaning: '좋아하는 색' }],
      examples: [
        { jp: 'この シャツの ほかの いろは ありますか。', romaji: 'kono shatsu no hoka no iro wa arimasu ka.', meaning: '이 셔츠의 다른 색상은 있나요?' },
        { jp: 'しろと くろ、どちらの いろが いいですか。', romaji: 'shiro to kuro, dochira no iro ga ii desu ka.', meaning: '흰색과 검은색 중 어느 색깔이 좋으세요?' },
        { jp: 'あかるい いろの ふくが よく にあいますね。', romaji: 'akarui iro no fuku ga yoku niaimasu ne.', meaning: '밝은 색 옷이 잘 어울리네요.' }
      ]
    },
    {
      id: 'n_440', category: 'noun', jp: 'かいもの', kanji: '買い物', romaji: 'kaimono', meaning: '쇼핑 / 장보기', emoji: '🛍️',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '買(살 매) + 物(물건 물)',
      collocations: [{ jp: 'かいものに いく', meaning: '쇼핑하러 가다' }, { jp: 'かいものを たのしむ', meaning: '쇼핑을 즐기다' }],
      examples: [
        { jp: 'しぶやで ともだちと かいものを たのしみました。', romaji: 'shibuya de tomodachi to kaimono o tanoshimimashita.', meaning: '시부야에서 친구와 쇼핑을 즐겼습니다.' },
        { jp: 'かいものが おわったら カフェで コーヒーを のみましょう。', romaji: 'kaimono ga owattara kafe de koohii o nomimashou.', meaning: '쇼핑이 끝나면 카페에서 커피를 마십시다.' },
        { jp: 'くうこうで さいごの かいものを します。', romaji: 'kuukou de saigo no kaimono o shimasu.', meaning: '공항에서 마지막 쇼핑을 합니다.' }
      ]
    },

    // ==================== 3레벨 (441 ~ 460) ====================
    {
      id: 'n_441', category: 'noun', jp: 'しょうかい', kanji: '紹介', romaji: 'shoukai', meaning: '소개', emoji: '🤝',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '紹(이을 소) + 介(낄 개)',
      collocations: [{ jp: 'ともだちを しょうかいする', meaning: '친구를 소개하다' }, { jp: 'おみせの しょうかい', meaning: '가게 소개' }],
      examples: [
        { jp: 'ともだちに おいしい いざかやを しょうかいして もらいました。', romaji: 'tomodachi ni oishii izakaya o shoukai shite moraimashita.', meaning: '친구에게 맛있는 이자카야를 소개받았습니다.' },
        { jp: 'きょうは わたしの かぞくを しょうかいします。', romaji: 'kyou wa watashi no kazoku o shoukai shimasu.', meaning: '오늘은 제 가족을 소개하겠습니다.' },
        { jp: 'テレビで しょうかいされた カフェは いつも こんで います。', romaji: 'terebi de shoukai sareta kafe wa itsumo konde imasu.', meaning: 'TV에 소개된 카페는 항상 붐빕니다.' }
      ]
    },
    {
      id: 'n_442', category: 'noun', jp: 'あいさつ', kanji: '挨拶', romaji: 'aisatsu', meaning: '인사', emoji: '🙇',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '挨(밀칠 애) + 拶(닥칠 찰)',
      collocations: [{ jp: 'あいさつを する', meaning: '인사를 하다' }, { jp: 'あさの あいさつ', meaning: '아침 인사' }],
      examples: [
        { jp: 'あさ あったら げんきに 「おはようございます」と あいさつします。', romaji: 'asa attara genki ni ohayou gozaimasu to aisatsu shimasu.', meaning: '아침에 만나면 활기차게 "안녕하세요"라고 인사합니다.' },
        { jp: 'はじめて あう ひとに ていねいに あいさつしました。', romaji: 'hajimete au hito ni teinei ni aisatsu shimashita.', meaning: '처음 만나는 사람에게 정중하게 인사했습니다.' },
        { jp: 'きこくする まえに せんせいに あいさつに いきました。', romaji: 'kikoku suru mae ni sensei ni aisatsu ni ikimashita.', meaning: '귀국하기 전에 선생님께 인사드리러 갔습니다.' }
      ]
    },
    {
      id: 'n_443', category: 'noun', jp: 'れんしゅう', kanji: '練習', romaji: 'renshuu', meaning: '연습', emoji: '✍️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '練(익힐 련) + 習(익힐 습)',
      collocations: [{ jp: 'かいわの れんしゅう', meaning: '회화 연습' }, { jp: 'れんしゅうを する', meaning: '연습하다' }],
      examples: [
        { jp: 'まいにち じこしょうかいの れんしゅうを して います。', romaji: 'mainichi jikoshoukai no renshuu o shite imasu.', meaning: '매일 자기소개 연습을 하고 있습니다.' },
        { jp: 'にほんじんの ともだちと かいわの れんしゅうを します。', romaji: 'nihonjin no tomodachi to kaiwa no renshuu o shimasu.', meaning: '일본인 친구와 회화 연습을 합니다.' },
        { jp: 'たくさん れんしゅうしたので じしんが つきました。', romaji: 'takusan renshuu shita node jishin ga tsukimashita.', meaning: '많이 연습했기 때문에 자신감이 생겼습니다.' }
      ]
    },
    {
      id: 'n_444', category: 'noun', jp: 'かいわ', kanji: '会話', romaji: 'kaiwa', meaning: '회화 / 대화', emoji: '💬',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '会(모일 회) + 話(말씀 화)',
      collocations: [{ jp: 'にちじょうかいわ', meaning: '일상 회화' }, { jp: 'かいわを たのしむ', meaning: '대화를 즐기다' }],
      examples: [
        { jp: 'かんたんな にほんごの かいわが できるように なりました。', romaji: 'kantanna nihongo no kaiwa ga dekiru you ni narimashita.', meaning: '간단한 일본어 회화를 할 수 있게 되었습니다.' },
        { jp: 'てんいんさんとの みじかい かいわが たのしいです。', romaji: 'teninsan to no mijikai kaiwa ga tanoshii desu.', meaning: '점원분과의 짧은 대화가 즐겁습니다.' },
        { jp: 'かいわが とぎれないように しつもんを します。', romaji: 'kaiwa ga togirenai you ni shitsumon o shimasu.', meaning: '대화가 끊기지 않도록 질문을 합니다.' }
      ]
    },
    {
      id: 'n_445', category: 'noun', jp: 'ほめことば / えがお', kanji: '笑顔', romaji: 'egao', meaning: '웃는 얼굴 / 미소', emoji: '😊',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '笑(웃을 소) + 顔(얼굴 안)',
      collocations: [{ jp: 'えがおが すてき', meaning: '미소가 멋지다' }, { jp: 'えがおで むかえる', meaning: '미소로 맞이하다' }],
      examples: [
        { jp: 'いつも えがおで あいさつすると ともだちが できやすいです。', romaji: 'itsumo egao de aisatsu suru to tomodachi ga dekiyasui desu.', meaning: '항상 미소로 인사하면 친구가 생기기 쉽습니다.' },
        { jp: 'てんいんさんが えがおで たいおうして くれました。', romaji: 'teninsan ga egao de taiou shite kuremashita.', meaning: '점원분이 미소로 응대해 주셨습니다.' },
        { jp: 'えがおで しゃしんを とりましょう。', romaji: 'egao de shashin o torimashou.', meaning: '웃는 얼굴로 사진을 찍읍시다.' }
      ]
    },
    {
      id: 'n_446', category: 'noun', jp: 'なまビール', kanji: '生ビール', romaji: 'namabiiru', meaning: '생맥주', emoji: '🍺',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '生(날 생) + ビール(맥주)',
      collocations: [{ jp: 'とりあえず なまビール', meaning: '우선 생맥주' }, { jp: 'なまビール いっぱい', meaning: '생맥주 한 잔' }],
      examples: [
        { jp: 'すみません、なまビールを よっつ おねがいします。', romaji: 'sumimasen, namabiiru o yottsu onegaishimasu.', meaning: '실례합니다, 생맥주 네 잔 부탁드립니다.' },
        { jp: 'あつい ひに のむ なまビールは 格別です。', romaji: 'atsui hi ni nomu namabiiru wa kakubetsu desu.', meaning: '더운 날 마시는 생맥주는 각별합니다.' },
        { jp: 'この いざかやの なまビールは あわが きめこまかいです。', romaji: 'kono izakaya no namabiiru wa awa ga kimekomakai desu.', meaning: '이 이자카야 생맥주는 거품이 부드럽습니다.' }
      ]
    },
    {
      id: 'n_447', category: 'noun', jp: 'しょうちゅう', kanji: '焼酎', romaji: 'shouchuu', meaning: '소주 (일본 증류식 소주)', emoji: '🥃',
      situation: ['이자카야'], level: 3,
      kanjiNote: '焼(불사를 소) + 酎(진한 술 주)',
      collocations: [{ jp: 'いもしょうちゅう', meaning: '고구마 소주' }, { jp: 'むぎしょうちゅう', meaning: '보리 소주' }],
      examples: [
        { jp: 'いもしょうちゅうを ロックで いただきます。', romaji: 'imoshouchuu o rokku de itadakimasu.', meaning: '고구마 소주를 온더락으로 마십니다.' },
        { jp: 'にほんの しょうちゅうは みずわりや おゆわりで のみます。', romaji: 'nihon no shouchuu wa mizuwari ya oyuwari de nomimasu.', meaning: '일본 소주는 물이나 뜨거운 물을 타서 마십니다.' },
        { jp: 'きゅうしゅうは おいしい しょうちゅうが ゆうめいです。', romaji: 'kyuushuu wa oishii shouchuu ga yuumei desu.', meaning: '규슈는 맛있는 소주가 유명합니다.' }
      ]
    },
    {
      id: 'n_448', category: 'noun', jp: 'しおからい / からくち', kanji: '辛口', romaji: 'karakuchi', meaning: '드라이한 맛 (술) / 매운맛', emoji: '🍶',
      situation: ['이자카야', '식당·카페'], level: 3,
      kanjiNote: '辛(매울 신) + 口(입 구) — 술에서는 달지 않고 깔끔한 드라이함을 뜻함',
      collocations: [{ jp: 'からくちの にほんしゅ', meaning: '드라이한 사케' }, { jp: 'あまくちと からくち', meaning: '순한 맛과 드라이/매운 맛' }],
      examples: [
        { jp: 'すっきりした からくちの にほんしゅを おねがいします。', romaji: 'sukkirishita karakuchi no nihonshu o onegaishimasu.', meaning: '깔끔하고 드라이한 사케 부탁드립니다.' },
        { jp: 'カレーは あまくち・ちゅうから・からくちから えらべます。', romaji: 'karee wa amakuchi chuukara karakuchi kara erabemasu.', meaning: '카레는 순한맛·중간맛·매운맛 중에서 고를 수 있습니다.' },
        { jp: 'さしみには からくちの おさけが よく あいます。', romaji: 'sashimi ni wa karakuchi no osake ga yoku aimasu.', meaning: '생선회에는 드라이한 술이 잘 어울립니다.' }
      ]
    },
    {
      id: 'n_449', category: 'noun', jp: 'どんぶり', kanji: '丼', romaji: 'donburi', meaning: '덮밥 / 대접 그릇', emoji: '🍚',
      situation: ['식당·카페'], level: 3,
      kanjiNote: '丼(우물/덮밥 동)',
      collocations: [{ jp: 'かいせんどん', meaning: '해산물 덮밥' }, { jp: 'おやこどん', meaning: '닭고기 달걀 덮밥' }],
      examples: [
        { jp: 'いちばの ちかくで しんせんな かいせんどんを たべました。', romaji: 'ichiba no chikaku de shinsen na kaisendon o tabemashita.', meaning: '시장 근처에서 신선한 해산물 덮밥을 먹었습니다.' },
        { jp: 'どんぶりものは ひとつで おなかいっぱいに なります。', romaji: 'donburimono wa hitotsu de onaka ippai ni narimasu.', meaning: '덮밥 요리는 한 그릇으로 배가 부릅니다.' },
        { jp: 'てんどんは えびの てんぷらが のった どんぶりです。', romaji: 'tendon wa ebi no tenpura ga notta donburi desu.', meaning: '텐동은 새우튀김이 올라간 덮밥입니다.' }
      ]
    },
    {
      id: 'n_450', category: 'noun', jp: 'セット', kanji: null, romaji: 'setto', meaning: '세트 / 세트 메뉴', emoji: '🍱',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '가타카나 외래어 (Set)',
      collocations: [{ jp: 'ランチセット', meaning: '런치 세트' }, { jp: 'ドリンクセット', meaning: '음료 세트' }],
      examples: [
        { jp: 'ハンバーガーと ポテトの セットを ひとつ ください。', romaji: 'hanbaagaa to poteto no setto o hitotsu kudasai.', meaning: '햄버거와 감자튀김 세트 하나 주세요.' },
        { jp: 'セットの のみものは アイスコーヒーで おねがいします。', romaji: 'setto no nomimono wa aisu koohii de onegaishimasu.', meaning: '세트 음료는 아이스커피로 부탁드립니다.' },
        { jp: 'たんぴんより セットの ほうが おとくです。', romaji: 'tanpin yori setto no hou ga otoku desu.', meaning: '단품보다 세트가 더 이득입니다.' }
      ]
    },
    {
      id: 'n_451', category: 'noun', jp: 'つぎのえき', kanji: '次の駅', romaji: 'tsugi no eki', meaning: '다음 역', emoji: '🚉',
      situation: ['지하철에서'], level: 3,
      kanjiNote: '次(다음 차) + の + 駅(역 역)',
      collocations: [{ jp: 'つぎのえきで おりる', meaning: '다음 역에서 내리다' }, { jp: 'まもなく つぎのえき', meaning: '잠시 후 다음 역' }],
      examples: [
        { jp: 'つぎのえきで おりるので じゅんびしましょう。', romaji: 'tsugi no eki de oriru node junbi shimashou.', meaning: '다음 역에서 내릴 거니까 준비합시다.' },
        { jp: 'つぎのえきは なんという えきですか。', romaji: 'tsugi no eki wa nan to iu eki desu ka.', meaning: '다음 역은 무슨 역인가요?' },
        { jp: 'つぎのえきで やまのてせんに のりかえます。', romaji: 'tsugi no eki de yamanotesen ni norikaemasu.', meaning: '다음 역에서 야마노테선으로 갈아탑니다.' }
      ]
    },
    {
      id: 'n_452', category: 'noun', jp: 'ちかがい', kanji: '地下街', romaji: 'chikagai', meaning: '지하상가', emoji: '🛍️',
      situation: ['지하철에서', '쇼핑·편의점'], level: 3,
      kanjiNote: '地(땅 지) + 下(아래 하) + 街(거리 가)',
      collocations: [{ jp: 'えきの ちかがい', meaning: '역 지하상가' }, { jp: 'ちかがいを あるく', meaning: '지하상가를 걷다' }],
      examples: [
        { jp: 'あめの ひは ちかがいを とおって ホテルまで いきます。', romaji: 'ame no hi wa chikagai o tootte hoteru made ikimasu.', meaning: '비 오는 날은 지하상가를 지나서 호텔까지 갑니다.' },
        { jp: 'とうきょうえきの ちかがいには おみせが たくさん あります。', romaji: 'toukyou eki no chikagai ni wa omise ga takusan arimasu.', meaning: '도쿄역 지하상가에는 가게가 많이 있습니다.' },
        { jp: 'ちかがいは ひろくて まよいやすいので あんないばんを みます。', romaji: 'chikagai wa hirokute mayoiyasui node annaiban o mimasu.', meaning: '지하상가는 넓어서 길 잃기 쉬우니 안내판을 봅니다.' }
      ]
    },
    {
      id: 'n_453', category: 'noun', jp: 'おとしもの', kanji: '落とし物', romaji: 'otoshimono', meaning: '분실물 / 떨어뜨린 물건', emoji: '👛',
      situation: ['지하철에서', '공항', '쇼핑·편의점'], level: 3,
      kanjiNote: '落(떨어질 락) + 物(물건 물)',
      collocations: [{ jp: 'おとしものを とどける', meaning: '습득물을 맡기다' }, { jp: 'おとしものを さがす', meaning: '분실물을 찾다' }],
      examples: [
        { jp: 'えきで さいふの おとしものを ひろいました。', romaji: 'eki de saifu no otoshimono o hiroimashita.', meaning: '역에서 떨어진 지갑을 주웠습니다.' },
        { jp: 'おとしものは えきいんに とどけます。', romaji: 'otoshimono wa ekiin ni todokemasu.', meaning: '습득물은 역무원에게 전달합니다.' },
        { jp: 'スマホの おとしものが とどいて いないか ききました。', romaji: 'sumaho no otoshimono ga todoite inai ka kikimashita.', meaning: '분실된 스마트폰이 접수되지 않았는지 물었습니다.' }
      ]
    },
    {
      id: 'n_454', category: 'noun', jp: 'びんじょうほう / こうくうびん', kanji: '航空便', romaji: 'koukuubin', meaning: '항공편 / 항공 우편', emoji: '✈️',
      situation: ['공항'], level: 3,
      kanjiNote: '航(배 항) + 空(하늘 공) + 便(편 빈)',
      collocations: [{ jp: 'こうくうびんで おくる', meaning: '항공편으로 보내다' }, { jp: 'こうくうびんの よやく', meaning: '항공편 예약' }],
      examples: [
        { jp: 'ゆうびんきょくから こうくうびんで おみやげを おくりました。', romaji: 'yuubinkyoku kara koukuubin de omiyage o okurimashita.', meaning: '우체국에서 항공 우편으로 선물을 보냈습니다.' },
        { jp: 'こうくうびんなら さんにちくらいで かんこくに とどきます。', romaji: 'koukuubin nara sannichi kurai de kankoku ni todokimasu.', meaning: '항공편이라면 3일 정도면 한국에 도착합니다.' },
        { jp: 'ごよやくの こうくうびんは ていこくどおりです。', romaji: 'goyoyaku no koukuubin wa teikoku doori desu.', meaning: '예약하신 항공편은 정각 운항입니다.' }
      ]
    },
    {
      id: 'n_455', category: 'noun', jp: 'まどぐち', kanji: '窓口', romaji: 'madoguchi', meaning: '창구 (안내·발권 창구)', emoji: '🪟',
      situation: ['공항', '지하철에서', '일상대화'], level: 3,
      kanjiNote: '窓(창 창) + 口(입 구)',
      collocations: [{ jp: 'みどりのまどぐち', meaning: 'JR 기차표 발권 창구' }, { jp: 'まどぐちで そうだんする', meaning: '창구에서 상담하다' }],
      examples: [
        { jp: 'えきの まどぐちで しんかんせんの きっぷを へんこうしました。', romaji: 'eki no madoguchi de shinkansen no kippu o henkou shimashita.', meaning: '역 창구에서 신칸센 표를 변경했습니다.' },
        { jp: 'わからない ときは まどぐちの スタッフに きいて ください。', romaji: 'wakaranai toki wa madoguchi no sutaffu ni kiite kudasai.', meaning: '모를 때는 창구 직원에게 물어보세요.' },
        { jp: 'くうこうの めんぜいまどぐちは すこし こんで いました。', romaji: 'kuukou no menzei madoguchi wa sukoshi konde imashita.', meaning: '공항 면세 창구는 조금 붐비고 있었습니다.' }
      ]
    },
    {
      id: 'n_456', category: 'noun', jp: 'サンプル / みほん', kanji: '見本', romaji: 'mihon', meaning: '견본 / 샘플 / 음식 모형', emoji: '🍱',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '見(볼 견) + 本(근본 본)',
      collocations: [{ jp: 'しょくひんサンプル', meaning: '음식 모형' }, { jp: 'むりょうサンプル', meaning: '무료 샘플' }],
      examples: [
        { jp: 'みせの まえの しょくひんサンプルが ほんもの みたいです。', romaji: 'mise no mae no shokuhin sanpuru ga honmono mitai desu.', meaning: '가게 앞 음식 모형이 진짜 음식 같습니다.' },
        { jp: 'けしょうひんの サンプルを もらいました。', romaji: 'keshouhin no sanpuru o moraimashita.', meaning: '화장품 샘플을 받았습니다.' },
        { jp: 'みほんを みて おなじ ものを ちゅうもんしました。', romaji: 'mihon o mite onaji mono o chuumon shimashita.', meaning: '견본을 보고 같은 것을 주문했습니다.' }
      ]
    },
    {
      id: 'n_457', category: 'noun', jp: 'しなもの', kanji: '品物', romaji: 'shinamono', meaning: '물품 / 물건', emoji: '📦',
      situation: ['쇼핑·편의점'], level: 3,
      kanjiNote: '品(물건 품) + 物(물건 물)',
      collocations: [{ jp: 'いい しなもの', meaning: '좋은 물건' }, { jp: 'しなものを えらぶ', meaning: '물품을 고르다' }],
      examples: [
        { jp: 'この おみせは しなものが ほうふで みるだけでも たのしいです。', romaji: 'kono omise wa shinamono ga houfu de miru dake demo tanoshii desu.', meaning: '이 가게는 물품이 풍부해서 구경만 해도 즐겁습니다.' },
        { jp: 'おかいあげの しなものに きずが ないか たしかめます。', romaji: 'okaiage no shinamono ni kizu ga nai ka tashikamemasu.', meaning: '구매하신 물품에 흠집이 없는지 확인합니다.' },
        { jp: 'たいせつな しなものを ていねいに つつみます。', romaji: 'taisetsuna shinamono o teinei ni tsutsumimasu.', meaning: '소중한 물품을 정성스럽게 포장합니다.' }
      ]
    },
    {
      id: 'n_458', category: 'noun', jp: 'レシート / めいさい', kanji: '明細', romaji: 'meisai', meaning: '명세 / 상세 내역', emoji: '🧾',
      situation: ['쇼핑·편의점', '식당·카페', '이자카야'], level: 3,
      kanjiNote: '明(밝을 명) + 細(가늘 세)',
      collocations: [{ jp: 'りようめいさい', meaning: '이용 내역' }, { jp: 'めいさいを かくにんする', meaning: '상세 내역을 확인하다' }],
      examples: [
        { jp: 'おかいけいの めいさいを いっしょに かくにんしましょう。', romaji: 'okaikei no meisai o issho ni kakunin shimashou.', meaning: '계산 상세 내역을 함께 확인합시다.' },
        { jp: 'カードの りようめいさいを アプリで チェックします。', romaji: 'kaado no riyou meisai o apuri de chekku shimasu.', meaning: '카드 이용 내역을 앱으로 확인합니다.' },
        { jp: 'めいさいしょに しょうひぜいの きんがくが かいて あります。', romaji: 'meisaisho ni shouhizei no kingaku ga kaite arimasu.', meaning: '명세서에 소비세 금액이 적혀 있습니다.' }
      ]
    },
    {
      id: 'n_459', category: 'noun', jp: 'ちゅうしゃじょう', kanji: '駐車場', romaji: 'chuushajou', meaning: '주차장', emoji: '🅿️',
      situation: ['일상대화', '쇼핑·편의점', '식당·카페'], level: 3,
      kanjiNote: '駐(머무를 주) + 車(수레 차) + 場(마당 장)',
      collocations: [{ jp: 'コインパーキング', meaning: '유료 무인 주차장' }, { jp: 'むりょうちゅうしゃじょう', meaning: '무료 주차장' }],
      examples: [
        { jp: 'この レストランには ひろい ちゅうしゃじょうが あります。', romaji: 'kono resutoran ni wa hiroi chuushajou ga arimasu.', meaning: '이 레스토랑에는 넓은 주차장이 있습니다.' },
        { jp: 'かいものを すると ちゅうしゃじょうが にじかん むりょうに なります。', romaji: 'kaimono o suru to chuushajou ga nijikan muryou ni narimasu.', meaning: '쇼핑을 하면 주차장이 2시간 무료가 됩니다.' },
        { jp: 'ちかくの ちゅうしゃじょうに くるまを とめました。', romaji: 'chikaku no chuushajou ni kuruma o tomemashita.', meaning: '근처 주차장에 차를 세웠습니다.' }
      ]
    },
    {
      id: 'n_460', category: 'noun', jp: 'あんないしょ / パンフレット', kanji: null, romaji: 'panfuretto', meaning: '안내 책자 / 팸플릿', emoji: '📖',
      situation: ['공항', '지하철에서', '일상대화'], level: 3,
      kanjiNote: '가타카나 외래어 (Pamphlet)',
      collocations: [{ jp: 'かんこうパンフレット', meaning: '관광 팸플릿' }, { jp: 'かんこくごの パンフレット', meaning: '한국어 안내 책자' }],
      examples: [
        { jp: 'えきの あんないじょで かんこくごの パンフレットを もらいました。', romaji: 'eki no annaijo de kankokugo no panfuretto o moraimashita.', meaning: '역 안내소에서 한국어 팸플릿을 받았습니다.' },
        { jp: 'パンフレットに おみやげの クーポンが ついて いました。', romaji: 'panfuretto ni omiyage no kuupon ga tsuite imashita.', meaning: '팸플릿에 기념품 쿠폰이 붙어 있었습니다.' },
        { jp: 'りょこうの パンフレットを みながら けいかくを たてます。', romaji: 'ryokou no panfuretto o minagara keikaku o tatemasu.', meaning: '여행 안내 책자를 보면서 계획을 세웁니다.' }
      ]
    },

    // ==================== 4레벨 (461 ~ 480) ====================
    {
      id: 'n_461', category: 'noun', jp: 'きこく', kanji: '帰国', romaji: 'kikoku', meaning: '귀국', emoji: '🛬',
      situation: ['공항', '새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '帰(돌아갈 귀) + 国(나라 국)',
      collocations: [{ jp: 'かんこくへ きこくする', meaning: '한국으로 귀국하다' }, { jp: 'きこくの よてい', meaning: '귀국 일정' }],
      examples: [
        { jp: 'あしたの ひこうきで かんこくへ きこくします。', romaji: 'ashita no hikouki de kankoku e kikoku shimasu.', meaning: '내일 비행기로 한국으로 귀국합니다.' },
        { jp: 'きこくする まえに もう いちど あいましょう。', romaji: 'kikoku suru mae ni mou ichido aimashou.', meaning: '귀국하기 전에 한 번 더 만납시다.' },
        { jp: 'きこくしてから しゃしんを おくりますね。', romaji: 'kikoku shite kara shashin o okurimasu ne.', meaning: '귀국한 뒤에 사진을 보내 드릴게요.' }
      ]
    },
    {
      id: 'n_462', category: 'noun', jp: 'さいかい', kanji: '再会', romaji: 'saikai', meaning: '재회 (다시 만남)', emoji: '🤗',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '再(다시 재) + 会(모일 회)',
      collocations: [{ jp: 'ひさしぶりの さいかい', meaning: '오랜만의 재회' }, { jp: 'さいかいを やくそくする', meaning: '재회를 약속하다' }],
      examples: [
        { jp: 'さんねんぶりの さいかいを よろこびました。', romaji: 'sannenburi no saikai o yorokobimashita.', meaning: '3년 만의 재회를 기뻐했습니다.' },
        { jp: 'つぎの さいかいを たのしみに して います。', romaji: 'tsugi no saikai o tanoshimi ni shite imasu.', meaning: '다음 재회를 기대하고 있습니다.' },
        { jp: 'とうきょうで むかしの ともだちと さいかいしました。', romaji: 'toukyou de mukashi no tomodachi to saikai shimashita.', meaning: '도쿄에서 옛 친구와 재회했습니다.' }
      ]
    },
    {
      id: 'n_463', category: 'noun', jp: 'きょうりょく', kanji: '協力', romaji: 'kyouryoku', meaning: '협력 / 협조', emoji: '🤝',
      situation: ['일상대화', '공항', '지하철에서'], level: 4,
      kanjiNote: '協(화합할 협) + 力(힘 력)',
      collocations: [{ jp: 'ごきょうりょく おねがいします', meaning: '협조 부탁드립니다' }, { jp: 'きょうりょくする', meaning: '협력하다' }],
      examples: [
        { jp: 'あんぜんかくにんに ごきょうりょく おねがいいたします。', romaji: 'anzen kakunin ni gokyouryoku onegai itashimasu.', meaning: '안전 확인에 협조 부탁드립니다.' },
        { jp: 'みなさんの きょうりょくの おかげで ぶじに おわりました。', romaji: 'minasan no kyouryoku no okage de buji ni owarimashita.', meaning: '여러분들의 협조 덕분에 무사히 끝났습니다.' },
        { jp: 'おたがいに きょうりょくして じゅんびを すすめます。', romaji: 'otagai ni kyouryoku shite junbi o susumemasu.', meaning: '서로 협력해서 준비를 진행합니다.' }
      ]
    },
    {
      id: 'n_464', category: 'noun', jp: 'めいわく', kanji: '迷惑', romaji: 'meiwaku', meaning: '민폐 / 폐 / 불편함', emoji: '🙇',
      situation: ['일상대화', '지하철에서', '이자카야'], level: 4,
      kanjiNote: '迷(미혹할 미) + 惑(미혹할 혹)',
      collocations: [{ jp: 'めいわくを かける', meaning: '폐를 끼치다' }, { jp: 'めいわくこうい', meaning: '민폐 행위' }],
      examples: [
        { jp: 'まわりの ひとに めいわくを かけないように しずかに はなします。', romaji: 'mawari no hito ni meiwaku o kakenai you ni shizuka ni hanashimasu.', meaning: '주변 사람에게 폐를 끼치지 않도록 조용히 이야기합니다.' },
        { jp: 'おそい じかんに でんわして ごめいわくを おかけしました。', romaji: 'osoi jikan ni denwa shite gomeiwaku o okake shimashita.', meaning: '늦은 시간에 전화해서 폐를 끼쳤습니다.' },
        { jp: 'でんしゃの なかでの おおきな こえは めいわくに なります。', romaji: 'densha no naka de no ookina koe wa meiwaku ni narimasu.', meaning: '전철 안에서의 큰 목소리는 민폐가 됩니다.' }
      ]
    },
    {
      id: 'n_465', category: 'noun', jp: 'れんらく', kanji: '連絡', romaji: 'renraku', meaning: '연락', emoji: '📲',
      situation: ['일상대화', '공항', '새로운 만남·자기소개'], level: 4,
      kanjiNote: '連(이을 련) + 絡(이을 락)',
      collocations: [{ jp: 'れんらくを とる', meaning: '연락을 취하다' }, { jp: 'あとで れんらくします', meaning: '나중에 연락할게요' }],
      examples: [
        { jp: 'くうこうに ついたら すぐに れんらくします。', romaji: 'kuukou ni tsuitara sugu ni renraku shimasu.', meaning: '공항에 도착하면 즉시 연락하겠습니다.' },
        { jp: 'おくれる ときは かならず れんらくを いれて ください。', romaji: 'okureru toki wa kanarazu renraku o irete kudasai.', meaning: '늦을 때는 반드시 연락을 주세요.' },
        { jp: 'これからも ときどき れんらくを とりあいましょう。', romaji: 'korekara mo tokidoki renraku o toriaimashou.', meaning: '앞으로도 가끔 서로 연락하고 지냅시다.' }
      ]
    },
    {
      id: 'n_466', category: 'noun', jp: 'おまかせ', kanji: 'お任せ', romaji: 'omakase', meaning: '오마카세 (주방장·상대에게 맡김)', emoji: '🍣',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: 'お + 任(맡길 임)',
      collocations: [{ jp: 'おまかせコース', meaning: '오마카세 코스' }, { jp: 'てんちょうに おまかせ', meaning: '점장님께 맡김' }],
      examples: [
        { jp: 'きょうは シェフの おまかせコースを よやくしました。', romaji: 'kyou wa shefu no omakase koosu o yoyaku shimashita.', meaning: '오늘은 셰프 오마카세 코스를 예약했습니다.' },
        { jp: 'やきとりの しゅるいは おみせに おまかせします。', romaji: 'yakitori no shurui wa omise ni omakase shimasu.', meaning: '닭꼬치 종류는 가게에 맡기겠습니다.' },
        { jp: 'なにか にがてな しょくざいが あれば おまかせでも へんこう できます。', romaji: 'nanika nigate na shokuzai ga areba omakase demo henkou dekimasu.', meaning: '못 먹는 식재료가 있으면 오마카세라도 변경할 수 있습니다.' }
      ]
    },
    {
      id: 'n_467', category: 'noun', jp: 'たんぴん', kanji: '単品', romaji: 'tanpin', meaning: '단품 (세트가 아닌 개별 메뉴)', emoji: '🍽️',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '単(홑 단) + 品(물건 품)',
      collocations: [{ jp: 'たんぴんで たのむ', meaning: '단품으로 시키다' }, { jp: 'たんぴんメニュー', meaning: '단품 메뉴' }],
      examples: [
        { jp: 'セットではなく たんぴんで ちゅうもんしても いいですか。', romaji: 'setto de wa naku tanpin de chuumon shite mo ii desu ka.', meaning: '세트가 아니라 단품으로 주문해도 될까요?' },
        { jp: 'のみほうだいではなく たんぴんで のむ ことに しました。', romaji: 'nomihoudai de wa naku tanpin de nomu koto ni shimashita.', meaning: '무제한이 아니라 단품으로 마시기로 했습니다.' },
        { jp: 'たんぴんの ねだんは ろっぴゃくえんです。', romaji: 'tanpin no nedan wa roppyakuen desu.', meaning: '단품 가격은 600엔입니다.' }
      ]
    },
    {
      id: 'n_468', category: 'noun', jp: 'かいけい / べつべつかいけい', kanji: '個別会計', romaji: 'kobetsu kaikei', meaning: '개별 계산 (각자 결제)', emoji: '💳',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 4,
      kanjiNote: '個(낱 개) + 別(나눌 별) + 会(모일 회) + 計(셈 계)',
      collocations: [{ jp: 'こべつかいけい かのう', meaning: '개별 계산 가능' }, { jp: 'べつべつに はらう', meaning: '따로 내다' }],
      examples: [
        { jp: 'もうしわけありません、ランチタイムは こべつかいけいを おことわりして います。', romaji: 'moushiwake arimasen, ranchitaimu wa kobetsu kaikei o okotowari shite imasu.', meaning: '죄송합니다, 점심시간에는 개별 계산을 사양하고 있습니다.' },
        { jp: 'こべつかいけいが できるので じぶんの ぶんだけ カードで はらいました。', romaji: 'kobetsu kaikei ga dekiru node jibun no bun dake kaado de haraimashita.', meaning: '개별 계산이 가능해서 제 몫만 카드로 결제했습니다.' },
        { jp: 'レジの まえで こべつかいけいか まとめてか きかれます。', romaji: 'reji no mae de kobetsu kaikei ka matomete ka kikaremasu.', meaning: '계산대 앞에서 따로 계산할지 한꺼번에 할지 물어봅니다.' }
      ]
    },
    {
      id: 'n_469', category: 'noun', jp: 'まんいん', kanji: '満員', romaji: 'manin', meaning: '만원 (정원이 꽉 참)', emoji: '🚃',
      situation: ['지하철에서', '식당·카페', '공항'], level: 4,
      kanjiNote: '満(찰 만) + 員(인원 원)',
      collocations: [{ jp: 'まんいんで のれない', meaning: '만원이라 탈 수 없다' }, { jp: 'まんいんおんれい', meaning: '만원 사례(매진 감사)' }],
      examples: [
        { jp: 'バスが まんいんだったので つぎの バスを まちます。', romaji: 'basu ga manin datta node tsugi no basu o machimasu.', meaning: '버스가 만원이었기 때문에 다음 버스를 기다립니다.' },
        { jp: 'コンサートは まんいんで チケットが うりきれでした。', romaji: 'konsaato wa manin de chiketto ga urikire deshita.', meaning: '콘서트는 만석이라 티켓이 매진이었습니다.' },
        { jp: 'あさの ラッシュじは どの しゃりょうも まんいんです。', romaji: 'asa no rasshuji wa dono sharyou mo manin desu.', meaning: '아침 출근 시간에는 어느 칸이든 만원입니다.' }
      ]
    },
    {
      id: 'n_470', category: 'noun', jp: 'じゅんかい / ろせん', kanji: '路線', romaji: 'rosen', meaning: '노선 (전철·버스 경로)', emoji: '🛤️',
      situation: ['지하철에서'], level: 4,
      kanjiNote: '路(길 로) + 線(줄 선)',
      collocations: [{ jp: 'べつの ろせん', meaning: '다른 노선' }, { jp: 'ちかてつの ろせん', meaning: '지하철 노선' }],
      examples: [
        { jp: 'とうきょうには じゅうさんもの ちかてつの ろせんが あります。', romaji: 'toukyou ni wa juusan mo no chikatetsu no rosen ga arimasu.', meaning: '도쿄에는 13개나 되는 지하철 노선이 있습니다.' },
        { jp: 'ろせんごとに テーマカラーが きまって いて わかりやすいです。', romaji: 'rosen goto ni teema karaa ga kimatte ite wakariyasui desu.', meaning: '노선마다 테마 색상이 정해져 있어서 알기 쉽습니다.' },
        { jp: 'この ろせんは くうこうまで ちょくつうして います。', romaji: 'kono rosen wa kuukou made chokutsuu shite imasu.', meaning: '이 노선은 공항까지 직통으로 연결됩니다.' }
      ]
    },
    {
      id: 'n_471', category: 'noun', jp: 'いきさき', kanji: '行き先', romaji: 'ikisaki', meaning: '행선지 / 목적지', emoji: '🧭',
      situation: ['지하철에서', '공항'], level: 4,
      kanjiNote: '行(갈 행) + 先(먼저/목적지 선)',
      collocations: [{ jp: 'でんしゃの いきさき', meaning: '전철 행선지' }, { jp: 'いきさきひょうじ', meaning: '행선지 표시판' }],
      examples: [
        { jp: 'でんしゃに のる まえに いきさきを よく たしかめます。', romaji: 'densha ni noru mae ni ikisaki o yoku tashikamemasu.', meaning: '전철을 타기 전에 행선지를 잘 확인합니다.' },
        { jp: 'おなじ ホームでも でんしゃに よって いきさきが ちがいます。', romaji: 'onaji hoomu demo densha ni yotte ikisaki ga chigaimasu.', meaning: '같은 승강장이라도 열차에 따라 행선지가 다릅니다.' },
        { jp: 'タクシーの うんてんしゅに いきさきを つたえます。', romaji: 'takushii no untenshu ni ikisaki o tsutaemasu.', meaning: '택시 기사님께 목적지를 말씀드립니다.' }
      ]
    },
    {
      id: 'n_472', category: 'noun', jp: 'もくてきち', kanji: '目的地', romaji: 'mokutekichi', meaning: '목적지', emoji: '📍',
      situation: ['지하철에서', '공항', '일상대화'], level: 4,
      kanjiNote: '目(눈 목) + 的(과녁 적) + 地(땅 지)',
      collocations: [{ jp: 'もくてきちに とうちゃくする', meaning: '목적지에 도착하다' }, { jp: 'もくてきちまでの じかん', meaning: '목적지까지 걸리는 시간' }],
      examples: [
        { jp: 'ちずアプリに もくてきちを にゅうりょくします。', romaji: 'chizu apuri ni mokutekichi o nyuuryoku shimasu.', meaning: '지도 앱에 목적지를 입력합니다.' },
        { jp: 'あと じゅっぷんほどで もくてきちに つきます。', romaji: 'ato juppun hodo de mokutekichi ni tsukimasu.', meaning: '앞으로 10분 정도면 목적지에 도착합니다.' },
        { jp: 'もくてきちの もよりえきを しらべて おきます。', romaji: 'mokutekichi no moyorieki o shirabete okimasu.', meaning: '목적지의 가장 가까운 역을 미리 알아 둡니다.' }
      ]
    },
    {
      id: 'n_473', category: 'noun', jp: 'もよりえき', kanji: '最寄り駅', romaji: 'moyorieki', meaning: '가장 가까운 역 (인근 역)', emoji: '🚉',
      situation: ['지하철에서', '일상대화'], level: 4,
      kanjiNote: '最(가장 최) + 寄(모일 기) + 駅(역 역)',
      collocations: [{ jp: 'ホテルの もよりえき', meaning: '호텔에서 가장 가까운 역' }, { jp: 'もよりえきから とほごふん', meaning: '인근 역에서 도보 5분' }],
      examples: [
        { jp: 'ホテルの もよりえきは どこですか。', romaji: 'hoteru no moyorieki wa doko desu ka.', meaning: '호텔에서 가장 가까운 역은 어디인가요?' },
        { jp: 'もよりえきから あるいて さんぷんなので とても べんりです。', romaji: 'moyorieki kara aruite sanpun nanode totemo benri desu.', meaning: '가장 가까운 역에서 걸어서 3분이라 매우 편리합니다.' },
        { jp: 'おみせの ホームページで もよりえきを かくにんします。', romaji: 'omise no hoomupeeji de moyorieki o kakunin shimasu.', meaning: '가게 홈페이지에서 가장 가까운 역을 확인합니다.' }
      ]
    },
    {
      id: 'n_474', category: 'noun', jp: 'とうじょうあんない', kanji: '搭乗案内', romaji: 'toujou annai', meaning: '탑승 안내 (보딩 안내)', emoji: '📢',
      situation: ['공항'], level: 4,
      kanjiNote: '搭(탈 탑) + 乗(탈 승) + 案(책상 안) + 内(안 내)',
      collocations: [{ jp: 'ゆうせんとうじょうあんない', meaning: '우선 탑승 안내' }, { jp: 'とうじょうあんないが はじまる', meaning: '탑승 안내가 시작되다' }],
      examples: [
        { jp: 'まもなく とうじょうあんないを かいし いたします。', romaji: 'mamonaku toujou annai o kaishi itashimasu.', meaning: '잠시 후 탑승 안내를 시작하겠습니다.' },
        { jp: 'とうじょうあんないが はじまったら ゲートに ならびます。', romaji: 'toujou annai ga hajimattara geeto ni narabimasu.', meaning: '탑승 안내가 시작되면 게이트에 줄을 섭니다.' },
        { jp: 'ちいさい おこさまづれの おきゃくさまから とうじょうあんないします。', romaji: 'chiisai okosamazure no okyakusama kara toujou annai shimasu.', meaning: '어린 자녀를 동반한 고객님부터 탑승 안내해 드립니다.' }
      ]
    },
    {
      id: 'n_475', category: 'noun', jp: 'ていじ / ていじしゅっぱつ', kanji: '定時', romaji: 'teiji', meaning: '정시 (예정 시각)', emoji: '🕒',
      situation: ['공항', '지하철에서'], level: 4,
      kanjiNote: '定(정할 정) + 時(때 시)',
      collocations: [{ jp: 'ていじうんこう', meaning: '정시 운항·운행' }, { jp: 'ていじに つく', meaning: '정시에 도착하다' }],
      examples: [
        { jp: 'ほんじつの フライトは ていじしゅっぱつの よていです。', romaji: 'honjitsu no furaito wa teiji shuppatsu no yotei desu.', meaning: '오늘 항공편은 정시 출발 예정입니다.' },
        { jp: 'にほんの てつどうは ていじうんこうの せいかくさで ゆうめいです。', romaji: 'nihon no tetsudou wa teiji unkou no seikakusa de yuumei desu.', meaning: '일본 철도는 정시 운행의 정확성으로 유명합니다.' },
        { jp: 'ていじに とうちゃくして つぎの よていにも まにあいました。', romaji: 'teiji ni touchaku shite tsugi no yotei ni mo maniaimashita.', meaning: '정시에 도착해서 다음 일정에도 제때 맞췄습니다.' }
      ]
    },
    {
      id: 'n_476', category: 'noun', jp: 'めいさんひん', kanji: '名産品', romaji: 'meisanhin', meaning: '특산품 / 지역 명물', emoji: '🎁',
      situation: ['쇼핑·편의점', '공항'], level: 4,
      kanjiNote: '名(이름 명) + 産(낳을 산) + 品(물건 품)',
      collocations: [{ jp: 'じもとの めいさんひん', meaning: '지역 특산품' }, { jp: 'めいさんひんを かう', meaning: '특산품을 사다' }],
      examples: [
        { jp: 'りょこうさきの めいさんひんを おみやげに かいます。', romaji: 'ryokousaki no meisanhin o omiyage ni kaimasu.', meaning: '여행지의 지역 특산품을 기념품으로 삽니다.' },
        { jp: 'ほっかいどうの めいさんひんは チーズケーキや チョコレートです。', romaji: 'hokkaidou no meisanhin wa chiizukeeki ya chokoreeto desu.', meaning: '홋카이도 특산품은 치즈케이크와 초콜릿입니다.' },
        { jp: 'くうこうに かくちの めいさんひんが あつまって います。', romaji: 'kuukou ni kakuchi no meisanhin ga atsumatte imasu.', meaning: '공항에 각 지역의 특산품이 모여 있습니다.' }
      ]
    },
    {
      id: 'n_477', category: 'noun', jp: 'ひがわり', kanji: '日替わり', romaji: 'higawari', meaning: '매일 바뀜 (오늘의 메뉴)', emoji: '📅',
      situation: ['식당·카페', '이자카야'], level: 4,
      kanjiNote: '日(날 일) + 替(바꿀 체)',
      collocations: [{ jp: 'ひがわりランチ', meaning: '오늘의 런치(매일 메뉴 변경)' }, { jp: 'ひがわりていしょく', meaning: '오늘의 정식' }],
      examples: [
        { jp: 'きょうの ひがわりランチは ハンバーグていしょくです。', romaji: 'kyou no higawari ranchi wa hanbaagu teishoku desu.', meaning: '오늘의 런치 메뉴는 함박스테이크 정식입니다.' },
        { jp: 'ひがわりメニューは やすくて まいにち あきません。', romaji: 'higawari menyuu wa yasukute mainichi akimasen.', meaning: '매일 바뀌는 메뉴는 저렴하고 매일 먹어도 질리지 않습니다.' },
        { jp: 'ひがわりスープは セルフサービスです。', romaji: 'higawari suupu wa serufu saabisu desu.', meaning: '오늘의 수프는 셀프서비스입니다.' }
      ]
    },
    {
      id: 'n_478', category: 'noun', jp: 'しんぴん', kanji: '新品', romaji: 'shinpin', meaning: '새것 / 신품', emoji: '✨',
      situation: ['쇼핑·편의점'], level: 4,
      kanjiNote: '新(새 신) + 品(물건 품)',
      collocations: [{ jp: 'しんぴんと こうかんする', meaning: '새 상품으로 교환하다' }, { jp: 'しんぴんどうよう', meaning: '새것과 다름없음' }],
      examples: [
        { jp: 'てんじひんではなく しんぴんを だして いただけますか。', romaji: 'tenjihin de wa naku shinpin o dashite itadakemasu ka.', meaning: '진열 상품이 아니라 새 상품으로 꺼내 주실 수 있나요?' },
        { jp: 'さいこの いっこだったので しんぴんの ざいこは ありませんでした。', romaji: 'saigo no ikko datta node shinpin no zaiko wa arimasen deshita.', meaning: '마지막 하나라서 새 상품 재고는 없었습니다.' },
        { jp: 'しんぴんの くつを はいて でかけます。', romaji: 'shinpin no kutsu o haite dekakemasu.', meaning: '새 신발을 신고 외출합니다.' }
      ]
    },
    {
      id: 'n_479', category: 'noun', jp: 'てんじひん', kanji: '展示品', romaji: 'tenjihin', meaning: '전시품 / 진열 샘플 상품', emoji: '🖼️',
      situation: ['쇼핑·편의점'], level: 4,
      kanjiNote: '展(펼 전) + 示(보일 시) + 品(물건 품)',
      collocations: [{ jp: 'てんじひんかぎり', meaning: '진열 상품 한정' }, { jp: 'てんじひんに ふれない', meaning: '전시품을 만지지 않다' }],
      examples: [
        { jp: 'こちらは てんじひんですので おてに ふれないで ください。', romaji: 'kochira wa tenjihin desu node ote ni furenaide kudasai.', meaning: '이쪽은 전시품이므로 손대지 말아 주세요.' },
        { jp: 'てんじひんかぎりで にじゅっぱーせんと オフに なって います。', romaji: 'tenjihin kagiri de nijuppaasento ofu ni natte imasu.', meaning: '진열 상품 한정으로 20% 할인되어 있습니다.' },
        { jp: 'てんじひんを みて サイズかんを たしかめました。', romaji: 'tenjihin o mite saizukan o tashikamemashita.', meaning: '진열 상품을 보고 사이즈감을 확인했습니다.' }
      ]
    },
    {
      id: 'n_480', category: 'noun', jp: 'あんしょうばんごう', kanji: '暗証番号', romaji: 'anshou bangou', meaning: '비밀번호 (PIN 번호)', emoji: '🔢',
      situation: ['쇼핑·편의점', '공항'], level: 4,
      kanjiNote: '暗(어두울 암) + 証(증거 증) + 番(차례 번) + 号(번호 호)',
      collocations: [{ jp: 'あんしょうばんごうを にゅうりょくする', meaning: '비밀번호를 입력하다' }, { jp: 'よんけたの あんしょうばんごう', meaning: '4자리 비밀번호' }],
      examples: [
        { jp: 'クレジットカードの あんしょうばんごうを にゅうりょくして ください。', romaji: 'kurejitto kaado no anshou bangou o nyuuryoku shite kudasai.', meaning: '신용카드 비밀번호를 입력해 주세요.' },
        { jp: 'コインロッカーの あんしょうばんごうを スマホで しゃしんに とります。', romaji: 'koin rokkaa no anshou bangou o sumaho de shashin ni torimasu.', meaning: '코인 로커 비밀번호를 스마트폰으로 찍어 둡니다.' },
        { jp: 'あんしょうばんごうを わすれないように ちゅういします。', romaji: 'anshou bangou o wasurenai you ni chuui shimasu.', meaning: '비밀번호를 잊어버리지 않도록 주의합니다.' }
      ]
    },

    // ==================== 5레벨 (481 ~ 500) ====================
    {
      id: 'n_481', category: 'noun', jp: 'きづかい', kanji: '気遣い', romaji: 'kizukai', meaning: '마음 씀씀이 / 세심한 배려', emoji: '🌸',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '気(기운 기) + 遣(보낼 견)',
      collocations: [{ jp: 'やさしい きづかい', meaning: '다정한 배려' }, { jp: 'きづかいに かんしゃする', meaning: '마음 써 준 것에 감사하다' }],
      examples: [
        { jp: 'こまやかな きづかいを して いただき ほんとうに ありがとうございます。', romaji: 'komayaka na kizukai o shite itadaki hontou ni arigatou gozaimasu.', meaning: '세심하게 신경 써 주셔서 정말 감사합니다.' },
        { jp: 'さりげない きづかいが できる ひとに あこがれます。', romaji: 'sarigenai kizukai ga dekiru hito ni akogaremasu.', meaning: '티 나지 않게 배려할 줄 아는 사람을 동경합니다.' },
        { jp: 'おたがいの きづかいが いい にんげんかんけいを つくります。', romaji: 'otagai no kizukai ga ii ningen kankei o tsukurimasu.', meaning: '서로의 마음 씀씀이가 좋은 인간관계를 만듭니다.' }
      ]
    },
    {
      id: 'n_482', category: 'noun', jp: 'しゃこうじれい', kanji: '社交辞令', romaji: 'shakou jirei', meaning: '인사치레 / 예의상 건네는 빈말', emoji: '🎭',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '社(모일 사) + 交(사귈 교) + 辞(말씀 사) + 令(명령 령)',
      collocations: [{ jp: 'しゃこうじれいを いう', meaning: '인사치레를 하다' }, { jp: 'しゃこうじれいと ほんね', meaning: '빈말과 진심' }],
      examples: [
        { jp: '「こんど ごはんに いきましょう」は しゃこうじれいの ことも あります。', romaji: 'kondo gohan ni ikimashou wa shakou jirei no koto mo arimasu.', meaning: '"다음에 밥 한 번 먹어요"는 인사치레인 경우도 있습니다.' },
        { jp: 'それは しゃこうじれいではなく ほんとうに いっしょに いきたいです。', romaji: 'sore wa shakou jirei de wa naku hontou ni issho ni ikitai desu.', meaning: '그것은 빈말이 아니라 정말로 함께 가고 싶습니다.' },
        { jp: 'にほんの しゃこうじれいの ひょうげんを おぼえて おくと べんりです。', romaji: 'nihon no shakou jirei no hyougen o oboete oku to benri desu.', meaning: '일본의 인사치레 표현을 알아 두면 편리합니다.' }
      ]
    },
    {
      id: 'n_483', category: 'noun', jp: 'くうきをよむ / ききじょうず', kanji: '聞き上手', romaji: 'kikijouzu', meaning: '남의 이야기를 잘 들어주는 사람', emoji: '👂',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '聞(들을 문) + 上(위 상) + 手(손 수)',
      collocations: [{ jp: 'ききじょうずな ひと', meaning: '경청을 잘하는 사람' }, { jp: 'はなしじょうずと ききじょうず', meaning: '말주변 좋은 사람과 잘 듣는 사람' }],
      examples: [
        { jp: 'かのじょは とても ききじょうずなので だれでも 安心して はなせます。', romaji: 'kanojo wa totemo kikijouzu nanode dare demo anshin shite hanasemasu.', meaning: '그녀는 이야기를 매우 잘 들어주기 때문에 누구나 안심하고 말할 수 있습니다.' },
        { jp: 'はなす ことも だいじですが、ききじょうずに なる ことも たいせつです。', romaji: 'hanasu koto mo daiji desu ga, kikijouzu ni naru koto mo taisetsu desu.', meaning: '말하는 것도 중요하지만 잘 듣는 사람이 되는 것도 중요합니다.' },
        { jp: 'あいづちを うつと ききじょうずに みえます。', romaji: 'aizuchi o utsu to kikijouzu ni miemasu.', meaning: '맞장구를 치면 이야기를 잘 듣는 사람처럼 보입니다.' }
      ]
    },
    {
      id: 'n_484', category: 'noun', jp: 'あいづち', kanji: '相槌', romaji: 'aizuchi', meaning: '맞장구 (대화 중 고개를 끄덕이거나 호응하는 말)', emoji: '🗣️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '相(서로 상) + 槌(망치 추) — 대장장이 둘이 번갈아 망치질하던 것에서 유래',
      collocations: [{ jp: 'あいづちを うつ', meaning: '맞장구를 치다' }, { jp: 'にほんごの あいづち', meaning: '일본어 맞장구 표현' }],
      examples: [
        { jp: 'にほんごの かいわでは あいづちを よく うつと はなしが はずみます。', romaji: 'nihongo no kaiwa de wa aizuchi o yoku utsu to hanashi ga hazumimasu.', meaning: '일본어 회화에서는 맞장구를 잘 치면 대화가 활기를 띱니다.' },
        { jp: '「そうなんですね」「なるほど」は よく つかう あいづちです。', romaji: 'sou nan desu ne, naruhodo wa yoku tsukau aizuchi desu.', meaning: '"그렇군요", "과연 그렇네요"는 자주 쓰는 맞장구입니다.' },
        { jp: 'あいての はなしを ききながら しぜんに あいづちを うちます。', romaji: 'aite no hanashi o kikinagara shizen ni aizuchi o uchimasu.', meaning: '상대방 이야기를 들으면서 자연스럽게 맞장구를 칩니다.' }
      ]
    },
    {
      id: 'n_485', category: 'noun', jp: 'かんばんメニュー', kanji: '看板メニュー', romaji: 'kanban menyuu', meaning: '간판 메뉴 (가게 대표 메뉴)', emoji: '🏆',
      situation: ['식당·카페', '이자카야'], level: 5,
      kanjiNote: '看(볼 간) + 板(널빤지 판) + メニュー(메뉴)',
      collocations: [{ jp: 'おみせの かんばんメニュー', meaning: '가게의 대표 메뉴' }, { jp: 'かんばんメニューを たのむ', meaning: '대표 메뉴를 시키다' }],
      examples: [
        { jp: 'この みせの かんばんメニューは とろとろの もつにこみです。', romaji: 'kono mise no kanban menyuu wa torotoro no motsunikomi desu.', meaning: '이 가게의 간판 메뉴는 야들야들한 곱창 조림입니다.' },
        { jp: 'はじめて きた おみせでは まず かんばんメニューを ちゅうもんします。', romaji: 'hajimete kita omise de wa mazu kanban menyuu o chuumon shimasu.', meaning: '처음 온 가게에서는 먼저 대표 메뉴를 주문합니다.' },
        { jp: 'そうぎょう とうじからの かんばんメニューが いまも にんきです。', romaji: 'sougyou touji kara no kanban menyuu ga ima mo ninki desu.', meaning: '창업 당시부터 이어온 간판 메뉴가 지금도 인기입니다.' }
      ]
    },
    {
      id: 'n_486', category: 'noun', jp: 'しにせ', kanji: '老舗', romaji: 'shinise', meaning: '노포 (오랜 전통을 지닌 가게)', emoji: '🏮',
      situation: ['식당·카페', '쇼핑·편의점', '일상대화'], level: 5,
      kanjiNote: '老(늙을 로) + 舗(가게 포) — 숙자훈으로 しにせ라고 읽음',
      collocations: [{ jp: 'しにせの わがしや', meaning: '전통 화과자 노포' }, { jp: 'ひゃくねん つづく しにせ', meaning: '100년 이어온 노포' }],
      examples: [
        { jp: 'きょうとには えどじだいから つづく しにせの おみせが おおいです。', romaji: 'kyouto ni wa edo jidai kara tsuzuku shinise no omise ga ooi desu.', meaning: '교토에는 에도 시대부터 이어져 온 노포 가게가 많습니다.' },
        { jp: 'しにせの うなぎやで ぜいたくな ランチを たべました。', romaji: 'shinise no unagiya de zeitakuna ranchi o tabemashita.', meaning: '오랜 전통의 장어집에서 호화로운 점심을 먹었습니다.' },
        { jp: 'しにせならではの でんとうの あじを まもって います。', romaji: 'shinise nara de wa no dentou no aji o mamotte imasu.', meaning: '노포만의 전통 맛을 지켜 나가고 있습니다.' }
      ]
    },
    {
      id: 'n_487', category: 'noun', jp: 'たちのみ', kanji: '立ち飲み', romaji: 'tachinomi', meaning: '선술집 (서서 마시는 이자카야)', emoji: '🍻',
      situation: ['이자카야'], level: 5,
      kanjiNote: '立(설 립) + 飲(마실 음)',
      collocations: [{ jp: 'たちのみいざかや', meaning: '서서 마시는 이자카야' }, { jp: 'かえりに たちのみする', meaning: '퇴근길에 가볍게 서서 한잔하다' }],
      examples: [
        { jp: 'えきの ガードしたに やすくて おいしい たちのみやが あります。', romaji: 'eki no gaadoshita ni yasukute oishii tachinomiya ga arimasu.', meaning: '역 철교 아래에 싸고 맛있는 스탠딩 선술집이 있습니다.' },
        { jp: 'たちのみは ひとりでも きがるに はいれる ふんいきです。', romaji: 'tachinomi wa hitori de mo kigaru ni haireru funiki desu.', meaning: '타치노미는 혼자서도 부담 없이 들어갈 수 있는 분위기입니다.' },
        { jp: 'しゅうでんまでの さんじゅっぷんだけ たちのみで いっぱい のみました。', romaji: 'shuuden made no sanjuppun dake tachinomi de ippai nomimashita.', meaning: '막차까지 30분만 스탠딩 술집에서 한 잔 마셨습니다.' }
      ]
    },
    {
      id: 'n_488', category: 'noun', jp: 'お通し / ちゃーじ / おとおしカット', kanji: '席のみ予約', romaji: 'seki nomi yoyaku', meaning: '좌석만 예약 (코스가 아닌 자리 예약)', emoji: '🪑',
      situation: ['이자카야', '식당·카페'], level: 5,
      kanjiNote: '席(자리 석) + のみ + 予(미리 예) + 約(맺을 약)',
      collocations: [{ jp: 'せきのみよやくを する', meaning: '좌석만 예약하다' }, { jp: 'とうじつ せきのみよやく', meaning: '당일 좌석만 예약' }],
      examples: [
        { jp: 'りょうりは とうじつ えらびたいので せきのみよやくに しました。', romaji: 'ryouri wa toujitsu erabitai node seki nomi yoyaku ni shimashita.', meaning: '요리는 당일에 고르고 싶어서 좌석만 예약으로 했습니다.' },
        { jp: 'サイトから かんたんに せきのみよやくが できます。', romaji: 'saito kara kantan ni seki nomi yoyaku ga dekimasu.', meaning: '사이트에서 간단히 좌석만 예약할 수 있습니다.' },
        { jp: 'きんようびは せきのみよやくでも はやめに とる ほうが いいです。', romaji: 'kinyoubi wa seki nomi yoyaku demo hayame ni toru hou ga ii desu.', meaning: '금요일은 좌석만 예약이라도 일찍 잡는 편이 좋습니다.' }
      ]
    },
    {
      id: 'n_489', category: 'noun', jp: 'さきばらい', kanji: '先払い', romaji: 'sakibarai', meaning: '선불 (먼저 결제함)', emoji: '💵',
      situation: ['식당·카페', '쇼핑·편의점'], level: 5,
      kanjiNote: '先(먼저 선) + 払(지불할 불)',
      collocations: [{ jp: 'さきばらいせい', meaning: '선불제' }, { jp: 'レジで さきばらいする', meaning: '카운터에서 선불 결제하다' }],
      examples: [
        { jp: 'この カフェは さきばらいですので まず レジで ごちゅうもん ください。', romaji: 'kono kafe wa sakibarai desu node mazu reji de gochuumon kudasai.', meaning: '이 카페는 선불이므로 먼저 계산대에서 주문해 주세요.' },
        { jp: 'あとばらいではなく さきばらいの システムです。', romaji: 'atobarai de wa naku sakibarai no shisutemu desu.', meaning: '후불이 아니라 선불 시스템입니다.' },
        { jp: 'さきばらいを すませてから せきを とります。', romaji: 'sakibarai o sumasete kara seki o torimasu.', meaning: '선불 결제를 마친 뒤에 자리를 잡습니다.' }
      ]
    },
    {
      id: 'n_490', category: 'noun', jp: 'しゅうてん / さいしゅうびん', kanji: '最終便', romaji: 'saishuubin', meaning: '막편 / 마지막 항공편·버스', emoji: '🌙',
      situation: ['공항', '지하철에서'], level: 5,
      kanjiNote: '最(가장 최) + 終(마칠 종) + 便(편 빈)',
      collocations: [{ jp: 'くうこうバスの さいしゅうびん', meaning: '공항버스 막차' }, { jp: 'さいしゅうびんに まにあう', meaning: '마지막 편에 제때 타다' }],
      examples: [
        { jp: 'リムジンバスの さいしゅうびんは にじゅうさんじ じゅっぷんです。', romaji: 'rimujin basu no saishuubin wa nijuusanji juppun desu.', meaning: '리무진 버스 막차는 23시 10분입니다.' },
        { jp: 'ひこうきが おくれて さいしゅうびんの でんしゃに まにあいませんでした。', romaji: 'hikouki ga okurete saishuubin no densha ni maniaimasen deshita.', meaning: '비행기가 연착되어 막차 전철을 놓쳤습니다.' },
        { jp: 'さいしゅうびんの じかんを かならず かくにんして おきます。', romaji: 'saishuubin no jikan o kanarazu kakunin shite okimasu.', meaning: '마지막 편 시간을 반드시 확인해 둡니다.' }
      ]
    },
    {
      id: 'n_491', category: 'noun', jp: 'ふりかえゆそう', kanji: '振替輸送', romaji: 'furikae yusou', meaning: '대체 수송 (운행 중단 시 타 노선 무료 이용 제도)', emoji: '🔄',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '振(떨칠/바꿀 진) + 替(바꿀 체) + 輸(보낼 수) + 送(보낼 송)',
      collocations: [{ jp: 'ふりかえゆそうを りようする', meaning: '대체 수송을 이용하다' }, { jp: 'ふりかえじょうしゃひょう', meaning: '대체 승차권' }],
      examples: [
        { jp: 'でんしゃが とまったので ふりかえゆそうで ほかの せんに のりました。', romaji: 'densha ga tomatta node furikae yusou de hoka no sen ni norimashita.', meaning: '전철이 멈춰서 대체 수송으로 다른 노선을 탔습니다.' },
        { jp: 'ふりかえゆそうの ときは ついかうんちんは かかりません。', romaji: 'furikae yusou no toki wa tsuika unchin wa kakarimasen.', meaning: '대체 수송일 때는 추가 운임이 들지 않습니다.' },
        { jp: 'かいさつで ふりかえゆそうの じょうしゃひょうを もらいます。', romaji: 'kaisatsu de furikae yusou no joushahyou o moraimasu.', meaning: '개찰구에서 대체 수송 승차표를 받습니다.' }
      ]
    },
    {
      id: 'n_492', category: 'noun', jp: 'かいそく', kanji: '快速', romaji: 'kaisoku', meaning: '쾌속 열차', emoji: '🚆',
      situation: ['지하철에서'], level: 5,
      kanjiNote: '快(쾌할 쾌) + 速(빠를 속) — 급행과 완행 사이의 빠른 열차',
      collocations: [{ jp: 'かいそくでんしゃ', meaning: '쾌속 전철' }, { jp: 'とくべつかいそく', meaning: '특별 쾌속' }],
      examples: [
        { jp: 'かいそくに のると とっきゅうけん なしで はやく いけます。', romaji: 'kaisoku ni noru to tokkyuuken nashi de hayaku ikemasu.', meaning: '쾌속 열차를 타면 특급권 없이도 빨리 갈 수 있습니다.' },
        { jp: 'つぎに くるのは かいそくですので おのりまちがいの ないよう ごちゅうい ください。', romaji: 'tsugi ni kuru no wa kaisoku desu node onorimachigai no nai you gochuui kudasai.', meaning: '다음에 오는 열차는 쾌속이므로 잘못 타지 않도록 주의해 주세요.' },
        { jp: 'かいそくと かくえきていしゃで とまる えきが ちがいます。', romaji: 'kaisoku to kakueki teisha de tomaru eki ga chigaimasu.', meaning: '쾌속과 각역정차는 정차하는 역이 다릅니다.' }
      ]
    },
    {
      id: 'n_493', category: 'noun', jp: 'だいや / だいやりだん / じこくのみだれ', kanji: 'ダイヤの乱れ', romaji: 'daiya no midare', meaning: '열차 운행 시간표 차질 (배차 지연)', emoji: '⚠️',
      situation: ['지하철에서'], level: 5,
      kanjiNote: 'ダイヤ(다이어그램/운행표) + の + 乱(어지러울 란)',
      collocations: [{ jp: 'ダイヤのみだれが でる', meaning: '운행 시간표에 차질이 생기다' }, { jp: 'ダイヤを かいふくする', meaning: '정상 배차를 회복하다' }],
      examples: [
        { jp: 'たいふうの えいきょうで ぜんせんで ダイヤのみだれが でて います。', romaji: 'taifuu no eikyou de zensen de daiya no midare ga dete imasu.', meaning: '태풍의 영향으로 전 노선에서 운행 시간표 차질이 빚어지고 있습니다.' },
        { jp: 'ダイヤのみだれに より とうちゃくじかんが かわる ことが あります。', romaji: 'daiya no midare ni yori touchaku jikan ga kawaru koto ga arimasu.', meaning: '운행 차질로 인해 도착 시각이 바뀔 수 있습니다.' },
        { jp: 'あさから ダイヤのみだれが つづいて いるので はやめに いえを でます。', romaji: 'asa kara daiya no midare ga tsuzuite iru node hayame ni ie o demasu.', meaning: '아침부터 열차 배차 지연이 계속되고 있어서 일찍 집을 나섭니다.' }
      ]
    },
    {
      id: 'n_494', category: 'noun', jp: 'ぜいむ / めんぜいひん', kanji: '免税品', romaji: 'menzeihin', meaning: '면세품', emoji: '🛍️',
      situation: ['공항', '쇼핑·편의점'], level: 5,
      kanjiNote: '免(면할 면) + 税(세금 세) + 品(물건 품)',
      collocations: [{ jp: 'めんぜいひんの ふくろ', meaning: '면세품 전용 밀봉 봉투' }, { jp: 'めんぜいひんを こうにゅうする', meaning: '면세품을 구매하다' }],
      examples: [
        { jp: 'めんぜいひんは にほんに いる あいだは かいふう できません。', romaji: 'menzeihin wa nihon ni iru aida wa kaifuu dekimasen.', meaning: '면세품은 일본에 머무르는 동안에는 개봉할 수 없습니다.' },
        { jp: 'くうこうの ぜいかんで めんぜいひんの こうにゅうきろくを かくにんします。', romaji: 'kuukou no zeikan de menzeihin no kounyuu kiroku o kakunin shimasu.', meaning: '공항 세관에서 면세품 구매 기록을 확인합니다.' },
        { jp: 'えきたいの めんぜいひんは スーツケースに いれて あずけます。', romaji: 'ekitai no menzeihin wa suutsukeesu ni irete azukemasu.', meaning: '액체류 면세품은 캐리어에 넣어서 위탁 수하물로 부칩니다.' }
      ]
    },
    {
      id: 'n_495', category: 'noun', jp: 'けんえき', kanji: '検疫', romaji: 'keneki', meaning: '검역', emoji: '🩺',
      situation: ['공항'], level: 5,
      kanjiNote: '検(검사할 검) + 疫(전염병 역)',
      collocations: [{ jp: 'くうこうの けんえき', meaning: '공항 검역' }, { jp: 'けんえきカウンター', meaning: '검역 카운터' }],
      examples: [
        { jp: 'ひこうきを おりたら まず けんえきを とおります。', romaji: 'hikouki o oritara mazu keneki o toorimasu.', meaning: '비행기에서 내리면 먼저 검역을 통과합니다.' },
        { jp: 'にくせいひんや くだものは けんえきの たいしょうに なります。', romaji: 'nikuseihin ya kudamono wa keneki no taishou ni narimasu.', meaning: '육가공품이나 과일은 검역 대상이 됩니다.' },
        { jp: 'けんえきの じょうけんを しゅっぱつまえに しらべて おきます。', romaji: 'keneki no jouken o shuppatsu mae ni shirabete okimasu.', meaning: '검역 조건을 출발 전에 미리 알아 둡니다.' }
      ]
    },
    {
      id: 'n_496', category: 'noun', jp: 'きんしひん / もちこみきんし', kanji: '持ち込み禁止', romaji: 'mochikomi kinshi', meaning: '반입 금지', emoji: '🚭',
      situation: ['공항', '식당·카페', '이자카야'], level: 5,
      kanjiNote: '持(가질 지) + 込(들일 곰) + 禁(금할 금) + 止(그칠 지)',
      collocations: [{ jp: 'きないもちこみきんし', meaning: '기내 반입 금지' }, { jp: 'いんしょくぶつ もちこみきんし', meaning: '외부 음식물 반입 금지' }],
      examples: [
        { jp: 'はさみや カッターは きないもちこみきんしです。', romaji: 'hasami ya kattaa wa kinai mochikomi kinshi desu.', meaning: '가위나 커터칼은 기내 반입 금지입니다.' },
        { jp: 'この レストランは がいぶからの のみもの もちこみきんしです。', romaji: 'kono resutoran wa gaibu kara no nomimono mochikomi kinshi desu.', meaning: '이 레스토랑은 외부 음료 반입 금지입니다.' },
        { jp: 'もちこみきんしぶつが はいって いないか かばんを たしかめます。', romaji: 'mochikomi kinshibutsu ga haitte inai ka kaban o tashikamemasu.', meaning: '반입 금지 물품이 들어 있지 않은지 가방을 확인합니다.' }
      ]
    },
    {
      id: 'n_497', category: 'noun', jp: 'きゅうけい', kanji: '休憩', romaji: 'kyuukei', meaning: '휴식 / 잠깐 쉼', emoji: '☕',
      situation: ['일상대화', '식당·카페'], level: 5,
      kanjiNote: '休(쉴 휴) + 憩(쉴 게)',
      collocations: [{ jp: 'ちょっと きゅうけいする', meaning: '잠깐 휴식하다' }, { jp: 'きゅうけいじかん', meaning: '휴식 시간' }],
      examples: [
        { jp: 'たくさん あるいたので カフェで ちょっと きゅうけいしましょう。', romaji: 'takusan aruita node kafe de chotto kyuukei shimashou.', meaning: '많이 걸었으니까 카페에서 잠깐 휴식합시다.' },
        { jp: 'いっぷんほど きゅうけいしてから つぎの ばしょへ いきます。', romaji: 'juppun hodo kyuukei shite kara tsugi no basho e ikimasu.', meaning: '10분 정도 쉰 뒤에 다음 장소로 갑니다.' },
        { jp: 'しごとの あいまに コーヒーを のんで きゅうけいします。', romaji: 'shigoto no aima ni koohii o nonde kyuukei shimasu.', meaning: '일하는 틈틈이 커피를 마시며 휴식합니다.' }
      ]
    },
    {
      id: 'n_498', category: 'noun', jp: 'おもいで', kanji: '思い出', romaji: 'omoide', meaning: '추억', emoji: '📸',
      situation: ['새로운 만남·자기소개', '일상대화', '공항'], level: 5,
      kanjiNote: '思(생각할 사) + 出(날 출)',
      collocations: [{ jp: 'たのしい おもいで', meaning: '즐거운 추억' }, { jp: 'おもいでに のこる', meaning: '추억에 남다' }],
      examples: [
        { jp: 'こんかいの にほんりょこうは いっしょうの おもいでに なりました。', romaji: 'konkai no nihon ryokou wa isshou no omoide ni narimashita.', meaning: '이번 일본 여행은 평생의 추억이 되었습니다.' },
        { jp: 'ともだちと たくさんの おもいでを つくる ことが できました。', romaji: 'tomodachi to takusan no omoide o tsukuru koto ga dekimashita.', meaning: '친구와 많은 추억을 만들 수 있었습니다.' },
        { jp: 'しゃしんを みると たのしかった おもいでが よみがえります。', romaji: 'shashin o miru to tanoshikatta omoide ga yomigaerimasu.', meaning: '사진을 보면 즐거웠던 추억이 되살아납니다.' }
      ]
    },
    {
      id: 'n_499', category: 'noun', jp: 'きねん', kanji: '記念', romaji: 'kinen', meaning: '기념', emoji: '🎖️',
      situation: ['일상대화', '쇼핑·편의점', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '記(기록할 기) + 念(생각할 념)',
      collocations: [{ jp: 'きねんしゃしん', meaning: '기념사진' }, { jp: 'りょこうの きねん', meaning: '여행 기념' }],
      examples: [
        { jp: 'ふじさんの まえで みんなで きねんしゃしんを とりました。', romaji: 'fujisan no mae de minna de kinen shashin o torimashita.', meaning: '후지산 앞에서 다 함께 기념사진을 찍었습니다.' },
        { jp: 'にほんで べんきょうした きねんに まんねんひつを かいました。', romaji: 'nihon de benkyou shita kinen ni mannenhitsu o kaimashita.', meaning: '일본에서 공부한 기념으로 만년필을 샀습니다.' },
        { jp: 'きょうは わたしたちが であってから いちねんの きねんびです。', romaji: 'kyou wa watashitachi ga deatte kara ichinen no kinenbi desu.', meaning: '오늘은 우리가 만난 지 1년 되는 기념일입니다.' }
      ]
    },
    {
      id: 'n_500', category: 'noun', jp: 'だいかんげい / かんしゃ', kanji: '感謝', romaji: 'kansha', meaning: '감사', emoji: '🙏',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '感(느낄 감) + 謝(사례할 사)',
      collocations: [{ jp: 'こころから かんしゃする', meaning: '진심으로 감사하다' }, { jp: 'かんしゃの きもち', meaning: '감사의 마음' }],
      examples: [
        { jp: 'しんせつに おしえて くださった せんせいに かんしゃして います。', romaji: 'shinsetsu ni oshiete kudasatta sensei ni kansha shite imasu.', meaning: '친절하게 가르쳐 주신 선생님께 감사하고 있습니다.' },
        { jp: 'すてきな であいと けいけんに かんしゃの きもちで いっぱいです。', romaji: 'sutekina deai to keiken ni kansha no kimochi de ippai desu.', meaning: '멋진 만남과 경험에 감사의 마음으로 가득합니다.' },
        { jp: 'いつも おうえんして くれる かぞくに かんしゃします。', romaji: 'itsumo ouen shite kureru kazoku ni kansha shimasu.', meaning: '항상 응원해 주는 가족에게 감사합니다.' }
      ]
    }
  ];

  global.NOUN_DATA = (global.NOUN_DATA || []).concat(PART_5);
})(window);
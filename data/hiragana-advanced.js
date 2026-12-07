// [추가파일] 심화 50음도 데이터: 탁음(20자) · 반탁음(5자) · 요음(33자) — N5~N4 및 여행 필수 어휘 중심
(function (global) {
  const HIRAGANA_ADVANCED_DATA = [
    // ==================== 1. 탁음 (が·ざ·だ·ば행 20자) ====================
    {
      id: 'ha_ga', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'が', romaji: 'ga', meaning: '가',
      pronTip: 'か(카)에 탁점(゛)을 붙여 목을 울리며 "가"로 발음합니다.',
      mnemonic: 'か를 먼저 쓰고 오른쪽 위에 탁점(゛) 두 획을 추가합니다.',
      words: [
        { emoji: '🏫', jp: 'がっこう', romaji: 'gakkou', meaning: '학교' },
        { emoji: '🎓', jp: 'がくせい', romaji: 'gakusei', meaning: '학생' },
        { emoji: '🌏', jp: 'がいこく', romaji: 'gaikoku', meaning: '외국' },
        { emoji: '🧑‍🤝‍🧑', jp: 'がいこくじん', romaji: 'gaikokujin', meaning: '외국인' },
        { emoji: '💪', jp: 'がんばる', romaji: 'ganbaru', meaning: '힘내다 / 열심히 하다' },
        { emoji: '🖼️', jp: 'えいが', romaji: 'eiga', meaning: '영화' }
      ],
      examples: [
        { jp: 'がっこうへ いきます。', romaji: 'gakkou e ikimasu.', meaning: '학교에 갑니다.' },
        { jp: 'わたしは だいがくの がくせいです。', romaji: 'watashi wa daigaku no gakusei desu.', meaning: '저는 대학생입니다.' },
        { jp: 'がいこくへ りょこうに いきます。', romaji: 'gaikoku e ryokou ni ikimasu.', meaning: '외국으로 여행을 갑니다.' },
        { jp: 'がいこくじんの ともだちが います。', romaji: 'gaikokujin no tomodachi ga imasu.', meaning: '외국인 친구가 있습니다.' },
        { jp: 'にほんごの べんきょうを がんばります。', romaji: 'nihongo no benkyou o ganbarimasu.', meaning: '일본어 공부를 열심히 합니다.' },
        { jp: 'しゅうまつに えいがを みます。', romaji: 'shuumatsu ni eiga o mimasu.', meaning: '주말에 영화를 봅니다.' }
      ]
    },
    {
      id: 'ha_gi', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ぎ', romaji: 'gi', meaning: '기',
      pronTip: 'き(키)에 탁점(゛)을 붙여 "기"로 발음합니다.',
      mnemonic: 'き를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🏦', jp: 'ぎんこう', romaji: 'ginkou', meaning: '은행' },
        { emoji: '🔑', jp: 'かぎ', romaji: 'kagi', meaning: '열쇠' },
        { emoji: '🥛', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '우유' },
        { emoji: '🥩', jp: 'ぎゅうにく', romaji: 'gyuuniku', meaning: '소고기' },
        { emoji: '🥟', jp: 'ぎょうざ', romaji: 'gyouza', meaning: '교자 (군만두)' },
        { emoji: '➡️', jp: 'みぎ', romaji: 'migi', meaning: '오른쪽' }
      ],
      examples: [
        { jp: 'ぎんこうは どこに ありますか。', romaji: 'ginkou wa doko ni arimasu ka.', meaning: '은행은 어디에 있습니까?' },
        { jp: 'へやの かぎを わすれました。', romaji: 'heya no kagi o wasuremashita.', meaning: '방 열쇠를 잊어버렸습니다.' },
        { jp: 'あさ ぎゅうにゅうを のみます。', romaji: 'asa gyuunyuu o nomimasu.', meaning: '아침에 우유를 마십니다.' },
        { jp: 'ぎゅうにくの りょうりを たべます。', romaji: 'gyuuniku no ryouri o tabemasu.', meaning: '소고기 요리를 먹습니다.' },
        { jp: 'らーめんと ぎょうざを ちゅうもんします。', romaji: 'raamen to gyouza o chuumon shimasu.', meaning: '라면과 교자를 주문합니다.' },
        { jp: 'つぎの かどを みぎに まがります。', romaji: 'tsugi no kado o migi ni magarimasu.', meaning: '다음 모퉁이에서 오른쪽으로 돕니다.' }
      ]
    },
    {
      id: 'ha_gu', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ぐ', romaji: 'gu', meaning: '구',
      pronTip: 'く(쿠)에 탁점(゛)을 붙여 "구"로 발음합니다.',
      mnemonic: 'く를 한 획으로 쓴 뒤 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '⚡', jp: 'すぐ', romaji: 'sugu', meaning: '곧 / 바로' },
        { emoji: '🌡️', jp: 'ぐあい', romaji: 'guai', meaning: '몸 상태 / 컨디션' },
        { emoji: '💊', jp: 'くすり', romaji: 'kusuri', meaning: '약 (연관: のみぐすり 먹는 약)' },
        { emoji: '👥', jp: 'ぐるーぷ', romaji: 'guruupu', meaning: '그룹 / 단체' },
        { emoji: '💤', jp: 'ぐっすり', romaji: 'gussuri', meaning: '푹 / 깊이' },
        { emoji: '🏊', jp: 'およぐ', romaji: 'oyogu', meaning: '수영하다' }
      ],
      examples: [
        { jp: 'えきは すぐ そこです。', romaji: 'eki wa sugu soko desu.', meaning: '역은 바로 저기입니다.' },
        { jp: 'きょうは ぐあいが わるいです。', romaji: 'kyou wa guai ga warui desu.', meaning: '오늘은 몸 상태가 안 좋습니다.' },
        { jp: 'しょくごに のみぐすりを のみます。', romaji: 'shokugo ni nomigusuri o nomimasu.', meaning: '식후에 먹는 약을 복용합니다.' },
        { jp: 'ぐるーぷで りょこうに いきます。', romaji: 'guruupu de ryokou ni ikimasu.', meaning: '단체로 여행을 갑니다.' },
        { jp: 'ほてるで ぐっすり ねむりました。', romaji: 'hoteru de gussuri nemurimashita.', meaning: '호텔에서 푹 잤습니다.' },
        { jp: 'なつに うみで およぎます。', romaji: 'natsu ni umi de oyogimasu.', meaning: '여름에 바다에서 수영합니다.' }
      ]
    },
    {
      id: 'ha_ge', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'げ', romaji: 'ge', meaning: '게',
      pronTip: 'け(케)에 탁점(゛)을 붙여 "게"로 발음합니다.',
      mnemonic: 'け를 쓴 뒤 오른쪽 상단에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '😊', jp: 'げんき', romaji: 'genki', meaning: '건강 / 기운' },
        { emoji: '💵', jp: 'げんきん', romaji: 'genkin', meaning: '현금' },
        { emoji: '🚪', jp: 'げんかん', romaji: 'genkan', meaning: '현관' },
        { emoji: '📅', jp: 'げつようび', romaji: 'getsuyoubi', meaning: '월요일' },
        { emoji: '🎁', jp: 'おみやげ', romaji: 'omiyage', meaning: '기념품 / 선물' },
        { emoji: '🎮', jp: 'げーむ', romaji: 'geemu', meaning: '게임' }
      ],
      examples: [
        { jp: 'おげんきですか。はい、げんきです。', romaji: 'ogenki desu ka. hai, genki desu.', meaning: '잘 지내세요? 네, 잘 지냅니다.' },
        { jp: 'げんきんで はらっても いいですか。', romaji: 'genkin de haratte mo ii desu ka.', meaning: '현금으로 계산해도 될까요?' },
        { jp: 'げんかんで くつを ぬぎます。', romaji: 'genkan de kutsu o nugimasu.', meaning: '현관에서 신발을 벗습니다.' },
        { jp: 'げつようびに にほんへ かえります。', romaji: 'getsuyoubi ni nihon e kaerimasu.', meaning: '월요일에 일본으로 돌아갑니다.' },
        { jp: 'くうこうで おみやげを かいます。', romaji: 'kuukou de omiyage o kaimasu.', meaning: '공항에서 기념품을 삽니다.' },
        { jp: 'ともだちと げーむを します。', romaji: 'tomodachi to geemu o shimasu.', meaning: '친구와 게임을 합니다.' }
      ]
    },
    {
      id: 'ha_go', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ご', romaji: 'go', meaning: '고',
      pronTip: 'こ(코)에 탁점(゛)을 붙여 "고"로 발음합니다.',
      mnemonic: 'こ의 두 획 뒤에 오른쪽 위 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '🍚', jp: 'ごはん', romaji: 'gohan', meaning: '밥 / 식사' },
        { emoji: '🗣️', jp: 'にほんご', romaji: 'nihongo', meaning: '일본어' },
        { emoji: '☀️', jp: 'ごぜん', romaji: 'gozen', meaning: '오전' },
        { emoji: '🌤️', jp: 'ごご', romaji: 'gogo', meaning: '오후' },
        { emoji: '🗑️', jp: 'ごみばこ', romaji: 'gomibako', meaning: '쓰레기통' },
        { emoji: '🙇', jp: 'ごめんなさい', romaji: 'gomennasai', meaning: '미안합니다 / 죄송합니다' }
      ],
      examples: [
        { jp: 'あさごはんを たべましたか。', romaji: 'asagohan o tabemashita ka.', meaning: '아침밥을 먹었습니까?' },
        { jp: 'にほんごが すこし わかります。', romaji: 'nihongo ga sukoshi wakarimasu.', meaning: '일본어를 조금 압니다.' },
        { jp: 'ごぜん じゅうじに チェックアウトします。', romaji: 'gozen juuji ni chekkuauto shimasu.', meaning: '오전 10시에 체크아웃합니다.' },
        { jp: 'ごごから かんこうに いきます。', romaji: 'gogo kara kankou ni ikimasu.', meaning: '오후부터 관광하러 갑니다.' },
        { jp: 'ごみばこは どこに ありますか。', romaji: 'gomibako wa doko ni arimasu ka.', meaning: '쓰레기통은 어디에 있습니까?' },
        { jp: 'おくれて ごめんなさい。', romaji: 'okurete gomennasai.', meaning: '늦어서 미안합니다.' }
      ]
    },
    {
      id: 'ha_za', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ざ', romaji: 'za', meaning: '자',
      pronTip: 'さ(사)에 탁점(゛)을 붙여 영어 z처럼 울리는 "자"로 발음합니다.',
      mnemonic: 'さ를 쓰고 오른쪽 상단에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '💺', jp: 'ざせき', romaji: 'zaseki', meaning: '좌석' },
        { emoji: '📰', jp: 'ざっし', romaji: 'zasshi', meaning: '잡지' },
        { emoji: '😞', jp: 'ざんねん', romaji: 'zannen', meaning: '아쉬움 / 유감' },
        { emoji: '🏢', jp: 'ざんぎょう', romaji: 'zangyou', meaning: '야근 / 잔업' },
        { emoji: '🥗', jp: 'ざいりょう', romaji: 'zairyou', meaning: '재료' },
        { emoji: '🙏', jp: 'ございます', romaji: 'gozaimasu', meaning: '있습니다 (정중 표현)' }
      ],
      examples: [
        { jp: 'しんかんせんの ざせきを よやくします。', romaji: 'shinkansen no zaseki o yoyaku shimasu.', meaning: '신칸센 좌석을 예약합니다.' },
        { jp: 'こんびにで ざっしを かいます。', romaji: 'konbini de zasshi o kaimasu.', meaning: '편의점에서 잡지를 삽니다.' },
        { jp: 'あめが ふって ざんねんです。', romaji: 'ame ga futte zannen desu.', meaning: '비가 내려서 아쉽습니다.' },
        { jp: 'きょうは ざんぎょうが あります。', romaji: 'kyou wa zangyou ga arimasu.', meaning: '오늘은 야근이 있습니다.' },
        { jp: 'すーぱーで りょうりの ざいりょうを かいます。', romaji: 'suupaa de ryouri no zairyou o kaimasu.', meaning: '슈퍼에서 요리 재료를 삽니다.' },
        { jp: 'どうも ありがとう ございます。', romaji: 'doumo arigatou gozaimasu.', meaning: '대단히 감사합니다.' }
      ]
    },
    {
      id: 'ha_ji', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'じ', romaji: 'ji', meaning: '지',
      pronTip: 'し(시)에 탁점(゛)을 붙여 "지"로 발음합니다.',
      mnemonic: 'し를 한 획으로 그린 뒤 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '⏰', jp: 'じかん', romaji: 'jikan', meaning: '시간' },
        { emoji: '📖', jp: 'じしょ', romaji: 'jisho', meaning: '사전' },
        { emoji: '🚲', jp: 'じてんしゃ', romaji: 'jitensha', meaning: '자전거' },
        { emoji: '⛩️', jp: 'じんじゃ', romaji: 'jinja', meaning: '신사' },
        { emoji: '👤', jp: 'じぶん', romaji: 'jibun', meaning: '자신 / 본인' },
        { emoji: '🕒', jp: 'さんじ', romaji: 'sanji', meaning: '3시' }
      ],
      examples: [
        { jp: 'つぎの でんしゃまで じかんが あります。', romaji: 'tsugi no densha made jikan ga arimasu.', meaning: '다음 전철까지 시간이 있습니다.' },
        { jp: 'すまほの じしょで しらべます。', romaji: 'sumaho no jisho de shirabemasu.', meaning: '스마트폰 사전으로 찾아봅니다.' },
        { jp: 'じてんしゃを かります。', romaji: 'jitensha o karimasu.', meaning: '자전거를 빌립니다.' },
        { jp: 'きょうとの ゆうめいな じんじゃへ いきます。', romaji: 'kyouto no yuumei na jinja e ikimasu.', meaning: '교토의 유명한 신사에 갑니다.' },
        { jp: 'じぶんの にもつを もちます。', romaji: 'jibun no nimotsu o mochimasu.', meaning: '본인의 짐을 듭니다.' },
        { jp: 'チェックインは さんじからです。', romaji: 'chekkuin wa sanji kara desu.', meaning: '체크인은 3시부터입니다.' }
      ]
    },
    {
      id: 'ha_zu', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ず', romaji: 'zu', meaning: '즈',
      pronTip: 'す(스)에 탁점(゛)을 붙여 "즈"로 발음합니다.',
      mnemonic: 'す를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '💧', jp: 'みず', romaji: 'mizu', meaning: '물' },
        { emoji: '🗺️', jp: 'ちず', romaji: 'chizu', meaning: '지도' },
        { emoji: '👖', jp: 'ずぼん', romaji: 'zubon', meaning: '바지' },
        { emoji: '⏳', jp: 'ずっと', romaji: 'zutto', meaning: '계속 / 쭉' },
        { emoji: '🤯', jp: 'むずかしい', romaji: 'muzukashii', meaning: '어렵다' },
        { emoji: '🤫', jp: 'しずか', romaji: 'shizuka', meaning: '조용함' }
      ],
      examples: [
        { jp: 'おみずを ください。', romaji: 'omizu o kudasai.', meaning: '물 주세요.' },
        { jp: 'ちずを みながら ほてるへ いきます。', romaji: 'chizu o minagara hoteru e ikimasu.', meaning: '지도를 보면서 호텔에 갑니다.' },
        { jp: 'あたらしい ずぼんを かいます。', romaji: 'atarashii zubon o kaimasu.', meaning: '새 바지를 삽니다.' },
        { jp: 'きのうから ずっと あめが ふっています。', romaji: 'kinou kara zutto ame ga futte imasu.', meaning: '어제부터 계속 비가 내리고 있습니다.' },
        { jp: 'かんじは すこし むずかしいです。', romaji: 'kanji wa sukoshi muzukashii desu.', meaning: '한자는 조금 어렵습니다.' },
        { jp: 'ここは とても しずかな まちです。', romaji: 'koko wa totemo shizuka na machi desu.', meaning: '여기는 매우 조용한 마을입니다.' }
      ]
    },
    {
      id: 'ha_ze', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ぜ', romaji: 'ze', meaning: '제',
      pronTip: 'せ(세)에 탁점(゛)을 붙여 "제"로 발음합니다.',
      mnemonic: 'せ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '💯', jp: 'ぜんぶ', romaji: 'zenbu', meaning: '전부 / 모두' },
        { emoji: '🙅', jp: 'ぜんぜん', romaji: 'zenzen', meaning: '전혀 (+부정)' },
        { emoji: '❗', jp: 'ぜひ', romaji: 'zehi', meaning: '꼭 / 반드시' },
        { emoji: '🌬️', jp: 'かぜ', romaji: 'kaze', meaning: '바람 / 감기' },
        { emoji: '💰', jp: 'ぜいきん', romaji: 'zeikin', meaning: '세금' },
        { emoji: '0️⃣', jp: 'ぜろ', romaji: 'zero', meaning: '영 / 0' }
      ],
      examples: [
        { jp: 'ぜんぶで いくらですか。', romaji: 'zenbu de ikura desu ka.', meaning: '전부 얼마입니까?' },
        { jp: 'からくなくて ぜんぜん だいじょうぶです。', romaji: 'karakunakute zenzen daijoubu desu.', meaning: '맵지 않아서 전혀 괜찮습니다.' },
        { jp: 'ぜひ とうきょうへ きて ください。', romaji: 'zehi toukyou e kite kudasai.', meaning: '꼭 도쿄에 오세요.' },
        { jp: 'きょうは かぜが つよいです。', romaji: 'kyou wa kaze ga tsuyoi desu.', meaning: '오늘은 바람이 강합니다.' },
        { jp: 'ぜいきんが ふくまれています。', romaji: 'zeikin ga fukumarete imasu.', meaning: '세금이 포함되어 있습니다.' },
        { jp: 'れいぞうこの なかは ぜろです。', romaji: 'reizouko no naka wa zero desu.', meaning: '냉장고 안은 비어 있습니다(0입니다).' }
      ]
    },
    {
      id: 'ha_zo', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ぞ', romaji: 'zo', meaning: '조',
      pronTip: 'そ(소)에 탁점(゛)을 붙여 "조"로 발음합니다.',
      mnemonic: 'そ를 쓴 뒤 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🙏', jp: 'どうぞ', romaji: 'douzo', meaning: '부디 / 어서 / 자 (권할 때)' },
        { emoji: '👨‍👩‍👧‍👦', jp: 'かぞく', romaji: 'kazoku', meaning: '가족' },
        { emoji: '🐘', jp: 'ぞう', romaji: 'zou', meaning: '코끼리' },
        { emoji: '🧊', jp: 'れいぞうこ', romaji: 'reizouko', meaning: '냉장고' }
      ],
      examples: [
        { jp: 'どうぞ こちらへ おすわりください。', romaji: 'douzo kochira e osuwari kudasai.', meaning: '어서 이쪽에 앉으세요.' },
        { jp: 'かぞくと おおさかを りょこうします。', romaji: 'kazoku to oosaka o ryokou shimasu.', meaning: '가족과 오사카를 여행합니다.' },
        { jp: 'どうぶつえんで ぞうを みました。', romaji: 'doubutsuen de zou o mimashita.', meaning: '동물원에서 코끼리를 보았습니다.' },
        { jp: 'れいぞうこに のみものが あります。', romaji: 'reizouko ni nomimono ga arimasu.', meaning: '냉장고에 음료수가 있습니다.' }
      ]
    },
    {
      id: 'ha_da', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'だ', romaji: 'da', meaning: '다',
      pronTip: 'た(타)에 탁점(゛)을 붙여 "다"로 발음합니다.',
      mnemonic: 'た를 쓴 뒤 오른쪽 위에 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '👌', jp: 'だいじょうぶ', romaji: 'daijoubu', meaning: '괜찮음' },
        { emoji: '💖', jp: 'だいすき', romaji: 'daisuki', meaning: '매우 좋아함' },
        { emoji: '❓', jp: 'だれ', romaji: 'dare', meaning: '누구' },
        { emoji: '🎓', jp: 'だいがく', romaji: 'daigaku', meaning: '대학교' },
        { emoji: '👬', jp: 'ともだち', romaji: 'tomodachi', meaning: '친구' },
        { emoji: '🍴', jp: 'いただきます', romaji: 'itadakimasu', meaning: '잘 먹겠습니다' }
      ],
      examples: [
        { jp: 'ふくろは だいじょうぶです。', romaji: 'fukuro wa daijoubu desu.', meaning: '봉투는 괜찮습니다(필요 없습니다).' },
        { jp: 'にほんの らーめんが だいすきです。', romaji: 'nihon no raamen ga daisuki desu.', meaning: '일본 라면을 매우 좋아합니다.' },
        { jp: 'あの ひと は だれですか。', romaji: 'ano hito wa dare desu ka.', meaning: '저 사람은 누구입니까?' },
        { jp: 'だいがくで にほんごを べんきょうします。', romaji: 'daigaku de nihongo o benkyou shimasu.', meaning: '대학교에서 일본어를 공부합니다.' },
        { jp: 'ともだちと しゃしんを とります。', romaji: 'tomodachi to shashin o torimasu.', meaning: '친구와 사진을 찍습니다.' },
        { jp: 'りょうりが きました。いただきます。', romaji: 'ryouri ga kimashita. itadakimasu.', meaning: '요리가 나왔습니다. 잘 먹겠습니다.' }
      ]
    },
    {
      id: 'ha_di', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'ぢ', romaji: 'ji (di)', meaning: '지',
      pronTip: 'ち에 탁점(゛)을 붙이며 현대 일본어에서는 じ와 같은 "지"로 발음합니다.',
      mnemonic: 'ち를 쓴 뒤 탁점(゛)을 붙이며, 연탁(はなぢ 등)에 주로 쓰입니다.',
      words: [
        { emoji: '🩸', jp: 'はなぢ', romaji: 'hanaji', meaning: '코피' },
        { emoji: '🔍', jp: 'みぢか', romaji: 'mijika', meaning: '가까움 / 신변' },
        { emoji: '👕', jp: 'ちぢむ', romaji: 'chijimu', meaning: '줄어들다 / 오그라들다' }
      ],
      examples: [
        { jp: 'あつくて はなぢが でました。', romaji: 'atsukute hanaji ga demashita.', meaning: '더워서 코피가 났습니다.' },
        { jp: 'みぢかな ものに きょうみが あります。', romaji: 'mijika na mono ni kyoumi ga arimasu.', meaning: '가까운 것들에 흥미가 있습니다.' },
        { jp: 'あらったら ふくが ちぢみました。', romaji: 'arattara fuku ga chijimimashita.', meaning: '빨았더니 옷이 줄어들었습니다.' }
      ]
    },
    {
      id: 'ha_du', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'づ', romaji: 'zu (du)', meaning: '즈',
      pronTip: 'つ에 탁점(゛)을 붙이며 ず와 같은 "즈"로 발음합니다.',
      mnemonic: 'つ를 쓴 뒤 탁점(゛)을 붙이며, つづく·きづく 등에 쓰입니다.',
      words: [
        { emoji: '➡️', jp: 'つづく', romaji: 'tsuzuku', meaning: '계속되다 / 이어지다' },
        { emoji: '💡', jp: 'きづく', romaji: 'kizuku', meaning: '알아차리다 / 깨닫다' },
        { emoji: '🧊', jp: 'かたづける', romaji: 'katazukeru', meaning: '정리하다 / 치우다' }
      ],
      examples: [
        { jp: 'あしたも いい てんきが つづきます。', romaji: 'ashita mo ii tenki ga tsuzukimasu.', meaning: '내일도 좋은 날씨가 계속됩니다.' },
        { jp: 'わすれものに すぐ きづきました。', romaji: 'wasuremono ni sugu kizukimashita.', meaning: '두고 온 물건을 금방 알아차렸습니다.' },
        { jp: 'ほてるの へやを かたづけます。', romaji: 'hoteru no heya o katazukemasu.', meaning: '호텔 방을 정리합니다.' }
      ]
    },
    {
      id: 'ha_de', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'で', romaji: 'de', meaning: '데',
      pronTip: 'て(테)에 탁점(゛)을 붙여 "데"로 발음합니다.',
      mnemonic: 'て를 한 획으로 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🚃', jp: 'でんしゃ', romaji: 'densha', meaning: '전철' },
        { emoji: '🚪', jp: 'でぐち', romaji: 'deguchi', meaning: '출구' },
        { emoji: '📞', jp: 'でんわ', romaji: 'denwa', meaning: '전화' },
        { emoji: '🚶', jp: 'でかける', romaji: 'dekakeru', meaning: '외출하다' },
        { emoji: '🍰', jp: 'でざーと', romaji: 'dezaato', meaning: '디저트' },
        { emoji: '✨', jp: 'できる', romaji: 'dekiru', meaning: '할 수 있다 / 생기다' }
      ],
      examples: [
        { jp: 'でんしゃで とうきょうえきまで いきます。', romaji: 'densha de toukyoueki made ikimasu.', meaning: '전철로 도쿄역까지 갑니다.' },
        { jp: 'きたぐちの でぐちは どちらですか。', romaji: 'kitaguchi no deguchi wa dochira desu ka.', meaning: '북쪽 출구는 어느 쪽입니까?' },
        { jp: 'ほてるに でんわを かけます。', romaji: 'hoteru ni denwa o kakemasu.', meaning: '호텔에 전화를 겁니다.' },
        { jp: 'あさ はやく ほてるを でかけます。', romaji: 'asa hayaku hoteru o dekakemasu.', meaning: '아침 일찍 호텔에서 외출합니다.' },
        { jp: 'しょくごに でざーとを たべます。', romaji: 'shokugo ni dezaato o tabemasu.', meaning: '식후에 디저트를 먹습니다.' },
        { jp: 'かーどで しはらいが できますか。', romaji: 'kaado de shiharai ga dekimasu ka.', meaning: '카드로 결제가 가능합니까?' }
      ]
    },
    {
      id: 'ha_do', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'ど', romaji: 'do', meaning: '도',
      pronTip: 'と(토)에 탁점(゛)을 붙여 "도"로 발음합니다.',
      mnemonic: 'と를 쓴 뒤 오른쪽 상단에 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '❓', jp: 'どこ', romaji: 'doko', meaning: '어디' },
        { emoji: '👈', jp: 'どちら', romaji: 'dochira', meaning: '어느 쪽' },
        { emoji: '🚪', jp: 'どあ', romaji: 'doa', meaning: '문' },
        { emoji: '📅', jp: 'どようび', romaji: 'doyoubi', meaning: '토요일' },
        { emoji: '🪟', jp: 'まど', romaji: 'mado', meaning: '창문' },
        { emoji: '🦁', jp: 'どうぶつえん', romaji: 'doubutsuen', meaning: '동물원' }
      ],
      examples: [
        { jp: 'といれは どこですか。', romaji: 'toire wa doko desu ka.', meaning: '화장실은 어디입니까?' },
        { jp: 'えきは どちらですか。', romaji: 'eki wa dochira desu ka.', meaning: '역은 어느 쪽입니까?' },
        { jp: 'どあが しまります。ちゅういして ください。', romaji: 'doa ga shimarimasu. chuui shite kudasai.', meaning: '문이 닫힙니다. 주의해 주세요.' },
        { jp: 'どようびに かんこうに いきます。', romaji: 'doyoubi ni kankou ni ikimasu.', meaning: '토요일에 관광하러 갑니다.' },
        { jp: 'まどがわの ざせきを おねがいします。', romaji: 'madogawa no zaseki o onegaishimasu.', meaning: '창가 쪽 좌석으로 부탁드립니다.' },
        { jp: 'うえの どうぶつえんへ いきます。', romaji: 'ueno doubutsuen e ikimasu.', meaning: '우에노 동물원에 갑니다.' }
      ]
    },
    {
      id: 'ha_ba', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ば', romaji: 'ba', meaning: '바',
      pronTip: 'は(하)에 탁점(゛)을 붙여 "바"로 발음합니다.',
      mnemonic: 'は를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🚌', jp: 'ばす', romaji: 'basu', meaning: '버스' },
        { emoji: '👜', jp: 'かばん', romaji: 'kaban', meaning: '가방' },
        { emoji: '📍', jp: 'ばしょ', romaji: 'basho', meaning: '장소' },
        { emoji: '🔢', jp: 'ばんごう', romaji: 'bangou', meaning: '번호' },
        { emoji: '🌃', jp: 'ばんごはん', romaji: 'bangohan', meaning: '저녁밥' },
        { emoji: '🌼', jp: 'そば', romaji: 'soba', meaning: '메밀국수 / 곁' }
      ],
      examples: [
        { jp: 'くうこうまで ばすに のります。', romaji: 'kuukou made basu ni norimasu.', meaning: '공항까지 버스를 탑니다.' },
        { jp: 'かばんを あずけても いいですか。', romaji: 'kaban o azukete mo ii desu ka.', meaning: '가방을 맡겨도 될까요?' },
        { jp: 'まちあわせの ばしょを きめます。', romaji: 'machiawase no basho o kimemasu.', meaning: '만날 장소를 정합니다.' },
        { jp: 'へやの ばんごうは ごひゃくいちばんです。', romaji: 'heya no bangou wa gohyakuichiban desu.', meaning: '방 번호는 501호입니다.' },
        { jp: 'ばんごはんに すしを たべます。', romaji: 'bangohan ni sushi o tabemasu.', meaning: '저녁밥으로 초밥을 먹습니다.' },
        { jp: '冷たい そばを ちゅうもんします。', romaji: 'tsumetai soba o chuumon shimasu.', meaning: '시원한 메밀국수를 주문합니다.' }
      ]
    },
    {
      id: 'ha_bi', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'び', romaji: 'bi', meaning: '비',
      pronTip: 'ひ(히)에 탁점(゛)을 붙여 "비"로 발음합니다.',
      mnemonic: 'ひ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🏥', jp: 'びょういん', romaji: 'byouin', meaning: '병원' },
        { emoji: '🎨', jp: 'びじゅつかん', romaji: 'bijutsukan', meaning: '미술관' },
        { emoji: '🍺', jp: 'びーる', romaji: 'biiru', meaning: '맥주' },
        { emoji: '🫙', jp: 'びん', romaji: 'bin', meaning: '병' },
        { emoji: '🎆', jp: 'はなび', romaji: 'hanabi', meaning: '불꽃놀이' },
        { emoji: '✈️', jp: 'たび', romaji: 'tabi', meaning: '여행' }
      ],
      examples: [
        { jp: 'びょういんは どこに ありますか。', romaji: 'byouin wa doko ni arimasu ka.', meaning: '병원은 어디에 있습니까?' },
        { jp: 'びじゅつかんで えを みます。', romaji: 'bijutsukan de e o mimasu.', meaning: '미술관에서 그림을 봅니다.' },
        { jp: 'なまびーるを ふたつ ください。', romaji: 'namabiiru o futatsu kudasai.', meaning: '생맥주 두 잔 주세요.' },
        { jp: 'びんの ふたを あけます。', romaji: 'bin no futa o akemasu.', meaning: '병뚜껑을 엽니다.' },
        { jp: 'なつに はなびたいかいを みます。', romaji: 'natsu ni hanabitaikai o mimasu.', meaning: '여름에 불꽃축제를 봅니다.' },
        { jp: 'たのしい たびに なりました。', romaji: 'tanoshii tabi ni narimashita.', meaning: '즐거운 여행이 되었습니다.' }
      ]
    },
    {
      id: 'ha_bu', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ぶ', romaji: 'bu', meaning: '부',
      pronTip: 'ふ(후)에 탁점(゛)을 붙여 "부"로 발음합니다.',
      mnemonic: 'ふ를 쓴 뒤 오른쪽 상단에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🐷', jp: 'ぶたにく', romaji: 'butaniku', meaning: '돼지고기' },
        { emoji: '🍇', jp: 'ぶどう', romaji: 'budou', meaning: '포도' },
        { emoji: '📰', jp: 'しんぶん', romaji: 'shinbun', meaning: '신문' },
        { emoji: '⚠️', jp: 'あぶない', romaji: 'abunai', meaning: '위험하다' },
        { emoji: '🍀', jp: 'ぶじ', romaji: 'buji', meaning: '무사함' },
        { emoji: '🥗', jp: 'ぶっふぇ', romaji: 'buffe', meaning: '뷔페' }
      ],
      examples: [
        { jp: 'ぶたにくの しょうがやきを たべます。', romaji: 'butaniku no shougayaki o tabemasu.', meaning: '돼지고기 생강구이를 먹습니다.' },
        { jp: 'あまい ぶどうを かいます。', romaji: 'amai budou o kaimasu.', meaning: '달콤한 포도를 삽니다.' },
        { jp: 'ろびーで しんぶんを よみます。', romaji: 'robii de shinbun o yomimasu.', meaning: '로비에서 신문을 읽습니다.' },
        { jp: 'あぶないですから さがって ください。', romaji: 'abunai desu kara sagatte kudasai.', meaning: '위험하니까 물러나 주세요.' },
        { jp: 'ぶじに くうこうに つきました。', romaji: 'buji ni kuukou ni tsukimashita.', meaning: '무사히 공항에 도착했습니다.' },
        { jp: 'ほてるの あさごはんは ぶっふぇです。', romaji: 'hoteru no asagohan wa buffe desu.', meaning: '호텔 아침 식사는 뷔페입니다.' }
      ]
    },
    {
      id: 'ha_be', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'べ', romaji: 'be', meaning: '베',
      pronTip: 'へ(헤)에 탁점(゛)을 붙여 "베"로 발음합니다.',
      mnemonic: 'へ를 한 획으로 그린 뒤 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🍱', jp: 'べんとう', romaji: 'bentou', meaning: '도시락 (에키벤 등)' },
        { emoji: '👍', jp: 'べんり', romaji: 'benri', meaning: '편리함' },
        { emoji: '🛏️', jp: 'べっど', romaji: 'beddo', meaning: '침대' },
        { emoji: '✏️', jp: 'べんきょう', romaji: 'benkyou', meaning: '공부' },
        { emoji: '🍽️', jp: 'たべもの', romaji: 'tabemono', meaning: '음식 / 먹을 것' },
        { emoji: '💵', jp: 'べつべつ', romaji: 'betsubetsu', meaning: '따로따로 / 각자' }
      ],
      examples: [
        { jp: 'えきで おべんとうを かいます。', romaji: 'eki de obentou o kaimasu.', meaning: '역에서 도시락을 삽니다.' },
        { jp: 'えきの ちかくの ほてるは べんりです。', romaji: 'eki no chikaku no hoteru wa benri desu.', meaning: '역 근처 호텔은 편리합니다.' },
        { jp: 'ついんべっどの へやを よやくしました。', romaji: 'tsuinbeddo no heya o yoyaku shimashita.', meaning: '트윈 침대 방을 예약했습니다.' },
        { jp: 'まいにち にほんごを べんきょうします。', romaji: 'mainichi nihongo o benkyou shimasu.', meaning: '매일 일본어를 공부합니다.' },
        { jp: 'にほんの たべものは おいしいです。', romaji: 'nihon no tabemono wa oishii desu.', meaning: '일본 음식은 맛있습니다.' },
        { jp: 'おかいけいは べつべつで おねがいします。', romaji: 'okaikei wa betsubetsu de onegaishimasu.', meaning: '계산은 따로따로 부탁드립니다.' }
      ]
    },
    {
      id: 'ha_bo', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ぼ', romaji: 'bo', meaning: '보',
      pronTip: 'ほ(호)에 탁점(゛)을 붙여 "보"로 발음합니다.',
      mnemonic: 'ほ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🧢', jp: 'ぼうし', romaji: 'boushi', meaning: '모자' },
        { emoji: '🖊️', jp: 'ぼーるぺん', romaji: 'boorupen', meaning: '볼펜' },
        { emoji: '🔘', jp: 'ぼたん', romaji: 'botan', meaning: '버튼 / 단추' },
        { emoji: '👦', jp: 'ぼく', romaji: 'boku', meaning: '나 (남성 1인칭)' }
      ],
      examples: [
        { jp: 'あついので ぼうしを かぶります。', romaji: 'atsui node boushi o kaburimasu.', meaning: '더워서 모자를 씁니다.' },
        { jp: 'ぼーるぺんを かして ください。', romaji: 'boorupen o kashite kudasai.', meaning: '볼펜을 빌려주세요.' },
        { jp: 'えれべーたーの ぼたんを おします。', romaji: 'erebeetaa no botan o oshimasu.', meaning: '엘리베이터 버튼을 누릅니다.' },
        { jp: 'ぼくは にほんが すきです。', romaji: 'boku wa nihon ga suki desu.', meaning: '나는 일본을 좋아합니다.' }
      ]
    },

    // ==================== 2. 반탁음 (ぱ행 5자) ====================
    {
      id: 'ha_pa', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぱ', romaji: 'pa', meaning: '파',
      pronTip: 'は(하)에 반탁점(゜)을 붙여 맑게 터지는 "파"로 발음합니다.',
      mnemonic: 'は를 쓰고 오른쪽 위에 작은 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🍞', jp: 'ぱん', romaji: 'pan', meaning: '빵' },
        { emoji: '🛂', jp: 'ぱすぽーと', romaji: 'pasupooto', meaning: '여권' },
        { emoji: '💻', jp: 'ぱそこん', romaji: 'pasokon', meaning: '컴퓨터 / 노트북' },
        { emoji: '🍝', jp: 'ぱすた', romaji: 'pasuta', meaning: '파스타' },
        { emoji: '🐼', jp: 'ぱんだ', romaji: 'panda', meaning: '판다' },
        { emoji: '🈵', jp: 'いっぱい', romaji: 'ippai', meaning: '가득 / 한 잔' }
      ],
      examples: [
        { jp: 'ぱんやで あさごはんを かいます。', romaji: 'panya de asagohan o kaimasu.', meaning: '빵집에서 아침밥을 삽니다.' },
        { jp: 'めんぜいてんで ぱすぽーとを みせます。', romaji: 'menzeiten de pasupooto o misemasu.', meaning: '면세점에서 여권을 보여줍니다.' },
        { jp: 'ぱそこんで ほてるを さがします。', romaji: 'pasokon de hoteru o sagashimasu.', meaning: '컴퓨터로 호텔을 찾습니다.' },
        { jp: 'ひるごはんに ぱすたを たべます。', romaji: 'hirugohan ni pasuta o tabemasu.', meaning: '점심으로 파스타를 먹습니다.' },
        { jp: 'どうぶつえんで ぱんだを みます。', romaji: 'doubutsuen de panda o mimasu.', meaning: '동물원에서 판다를 봅니다.' },
        { jp: 'おなかが いっぱいです。', romaji: 'onaka ga ippai desu.', meaning: '배가 부릅니다(가득 찼습니다).' }
      ]
    },
    {
      id: 'ha_pi', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぴ', romaji: 'pi', meaning: '피',
      pronTip: 'ひ(히)에 반탁점(゜)을 붙여 "피"로 발음합니다.',
      mnemonic: 'ひ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '✏️', jp: 'えんぴつ', romaji: 'enpitsu', meaning: '연필' },
        { emoji: '🍕', jp: 'ぴざ', romaji: 'piza', meaning: '피자' },
        { emoji: '🎹', jp: 'ぴあの', romaji: 'piano', meaning: '피아노' },
        { emoji: '📏', jp: 'ぴったり', romaji: 'pittari', meaning: '딱 맞음 / 정확히' },
        { emoji: '🌸', jp: 'ぴんく', romaji: 'pinku', meaning: '분홍색 / 핑크' }
      ],
      examples: [
        { jp: 'えんぴつで じを かきます。', romaji: 'enpitsu de ji o kakimasu.', meaning: '연필로 글자를 씁니다.' },
        { jp: 'みんなで ぴざを たべます。', romaji: 'minna de piza o tabemasu.', meaning: '다 함께 피자를 먹습니다.' },
        { jp: 'ぴあのを ひきます。', romaji: 'piano o hikimasu.', meaning: '피아노를 칩니다.' },
        { jp: 'この ふくは さいずが ぴったりです。', romaji: 'kono fuku wa saizu ga pittari desu.', meaning: '이 옷은 사이즈가 딱 맞습니다.' },
        { jp: 'ぴんくの さくらが きれいです。', romaji: 'pinku no sakura ga kirei desu.', meaning: '분홍색 벚꽃이 예쁩니다.' }
      ]
    },
    {
      id: 'ha_pu', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぷ', romaji: 'pu', meaning: '푸',
      pronTip: 'ふ(후)에 반탁점(゜)을 붙여 "푸"로 발음합니다.',
      mnemonic: 'ふ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🎫', jp: 'きっぷ', romaji: 'kippu', meaning: '표 / 승차권' },
        { emoji: '🎁', jp: 'ぷれぜんと', romaji: 'purezento', meaning: '선물' },
        { emoji: '🍮', jp: 'ぷりん', romaji: 'purin', meaning: '푸딩' },
        { emoji: '🏊', jp: 'ぷーる', romaji: 'puuru', meaning: '수영장' },
        { emoji: '⏱️', jp: 'じゅっぷん', romaji: 'juppun', meaning: '10분' }
      ],
      examples: [
        { jp: 'けんばいきで きっぷを かいます。', romaji: 'kenbaiki de kippu o kaimasu.', meaning: '발권기에서 표를 삽니다.' },
        { jp: 'かぞくに ぷれぜんとを かいます。', romaji: 'kazoku ni purezento o kaimasu.', meaning: '가족에게 선물을 삽니다.' },
        { jp: 'こんびにで ぷりんを かいました。', romaji: 'konbini de purin o kaimashita.', meaning: '편의점에서 푸딩을 샀습니다.' },
        { jp: 'ほてるの ぷーるで およぎます。', romaji: 'hoteru no puuru de oyogimasu.', meaning: '호텔 수영장에서 수영합니다.' },
        { jp: 'えきまで あるいて じゅっぷんです。', romaji: 'eki made aruite juppun desu.', meaning: '역까지 걸어서 10분입니다.' }
      ]
    },
    {
      id: 'ha_pe', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぺ', romaji: 'pe', meaning: '페',
      pronTip: 'へ(헤)에 반탁점(゜)을 붙여 "페"로 발음합니다.',
      mnemonic: 'へ를 쓰고 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🖊️', jp: 'ぺん', romaji: 'pen', meaning: '펜' },
        { emoji: '😋', jp: 'ぺこぺこ', romaji: 'pekopeko', meaning: '배가 꼬르륵 고픔' },
        { emoji: '🐧', jp: 'ぺんぎん', romaji: 'pengin', meaning: '펭귄' },
        { emoji: '📄', jp: 'ぺーじ', romaji: 'peeji', meaning: '페이지 / 쪽' },
        { emoji: '🗣️', jp: 'ぺらぺら', romaji: 'perapera', meaning: '유창함' }
      ],
      examples: [
        { jp: 'ぺんを ひとつ かして ください。', romaji: 'pen o hitotsu kashite kudasai.', meaning: '펜 하나 빌려주세요.' },
        { jp: 'おなかが ぺこぺこです。', romaji: 'onaka ga pekopeko desu.', meaning: '배가 꼬르륵 고픕니다.' },
        { jp: 'すいぞくかんで ぺんぎんを みます。', romaji: 'suizokukan de pengin o mimasu.', meaning: '수족관에서 펭귄을 봅니다.' },
        { jp: 'がいどぶっくの じゅっぺーじを みます。', romaji: 'gaidobukku no juppeeji o mimasu.', meaning: '가이드북 10페이지를 봅니다.' },
        { jp: 'ともだちは にほんごが ぺらぺらです。', romaji: 'tomodachi wa nihongo ga perapera desu.', meaning: '친구는 일본어가 유창합니다.' }
      ]
    },
    {
      id: 'ha_po', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぽ', romaji: 'po', meaning: '포',
      pronTip: 'ほ(호)에 반탁점(゜)을 붙여 "포"로 발음합니다.',
      mnemonic: 'ほ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🚶', jp: 'さんぽ', romaji: 'sanpo', meaning: '산책' },
        { emoji: '📮', jp: 'ぽすと', romaji: 'posuto', meaning: '우체통' },
        { emoji: '🧥', jp: 'ぽけっと', romaji: 'poketto', meaning: '주머니' },
        { emoji: '🍟', jp: 'ぽてと', romaji: 'poteto', meaning: '감자 / 감자튀김' }
      ],
      examples: [
        { jp: 'あさ こうえんを さんぽします。', romaji: 'asa kouen o sanpo shimasu.', meaning: '아침에 공원을 산책합니다.' },
        { jp: 'はがきを ぽすとに いれます。', romaji: 'hagaki o posuto ni iremasu.', meaning: '엽서를 우체통에 넣습니다.' },
        { jp: 'きっぷを ぽけっとに いれます。', romaji: 'kippu o poketto ni iremasu.', meaning: '표를 주머니에 넣습니다.' },
        { jp: 'はんばーがーと ぽてとを たべます。', romaji: 'hanbaagaa to poteto o tabemasu.', meaning: '햄버거와 감자튀김을 먹습니다.' }
      ]
    },

    // ==================== 3. 요음 (い단 + 작은 ゃ/ゅ/ょ 33자) ====================
    {
      id: 'ha_kya', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きゃ', romaji: 'kya', meaning: '캬',
      pronTip: 'き와 작은 ゃ를 한 박자로 합쳐 "캬"라고 발음합니다.',
      mnemonic: 'き를 정상 크기로 쓰고 오른쪽 아래에 작은 ゃ를 붙입니다.',
      words: [
        { emoji: '🙋', jp: 'おきゃくさん', romaji: 'okyakusan', meaning: '손님' },
        { emoji: '🥬', jp: 'きゃべつ', romaji: 'kyabetsu', meaning: '양배추' },
        { emoji: '⛺', jp: 'きゃんぷ', romaji: 'kyanpu', meaning: '캠핑' }
      ],
      examples: [
        { jp: 'おみせに おきゃくさんが たくさん います。', romaji: 'omise ni okyakusan ga takusan imasu.', meaning: '가게에 손님이 많이 있습니다.' },
        { jp: 'とんかつに きゃべつが つきます。', romaji: 'tonkatsu ni kyabetsu ga tsukimasu.', meaning: '돈가스에는 양배추가 곁들여집니다.' },
        { jp: 'やまへ きゃんぷに いきます。', romaji: 'yama e kyanpu ni ikimasu.', meaning: '산으로 캠핑을 갑니다.' }
      ]
    },
    {
      id: 'ha_kyu', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きゅ', romaji: 'kyu', meaning: '큐',
      pronTip: 'き + 작은 ゅ를 한 박자로 합쳐 "큐"라고 발음합니다.',
      mnemonic: 'き 뒤에 작은 ゅ를 오른쪽 아래에 맞춰 씁니다.',
      words: [
        { emoji: '🚄', jp: 'きゅうこう', romaji: 'kyuukou', meaning: '급행 (열차)' },
        { emoji: '☕', jp: 'きゅうけい', romaji: 'kyuukei', meaning: '휴식' },
        { emoji: '🥒', jp: 'きゅうり', romaji: 'kyuuri', meaning: '오이' },
        { emoji: '🚑', jp: 'きゅうきゅうしゃ', romaji: 'kyuukyuusha', meaning: '구급차' }
      ],
      examples: [
        { jp: 'きゅうこうでんしゃに のります。', romaji: 'kyuukou densha ni norimasu.', meaning: '급행 전철을 탑니다.' },
        { jp: 'かふぇで すこし きゅうけいします。', romaji: 'kafe de sukoshi kyuukei shimasu.', meaning: '카페에서 조금 휴식합니다.' },
        { jp: 'さらだに きゅうりが はいっています。', romaji: 'sarada ni kyuuri ga haitte imasu.', meaning: '샐러드에 오이가 들어 있습니다.' },
        { jp: 'きゅうきゅうしゃを よんで ください。', romaji: 'kyuukyuusha o yonde kudasai.', meaning: '구급차를 불러 주세요.' }
      ]
    },
    {
      id: 'ha_kyo', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きょ', romaji: 'kyo', meaning: '쿄',
      pronTip: 'き + 작은 ょ를 합쳐 "쿄"라고 발음합니다.',
      mnemonic: 'き 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '📅', jp: 'きょう', romaji: 'kyou', meaning: '오늘' },
        { emoji: '🗼', jp: 'とうきょう', romaji: 'toukyou', meaning: '도쿄' },
        { emoji: '⛩️', jp: 'きょうと', romaji: 'kyouto', meaning: '교토' },
        { emoji: '🏫', jp: 'きょうしつ', romaji: 'kyoushitsu', meaning: '교실' },
        { emoji: '🗓️', jp: 'きょねん', romaji: 'kyonen', meaning: '작년' }
      ],
      examples: [
        { jp: 'きょうは とても いい てんきです。', romaji: 'kyou wa totemo ii tenki desu.', meaning: '오늘은 매우 좋은 날씨입니다.' },
        { jp: 'とうきょうから しんかんせんに のります。', romaji: 'toukyou kara shinkansen ni norimasu.', meaning: '도쿄에서 신칸센을 탑니다.' },
        { jp: 'きょうとで おてらを みます。', romaji: 'kyouto de otera o mimasu.', meaning: '교토에서 절을 구경합니다.' },
        { jp: 'きょうしつで にほんごを ならいます。', romaji: 'kyoushitsu de nihongo o naraimasu.', meaning: '교실에서 일본어를 배웁니다.' },
        { jp: 'きょねん はじめて にほんへ いきました。', romaji: 'kyonen hajimete nihon e ikimashita.', meaning: '작년에 처음으로 일본에 갔습니다.' }
      ]
    },
    {
      id: 'ha_sha', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しゃ', romaji: 'sha', meaning: '샤',
      pronTip: 'し + 작은 ゃ를 합쳐 "샤"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '📷', jp: 'しゃしん', romaji: 'shashin', meaning: '사진' },
        { emoji: '🚃', jp: 'でんしゃ', romaji: 'densha', meaning: '전철' },
        { emoji: '🏢', jp: 'かいしゃ', romaji: 'kaisha', meaning: '회사' },
        { emoji: '👕', jp: 'しゃつ', romaji: 'shatsu', meaning: '셔츠' },
        { emoji: '🚿', jp: 'しゃわー', romaji: 'shawaa', meaning: '샤워' }
      ],
      examples: [
        { jp: 'ここで しゃしんを とっても いいですか。', romaji: 'koko de shashin o totte mo ii desu ka.', meaning: '여기서 사진을 찍어도 될까요?' },
        { jp: 'でんしゃで しぶやへ いきます。', romaji: 'densha de shibuya e ikimasu.', meaning: '전철로 시부야에 갑니다.' },
        { jp: 'ちちは かいしゃで はたらいています。', romaji: 'chichi wa kaisha de hataraite imasu.', meaning: '아버지는 회사에서 일하고 계십니다.' },
        { jp: 'しろい しゃつを かいます。', romaji: 'shiroi shatsu o kaimasu.', meaning: '하얀 셔츠를 삽니다.' },
        { jp: 'ほてるに ついて しゃわーを あびます。', romaji: 'hoteru ni tsuite shawaa o abimasu.', meaning: '호텔에 도착해서 샤워를 합니다.' }
      ]
    },
    {
      id: 'ha_shu', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しゅ', romaji: 'shu', meaning: '슈',
      pronTip: 'し + 작은 ゅ를 합쳐 "슈"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🚆', jp: 'しゅうでん', romaji: 'shuuden', meaning: '막차' },
        { emoji: '🎨', jp: 'しゅみ', romaji: 'shumi', meaning: '취미' },
        { emoji: '📚', jp: 'しゅくだい', romaji: 'shukudai', meaning: '숙제' },
        { emoji: '📅', jp: 'こんしゅう', romaji: 'konshuu', meaning: '이번 주' },
        { emoji: '🗓️', jp: 'らいしゅう', romaji: 'raishuu', meaning: '다음 주' }
      ],
      examples: [
        { jp: 'しゅうでんは なんじですか。', romaji: 'shuuden wa nanji desu ka.', meaning: '막차는 몇 시입니까?' },
        { jp: 'わたしの しゅみは りょこうです。', romaji: 'watashi no shumi wa ryokou desu.', meaning: '제 취미는 여행입니다.' },
        { jp: 'まいにち しゅくだいを します。', romaji: 'mainichi shukudai o shimasu.', meaning: '매일 숙제를 합니다.' },
        { jp: 'こんしゅうの きんようびに しゅっぱつします。', romaji: 'konshuu no kinyoubi ni shuppatsu shimasu.', meaning: '이번 주 금요일에 출발합니다.' },
        { jp: 'らいしゅう かんこくへ かえります。', romaji: 'raishuu kankoku e kaerimasu.', meaning: '다음 주에 한국으로 돌아갑니다.' }
      ]
    },
    {
      id: 'ha_sho', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しょ', romaji: 'sho', meaning: '쇼',
      pronTip: 'し + 작은 ょ를 합쳐 "쇼"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🤝', jp: 'いっしょに', romaji: 'issho ni', meaning: '함께 / 같이' },
        { emoji: '🍽️', jp: 'しょくじ', romaji: 'shokuji', meaning: '식사' },
        { emoji: '🏪', jp: 'しょくどう', romaji: 'shokudou', meaning: '식당' },
        { emoji: '🗺️', jp: 'ばしょ', romaji: 'basho', meaning: '장소' },
        { emoji: '📖', jp: 'じしょ', romaji: 'jisho', meaning: '사전' }
      ],
      examples: [
        { jp: 'いっしょに ひるごはんを たべませんか。', romaji: 'issho ni hirugohan o tabemasen ka.', meaning: '함께 점심을 먹지 않겠습니까?' },
        { jp: 'ほてるの ちかくで しょくじを します。', romaji: 'hoteru no chikaku de shokuji o shimasu.', meaning: '호텔 근처에서 식사를 합니다.' },
        { jp: 'おいしい しょくどうを さがしています。', romaji: 'oishii shokudou o sagashite imasu.', meaning: '맛있는 식당을 찾고 있습니다.' },
        { jp: 'この ばしょは ちずの どこですか。', romaji: 'kono basho wa chizu no doko desu ka.', meaning: '이 장소는 지도의 어디입니까?' },
        { jp: 'じしょで ことばの いみを しらべます。', romaji: 'jisho de kotoba no imi o shirabemasu.', meaning: '사전으로 단어의 뜻을 찾아봅니다.' }
      ]
    },
    {
      id: 'ha_cha', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちゃ', romaji: 'cha', meaning: '챠',
      pronTip: 'ち + 작은 ゃ를 합쳐 "챠"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🍵', jp: 'おちゃ', romaji: 'ocha', meaning: '차 (녹차 등)' },
        { emoji: '☕', jp: 'こうちゃ', romaji: 'koucha', meaning: '홍차' },
        { emoji: '🧸', jp: 'おもちゃ', romaji: 'omocha', meaning: '장난감' },
        { emoji: '🥣', jp: 'ちゃわん', romaji: 'chawan', meaning: '밥그릇 / 찻잔' },
        { emoji: '🤎', jp: 'ちゃいろ', romaji: 'chairo', meaning: '갈색' }
      ],
      examples: [
        { jp: 'つめたい おちゃを ください。', romaji: 'tsumetai ocha o kudasai.', meaning: '차가운 녹차 주세요.' },
        { jp: 'かふぇで こうちゃと けーきを たべます。', romaji: 'kafe de koucha to keeki o tabemasu.', meaning: '카페에서 홍차와 케이크를 먹습니다.' },
        { jp: 'こどもに おもちゃを かいます。', romaji: 'kodomo ni omocha o kaimasu.', meaning: '아이에게 장난감을 삽니다.' },
        { jp: 'おみやげに ちゃわんを かいました。', romaji: 'omiyage ni chawan o kaimashita.', meaning: '기념품으로 찻잔을 샀습니다.' },
        { jp: 'ちゃいろの かばんを もっています。', romaji: 'chairo no kaban o motte imasu.', meaning: '갈색 가방을 들고 있습니다.' }
      ]
    },
    {
      id: 'ha_chu', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちゅ', romaji: 'chu', meaning: '츄',
      pronTip: 'ち + 작은 ゅ를 합쳐 "츄"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🍽️', jp: 'ちゅうもん', romaji: 'chuumon', meaning: '주문' },
        { emoji: '⚠️', jp: 'ちゅうい', romaji: 'chuui', meaning: '주의 / 조심' },
        { emoji: '🍱', jp: 'ちゅうしょく', romaji: 'chuushoku', meaning: '점심 식사 / 중식' },
        { emoji: '🇨🇳', jp: 'ちゅうごく', romaji: 'chuugoku', meaning: '중국' },
        { emoji: '🅿️', jp: 'ちゅうしゃじょう', romaji: 'chuushajou', meaning: '주차장' }
      ],
      examples: [
        { jp: 'すみません、ちゅうもんを おねがいします。', romaji: 'sumimasen, chuumon o onegaishimasu.', meaning: '저기요, 주문 부탁드립니다.' },
        { jp: 'あしもとに ちゅういして ください。', romaji: 'ashimoto ni chuui shite kudasai.', meaning: '발밑을 조심해 주세요.' },
        { jp: 'ちゅうしょくは もう たべましたか。', romaji: 'chuushoku wa mou tabemashita ka.', meaning: '점심 식사는 벌써 하셨습니까?' },
        { jp: 'ちゅうごくりょうりの おみせへ いきます。', romaji: 'chuugokuryouri no omise e ikimasu.', meaning: '중국 요리 가게에 갑니다.' },
        { jp: 'ちゅうしゃじょうは どこに ありますか。', romaji: 'chuushajou wa doko ni arimasu ka.', meaning: '주차장은 어디에 있습니까?' }
      ]
    },
    {
      id: 'ha_cho', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちょ', romaji: 'cho', meaning: '쵸',
      pronTip: 'ち + 작은 ょ를 합쳐 "쵸"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '⏳', jp: 'ちょっと', romaji: 'chotto', meaning: '잠깐 / 조금' },
        { emoji: '🍫', jp: 'ちょこれーと', romaji: 'chokoreeto', meaning: '초콜릿' },
        { emoji: '🥢', jp: 'ちょきん', romaji: 'chokin', meaning: '저금' },
        { emoji: '🦋', jp: 'ちょうちょ', romaji: 'choucho', meaning: '나비' }
      ],
      examples: [
        { jp: 'ちょっと まって ください。', romaji: 'chotto matte kudasai.', meaning: '잠깐 기다려 주세요.' },
        { jp: 'おみやげに ちょこれーとを かいます。', romaji: 'omiyage ni chokoreeto o kaimasu.', meaning: '기념품으로 초콜릿을 삽니다.' },
        { jp: 'りょこうの ために ちょきんを します。', romaji: 'ryokou no tame ni chokin o shimasu.', meaning: '여행을 위해 저금을 합니다.' },
        { jp: 'こうえんで ちょうちょを みました。', romaji: 'kouen de choucho o mimashita.', meaning: '공원에서 나비를 보았습니다.' }
      ]
    },
    {
      id: 'ha_nya', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にゃ', romaji: 'nya', meaning: '냐',
      pronTip: 'に + 작은 ゃ를 합쳐 "냐"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🐱', jp: 'にゃーにゃー', romaji: 'nyaanyaa', meaning: '야옹야옹 (고양이 울음소리)' },
        { emoji: '🍢', jp: 'こんにゃく', romaji: 'konnyaku', meaning: '곤약 (오뎅 재료)' }
      ],
      examples: [
        { jp: 'ねこが にゃーにゃーと ないています。', romaji: 'neko ga nyaanyaa to naite imasu.', meaning: '고양이가 야옹야옹 울고 있습니다.' },
        { jp: 'おでんの こんにゃくは おいしいです。', romaji: 'oden no konnyaku wa oishii desu.', meaning: '오뎅의 곤약은 맛있습니다.' }
      ]
    },
    {
      id: 'ha_nyu', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にゅ', romaji: 'nyu', meaning: '뉴',
      pronTip: 'に + 작은 ゅ를 합쳐 "뉴"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🥛', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '우유' },
        { emoji: '📺', jp: 'にゅーす', romaji: 'nyuusu', meaning: '뉴스' },
        { emoji: '🎟️', jp: 'にゅうじょう', romaji: 'nyuujou', meaning: '입장' },
        { emoji: '♨️', jp: 'にゅうよく', romaji: 'nyuuyoku', meaning: '입욕 / 목욕' }
      ],
      examples: [
        { jp: 'つめたい ぎゅうにゅうを のみます。', romaji: 'tsumetai gyuunyuu o nomimasu.', meaning: '차가운 우유를 마십니다.' },
        { jp: 'あさ てれびで てんきの にゅーすを みます。', romaji: 'asa terebi de tenki no nyuusu o mimasu.', meaning: '아침에 TV로 날씨 뉴스를 봅니다.' },
        { jp: 'にゅうじょうけんは いくらですか。', romaji: 'nyuujouken wa ikura desu ka.', meaning: '입장권은 얼마입니까?' },
        { jp: 'おんせんに にゅうよくします。', romaji: 'onsen ni nyuuyoku shimasu.', meaning: '온천에 입욕합니다.' }
      ]
    },
    {
      id: 'ha_nyo', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にょ', romaji: 'nyo', meaning: '뇨',
      pronTip: 'に + 작은 ょ를 합쳐 "뇨"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🎋', jp: 'にょきにょき', romaji: 'nyokinyoki', meaning: '쑥쑥 (자라는 모양)' }
      ],
      examples: [
        { jp: 'はるに たけのこが にょきにょき はえます。', romaji: 'haru ni takenoko ga nyokinyoki haemasu.', meaning: '봄에 죽순이 쑥쑥 자랍니다.' }
      ]
    },
    {
      id: 'ha_hya', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひゃ', romaji: 'hya', meaning: '햐',
      pronTip: 'ひ + 작은 ゃ를 합쳐 "햐"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '💯', jp: 'ひゃく', romaji: 'hyaku', meaning: '백 (100)' },
        { emoji: '💴', jp: 'ひゃくえん', romaji: 'hyakuen', meaning: '100엔' },
        { emoji: '🏬', jp: 'ひゃっかてん', romaji: 'hyakkaten', meaning: '백화점' },
        { emoji: '💯', jp: 'ひゃくてん', romaji: 'hyakuten', meaning: '100점' }
      ],
      examples: [
        { jp: 'ひゃくえんショップで かいものを します。', romaji: 'hyakuen shoppu de kaimono o shimasu.', meaning: '100엔 숍에서 쇼핑을 합니다.' },
        { jp: 'この みずは ひゃくえん です。', romaji: 'kono mizu wa hyakuen desu.', meaning: '이 물은 100엔입니다.' },
        { jp: 'えきの まえの ひゃっかてんへ いきます。', romaji: 'eki no mae no hyakkaten e ikimasu.', meaning: '역 앞 백화점에 갑니다.' },
        { jp: 'てすとで ひゃくてんを とりました。', romaji: 'tesuto de hyakuten o torimashita.', meaning: '시험에서 100점을 받았습니다.' }
      ]
    },
    {
      id: 'ha_hyu', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひゅ', romaji: 'hyu', meaning: '휴',
      pronTip: 'ひ + 작은 ゅ를 합쳐 "휴"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🌬️', jp: 'ひゅうひゅう', romaji: 'hyuuhyuu', meaning: '쌩쌩 (바람 부는 소리)' }
      ],
      examples: [
        { jp: 'ふゆは つめたい かぜが ひゅうひゅう ふきます。', romaji: 'fuyu wa tsumetai kaze ga hyuuhyuu fukimasu.', meaning: '겨울에는 차가운 바람이 쌩쌩 붑니다.' }
      ]
    },
    {
      id: 'ha_hyo', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひょ', romaji: 'hyo', meaning: '효',
      pronTip: 'ひ + 작은 ょ를 합쳐 "효"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '📊', jp: 'ひょう', romaji: 'hyou', meaning: '표 / 도표 (시간표 등)' },
        { emoji: '📝', jp: 'ひょうか', romaji: 'hyouka', meaning: '평가' }
      ],
      examples: [
        { jp: 'えきで でんしゃの じこくひょうを みます。', romaji: 'eki de densha no jikokuhyou o mimasu.', meaning: '역에서 전철 시간표를 봅니다.' },
        { jp: 'この おみせは ひょうかが たかいです。', romaji: 'kono omise wa hyouka ga takai desu.', meaning: '이 가게는 평가가 높습니다.' }
      ]
    },
    {
      id: 'ha_mya', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みゃ', romaji: 'mya', meaning: '먀',
      pronTip: 'み + 작은 ゃ를 합쳐 "먀"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '💓', jp: 'みゃく', romaji: 'myaku', meaning: '맥박' },
        { emoji: '⛰️', jp: 'さんみゃく', romaji: 'sanmyaku', meaning: '산맥' }
      ],
      examples: [
        { jp: 'びょういんで みゃくを はかります。', romaji: 'byouin de myaku o hakarimasu.', meaning: '병원에서 맥박을 잽니다.' },
        { jp: 'ひこうきから ながい さんみゃくが みえます。', romaji: 'hikouki kara nagai sanmyaku ga miemasu.', meaning: '비행기에서 긴 산맥이 보입니다.' }
      ]
    },
    {
      id: 'ha_myu', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みゅ', romaji: 'myu', meaning: '뮤',
      pronTip: 'み + 작은 ゅ를 합쳐 "뮤"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🎵', jp: 'みゅーじっく', romaji: 'myuujikku', meaning: '뮤직 / 음악' },
        { emoji: '🎭', jp: 'みゅーじかる', romaji: 'myuujikaru', meaning: '뮤지컬' }
      ],
      examples: [
        { jp: 'でんしゃの なかで みゅーじっくを ききます。', romaji: 'densha no naka de myuujikku o kikimasu.', meaning: '전철 안에서 음악을 듣습니다.' },
        { jp: 'げきじょうで みゅーじかるを みます。', romaji: 'gekijou de myuujikaru o mimasu.', meaning: '극장에서 뮤지컬을 봅니다.' }
      ]
    },
    {
      id: 'ha_myo', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みょ', romaji: 'myo', meaning: '묘',
      pronTip: 'み + 작은 ょ를 합쳐 "묘"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🏷️', jp: 'みょうじ', romaji: 'myouji', meaning: '성 / 성씨' },
        { emoji: '📅', jp: 'みょうにち', romaji: 'myounichi', meaning: '내일 (격식 표현)' }
      ],
      examples: [
        { jp: 'よやくの みょうじを おしえて ください。', romaji: 'yoyaku no myouji o oshiete kudasai.', meaning: '예약하신 성씨를 알려 주세요.' },
        { jp: 'みょうにち また おまちして おります。', romaji: 'myounichi mata omachishite orimasu.', meaning: '내일 다시 기다리겠습니다.' }
      ]
    },
    {
      id: 'ha_rya', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りゃ', romaji: 'rya', meaning: '랴',
      pronTip: 'り + 작은 ゃ를 합쳐 "랴"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '✂️', jp: 'りゃくご', romaji: 'ryakugo', meaning: '줄임말 / 약어' },
        { emoji: '📝', jp: 'しょうりゃく', romaji: 'shouryaku', meaning: '생략' }
      ],
      examples: [
        { jp: 'わかものは りゃくごを よく つかいます。', romaji: 'wakamono wa ryakugo o yoku tsukaimasu.', meaning: '젊은 사람들은 줄임말을 자주 사용합니다.' },
        { jp: 'ながい せつめいを しょうりゃくします。', romaji: 'nagai setsumei o shouryaku shimasu.', meaning: '긴 설명을 생략합니다.' }
      ]
    },
    {
      id: 'ha_ryu', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りゅ', romaji: 'ryu', meaning: '류',
      pronTip: 'り + 작은 ゅ를 합쳐 "류"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🎒', jp: 'りゅっく', romaji: 'ryukku', meaning: '배낭 / 백팩' },
        { emoji: '🎓', jp: 'りゅうがく', romaji: 'ryuugaku', meaning: '유학' },
        { emoji: '🧑‍🎓', jp: 'りゅうがくせい', romaji: 'ryuugakusei', meaning: '유학생' }
      ],
      examples: [
        { jp: 'りゅっくに おみやげを いれます。', romaji: 'ryukku ni omiyage o iremasu.', meaning: '배낭에 기념품을 넣습니다.' },
        { jp: 'らいねん とうきょうへ りゅうがくします。', romaji: 'rainen toukyou e ryuugaku shimasu.', meaning: '내년에 도쿄로 유학 갑니다.' },
        { jp: 'わたしは かんこくからの りゅうがくせいです。', romaji: 'watashi wa kankoku kara no ryuugakusei desu.', meaning: '저는 한국에서 온 유학생입니다.' }
      ]
    },
    {
      id: 'ha_ryo', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りょ', romaji: 'ryo', meaning: '료',
      pronTip: 'り + 작은 ょ를 합쳐 "료"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '✈️', jp: 'りょこう', romaji: 'ryokou', meaning: '여행' },
        { emoji: '🍳', jp: 'りょうり', romaji: 'ryouri', meaning: '요리' },
        { emoji: '♨️', jp: 'りょかん', romaji: 'ryokan', meaning: '료칸 (일본 전통 여관)' },
        { emoji: '💴', jp: 'りょうがえ', romaji: 'ryougae', meaning: '환전' },
        { emoji: '👨‍👩‍👦', jp: 'りょうしん', romaji: 'ryoushin', meaning: '부모님' }
      ],
      examples: [
        { jp: 'ともだちと にほんへ りょこうに いきます。', romaji: 'tomodachi to nihon e ryokou ni ikimasu.', meaning: '친구와 일본으로 여행을 갑니다.' },
        { jp: 'にほんの りょうりは とても おいしいです。', romaji: 'nihon no ryouri wa totemo oishii desu.', meaning: '일본 요리는 매우 맛있습니다.' },
        { jp: 'おんせんの りょかんに とまります。', romaji: 'onsen no ryokan ni tomarimasu.', meaning: '온천 료칸에 묵습니다.' },
        { jp: 'くうこうで おかねを りょうがえします。', romaji: 'kuukou de okane o ryougae shimasu.', meaning: '공항에서 돈을 환전합니다.' },
        { jp: 'りょうしんに おみやげを かいました。', romaji: 'ryoushin ni omiyage o kaimashita.', meaning: '부모님께 기념품을 샀습니다.' }
      ]
    },
    {
      id: 'ha_gya', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎゃ', romaji: 'gya', meaning: '갸',
      pronTip: 'ぎ + 작은 ゃ를 합쳐 "갸"라고 발음합니다.',
      mnemonic: 'ぎ를 쓰고 오른쪽 아래에 작은 ゃ를 붙입니다.',
      words: [
        { emoji: '🔄', jp: 'ぎゃく', romaji: 'gyaku', meaning: '반대 / 역방향' }
      ],
      examples: [
        { jp: 'この でんしゃは ぎゃくの ほうこうです。', romaji: 'kono densha wa gyaku no houkou desu.', meaning: '이 전철은 반대 방향입니다.' }
      ]
    },
    {
      id: 'ha_gyu', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎゅ', romaji: 'gyu', meaning: '규',
      pronTip: 'ぎ + 작은 ゅ를 합쳐 "규"라고 발음합니다.',
      mnemonic: 'ぎ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🥩', jp: 'ぎゅうにく', romaji: 'gyuuniku', meaning: '소고기' },
        { emoji: '🥛', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '우유' },
        { emoji: '🍲', jp: 'ぎゅうどん', romaji: 'gyuudon', meaning: '규동 (소고기 덮밥)' }
      ],
      examples: [
        { jp: 'おいしい ぎゅうにくを たべたいです。', romaji: 'oishii gyuuniku o tabetai desu.', meaning: '맛있는 소고기를 먹고 싶습니다.' },
        { jp: 'あさごはんに ぎゅうにゅうを のみます。', romaji: 'asagohan ni gyuunyuu o nomimasu.', meaning: '아침밥으로 우유를 마십니다.' },
        { jp: 'ひるごはんに ぎゅうどんを たべます。', romaji: 'hirugohan ni gyuudon o tabemasu.', meaning: '점심밥으로 규동을 먹습니다.' }
      ]
    },
    {
      id: 'ha_gyo', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎょ', romaji: 'gyo', meaning: '교',
      pronTip: 'ぎ + 작은 ょ를 합쳐 "교"라고 발음합니다.',
      mnemonic: 'ぎ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🥟', jp: 'ぎょうざ', romaji: 'gyouza', meaning: '교자 (군만두)' },
        { emoji: '🐠', jp: 'きんぎょ', romaji: 'kingyo', meaning: '금붕어' }
      ],
      examples: [
        { jp: 'やきぎょうざを ひとさら おねがいします。', romaji: 'yakigyouza o hitosara onegaishimasu.', meaning: '군만두 한 접시 부탁드립니다.' },
        { jp: 'おまつりで きんぎょを みます。', romaji: 'omatsuri de kingyo o mimasu.', meaning: '축제에서 금붕어를 봅니다.' }
      ]
    },
    {
      id: 'ha_ja', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じゃ', romaji: 'ja', meaning: '쟈',
      pronTip: 'じ + 작은 ゃ를 합쳐 "쟈"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🥔', jp: 'じゃがいも', romaji: 'jagaimo', meaning: '감자' },
        { emoji: '👋', jp: 'じゃあね', romaji: 'jaa ne', meaning: '그럼 안녕' },
        { emoji: '⛩️', jp: 'じんじゃ', romaji: 'jinja', meaning: '신사' }
      ],
      examples: [
        { jp: 'かれーに じゃがいもを いれます。', romaji: 'karee ni jagaimo o iremasu.', meaning: '카레에 감자를 넣습니다.' },
        { jp: 'また あした あいましょう。じゃあね。', romaji: 'mata ashita aimashou. jaa ne.', meaning: '내일 또 만납시다. 그럼 안녕.' },
        { jp: 'あさくさの じんじゃへ いきます。', romaji: 'asakusa no jinja e ikimasu.', meaning: '아사쿠사의 신사에 갑니다.' }
      ]
    },
    {
      id: 'ha_ju', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じゅ', romaji: 'ju', meaning: '쥬',
      pronTip: 'じ + 작은 ゅ를 합쳐 "쥬"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🧃', jp: 'じゅーす', romaji: 'juusu', meaning: '주스' },
        { emoji: '🏫', jp: 'じゅぎょう', romaji: 'jugyou', meaning: '수업' },
        { emoji: '🎒', jp: 'じゅんび', romaji: 'junbi', meaning: '준비' },
        { emoji: '🔟', jp: 'じゅう', romaji: 'juu', meaning: '십 (10)' }
      ],
      examples: [
        { jp: 'おれんじじゅーすを ください。', romaji: 'orenjijuusu o kudasai.', meaning: '오렌지주스 주세요.' },
        { jp: 'にほんごの じゅぎょうが はじまります。', romaji: 'nihongo no jugyou ga hajimarimasu.', meaning: '일본어 수업이 시작됩니다.' },
        { jp: 'りょこうの じゅんびを します。', romaji: 'ryokou no junbi o shimasu.', meaning: '여행 준비를 합니다.' },
        { jp: 'えきまで じゅうぷん かかります。', romaji: 'eki made juuppun kakarimasu.', meaning: '역까지 10분 걸립니다.' }
      ]
    },
    {
      id: 'ha_jo', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じょ', romaji: 'jo', meaning: '죠',
      pronTip: 'じ + 작은 ょ를 합쳐 "죠"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '👏', jp: 'じょうず', romaji: 'jouzu', meaning: '능숙함 / 잘함' },
        { emoji: '👩', jp: 'じょせい', romaji: 'josei', meaning: '여성' },
        { emoji: '🆗', jp: 'だいじょうぶ', romaji: 'daijoubu', meaning: '괜찮음' }
      ],
      examples: [
        { jp: 'にほんごが とても じょうずですね。', romaji: 'nihongo ga totemo jouzu desu ne.', meaning: '일본어를 정말 잘하시네요.' },
        { jp: 'じょせいせんようの しゃりょうが あります。', romaji: 'joseisenyou no sharyou ga arimasu.', meaning: '여성 전용 칸(차량)이 있습니다.' },
        { jp: 'れしーとは だいじょうぶです。', romaji: 'reshiito wa daijoubu desu.', meaning: '영수증은 괜찮습니다(필요 없습니다).' }
      ]
    },
    {
      id: 'ha_bya', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びゃ', romaji: 'bya', meaning: '뱌',
      pronTip: 'び + 작은 ゃ를 합쳐 "뱌"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '3️⃣', jp: 'さんびゃく', romaji: 'sanbyaku', meaning: '삼백 (300)' }
      ],
      examples: [
        { jp: 'この おかしは さんびゃくえん です。', romaji: 'kono okashi wa sanbyakuen desu.', meaning: '이 과자는 300엔입니다.' }
      ]
    },
    {
      id: 'ha_byu', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びゅ', romaji: 'byu', meaning: '뷰',
      pronTip: 'び + 작은 ゅ를 합쳐 "뷰"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🎤', jp: 'いんたびゅう', romaji: 'intabyuu', meaning: '인터뷰' }
      ],
      examples: [
        { jp: 'てれびの いんたびゅうを うけました。', romaji: 'terebi no intabyuu o ukemashita.', meaning: 'TV 인터뷰를 했습니다.' }
      ]
    },
    {
      id: 'ha_byo', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びょ', romaji: 'byo', meaning: '뵤',
      pronTip: 'び + 작은 ょ를 합쳐 "뵤"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🏥', jp: 'びょういん', romaji: 'byouin', meaning: '병원' },
        { emoji: '🤒', jp: 'びょうき', romaji: 'byouki', meaning: '병 / 질병' },
        { emoji: '⏱️', jp: 'びょう', romaji: 'byou', meaning: '초 (시간 단위)' }
      ],
      examples: [
        { jp: 'ちかくに びょういんは ありますか。', romaji: 'chikaku ni byouin wa arimasu ka.', meaning: '근처에 병원이 있습니까?' },
        { jp: 'びょうきが よく なりました。', romaji: 'byouki ga yoku narimashita.', meaning: '병이 다 나았습니다.' },
        { jp: 'しんごうが じゅうびょうで かわります。', romaji: 'shingou ga juubyou de kawarimasu.', meaning: '신호등이 10초 뒤에 바뀝니다.' }
      ]
    },
    {
      id: 'ha_pya', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴゃ', romaji: 'pya', meaning: '퍄',
      pronTip: 'ぴ + 작은 ゃ를 합쳐 "퍄"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '6️⃣', jp: 'ろっぴゃく', romaji: 'roppyaku', meaning: '육백 (600)' },
        { emoji: '8️⃣', jp: 'はっぴゃく', romaji: 'happyaku', meaning: '팔백 (800)' }
      ],
      examples: [
        { jp: 'らーめんは ろっぴゃくえん です。', romaji: 'raamen wa roppyakuen desu.', meaning: '라면은 600엔입니다.' },
        { jp: 'にゅうじょうりょうは はっぴゃくえん です。', romaji: 'nyuujouryou wa happyakuen desu.', meaning: '입장료는 800엔입니다.' }
      ]
    },
    {
      id: 'ha_pyu', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴゅ', romaji: 'pyu', meaning: '퓨',
      pronTip: 'ぴ + 작은 ゅ를 합쳐 "퓨"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '💻', jp: 'こんぴゅーたー', romaji: 'konpyuutaa', meaning: '컴퓨터' }
      ],
      examples: [
        { jp: 'こんぴゅーたーで ちけっとを よやくします。', romaji: 'konpyuutaa de chiketto o yoyaku shimasu.', meaning: '컴퓨터로 티켓을 예약합니다.' }
      ]
    },
    {
      id: 'ha_pyo', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴょ', romaji: 'pyo', meaning: '표',
      pronTip: 'ぴ + 작은 ょ를 합쳐 "표"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🎤', jp: 'はっぴょう', romaji: 'happyou', meaning: '발표' },
        { emoji: '🐰', jp: 'ぴょんぴょん', romaji: 'pyonpyon', meaning: '깡충깡충' }
      ],
      examples: [
        { jp: 'あした くらすで はっぴょうが あります。', romaji: 'ashita kurasu de happyou ga arimasu.', meaning: '내일 반에서 발표가 있습니다.' },
        { jp: 'うさぎが ぴょんぴょん とびます。', romaji: 'usagi ga pyonpyon tobimasu.', meaning: '토끼가 깡충깡충 뜁니다.' }
      ]
    }
  ];

  global.HIRAGANA_ADVANCED_DATA = HIRAGANA_ADVANCED_DATA;
})(window);

// 히라가나 46자 데이터 + 6단계 연상기법 및 심화 발음 규칙 (window.HIRAGANA_DATA, window.HIRAGANA_ADVANCED_RULES)
(function (global) {
  const HIRAGANA_DATA = [
    // ==================== 1. 모음 (あ행) ====================
    {
      id: 'h_a',
      category: 'hiragana',
      row: 'あ행',
      jp: 'あ',
      romaji: 'a',
      meaning: '아',
      pronTip: '입을 크게 벌려 "아"라고 맑고 짧게 발음합니다.',
      mnemonic: '아기를 안은 엄마의 모습에서 유래한 모양으로 연상해 보세요.',
      mnemonicQuiz: {
        q: '「あ」의 연상 기법으로 알맞은 것은?',
        choices: ['아기를 안은 엄마', '이빨 모양', '우산 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 28 L 76 28', tip: '1획: 왼쪽에서 오른쪽으로 가로선을 긋습니다.' },
        { d: 'M 48 15 L 48 82', tip: '2획: 위에서 아래로 세로선을 긋습니다.' },
        { d: 'M 68 38 C 34 38, 22 60, 32 76 C 42 88, 72 82, 74 62 C 76 44, 54 38, 36 48', tip: '3획: 아기를 안은 곡선을 그리며 마무리합니다.' }
      ],
      words: [
        { emoji: '🌅', jp: 'あさ', romaji: 'asa', meaning: '아침' },
        { emoji: '🌧️', jp: 'あめ', romaji: 'ame', meaning: '비 / 사탕' },
        { emoji: '🦶', jp: 'あし', romaji: 'ashi', meaning: '발 / 다리' },
        { emoji: '♨️', jp: 'あつい', romaji: 'atsui', meaning: '덥다 / 뜨겁다' },
        { emoji: '👋', jp: 'ありがとう', romaji: 'arigatou', meaning: '고마워 / 감사합니다' }
      ],
      examples: [
        { jp: 'あさごはんを たべます。', romaji: 'asagohan o tabemasu.', meaning: '아침밥을 먹습니다.' },
        { jp: 'きょうは あめが ふっています。', romaji: 'kyou wa ame ga futte imasu.', meaning: '오늘은 비가 내리고 있습니다.' },
        { jp: 'たくさん あるいて あしが いたいです。', romaji: 'takusan aruite ashi ga itai desu.', meaning: '많이 걸어서 다리가 아픕니다.' },
        { jp: 'おちゃが とても あついです。', romaji: 'ocha ga totemo atsui desu.', meaning: '차가 매우 뜨겁습니다.' },
        { jp: 'しんせつに してくれて ありがとう。', romaji: 'shinsetsu ni shite kurete arigatou.', meaning: '친절하게 해줘서 고마워.' }
      ]
    },
    {
      id: 'h_i',
      category: 'hiragana',
      row: 'あ행',
      jp: 'い',
      romaji: 'i',
      meaning: '이',
      pronTip: '입술을 옆으로 살짝 당기며 "이"라고 발음합니다.',
      mnemonic: '이빨 모양을 떠올리며 "이(i)" 소리와 연결해 보세요.',
      mnemonicQuiz: {
        q: '「い」의 모양 연상으로 알맞은 것은?',
        choices: ['이빨 모양', '카메라', '오리'],
        answer: 0
      },
      strokes: [
        { d: 'M 32 24 C 24 46, 26 70, 38 78 C 44 82, 50 74, 52 64', tip: '1획: 왼쪽 세로 획을 부드럽게 휘어 내립니다.' },
        { d: 'M 72 28 C 76 46, 78 64, 74 78', tip: '2획: 오른쪽 획을 위에서 아래로 살짝 휘어 긋습니다.' }
      ],
      words: [
        { emoji: '🚶', jp: 'いく', romaji: 'iku', meaning: '가다' },
        { emoji: '💴', jp: 'いくら', romaji: 'ikura', meaning: '얼마' },
        { emoji: '🪑', jp: 'いす', romaji: 'isu', meaning: '의자' },
        { emoji: '🏠', jp: 'いえ', romaji: 'ie', meaning: '집' },
        { emoji: '🐕', jp: 'いぬ', romaji: 'inu', meaning: '개 / 강아지' }
      ],
      examples: [
        { jp: 'あした とうきょうへ いきます。', romaji: 'ashita toukyou e ikimasu.', meaning: '내일 도쿄에 갑니다.' },
        { jp: 'これは いくらですか。', romaji: 'kore wa ikura desu ka.', meaning: '이것은 얼마입니까?' },
        { jp: 'この いすに すわっても いいですか。', romaji: 'kono isu ni suwatte mo ii desu ka.', meaning: '이 의자에 앉아도 될까요?' },
        { jp: 'いえに かえります。', romaji: 'ie ni kaerimasu.', meaning: '집에 돌아갑니다.' },
        { jp: 'かわいい いぬが います。', romaji: 'kawaii inu ga imasu.', meaning: '귀여운 강아지가 있습니다.' }
      ]
    },
    {
      id: 'h_u',
      category: 'hiragana',
      row: 'あ행',
      jp: 'う',
      romaji: 'u',
      meaning: '우',
      pronTip: '입술을 너무 앞으로 내밀지 않고 자연스럽게 "우"라고 발음합니다.',
      mnemonic: '우산 모양을 떠올리며 "우(u)" 발음과 함께 기억해 보세요.',
      mnemonicQuiz: {
        q: '「う」의 연상 기법으로 알맞은 것은?',
        choices: ['우산', '사과', '타조'],
        answer: 0
      },
      strokes: [
        { d: 'M 42 18 L 58 24', tip: '1획: 위쪽의 짧은 점을 찍듯 긋습니다.' },
        { d: 'M 24 40 C 44 32, 74 34, 74 56 C 74 74, 54 84, 38 86', tip: '2획: 우산 곡선처럼 휘어 아래로 크게 감아 내립니다.' }
      ],
      words: [
        { emoji: '🌊', jp: 'うみ', romaji: 'umi', meaning: '바다' },
        { emoji: '⬆️', jp: 'うえ', romaji: 'ue', meaning: '위' },
        { emoji: '🍜', jp: 'うどん', romaji: 'udon', meaning: '우동' },
        { emoji: ' 뒤', jp: 'うしろ', romaji: 'ushiro', meaning: '뒤' },
        { emoji: '🎶', jp: 'うた', romaji: 'uta', meaning: '노래' }
      ],
      examples: [
        { jp: 'うみの ちかくの ほてるに とまります。', romaji: 'umi no chikaku no hoteru ni tomarimasu.', meaning: '바다 근처 호텔에 묵습니다.' },
        { jp: 'つくえの うえに きっぷが あります。', romaji: 'tsukue no ue ni kippu ga arimasu.', meaning: '책상 위에 승차권이 있습니다.' },
        { jp: 'あたたかい うどんを たべます。', romaji: 'atatakai udon o tabemasu.', meaning: '따뜻한 우동을 먹습니다.' },
        { jp: 'えきの うしろに ばすていが あります。', romaji: 'eki no ushiro ni basutei ga arimasu.', meaning: '역 뒤편에 버스 정류장이 있습니다.' },
        { jp: 'にほんの うたを ききます。', romaji: 'nihon no uta o kikimasu.', meaning: '일본 노래를 듣습니다.' }
      ]
    },
    {
      id: 'h_e',
      category: 'hiragana',
      row: 'あ행',
      jp: 'え',
      romaji: 'e',
      meaning: '에',
      pronTip: '입을 반쯤 열고 "에"라고 또렷하게 발음합니다.',
      mnemonic: '에어로빅 동작을 연상하며 "에(e)" 소리를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「え」의 연상 기법으로 알맞은 것은?',
        choices: ['에어로빅', '소라', '나비'],
        answer: 0
      },
      strokes: [
        { d: 'M 44 18 L 56 25', tip: '1획: 위쪽 점을 짧게 찍습니다.' },
        { d: 'M 22 38 L 76 38 L 42 64 C 54 56, 74 56, 76 72 C 78 84, 58 86, 46 80', tip: '2획: 가로선 후 지그재그와 곡선으로 이어 씁니다.' }
      ],
      words: [
        { emoji: '🚉', jp: 'えき', romaji: 'eki', meaning: '역' },
        { emoji: '🎬', jp: 'えいが', romaji: 'eiga', meaning: '영화' },
        { emoji: '✏️', jp: 'えんぴつ', romaji: 'enpitsu', meaning: '연필' },
        { emoji: '🖼️', jp: 'え', romaji: 'e', meaning: '그림' },
        { emoji: '💴', jp: 'ひゃくえん', romaji: 'hyakuen', meaning: '100엔' }
      ],
      examples: [
        { jp: 'えきまで あるいて ごふんです。', romaji: 'eki made aruite gofun desu.', meaning: '역까지 걸어서 5분입니다.' },
        { jp: 'しゅうまつに えいがを みます。', romaji: 'shuumatsu ni eiga o mimasu.', meaning: '주말에 영화를 봅니다.' },
        { jp: 'えんぴつで じを かきます。', romaji: 'enpitsu de ji o kakimasu.', meaning: '연필로 글자를 씁니다.' },
        { jp: 'びじゅつかんで えを みます。', romaji: 'bijutsukan de e o mimasu.', meaning: '미술관에서 그림을 봅니다.' },
        { jp: 'この おちゃは ひゃくえんです。', romaji: 'kono ocha wa hyakuen desu.', meaning: '이 차는 100엔입니다.' }
      ]
    },
    {
      id: 'h_o',
      category: 'hiragana',
      row: 'あ행',
      jp: 'お',
      romaji: 'o',
      meaning: '오',
      pronTip: '입술을 동그랗게 모아 "오"라고 발음합니다.',
      mnemonic: '오리 모양을 떠올리며 "오(o)" 발음과 연결해 보세요.',
      mnemonicQuiz: {
        q: '「お」의 연상 기법으로 알맞은 것은?',
        choices: ['오리', '기타', '치타'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 32 L 78 32', tip: '1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다.' },
        { d: 'M 52 16 L 52 78 C 52 86, 40 86, 30 78 C 20 70, 32 54, 54 52 C 74 50, 82 64, 72 76 C 64 84, 48 76, 44 64', tip: '2획: 세로로 내려온 뒤 오리 몸통처럼 아래 곡선을 감아 줍니다.' },
        { d: 'M 78 18 L 84 24', tip: '3획: 오른쪽 위에 점을 찍습니다.' }
      ],
      words: [
        { emoji: '🍵', jp: 'おちゃ', romaji: 'ocha', meaning: '차 (녹차 등)' },
        { emoji: '💰', jp: 'おかね', romaji: 'okane', meaning: '돈' },
        { emoji: '😋', jp: 'おいしい', romaji: 'oishii', meaning: '맛있다' },
        { emoji: '🐘', jp: 'おおきい', romaji: 'ookii', meaning: '크다' },
        { emoji: '🎁', jp: 'おみやげ', romaji: 'omiyage', meaning: '기념품 / 선물' }
      ],
      examples: [
        { jp: 'あたたかい おちゃを のみます。', romaji: 'atatakai ocha o nomimasu.', meaning: '따뜻한 차를 마십니다.' },
        { jp: 'ぎんこうで おかねを おろします。', romaji: 'ginkou de okane o oroshimasu.', meaning: '은행에서 돈을 인출합니다.' },
        { jp: 'この らーめんは とても おいしいです。', romaji: 'kono raamen wa totemo oishii desu.', meaning: '이 라멘은 매우 맛있습니다.' },
        { jp: 'おおきい にもつを あずけます。', romaji: 'ookii nimotsu o azukemasu.', meaning: '큰 짐을 맡깁니다.' },
        { jp: 'くうこうで おみやげを かいます。', romaji: 'kuukou de omiyage o kaimasu.', meaning: '공항에서 기념품을 삽니다.' }
      ]
    },

    // ==================== 2. 카행 (か~こ) ====================
    {
      id: 'h_ka',
      category: 'hiragana',
      row: 'か행',
      jp: 'か',
      romaji: 'ka',
      meaning: '카',
      pronTip: '목구멍 뒤쪽에서 "카"라고 가볍게 발음합니다.',
      mnemonic: '카메라 모양을 떠올리며 "카(ka)"를 연상해 보세요.',
      mnemonicQuiz: {
        q: '「か」의 연상 기법으로 알맞은 것은?',
        choices: ['카메라', '쿠션', '토끼 귀'],
        answer: 0
      },
      strokes: [
        { d: 'M 20 42 C 42 38, 62 36, 62 52 C 62 70, 48 80, 36 74', tip: '1획: 왼쪽에서 시작해 휘어 내려옵니다.' },
        { d: 'M 42 20 L 34 80', tip: '2획: 세로 방향으로 길게 긋습니다.' },
        { d: 'M 72 26 L 82 44', tip: '3획: 오른쪽에 짧은 획을 긋습니다.' }
      ],
      words: [
        { emoji: '🛍️', jp: 'かう', romaji: 'kau', meaning: '사다' },
        { emoji: '👜', jp: 'かばん', romaji: 'kaban', meaning: '가방' },
        { emoji: '🌂', jp: 'かさ', romaji: 'kasa', meaning: '우산' },
        { emoji: '🔑', jp: 'かぎ', romaji: 'kagi', meaning: '열쇠' },
        { emoji: '👨‍👩‍👧‍👦', jp: 'かぞく', romaji: 'kazoku', meaning: '가족' }
      ],
      examples: [
        { jp: 'こんびにで おべんとうを かいます。', romaji: 'konbini de obentou o kaimasu.', meaning: '편의점에서 도시락을 삽니다.' },
        { jp: 'かばんの なかに ぱすぽーとが あります。', romaji: 'kaban no naka ni pasupooto ga arimasu.', meaning: '가방 안에 여권이 있습니다.' },
        { jp: 'あめが ふるので かさを さします。', romaji: 'ame ga furu node kasa o sashimasu.', meaning: '비가 오므로 우산을 씁니다.' },
        { jp: 'へやの かぎを かえします。', romaji: 'heya no kagi o kaeshimasu.', meaning: '방 열쇠를 반납합니다.' },
        { jp: 'かぞくと いっしょに りょこうします。', romaji: 'kazoku to issho ni ryokou shimasu.', meaning: '가족과 함께 여행합니다.' }
      ]
    },
    {
      id: 'h_ki',
      category: 'hiragana',
      row: 'か행',
      jp: 'き',
      romaji: 'ki',
      meaning: '키',
      pronTip: '"키"라고 맑게 발음합니다.',
      mnemonic: '기타 모양을 연상하며 "키(ki)" 발음과 연결해 보세요.',
      mnemonicQuiz: {
        q: '「き」의 연상 기법으로 알맞은 것은?',
        choices: ['기타', '계산기', '소라'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 28 L 72 24', tip: '1획: 위 가로선을 긋습니다.' },
        { d: 'M 24 46 L 74 42', tip: '2획: 아래 가로선을 긋습니다.' },
        { d: 'M 52 14 L 56 64 C 38 66, 30 74, 38 82 C 46 88, 64 84, 72 78', tip: '3획: 세로축을 내린 뒤 기타 바디처럼 아래 곡선을 긋습니다.' }
      ],
      words: [
        { emoji: '🎫', jp: 'きっぷ', romaji: 'kippu', meaning: '표 / 승차권' },
        { emoji: '✨', jp: 'きれい', romaji: 'kirei', meaning: '예쁘다 / 깨끗하다' },
        { emoji: '👂', jp: 'きく', romaji: 'kiku', meaning: '듣다 / 묻다' },
        { emoji: '🧥', jp: 'きる', romaji: 'kiru', meaning: '입다' },
        { emoji: '🌳', jp: 'き', romaji: 'ki', meaning: '나무' }
      ],
      examples: [
        { jp: 'しんかんせんの きっぷを かいます。', romaji: 'shinkansen no kippu o kaimasu.', meaning: '신칸센 승차권을 삽니다.' },
        { jp: 'ふじさんが とても きれいです。', romaji: 'fujisan ga totemo kirei desu.', meaning: '후지산이 매우 예쁩니다.' },
        { jp: 'えきいんに みちを ききます。', romaji: 'ekiin ni michi o kikimasu.', meaning: '역무원에게 길을 묻습니다.' },
        { jp: 'さむいので こーとを きます。', romaji: 'samui node kooto o kimasu.', meaning: '추워서 코트를 입습니다.' },
        { jp: 'こうえんに おおきな きが あります。', romaji: 'kouen ni ookina ki ga arimasu.', meaning: '공원에 큰 나무가 있습니다.' }
      ]
    },
    {
      id: 'h_ku',
      category: 'hiragana',
      row: 'か행',
      jp: 'く',
      romaji: 'ku',
      meaning: '쿠',
      pronTip: '입술을 살짝 오므리며 "쿠"라고 발음합니다.',
      mnemonic: '푹신한 쿠션 모양을 떠올리며 "쿠(ku)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「く」의 연상 기법으로 알맞은 것은?',
        choices: ['쿠션', '나비', '바구니'],
        answer: 0
      },
      strokes: [
        { d: 'M 66 22 L 32 50 L 68 80', tip: '1획: 왼쪽으로 꺾였다가 오른쪽 아래로 뻗는 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '✈️', jp: 'くうこう', romaji: 'kuukou', meaning: '공항' },
        { emoji: '🚗', jp: 'くるま', romaji: 'kuruma', meaning: '자동차' },
        { emoji: '👟', jp: 'くつ', romaji: 'kutsu', meaning: '신발' },
        { emoji: '💊', jp: 'くすり', romaji: 'kusuri', meaning: '약' },
        { emoji: '🌏', jp: 'くに', romaji: 'kuni', meaning: '나라' }
      ],
      examples: [
        { jp: 'ばすで くうこうへ いきます。', romaji: 'basu de kuukou e ikimasu.', meaning: '버스로 공항에 갑니다.' },
        { jp: 'くるまを かります。', romaji: 'kuruma o karimasu.', meaning: '차를 빌립니다(렌터카).' },
        { jp: 'げんかんで くつを ぬぎます。', romaji: 'genkan de kutsu o nugimasu.', meaning: '현관에서 신발을 벗습니다.' },
        { jp: 'やっきょくで くすりを かいます。', romaji: 'yakkyoku de kusuri o kaimasu.', meaning: '약국에서 약을 삽니다.' },
        { jp: 'わたしの くには かんこくです。', romaji: 'watashi no kuni wa kankoku desu.', meaning: '제 나라는 한국입니다.' }
      ]
    },
    {
      id: 'h_ke',
      category: 'hiragana',
      row: 'か행',
      jp: 'け',
      romaji: 'ke',
      meaning: '케',
      pronTip: '"케"라고 명료하게 발음합니다.',
      mnemonic: '계산기 모양을 떠올리며 "케(ke)" 소리와 연결해 보세요.',
      mnemonicQuiz: {
        q: '「け」의 연상 기법으로 알맞은 것은?',
        choices: ['계산기', '사과', '그네'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 24 L 24 80', tip: '1획: 왼쪽 세로 획을 아래로 긋습니다.' },
        { d: 'M 18 46 C 36 44, 52 38, 54 54 C 54 66, 44 72, 36 68', tip: '2획: 왼쪽에서 뻗어 나와 둥글게 감습니다.' },
        { d: 'M 68 20 L 70 84', tip: '3획: 오른쪽 세로 획을 위에서 아래로 길게 긋습니다.' }
      ],
      words: [
        { emoji: '🍰', jp: 'けーき', romaji: 'keeki', meaning: '케이크' },
        { emoji: '⏰', jp: 'とけい', romaji: 'tokei', meaning: '시계' },
        { emoji: '📱', jp: 'けいたい', romaji: 'keitai', meaning: '휴대폰' },
        { emoji: '🏞️', jp: 'けしき', romaji: 'keshiki', meaning: '경치 / 풍경' },
        { emoji: '🌅', jp: 'けさ', romaji: 'kesa', meaning: '오늘 아침' }
      ],
      examples: [
        { jp: 'かふぇで けーきを たべます。', romaji: 'kafe de keeki o tabemasu.', meaning: '카페에서 케이크를 먹습니다.' },
        { jp: 'とけいを みて じかんを かくにんします。', romaji: 'tokei o mite jikan o kakunin shimasu.', meaning: '시계를 보고 시간을 확인합니다.' },
        { jp: 'けいたいで しゃしんを とります。', romaji: 'keitai de shashin o torimasu.', meaning: '휴대폰으로 사진을 찍습니다.' },
        { jp: 'やまの うえから けしきを みます。', romaji: 'yama no ue kara keshiki o mimasu.', meaning: '산 위에서 경치를 봅니다.' },
        { jp: 'けさ はやく おきました。', romaji: 'kesa hayaku okimashita.', meaning: '오늘 아침 일찍 일어났습니다.' }
      ]
    },
    {
      id: 'h_ko',
      category: 'hiragana',
      row: 'か행',
      jp: 'こ',
      romaji: 'ko',
      meaning: '코',
      pronTip: '"코"라고 가볍게 발음합니다.',
      mnemonic: '코끼리 등과 배 모양을 떠올리며 "코(ko)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「こ」의 연상 기법으로 알맞은 것은?',
        choices: ['코끼리 등과 배', '낚시바늘', '타조'],
        answer: 0
      },
      strokes: [
        { d: 'M 32 30 C 48 26, 66 28, 70 36', tip: '1획: 코끼리 등처럼 위쪽 곡선을 긋습니다.' },
        { d: 'M 28 62 C 28 76, 48 78, 72 72', tip: '2획: 코끼리 배처럼 아래쪽을 둥글게 긋습니다.' }
      ],
      words: [
        { emoji: '📍', jp: 'ここ', romaji: 'koko', meaning: '여기' },
        { emoji: '☕', jp: 'こーひー', romaji: 'koohii', meaning: '커피' },
        { emoji: '🏪', jp: 'こんびに', romaji: 'konbini', meaning: '편의점' },
        { emoji: '👶', jp: 'こども', romaji: 'kodomo', meaning: '어린이 / 아이' },
        { emoji: '🗣️', jp: 'ことば', romaji: 'kotoba', meaning: '말 / 단어' }
      ],
      examples: [
        { jp: 'ここは とうきょうえきです。', romaji: 'koko wa toukyoueki desu.', meaning: '여기는 도쿄역입니다.' },
        { jp: 'あさ こーひーを のみます。', romaji: 'asa koohii o nomimasu.', meaning: '아침에 커피를 마십니다.' },
        { jp: 'こんびにで みずを かいます。', romaji: 'konbini de mizu o kaimasu.', meaning: '편의점에서 물을 삽니다.' },
        { jp: 'こどもが こうえんで あそんでいます。', romaji: 'kodomo ga kouen de asonde imasu.', meaning: '아이가 공원에서 놀고 있습니다.' },
        { jp: 'にほんごの ことばを おぼえます。', romaji: 'nihongo no kotoba o oboemasu.', meaning: '일본어 단어를 외웁니다.' }
      ]
    },

    // ==================== 3. 사행 (さ~そ) ====================
    {
      id: 'h_sa',
      category: 'hiragana',
      row: 'さ행',
      jp: 'さ',
      romaji: 'sa',
      meaning: '사',
      pronTip: '혀끝을 윗잇몸 가까이 대고 "사"라고 맑게 발음합니다.',
      mnemonic: '사과 모양을 연상하며 "사(sa)" 발음과 연결해 보세요.',
      mnemonicQuiz: {
        q: '「さ」의 연상 기법으로 알맞은 것은?',
        choices: ['사과', '세면대', '누에'],
        answer: 0
      },
      strokes: [
        { d: 'M 24 30 L 76 28', tip: '1획: 위 가로선을 왼쪽에서 오른쪽으로 긋습니다.' },
        { d: 'M 22 50 L 76 46', tip: '2획: 두 번째 가로선을 긋습니다.' },
        { d: 'M 54 16 L 56 64 C 44 74, 34 78, 42 84 C 52 88, 66 82, 74 76', tip: '3획: 세로획을 내리고 사과 아래 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '🐟', jp: 'さかな', romaji: 'sakana', meaning: '생선 / 물고기' },
        { emoji: '🌸', jp: 'さくら', romaji: 'sakura', meaning: '벚꽃' },
        { emoji: '🥶', jp: 'さむい', romaji: 'samui', meaning: '춥다' },
        { emoji: '🚶', jp: 'さんぽ', romaji: 'sanpo', meaning: '산책' },
        { emoji: '🍶', jp: 'おさけ', romaji: 'osake', meaning: '술 / 사케' }
      ],
      examples: [
        { jp: 'しんせんな さかなを たべます。', romaji: 'shinsen na sakana o tabemasu.', meaning: '신선한 생선을 먹습니다.' },
        { jp: 'はるに さくらが さきます。', romaji: 'haru ni sakura ga sakimasu.', meaning: '봄에 벚꽃이 핍니다.' },
        { jp: 'ふゆの よるは とても さむいです。', romaji: 'fuyu no yoru wa totemo samui desu.', meaning: '겨울밤은 매우 춥습니다.' },
        { jp: 'まちを ゆっくり さんぽします。', romaji: 'machi o yukkuri sanpo shimasu.', meaning: '거리를 천천히 산책합니다.' },
        { jp: 'にほんの おさけを のみます。', romaji: 'nihon no osake o nomimasu.', meaning: '일본 술을 마십니다.' }
      ]
    },
    {
      id: 'h_shi',
      category: 'hiragana',
      row: 'さ행',
      jp: 'し',
      romaji: 'shi',
      meaning: '시',
      pronTip: '입술을 살짝 둥글게 하고 "시"라고 부드럽게 발음합니다.',
      mnemonic: '낚시바늘 모양을 떠올리며 "시(shi)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「し」의 연상 기법으로 알맞은 것은?',
        choices: ['낚시바늘', '스프링', '부추 앞부분'],
        answer: 0
      },
      strokes: [
        { d: 'M 38 18 C 34 44, 34 72, 48 80 C 60 86, 74 76, 78 64', tip: '1획: 낚시바늘처럼 위에서 아래로 내려와 오른쪽으로 휘어 올립니다.' }
      ],
      words: [
        { emoji: '🚄', jp: 'しんかんせん', romaji: 'shinkansen', meaning: '신칸센 (고속열차)' },
        { emoji: '🤍', jp: 'しろい', romaji: 'shiroi', meaning: '하얗다' },
        { emoji: '🧂', jp: 'しお', romaji: 'shio', meaning: '소금' },
        { emoji: '👇', jp: 'した', romaji: 'shita', meaning: '아래' },
        { emoji: '💼', jp: 'しごと', romaji: 'shigoto', meaning: '일 / 직업' }
      ],
      examples: [
        { jp: 'しんかんせんで おおさかへ いきます。', romaji: 'shinkansen de oosaka e ikimasu.', meaning: '신칸센으로 오사카에 갑니다.' },
        { jp: 'しろい しゃつを かいます。', romaji: 'shiroi shatsu o kaimasu.', meaning: '하얀 셔츠를 삽니다.' },
        { jp: 'しおらーめんを ちゅうもんします。', romaji: 'shioraamen o chuumon shimasu.', meaning: '시오(소금) 라멘을 주문합니다.' },
        { jp: 'てーぶるの したに かばんが あります。', romaji: 'teeburu no shita ni kaban ga arimasu.', meaning: '테이블 아래에 가방이 있습니다.' },
        { jp: 'まいにち しごとが いそがしいです。', romaji: 'mainichi shigoto ga isogashii desu.', meaning: '매일 일이 바쁩니다.' }
      ]
    },
    {
      id: 'h_su',
      category: 'hiragana',
      row: 'さ행',
      jp: 'す',
      romaji: 'su',
      meaning: '스',
      pronTip: '참고: \'스\'와 \'츠\'는 \'우\'보다 \'으\'에 가깝게 발음합니다.',
      mnemonic: '용수철 스프링 모양을 떠올리며 \'으\'에 가까운 \'스(su)\'를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「す」의 연상 기법과 발음 팁으로 알맞은 것은?',
        choices: ['스프링 (\'우\'보다 \'으\'에 가깝게 발음)', '소라 (강한 \'우\' 발음)', '테이프 (된소리 발음)'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 30 L 78 28', tip: '1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다.' },
        { d: 'M 56 16 L 56 56 C 56 68, 42 70, 42 58 C 42 46, 62 46, 62 64 C 62 78, 48 86, 36 88', tip: '2획: 세로로 내려와 스프링 고리를 감고 아래로 뻗습니다.' }
      ],
      words: [
        { emoji: '🍣', jp: 'すし', romaji: 'sushi', meaning: '초밥' },
        { emoji: '❤️', jp: 'すき', romaji: 'suki', meaning: '좋아함' },
        { emoji: '🙋', jp: 'すみません', romaji: 'sumimasen', meaning: '실례합니다 / 저기요 / 죄송합니다' },
        { emoji: '🪑', jp: 'すわる', romaji: 'suwaru', meaning: '앉다' },
        { emoji: '🤏', jp: 'すこし', romaji: 'sukoshi', meaning: '조금' }
      ],
      examples: [
        { jp: 'おすしを たべに いきます。', romaji: 'osushi o tabe ni ikimasu.', meaning: '초밥을 먹으러 갑니다.' },
        { jp: 'にほんの りょこうが すきです。', romaji: 'nihon no ryokou ga suki desu.', meaning: '일본 여행을 좋아합니다.' },
        { jp: 'すみません、えきは どこですか。', romaji: 'sumimasen, eki wa doko desu ka.', meaning: '저기요, 역은 어디입니까?' },
        { jp: 'まどがわの せきに すわります。', romaji: 'madogawa no seki ni suwarimasu.', meaning: '창가 자리에 앉습니다.' },
        { jp: 'にほんごが すこし はなせます。', romaji: 'nihongo ga sukoshi hanasemasu.', meaning: '일본어를 조금 말할 수 있습니다.' }
      ]
    },
    {
      id: 'h_se',
      category: 'hiragana',
      row: 'さ행',
      jp: 'せ',
      romaji: 'se',
      meaning: '세',
      pronTip: '"세"라고 깔끔하게 발음합니다.',
      mnemonic: '세면대 모양을 연상하며 "세(se)" 발음과 연결해 보세요.',
      mnemonicQuiz: {
        q: '「せ」의 연상 기법으로 알맞은 것은?',
        choices: ['세면대', '사과', '높은음자리표'],
        answer: 0
      },
      strokes: [
        { d: 'M 20 44 L 80 42', tip: '1획: 가로선을 긋습니다.' },
        { d: 'M 36 22 L 36 68 C 36 78, 52 80, 74 78', tip: '2획: 왼쪽 세로획을 내리고 세면대 바닥처럼 오른쪽으로 이어 긋습니다.' },
        { d: 'M 62 18 L 62 56', tip: '3획: 오른쪽 세로획을 위에서 아래로 긋습니다.' }
      ],
      words: [
        { emoji: '👩‍🏫', jp: 'せんせい', romaji: 'sensei', meaning: '선생님' },
        { emoji: '🌍', jp: 'せかい', romaji: 'sekai', meaning: '세계' },
        { emoji: '💺', jp: 'せき', romaji: 'seki', meaning: '자리 / 좌석' },
        { emoji: '📏', jp: 'せまい', romaji: 'semai', meaning: '좁다' },
        { emoji: '🧼', jp: 'せっけん', romaji: 'sekken', meaning: '비누' }
      ],
      examples: [
        { jp: 'せんせいに しつもんします。', romaji: 'sensei ni shitsumon shimasu.', meaning: '선생님께 질문합니다.' },
        { jp: 'せかいじゅうから かんこうきゃくが きます。', romaji: 'sekaijuu kara kankoukyaku ga kimasu.', meaning: '전 세계에서 관광객이 옵니다.' },
        { jp: 'この せきは あいていますか。', romaji: 'kono seki wa aite imasu ka.', meaning: '이 자리는 비어 있습니까?' },
        { jp: 'みちが せまいので きを つけます。', romaji: 'michi ga semai node ki o tsukemasu.', meaning: '길이 좁으니 조심합니다.' },
        { jp: 'せっけんで てを あらいます。', romaji: 'sekken de te o araimasu.', meaning: '비누로 손을 씻습니다.' }
      ]
    },
    {
      id: 'h_so',
      category: 'hiragana',
      row: 'さ행',
      jp: 'そ',
      romaji: 'so',
      meaning: '소',
      pronTip: '"소"라고 또렷하게 발음합니다.',
      mnemonic: '소라 껍질 모양을 떠올리며 "소(so)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「そ」의 연상 기법으로 알맞은 것은?',
        choices: ['소라', '오리', '토끼 귀'],
        answer: 0
      },
      strokes: [
        { d: 'M 28 24 L 68 24 L 34 52 C 52 50, 72 54, 70 68 C 68 80, 48 84, 34 78', tip: '1획: 지그재그와 소라 곡선을 한 획으로 이어 씁니다.' }
      ],
      words: [
        { emoji: '🌌', jp: 'そら', romaji: 'sora', meaning: '하늘' },
        { emoji: '🚪', jp: 'そと', romaji: 'soto', meaning: '밖' },
        { emoji: '👉', jp: 'そこ', romaji: 'soko', meaning: '거기' },
        { emoji: '🍜', jp: 'そば', romaji: 'soba', meaning: '메밀국수 / 곁' },
        { emoji: '🧹', jp: 'そうじ', romaji: 'souji', meaning: '청소' }
      ],
      examples: [
        { jp: 'きょうは そらが あおいです。', romaji: 'kyou wa sora ga aoi desu.', meaning: '오늘은 하늘이 파랗습니다.' },
        { jp: 'そとは あめが ふっています。', romaji: 'soto wa ame ga futte imasu.', meaning: '밖은 비가 내리고 있습니다.' },
        { jp: 'えきは すぐ そこです。', romaji: 'eki wa sugu soko desu.', meaning: '역은 바로 거기입니다.' },
        { jp: 'おひるに そばを たべます。', romaji: 'ohiru ni soba o tabemasu.', meaning: '점심에 메밀국수를 먹습니다.' },
        { jp: 'ほてるの へやを そうじします。', romaji: 'hoteru no heya o souji shimasu.', meaning: '호텔 방을 청소합니다.' }
      ]
    },

    // ==================== 4. 타행 (た~と) ====================
    {
      id: 'h_ta',
      category: 'hiragana',
      row: 'た행',
      jp: 'た',
      romaji: 'ta',
      meaning: '타',
      pronTip: '"타"라고 발음합니다.',
      mnemonic: '타조의 목과 몸통 모양을 떠올리며 "타(ta)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「た」의 연상 기법으로 알맞은 것은?',
        choices: ['타조', '치타', '테이프'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 34 L 74 30', tip: '1획: 가로선을 왼쪽에서 오른쪽으로 긋습니다.' },
        { d: 'M 48 16 L 24 80', tip: '2획: 왼쪽 아래로 길게 사선 획을 긋습니다.' },
        { d: 'M 52 50 C 62 46, 74 48, 76 54', tip: '3획: 오른쪽 위 짧은 곡선을 긋습니다.' },
        { d: 'M 48 64 C 54 76, 68 80, 78 76', tip: '4획: 오른쪽 아래 곡선을 부드럽게 이어 씁니다.' }
      ],
      words: [
        { emoji: '🍽️', jp: 'たべる', romaji: 'taberu', meaning: '먹다' },
        { emoji: '🗼', jp: 'たかい', romaji: 'takai', meaning: '높다 / 비싸다' },
        { emoji: '😆', jp: 'たのしい', romaji: 'tanoshii', meaning: '즐겁다' },
        { emoji: '🚕', jp: 'たくしー', romaji: 'takushii', meaning: '택시' },
        { emoji: '🥚', jp: 'たまご', romaji: 'tamago', meaning: '달걀 / 계란' }
      ],
      examples: [
        { jp: 'おいしい りょうりを たべます。', romaji: 'oishii ryouri o tabemasu.', meaning: '맛있는 요리를 먹습니다.' },
        { jp: 'とうきょうたわーは とても たかいです。', romaji: 'toukyoutawaa wa totemo takai desu.', meaning: '도쿄타워는 매우 높습니다.' },
        { jp: 'にほんの りょこうは たのしいです。', romaji: 'nihon no ryokou wa tanoshii desu.', meaning: '일본 여행은 즐겁습니다.' },
        { jp: 'えきから たくしーに のります。', romaji: 'eki kara takushii ni norimasu.', meaning: '역에서 택시를 탑니다.' },
        { jp: 'あさごはんに たまごを たべます。', romaji: 'asagohan ni tamago o tabemasu.', meaning: '아침밥으로 달걀을 먹습니다.' }
      ]
    },
    {
      id: 'h_chi',
      category: 'hiragana',
      row: 'た행',
      jp: 'ち',
      romaji: 'chi',
      meaning: '치',
      pronTip: '"치"라고 발음합니다.',
      mnemonic: '치타의 움직임과 옆모습을 떠올리며 "치(chi)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「ち」의 연상 기법으로 알맞은 것은?',
        choices: ['치타', '타조', '부추 앞부분'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 28 L 72 24', tip: '1획: 가로선을 긋습니다.' },
        { d: 'M 48 14 L 44 48 C 58 42, 74 46, 74 64 C 74 78, 56 84, 38 78', tip: '2획: 세로로 내려온 뒤 치타 곡선처럼 감아 씁니다.' }
      ],
      words: [
        { emoji: '🗺️', jp: 'ちず', romaji: 'chizu', meaning: '지도' },
        { emoji: '🚇', jp: 'ちかてつ', romaji: 'chikatetsu', meaning: '지하철' },
        { emoji: '📍', jp: 'ちかい', romaji: 'chikai', meaning: '가깝다' },
        { emoji: '🐭', jp: 'ちいさい', romaji: 'chiisai', meaning: '작다' },
        { emoji: '👨', jp: 'ちち', romaji: 'chichi', meaning: '아버지' }
      ],
      examples: [
        { jp: 'ちずを みて ほてるを さがします。', romaji: 'chizu o mite hoteru o sagashimasu.', meaning: '지도를 보고 호텔을 찾습니다.' },
        { jp: 'ちかてつに のって しんじゅくへ いきます。', romaji: 'chikatetsu ni notte shinjuku e ikimasu.', meaning: '지하철을 타고 신주쿠에 갑니다.' },
        { jp: 'ほてるは えきから ちかいです。', romaji: 'hoteru wa eki kara chikai desu.', meaning: '호텔은 역에서 가깝습니다.' },
        { jp: 'ちいさい おみやげを いくつか かいます。', romaji: 'chiisai omiyage o ikutsuka kaimasu.', meaning: '작은 기념품을 몇 개 삽니다.' },
        { jp: 'ちちは かいしゃいんです。', romaji: 'chichi wa kaishain desu.', meaning: '아버지는 회사원입니다.' }
      ]
    },
    {
      id: 'h_tsu',
      category: 'hiragana',
      row: 'た행',
      jp: 'つ',
      romaji: 'tsu',
      meaning: '츠',
      pronTip: '참고: \'스\'와 \'츠\'는 \'우\'보다 \'으\'에 가깝게 발음합니다.',
      mnemonic: '부추 앞부분 모양을 떠올리며 \'으\'에 가까운 \'츠(tsu)\'를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「つ」의 연상 기법과 발음 팁으로 알맞은 것은?',
        choices: ['부추 앞부분 (\'우\'보다 \'으\'에 가깝게 발음)', '토끼 귀 (긴 모음 발음)', '나비 (받침 발음)'],
        answer: 0
      },
      strokes: [
        { d: 'M 24 38 C 46 28, 76 32, 74 56 C 72 72, 54 80, 38 84', tip: '1획: 부추 앞부분 곡선처럼 부드럽게 휘어 감아 내립니다.' }
      ],
      words: [
        { emoji: '🧊', jp: 'つめたい', romaji: 'tsumetai', meaning: '차갑다' },
        { emoji: '😫', jp: 'つかれる', romaji: 'tsukareru', meaning: '피곤하다' },
        { emoji: '➡️', jp: 'つぎ', romaji: 'tsugi', meaning: '다음' },
        { emoji: '🌙', jp: 'つき', romaji: 'tsuki', meaning: '달' },
        { emoji: '📱', jp: 'つかう', romaji: 'tsukau', meaning: '사용하다 / 쓰다' }
      ],
      examples: [
        { jp: 'つめたい おちゃを ください。', romaji: 'tsumetai ocha o kudasai.', meaning: '차가운 녹차 주세요.' },
        { jp: 'きょうは すこし つかれました。', romaji: 'kyou wa sukoshi tsukaremashita.', meaning: '오늘은 조금 피곤합니다.' },
        { jp: 'つぎの えきで おります。', romaji: 'tsugi no eki de orimasu.', meaning: '다음 역에서 내립니다.' },
        { jp: 'よぞらに きれいな つきが でています。', romaji: 'yozora ni kirei na tsuki ga dete imasu.', meaning: '밤하늘에 예쁜 달이 떠 있습니다.' },
        { jp: 'ここで くれじっとかーどを つかえますか。', romaji: 'koko de kurejittokaado o tsukaemasu ka.', meaning: '여기서 신용카드를 사용할 수 있습니까?' }
      ]
    },
    {
      id: 'h_te',
      category: 'hiragana',
      row: 'た행',
      jp: 'て',
      romaji: 'te',
      meaning: '테',
      pronTip: '"테"라고 발음합니다.',
      mnemonic: '테이프 모양을 떠올리며 "테(te)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「て」의 연상 기법으로 알맞은 것은?',
        choices: ['테이프', '바구니', '그네'],
        answer: 0
      },
      strokes: [
        { d: 'M 24 28 C 46 24, 66 22, 76 22 C 56 34, 42 52, 44 68 C 46 80, 60 82, 72 78', tip: '1획: 테이프가 풀리듯 가로로 뻗은 뒤 아래 곡선으로 이어 씁니다.' }
      ],
      words: [
        { emoji: '🌤️', jp: 'てんき', romaji: 'tenki', meaning: '날씨' },
        { emoji: '✋', jp: 'て', romaji: 'te', meaning: '손' },
        { emoji: '🍽️', jp: 'てーぶる', romaji: 'teeburu', meaning: '테이블 / 식탁' },
        { emoji: '✉️', jp: 'てがみ', romaji: 'tegami', meaning: '편지' },
        { emoji: '🤝', jp: 'てつだう', romaji: 'tetsudau', meaning: '돕다' }
      ],
      examples: [
        { jp: 'あしたは いい てんきに なるでしょう。', romaji: 'ashita wa ii tenki ni naru deshou.', meaning: '내일은 좋은 날씨가 되겠지요.' },
        { jp: 'ごはんの まえに てを あらいます。', romaji: 'gohan no mae ni te o araimasu.', meaning: '식사 전에 손을 씻습니다.' },
        { jp: 'まどがわの てーぶるに あんないします。', romaji: 'madogawa no teeburu ni annai shimasu.', meaning: '창가 테이블로 안내합니다.' },
        { jp: 'ともだちに てがみを かきます。', romaji: 'tomodachi ni tegami o kakimasu.', meaning: '친구에게 편지를 씁니다.' },
        { jp: 'にもつを もつのを てつだいます。', romaji: 'nimotsu o motsu no o tetsudaimasu.', meaning: '짐 드는 것을 도와줍니다.' }
      ]
    },
    {
      id: 'h_to',
      category: 'hiragana',
      row: 'た행',
      jp: 'と',
      romaji: 'to',
      meaning: '토',
      pronTip: '"토"라고 발음합니다.',
      mnemonic: '토끼 귀 모양을 떠올리며 "토(to)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「と」의 연상 기법으로 알맞은 것은?',
        choices: ['토끼 귀', '오리', '높은음자리표'],
        answer: 0
      },
      strokes: [
        { d: 'M 42 18 L 42 54 C 58 46, 74 52, 74 66 C 74 78, 54 84, 36 76 C 26 70, 28 56, 42 52', tip: '1획: 세로획을 내린 뒤 토끼 귀 곡선을 감아 씁니다.' }
      ],
      words: [
        { emoji: '🚻', jp: 'といれ', romaji: 'toire', meaning: '화장실' },
        { emoji: '🧑‍🤝‍🧑', jp: 'ともだち', romaji: 'tomodachi', meaning: '친구' },
        { emoji: '🏨', jp: 'とまる', romaji: 'tomaru', meaning: '묵다 / 숙박하다 / 멈추다' },
        { emoji: '⏰', jp: 'とけい', romaji: 'tokei', meaning: '시계' },
        { emoji: '🐦', jp: 'とり', romaji: 'tori', meaning: '새' }
      ],
      examples: [
        { jp: 'すみません、といれは どこですか。', romaji: 'sumimasen, toire wa doko desu ka.', meaning: '실례합니다, 화장실은 어디입니까?' },
        { jp: 'ともだちと いっしょに かいものを します。', romaji: 'tomodachi to issho ni kaimono o shimasu.', meaning: '친구와 함께 쇼핑을 합니다.' },
        { jp: 'えきの まえの ほてるに とまります。', romaji: 'eki no mae no hoteru ni tomarimasu.', meaning: '역 앞 호텔에 묵습니다.' },
        { jp: 'とけいの まえで まちあわせをします。', romaji: 'tokei no mae de machiawase o shimasu.', meaning: '시계 앞에서 만나기로 합니다.' },
        { jp: 'こうえんに とりが たくさん います。', romaji: 'kouen ni tori ga takusan imasu.', meaning: '공원에 새가 많이 있습니다.' }
      ]
    },

    // ==================== 5. 나행 (な~の) ====================
    {
      id: 'h_na',
      category: 'hiragana',
      row: 'な행',
      jp: 'な',
      romaji: 'na',
      meaning: '나',
      pronTip: '"나"라고 맑게 발음합니다.',
      mnemonic: '나비 모양을 떠올리며 "나(na)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「な」의 연상 기법으로 알맞은 것은?',
        choices: ['나비', '바구니', '누에'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 30 L 62 28', tip: '1획: 가로선을 긋습니다.' },
        { d: 'M 42 16 L 28 78', tip: '2획: 위에서 아래로 길게 긋습니다.' },
        { d: 'M 62 42 C 74 44, 78 58, 70 68 C 62 76, 46 72, 46 62 C 46 54, 60 52, 74 60', tip: '3획: 오른쪽에 나비 날개 곡선을 긋습니다.' },
        { d: 'M 66 20 L 72 26', tip: '4획: 오른쪽 위에 점을 찍습니다.' }
      ],
      words: [
        { emoji: '🏷️', jp: 'なまえ', romaji: 'namae', meaning: '이름' },
        { emoji: '📦', jp: 'なか', romaji: 'naka', meaning: '안 / 속' },
        { emoji: '☀️', jp: 'なつ', romaji: 'natsu', meaning: '여름' },
        { emoji: '🍲', jp: 'なべ', romaji: 'nabe', meaning: '전골 / 냄비' },
        { emoji: '📏', jp: 'ながい', romaji: 'nagai', meaning: '길다' }
      ],
      examples: [
        { jp: 'ここに おなまえを かいて ください。', romaji: 'koko ni onamae o kaite kudasai.', meaning: '여기에 성함을 적어 주세요.' },
        { jp: 'かばんの なかを みせます。', romaji: 'kaban no naka o misemasu.', meaning: '가방 안을 보여줍니다.' },
        { jp: 'なつやすみに ほっかいどうへ いきます。', romaji: 'natsuyasumi ni hokkaidou e ikimasu.', meaning: '여름방학에 홋카이도에 갑니다.' },
        { jp: 'ふゆに あたたかい なべを たべます。', romaji: 'fuyu ni atatakai nabe o tabemasu.', meaning: '겨울에 따뜻한 전골을 먹습니다.' },
        { jp: 'しんかんせんで ながい とんねるを とおります。', romaji: 'shinkansen de nagai tonneru o toorimasu.', meaning: '신칸센으로 긴 터널을 지나갑니다.' }
      ]
    },
    {
      id: 'h_ni',
      category: 'hiragana',
      row: 'な행',
      jp: 'に',
      romaji: 'ni',
      meaning: '니',
      pronTip: '"니"라고 발음합니다.',
      mnemonic: '바구니 모양을 떠올리며 "니(ni)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「に」의 연상 기법으로 알맞은 것은?',
        choices: ['바구니', '나비', '그네'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 24 L 24 80', tip: '1획: 왼쪽 세로 획을 아래로 긋습니다.' },
        { d: 'M 46 30 L 74 28', tip: '2획: 오른쪽 위 가로선을 긋습니다.' },
        { d: 'M 46 68 C 56 76, 72 76, 80 70', tip: '3획: 바구니 아래쪽 곡선을 부드럽게 긋습니다.' }
      ],
      words: [
        { emoji: '🇯🇵', jp: 'にほん', romaji: 'nihon', meaning: '일본' },
        { emoji: '🧳', jp: 'にもつ', romaji: 'nimotsu', meaning: '짐 / 수하물' },
        { emoji: '🥩', jp: 'にく', romaji: 'niku', meaning: '고기' },
        { emoji: '☀️', jp: 'にちようび', romaji: 'nichiyoubi', meaning: '일요일' },
        { emoji: '🥕', jp: 'にんじん', romaji: 'ninjin', meaning: '당근' }
      ],
      examples: [
        { jp: 'にほんの たべものは おいしいです。', romaji: 'nihon no tabemono wa oishii desu.', meaning: '일본 음식은 맛있습니다.' },
        { jp: 'ほてるに にもつを あずけます。', romaji: 'hoteru ni nimotsu o azukemasu.', meaning: '호텔에 짐을 맡깁니다.' },
        { jp: 'やきにくやで おいしい にくを たべます。', romaji: 'yakinikuya de oishii niku o tabemasu.', meaning: '고깃집에서 맛있는 고기를 먹습니다.' },
        { jp: 'にちようびに かんこうに いきます。', romaji: 'nichiyoubi ni kankou ni ikimasu.', meaning: '일요일에 관광하러 갑니다.' },
        { jp: 'かれーに にんじんを いれます。', romaji: 'karee ni ninjin o iremasu.', meaning: '카레에 당근을 넣습니다.' }
      ]
    },
    {
      id: 'h_nu',
      category: 'hiragana',
      row: 'な행',
      jp: 'ぬ',
      romaji: 'nu',
      meaning: '누',
      pronTip: '"누"라고 발음합니다.',
      mnemonic: '누에 모양을 떠올리며 "누(nu)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「ぬ」의 연상 기법으로 알맞은 것은?',
        choices: ['누에', '높은음자리표', '카메라'],
        answer: 0
      },
      strokes: [
        { d: 'M 36 22 L 32 76', tip: '1획: 세로획을 아래로 긋습니다.' },
        { d: 'M 20 40 C 44 34, 74 36, 74 56 C 74 70, 56 76, 48 66 C 42 58, 56 48, 66 58 C 74 68, 66 82, 54 84', tip: '2획: 가로선과 누에 고리 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '👟', jp: 'ぬぐ', romaji: 'nugu', meaning: '벗다 (신발·옷 등)' },
        { emoji: '🧸', jp: 'ぬいぐるみ', romaji: 'nuigurumi', meaning: '봉제 인형' },
        { emoji: '🐶', jp: 'いぬ', romaji: 'inu', meaning: '개 / 강아지' },
        { emoji: '🧵', jp: 'ぬう', romaji: 'nuu', meaning: '꿰매다 / 바느질하다' }
      ],
      examples: [
        { jp: 'りょかんの いりぐちで くつを ぬぎます。', romaji: 'ryokan no iriguchi de kutsu o nugimasu.', meaning: '료칸 입구에서 신발을 벗습니다.' },
        { jp: 'おみやげに ぬいぐるみを かいます。', romaji: 'omiyage ni nuigurumi o kaimasu.', meaning: '기념품으로 인형을 삽니다.' },
        { jp: 'こうえんで いぬが はしっています。', romaji: 'kouen de inu ga hashitte imasu.', meaning: '공원에서 강아지가 달리고 있습니다.' },
        { jp: 'とれた ぼたんを ぬいます。', romaji: 'toreta botan o nuimasu.', meaning: '떨어진 단추를 꿰맵니다.' }
      ]
    },
    {
      id: 'h_ne',
      category: 'hiragana',
      row: 'な행',
      jp: 'ね',
      romaji: 'ne',
      meaning: '네',
      pronTip: '"네"라고 발음합니다.',
      mnemonic: '그네 모양을 떠올리며 "네(ne)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「ね」의 연상 기법으로 알맞은 것은?',
        choices: ['그네', '나비', '오리'],
        answer: 0
      },
      strokes: [
        { d: 'M 42 16 L 42 80', tip: '1획: 세로 기둥 획을 아래로 긋습니다.' },
        { d: 'M 22 34 C 42 32, 68 28, 72 34 C 74 42, 42 58, 26 68 C 44 56, 68 54, 72 68 C 74 78, 64 82, 58 76', tip: '2획: 그네 줄과 흔들리는 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '😴', jp: 'ねる', romaji: 'neru', meaning: '자다' },
        { emoji: '🏷️', jp: 'ねだん', romaji: 'nedan', meaning: '가격 / 값' },
        { emoji: '🐱', jp: 'ねこ', romaji: 'neko', meaning: '고양이' },
        { emoji: '👔', jp: 'ねくたい', romaji: 'nekutai', meaning: '넥타이' }
      ],
      examples: [
        { jp: 'つかれたので はやく ねます。', romaji: 'tsukareta node hayaku nemasu.', meaning: '피곤해서 일찍 잡니다.' },
        { jp: 'この ふくの ねだんを みます。', romaji: 'kono fuku no nedan o mimasu.', meaning: '이 옷의 가격을 봅니다.' },
        { jp: 'まちで かわいい ねこを みました。', romaji: 'machi de kawaii neko o mimashita.', meaning: '거리에서 귀여운 고양이를 보았습니다.' },
        { jp: 'ちちに ねくたいを かいます。', romaji: 'chichi ni nekutai o kaimasu.', meaning: '아버지께 넥타이를 삽니다.' }
      ]
    },
    {
      id: 'h_no',
      category: 'hiragana',
      row: 'な행',
      jp: 'の',
      romaji: 'no',
      meaning: '노',
      pronTip: '"노"라고 발음합니다.',
      mnemonic: '높은음자리표 곡선을 떠올리며 "노(no)"를 기억해 보세요.',
      mnemonicQuiz: {
        q: '「の」의 연상 기법으로 알맞은 것은?',
        choices: ['높은음자리표', '사과', '쿠션'],
        answer: 0
      },
      strokes: [
        { d: 'M 54 24 C 36 24, 22 40, 24 58 C 26 72, 42 74, 56 64 C 70 54, 76 34, 62 24 C 54 18, 46 20, 40 24', tip: '1획: 높은음자리표처럼 한 획으로 둥글게 감아 씁니다.' }
      ],
      words: [
        { emoji: '🚃', jp: 'のる', romaji: 'noru', meaning: '타다' },
        { emoji: '🥤', jp: 'のむ', romaji: 'nomu', meaning: '마시다' },
        { emoji: '🥛', jp: 'のみもの', romaji: 'nomimono', meaning: '마실 것 / 음료' },
        { emoji: '🚉', jp: 'のりば', romaji: 'noriba', meaning: '타는 곳 / 승강장' },
        { emoji: '🍙', jp: 'のり', romaji: 'nori', meaning: '김' }
      ],
      examples: [
        { jp: 'えきから でんしゃに のります。', romaji: 'eki kara densha ni norimasu.', meaning: '역에서 전철을 탑니다.' },
        { jp: 'つめたい みずを のみます。', romaji: 'tsumetai mizu o nomimasu.', meaning: '차가운 물을 마십니다.' },
        { jp: 'じどうはんばいきで のみものを かいます。', romaji: 'jidouhanbaiki de nomimono o kaimasu.', meaning: '자판기에서 음료를 삽니다.' },
        { jp: 'ばすの のりばは どこですか。', romaji: 'basu no noriba wa doko desu ka.', meaning: '버스 타는 곳은 어디입니까?' },
        { jp: 'おにぎりに のりを まきます。', romaji: 'onigiri ni nori o makimasu.', meaning: '주먹밥에 김을 쌉니다.' }
      ]
    },

    // ==================== 6. 하행 (は~ほ) ====================
    {
      id: 'h_ha',
      category: 'hiragana',
      row: 'は행',
      jp: 'は',
      romaji: 'ha',
      meaning: '하',
      pronTip: '입을 벌려 "하"라고 가볍게 발음합니다.',
      mnemonic: '할아버지 지팡이 모양을 연상합니다.',
      mnemonicQuiz: {
        q: '「は」의 연상 기법으로 알맞은 것은?',
        choices: ['할아버지 지팡이 모양', '히틀러의 코 모양', '호랑이 이마의 무늬'],
        answer: 0
      },
      strokes: [
        { d: 'M 24 22 L 22 80', tip: '1획: 왼쪽 세로 획을 위에서 아래로 긋습니다.' },
        { d: 'M 38 42 L 74 38', tip: '2획: 지팡이 손잡이 위 가로선을 긋습니다.' },
        { d: 'M 62 24 L 64 68 C 64 78, 46 80, 42 70 C 38 62, 56 56, 76 66', tip: '3획: 지팡이 대와 곡선 부분을 이어 씁니다.' }
      ],
      words: [
        { emoji: '🥢', jp: 'はし', romaji: 'hashi', meaning: '젓가락 / 다리' },
        { emoji: '🌸', jp: 'はな', romaji: 'hana', meaning: '꽃 / 코' },
        { emoji: '☀️', jp: 'はれ', romaji: 'hare', meaning: '맑음' },
        { emoji: '🏃', jp: 'はしる', romaji: 'hashiru', meaning: '달리다' },
        { emoji: '⏰', jp: 'はやい', romaji: 'hayai', meaning: '빠르다 / 이르다' }
      ],
      examples: [
        { jp: 'はしで さらだを たべます。', romaji: 'hashi de sarada o tabemasu.', meaning: '젓가락으로 샐러드를 먹습니다.' },
        { jp: 'こうえんに きれいな はなが さいています。', romaji: 'kouen ni kirei na hana ga saite imasu.', meaning: '공원에 예쁜 꽃이 피어 있습니다.' },
        { jp: 'きょうは はれで とても あたたかいです。', romaji: 'kyou wa hare de totemo atatakai desu.', meaning: '오늘은 맑아서 매우 따뜻합니다.' },
        { jp: 'あぶないですから ほーむを はしりません。', romaji: 'abunai desu kara hoomu o hashirimasen.', meaning: '위험하므로 승강장을 달리지 않습니다.' },
        { jp: 'しんかんせんは とても はやいです。', romaji: 'shinkansen wa totemo hayai desu.', meaning: '신칸센은 매우 빠릅니다.' }
      ]
    },
    {
      id: 'h_hi',
      category: 'hiragana',
      row: 'は행',
      jp: 'ひ',
      romaji: 'hi',
      meaning: '히',
      pronTip: '"히"라고 발음합니다.',
      mnemonic: '히틀러의 코 모양을 본떠 기억합니다.',
      mnemonicQuiz: {
        q: '「ひ」의 연상 기법으로 알맞은 것은?',
        choices: ['히틀러의 코 모양', '계란 프라이 모양', '할아버지 지팡이 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 26 C 38 22, 46 28, 38 46 C 30 62, 34 78, 52 78 C 68 78, 76 66, 76 54', tip: '1획: 코 모양 곡선을 부드럽게 이어 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '✈️', jp: 'ひこうき', romaji: 'hikouki', meaning: '비행기' },
        { emoji: '⬅️', jp: 'ひだり', romaji: 'hidari', meaning: '왼쪽' },
        { emoji: '👤', jp: 'ひと', romaji: 'hito', meaning: '사람' },
        { emoji: '🕛', jp: 'ひるごはん', romaji: 'hirugohan', meaning: '점심밥' },
        { emoji: '🏟️', jp: 'ひろい', romaji: 'hiroi', meaning: '넓다' }
      ],
      examples: [
        { jp: 'ひこうきで とうきょうへ いきます。', romaji: 'hikouki de toukyou e ikimasu.', meaning: '비행기로 도쿄에 갑니다.' },
        { jp: 'つぎの しんごうを ひだりに まがります。', romaji: 'tsugi no shingou o hidari ni magarimasu.', meaning: '다음 신호등에서 왼쪽으로 돕니다.' },
        { jp: 'えきの まえに ひとが たくさん います。', romaji: 'eki no mae ni hito ga takusan imasu.', meaning: '역 앞에 사람이 많이 있습니다.' },
        { jp: 'しぶやで ひるごはんを たべます。', romaji: 'shibuya de hirugohan o tabemasu.', meaning: '시부야에서 점심밥을 먹습니다.' },
        { jp: 'この ほてるの へやは ひろいです。', romaji: 'kono hoteru no heya wa hiroi desu.', meaning: '이 호텔 방은 넓습니다.' }
      ]
    },
    {
      id: 'h_fu',
      category: 'hiragana',
      row: 'は행',
      jp: 'ふ',
      romaji: 'fu',
      meaning: '후',
      pronTip: '윗입술과 아랫입술을 살짝 다가가게 하며 "후"라고 부드럽게 발음합니다.',
      mnemonic: '계란 프라이(노른자 2개) 모양과 비슷합니다.',
      mnemonicQuiz: {
        q: '「ふ」의 연상 기법으로 알맞은 것은?',
        choices: ['계란 프라이(노른자 2개) 모양', '산 모양', '호랑이 이마의 무늬'],
        answer: 0
      },
      strokes: [
        { d: 'M 44 18 C 52 16, 58 20, 52 26', tip: '1획: 위쪽 노른자 부분을 짧게 긋습니다.' },
        { d: 'M 24 66 C 32 48, 56 44, 62 62 C 66 74, 52 84, 38 78', tip: '2획: 아래쪽 노른자 곡선을 둥글게 그립니다.' },
        { d: 'M 20 38 C 24 32, 30 34, 28 40', tip: '3획: 왼쪽 작은 점을 찍습니다.' },
        { d: 'M 72 36 C 78 36, 82 42, 78 46', tip: '4획: 오른쪽 작은 점을 찍습니다.' }
      ],
      words: [
        { emoji: '🗻', jp: 'ふじさん', romaji: 'fujisan', meaning: '후지산' },
        { emoji: '🛍️', jp: 'ふくろ', romaji: 'fukuro', meaning: '봉투 / 주머니' },
        { emoji: '👕', jp: 'ふく', romaji: 'fuku', meaning: '옷 / 의복' },
        { emoji: '❄️', jp: 'ふゆ', romaji: 'fuyu', meaning: '겨울' },
        { emoji: '🚢', jp: 'ふね', romaji: 'fune', meaning: '배 / 선박' },
        { emoji: '🌧️', jp: 'ふる', romaji: 'furu', meaning: '(비·눈이) 내리다' }
      ],
      examples: [
        { jp: 'しんかんせんから ふじさんが みえます。', romaji: 'shinkansen kara fujisan ga miemasu.', meaning: '신칸센에서 후지산이 보입니다.' },
        { jp: 'れじぶくろを ひとつ ください。', romaji: 'rejibukuro o hitotsu kudasai.', meaning: '비닐봉투 하나 주세요.' },
        { jp: 'おみせで あたらしい ふくを かいます。', romaji: 'omise de atarashii fuku o kaimasu.', meaning: '가게에서 새 옷을 삽니다.' },
        { jp: 'ふゆは おんせんが きもちいいです。', romaji: 'fuyu wa onsen ga kimochi ii desu.', meaning: '겨울에는 온천이 기분 좋습니다.' },
        { jp: 'ふねに のって しまへ いきます。', romaji: 'fune ni notte shima e ikimasu.', meaning: '배를 타고 섬에 갑니다.' },
        { jp: 'ごごから あめが ふります。', romaji: 'gogo kara ame ga furimasu.', meaning: '오후부터 비가 내립니다.' }
      ]
    },
    {
      id: 'h_he',
      category: 'hiragana',
      row: 'は행',
      jp: 'へ',
      romaji: 'he',
      meaning: '헤',
      pronTip: '"헤"라고 발음합니다.',
      mnemonic: '헤엄치는 사람의 모습이나 산 모양을 떠올립니다.',
      mnemonicQuiz: {
        q: '「へ」의 연상 기법으로 알맞은 것은?',
        choices: ['헤엄치는 사람의 모습이나 산 모양', '할아버지 지팡이 모양', '히틀러의 코 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 20 68 L 46 34 L 80 68', tip: '1획: 산 능선처럼 올라갔다가 내려오는 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '🚪', jp: 'へや', romaji: 'heya', meaning: '방' },
        { emoji: '➡️', jp: '〜へ', romaji: '~e', meaning: '~으로 / ~에 (방향 조사)' },
        { emoji: '✏️', jp: 'へた', romaji: 'heta', meaning: '서투름 / 못함' },
        { emoji: '😲', jp: 'へん', romaji: 'hen', meaning: '이상함 / 이상하다' },
        { emoji: '🕊️', jp: 'へいわ', romaji: 'heiwa', meaning: '평화' }
      ],
      examples: [
        { jp: 'ほてるの へやに はいります。', romaji: 'hoteru no heya ni hairimasu.', meaning: '호텔 방에 들어갑니다.' },
        { jp: 'あした きょうとへ いきます。', romaji: 'ashita kyouto e ikimasu.', meaning: '내일 교토로 갑니다.' },
        { jp: 'わたしは うたが へたです。', romaji: 'watashi wa uta ga heta desu.', meaning: '저는 노래를 못합니다.' },
        { jp: 'へんな おとが きこえます。', romaji: 'hen na oto ga kikoemasu.', meaning: '이상한 소리가 들립니다.' },
        { jp: 'へいわな こうえんを さんぽします。', romaji: 'heiwa na kouen o sanpo shimasu.', meaning: '평화로운 공원을 산책합니다.' }
      ]
    },
    {
      id: 'h_ho',
      category: 'hiragana',
      row: 'は행',
      jp: 'ほ',
      romaji: 'ho',
      meaning: '호',
      pronTip: '"호"라고 발음합니다.',
      mnemonic: '호랑이 이마의 무늬를 연상합니다.',
      mnemonicQuiz: {
        q: '「ほ」의 연상 기법으로 알맞은 것은?',
        choices: ['호랑이 이마의 무늬', '계란 프라이 모양', '산 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 24 20 L 22 82', tip: '1획: 왼쪽 세로 획을 아래로 긋습니다.' },
        { d: 'M 36 30 L 76 28', tip: '2획: 위 가로선을 긋습니다.' },
        { d: 'M 36 46 L 76 44', tip: '3획: 아래 가로선을 긋습니다.' },
        { d: 'M 60 16 L 62 70 C 62 80, 44 82, 40 72 C 36 64, 54 58, 76 68', tip: '4획: 세로획과 호랑이 무늬 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '🏨', jp: 'ほてる', romaji: 'hoteru', meaning: '호텔' },
        { emoji: '📕', jp: 'ほん', romaji: 'hon', meaning: '책' },
        { emoji: '🥺', jp: 'ほしい', romaji: 'hoshii', meaning: '갖고 싶다 / 원하다' },
        { emoji: '⭐', jp: 'ほし', romaji: 'hoshi', meaning: '별' },
        { emoji: '📖', jp: 'ほんや', romaji: 'honya', meaning: '서점' }
      ],
      examples: [
        { jp: 'えきの ちかくの ほてるに とまります。', romaji: 'eki no chikaku no hoteru ni tomarimasu.', meaning: '역 근처 호텔에 묵습니다.' },
        { jp: 'ひこうきの なかで ほんを よみます。', romaji: 'hikouki no naka de hon o yomimasu.', meaning: '비행기 안에서 책을 읽습니다.' },
        { jp: 'あたらしい かばんが ほしいです。', romaji: 'atarashii kaban ga hoshii desu.', meaning: '새 가방을 갖고 싶습니다.' },
        { jp: 'よるに ほしが きれいに みえます。', romaji: 'yoru ni hoshi ga kirei ni miemasu.', meaning: '밤에 별이 예쁘게 보입니다.' },
        { jp: 'ほんやで がいどぶっくを かいます。', romaji: 'honya de gaidobukku o kaimasu.', meaning: '서점에서 가이드북을 삽니다.' }
      ]
    },

    // ==================== 7. 마행 (ま~も) ====================
    {
      id: 'h_ma',
      category: 'hiragana',
      row: 'ま행',
      jp: 'ま',
      romaji: 'ma',
      meaning: '마',
      pronTip: '"마"라고 부드럽게 발음합니다.',
      mnemonic: '마라톤하는 사람의 모습입니다.',
      mnemonicQuiz: {
        q: '「ま」의 연상 기법으로 알맞은 것은?',
        choices: ['마라톤하는 사람의 모습', '복잡한 미로 모양', '모자의 주름 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 26 28 L 72 26', tip: '1획: 위 가로선을 긋습니다.' },
        { d: 'M 26 46 L 72 44', tip: '2획: 아래 가로선을 긋습니다.' },
        { d: 'M 54 16 L 56 66 C 56 78, 36 80, 34 68 C 32 58, 54 56, 74 68', tip: '3획: 세로획을 내리고 마라톤 주자처럼 아래 곡선을 긋습니다.' }
      ],
      words: [
        { emoji: '⏳', jp: 'まつ', romaji: 'matsu', meaning: '기다리다' },
        { emoji: '🏙️', jp: 'まち', romaji: 'machi', meaning: '마을 / 거리 / 도시' },
        { emoji: '🪟', jp: 'まど', romaji: 'mado', meaning: '창문' },
        { emoji: '↪️', jp: 'まがる', romaji: 'magaru', meaning: '돌다 / 꺾다' },
        { emoji: '📅', jp: 'まいにち', romaji: 'mainichi', meaning: '매일' }
      ],
      examples: [
        { jp: 'ちょっと まって ください。', romaji: 'chotto matte kudasai.', meaning: '잠깐 기다려 주세요.' },
        { jp: 'にぎやかな まちを あるきます。', romaji: 'nigiyaka na machi o arukimasu.', meaning: '활기찬 거리를 걷습니다.' },
        { jp: 'へやの まどを あけます。', romaji: 'heya no mado o akemasu.', meaning: '방 창문을 엽니다.' },
        { jp: 'かどを みぎに まがります。', romaji: 'kado o migi ni magarimasu.', meaning: '모퉁이에서 오른쪽으로 돕니다.' },
        { jp: 'まいにち にほんごを つかいます。', romaji: 'mainichi nihongo o tsukaimasu.', meaning: '매일 일본어를 사용합니다.' }
      ]
    },
    {
      id: 'h_mi',
      category: 'hiragana',
      row: 'ま행',
      jp: 'み',
      romaji: 'mi',
      meaning: '미',
      pronTip: '"미"라고 발음합니다.',
      mnemonic: '아주 복잡한 미로 모양과 비슷합니다.',
      mnemonicQuiz: {
        q: '「み」의 연상 기법으로 알맞은 것은?',
        choices: ['아주 복잡한 미로 모양', '수염이 난 메기', '마라톤하는 사람의 모습'],
        answer: 0
      },
      strokes: [
        { d: 'M 32 24 C 46 20, 56 26, 46 42 C 36 56, 26 68, 38 76 C 50 84, 70 72, 74 56', tip: '1획: 왼쪽 미로 곡선을 그리며 아래로 감습니다.' },
        { d: 'M 22 46 C 42 42, 66 44, 76 54', tip: '2획: 가로로 가로지르며 미로를 연결합니다.' }
      ],
      words: [
        { emoji: '💧', jp: 'みず', romaji: 'mizu', meaning: '물' },
        { emoji: '➡️', jp: 'みぎ', romaji: 'migi', meaning: '오른쪽' },
        { emoji: '🛣️', jp: 'みち', romaji: 'michi', meaning: '길 / 도로' },
        { emoji: '🏪', jp: 'みせ', romaji: 'mise', meaning: '가게 / 상점' },
        { emoji: '👀', jp: 'みる', romaji: 'miru', meaning: '보다' }
      ],
      examples: [
        { jp: 'おみずを もう いっぱい ください。', romaji: 'omizu o mou ippai kudasai.', meaning: '물 한 잔 더 주세요.' },
        { jp: 'えきは みぎに あります。', romaji: 'eki wa migi ni arimasu.', meaning: '역은 오른쪽에 있습니다.' },
        { jp: 'この みちを まっすぐ いきます。', romaji: 'kono michi o massugu ikimasu.', meaning: '이 길을 따라 똑바로 갑니다.' },
        { jp: 'おみやげの みせに はいります。', romaji: 'omiyage no mise ni hairimasu.', meaning: '기념품 가게에 들어갑니다.' },
        { jp: 'おてらや じんじゃを みます。', romaji: 'otera ya jinja o mimasu.', meaning: '절이나 신사를 구경합니다.' }
      ]
    },
    {
      id: 'h_mu',
      category: 'hiragana',
      row: 'ま행',
      jp: 'む',
      romaji: 'mu',
      meaning: '무',
      pronTip: '"무"라고 발음합니다.',
      mnemonic: '우아하게 무용하는 사람의 다리 모양을 연상합니다.',
      mnemonicQuiz: {
        q: '「む」의 연상 기법으로 알맞은 것은?',
        choices: ['우아하게 무용하는 사람의 다리 모양', '모자의 주름 모양', '수염이 난 메기'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 32 L 74 28', tip: '1획: 위 가로선을 긋습니다.' },
        { d: 'M 48 16 L 34 74 C 32 82, 46 84, 56 72 C 64 62, 68 54, 74 68', tip: '2획: 무용 동작처럼 내려왔다가 고리를 감고 옆으로 뻗습니다.' },
        { d: 'M 74 44 L 80 54', tip: '3획: 오른쪽에 작은 점을 찍습니다.' }
      ],
      words: [
        { emoji: '🤯', jp: 'むずかしい', romaji: 'muzukashii', meaning: '어렵다' },
        { emoji: '👉', jp: 'むこう', romaji: 'mukou', meaning: '저쪽 / 건너편' },
        { emoji: '🆓', jp: 'むりょう', romaji: 'muryou', meaning: '무료' },
        { emoji: '🏘️', jp: 'むら', romaji: 'mura', meaning: '마을 / 촌' },
        { emoji: '🚫', jp: 'むり', romaji: 'muri', meaning: '무리 / 불가능' }
      ],
      examples: [
        { jp: 'にほんごは むずかしいですが たのしいです。', romaji: 'nihongo wa muzukashii desu ga tanoshii desu.', meaning: '일본어는 어렵지만 재미있습니다.' },
        { jp: 'どうろの むこうに こんびにが あります。', romaji: 'douro no mukou ni konbini ga arimasu.', meaning: '도로 건너편에 편의점이 있습니다.' },
        { jp: 'この びじゅつかんは むりょうです。', romaji: 'kono bijutsukan wa muryou desu.', meaning: '이 미술관은 무료입니다.' },
        { jp: 'しずかな むらを たびします。', romaji: 'shizuka na mura o tabi shimasu.', meaning: '조용한 마을을 여행합니다.' },
        { jp: 'むりを しないで ゆっくり やすみます。', romaji: 'muri o shinaide yukkuri yasumimasu.', meaning: '무리하지 않고 천천히 쉽니다.' }
      ]
    },
    {
      id: 'h_me',
      category: 'hiragana',
      row: 'ま행',
      jp: 'め',
      romaji: 'me',
      meaning: '메',
      pronTip: '"메"라고 발음합니다.',
      mnemonic: '수염이 난 메기를 떠올립니다.',
      mnemonicQuiz: {
        q: '「め」의 연상 기법으로 알맞은 것은?',
        choices: ['수염이 난 메기', '아주 복잡한 미로 모양', '마라톤하는 사람의 모습'],
        answer: 0
      },
      strokes: [
        { d: 'M 32 22 L 32 66', tip: '1획: 수직 획을 위에서 아래로 긋습니다.' },
        { d: 'M 22 36 C 44 26, 76 32, 76 56 C 76 74, 54 84, 34 78 C 22 74, 24 58, 44 54 C 60 52, 72 64, 78 76', tip: '2획: 메기 얼굴과 수염 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '📋', jp: 'めにゅー', romaji: 'menyuu', meaning: '메뉴' },
        { emoji: '👓', jp: 'めがね', romaji: 'megane', meaning: '안경' },
        { emoji: '👀', jp: 'め', romaji: 'me', meaning: '눈' },
        { emoji: '📩', jp: 'めーる', romaji: 'meeru', meaning: '메일 / 이메일' },
        { emoji: '🍜', jp: 'らーめん', romaji: 'raamen', meaning: '라멘' }
      ],
      examples: [
        { jp: 'かんこくごの めにゅーは ありますか。', romaji: 'kankokugo no menyuu wa arimasu ka.', meaning: '한국어 메뉴판이 있습니까?' },
        { jp: 'めがねを かけて ちずを みます。', romaji: 'megane o kakete chizu o mimasu.', meaning: '안경을 쓰고 지도를 봅니다.' },
        { jp: 'めが つかれました。', romaji: 'me ga tsukaremashita.', meaning: '눈이 피곤합니다.' },
        { jp: 'ほてるから よやくの めーるが きました。', romaji: 'hoteru kara yoyaku no meeru ga kimashita.', meaning: '호텔에서 예약 메일이 왔습니다.' },
        { jp: 'よるに おいしい らーめんを たべます。', romaji: 'yoru ni oishii raamen o tabemasu.', meaning: '밤에 맛있는 라멘을 먹습니다.' }
      ]
    },
    {
      id: 'h_mo',
      category: 'hiragana',
      row: 'ま행',
      jp: 'も',
      romaji: 'mo',
      meaning: '모',
      pronTip: '"모"라고 발음합니다.',
      mnemonic: '모자의 주름 모양을 생각합니다.',
      mnemonicQuiz: {
        q: '「も」의 연상 기법으로 알맞은 것은?',
        choices: ['모자의 주름 모양', '무용하는 사람의 다리 모양', '수염이 난 메기'],
        answer: 0
      },
      strokes: [
        { d: 'M 42 18 L 38 72 C 38 82, 66 84, 74 72', tip: '1획: 세로획을 내린 뒤 모자 아랫단처럼 오른쪽으로 둥글게 감습니다.' },
        { d: 'M 22 36 L 64 34', tip: '2획: 위 가로선을 긋습니다.' },
        { d: 'M 22 52 L 64 50', tip: '3획: 아래 가로선을 긋습니다.' }
      ],
      words: [
        { emoji: '🛍️', jp: 'もつ', romaji: 'motsu', meaning: '들다 / 가지다' },
        { emoji: '🔙', jp: 'もどる', romaji: 'modoru', meaning: '돌아가다 / 되돌아오다' },
        { emoji: '📦', jp: 'もの', romaji: 'mono', meaning: '물건 / 것' },
        { emoji: '🍑', jp: 'もも', romaji: 'momo', meaning: '복숭아' },
        { emoji: '🌲', jp: 'もり', romaji: 'mori', meaning: '숲' }
      ],
      examples: [
        { jp: 'ぱすぽーとを もって いきます。', romaji: 'pasupooto o motte ikimasu.', meaning: '여권을 가지고 갑니다.' },
        { jp: 'ゆうがたに ほてるへ もどります。', romaji: 'yuugata ni hoteru e modorimasu.', meaning: '저녁 무렵에 호텔로 돌아갑니다.' },
        { jp: 'わすれものが ないように します。', romaji: 'wasuremono ga nai you ni shimasu.', meaning: '두고 온 물건이 없도록 합니다.' },
        { jp: 'あまい ももを たべます。', romaji: 'amai momo o tabemasu.', meaning: '달콤한 복숭아를 먹습니다.' },
        { jp: 'じんじゃの まわりに もりがあります。', romaji: 'jinja no mawari ni mori ga arimasu.', meaning: '신사 주변에 숲이 있습니다.' }
      ]
    },

    // ==================== 8. 반모음 (야행: や, 유, 요) ====================
    {
      id: 'h_ya',
      category: 'hiragana',
      row: 'や행',
      jp: 'や',
      romaji: 'ya',
      meaning: '야',
      pronTip: '"야"라고 맑게 발음합니다.',
      mnemonic: '야구 방망이를 들고 있는 모습입니다.',
      mnemonicQuiz: {
        q: '「や」의 연상 기법으로 알맞은 것은?',
        choices: ['야구 방망이를 들고 있는 모습', '유도의 업어치기 기술', '요트의 몸체 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 48 C 40 38, 66 36, 74 52 C 78 60, 68 68, 58 62', tip: '1획: 방망이를 휘두르는 곡선을 긋습니다.' },
        { d: 'M 42 18 L 34 82', tip: '2획: 왼쪽에서 아래로 길게 긋습니다.' },
        { d: 'M 58 22 L 62 76', tip: '3획: 오른쪽 세로획을 긋습니다.' }
      ],
      words: [
        { emoji: '😴', jp: 'やすみ', romaji: 'yasumi', meaning: '휴식 / 휴일' },
        { emoji: '💰', jp: 'やすい', romaji: 'yasui', meaning: '싸다 (저렴하다)' },
        { emoji: '⛰️', jp: 'やま', romaji: 'yama', meaning: '산' },
        { emoji: '🥬', jp: 'やさい', romaji: 'yasai', meaning: '채소 / 야채' },
        { emoji: '😊', jp: 'やさしい', romaji: 'yasashii', meaning: '상냥하다 / 친절하다' }
      ],
      examples: [
        { jp: 'あしたは おみせが やすみです。', romaji: 'ashita wa omise ga yasumi desu.', meaning: '내일은 가게가 휴일입니다.' },
        { jp: 'この おみやげは やすくて いいです。', romaji: 'kono omiyage wa yasukute ii desu.', meaning: '이 기념품은 싸고 좋습니다.' },
        { jp: 'ふじさんは にほんで いちばん たかい やまです。', romaji: 'fujisan wa nihon de ichiban takai yama desu.', meaning: '후지산은 일본에서 가장 높은 산입니다.' },
        { jp: 'しんせんな やさいを たべます。', romaji: 'shinsen na yasai o tabemasu.', meaning: '신선한 채소를 먹습니다.' },
        { jp: 'ほてるの ひとが とても やさしいです。', romaji: 'hoteru no hito ga totemo yasashii desu.', meaning: '호텔 직원이 매우 친절합니다.' }
      ]
    },
    {
      id: 'h_yu',
      category: 'hiragana',
      row: 'や행',
      jp: 'ゆ',
      romaji: 'yu',
      meaning: '유',
      pronTip: '"유"라고 발음합니다.',
      mnemonic: '유도의 업어치기 기술을 떠올립니다.',
      mnemonicQuiz: {
        q: '「ゆ」의 연상 기법으로 알맞은 것은?',
        choices: ['유도의 업어치기 기술', '야구 방망이를 들고 있는 모습', '요트의 몸체 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 28 24 L 24 76', tip: '1획: 왼쪽 세로획을 위에서 아래로 긋습니다.' },
        { d: 'M 24 52 C 42 36, 76 36, 76 62 C 76 76, 56 80, 44 74', tip: '2획: 업어치기 곡선처럼 둥글게 휘어 감아 씁니다.' }
      ],
      words: [
        { emoji: '🐢', jp: 'ゆっくり', romaji: 'yukkuri', meaning: '천천히 / 느긋하게' },
        { emoji: '♨️', jp: 'おゆ', romaji: 'oyu', meaning: '뜨거운 물 / 온천물' },
        { emoji: '❄️', jp: 'ゆき', romaji: 'yuki', meaning: '눈' },
        { emoji: '🌆', jp: 'ゆうがた', romaji: 'yuugata', meaning: '저녁 무렵 / 해질녘' },
        { emoji: '📮', jp: 'ゆうびんきょく', romaji: 'yuubinkyoku', meaning: '우체국' }
      ],
      examples: [
        { jp: 'すみません、ゆっくり はなして ください。', romaji: 'sumimasen, yukkuri hanashite kudasai.', meaning: '죄송하지만, 천천히 말씀해 주세요.' },
        { jp: 'おんせんの おゆは あたたかいです。', romaji: 'onsen no oyu wa atatakai desu.', meaning: '온천물은 따뜻합니다.' },
        { jp: 'ふゆに ゆきが たくさん ふります。', romaji: 'fuyu ni yuki ga takusan furimasu.', meaning: '겨울에 눈이 많이 내립니다.' },
        { jp: 'ゆうがたに ほてるへ かえります。', romaji: 'yuugata ni hoteru e kaerimasu.', meaning: '저녁 무렵에 호텔로 돌아갑니다.' },
        { jp: 'ゆうびんきょくで きってを かいます。', romaji: 'yuubinkyoku de kitte o kaimasu.', meaning: '우체국에서 우표를 삽니다.' }
      ]
    },
    {
      id: 'h_yo',
      category: 'hiragana',
      row: 'や행',
      jp: 'よ',
      romaji: 'yo',
      meaning: '요',
      pronTip: '"요"라고 발음합니다.',
      mnemonic: '요트의 몸체 모양을 떠올립니다.',
      mnemonicQuiz: {
        q: '「よ」의 연상 기법으로 알맞은 것은?',
        choices: ['요트의 몸체 모양', '유도의 업어치기 기술', '야구 방망이를 들고 있는 모습'],
        answer: 0
      },
      strokes: [
        { d: 'M 42 42 L 72 38', tip: '1획: 가로선을 오른쪽으로 긋습니다.' },
        { d: 'M 48 18 L 52 72 C 52 80, 32 82, 26 72 C 22 64, 38 58, 66 68', tip: '2획: 세로로 내려와 요트 선체 모양의 곡선을 긋습니다.' }
      ],
      words: [
        { emoji: '🍽️', jp: 'よやく', romaji: 'yoyaku', meaning: '예약' },
        { emoji: '🌃', jp: 'よる', romaji: 'yoru', meaning: '밤' },
        { emoji: '📅', jp: 'よてい', romaji: 'yotei', meaning: '예정 / 일정' },
        { emoji: '📖', jp: 'よむ', romaji: 'yomu', meaning: '읽다' },
        { emoji: '↔️', jp: 'よこ', romaji: 'yoko', meaning: '옆 / 가로' }
      ],
      examples: [
        { jp: 'よやくした やまだです。', romaji: 'yoyaku shita yamada desu.', meaning: '예약한 야마다입니다.' },
        { jp: 'よるに まちの やけいを みます。', romaji: 'yoru ni machi no yakei o mimasu.', meaning: '밤에 거리의 야경을 봅니다.' },
        { jp: 'あしたの よていを かくにんします。', romaji: 'ashita no yotei o kakunin shimasu.', meaning: '내일 일정을 확인합니다.' },
        { jp: 'めにゅーを よみます。', romaji: 'menyuu o yomimasu.', meaning: '메뉴를 읽습니다.' },
        { jp: 'えきの よこに かふぇが あります。', romaji: 'eki no yoko ni kafe ga arimasu.', meaning: '역 옆에 카페가 있습니다.' }
      ]
    },

    // ==================== 9. 라행 (ら~ろ) ====================
    {
      id: 'h_ra',
      category: 'hiragana',
      row: 'ら행',
      jp: 'ら',
      romaji: 'ra',
      meaning: '라',
      pronTip: '혀끝을 윗잇몸에 가볍게 대며 ㄹ과 ㄷ 사이의 부드러운 소리로 발음합니다.',
      mnemonic: '라디오의 안테나와 몸체를 생각합니다.',
      mnemonicQuiz: {
        q: '「ら」의 연상 기법으로 알맞은 것은?',
        choices: ['라디오의 안테나와 몸체', '예쁜 리본 모양', '롤러 스케이트의 바퀴 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 44 18 L 54 24', tip: '1획: 위쪽 안테나 획을 짧게 긋습니다.' },
        { d: 'M 32 36 L 68 34 L 34 52 C 52 46, 74 52, 74 68 C 74 80, 52 84, 36 78', tip: '2획: 라디오 몸체와 곡선을 이어 씁니다.' }
      ],
      words: [
        { emoji: '🍜', jp: 'らーめん', romaji: 'raamen', meaning: '라멘' },
        { emoji: '🗓️', jp: 'らいしゅう', romaji: 'raishuu', meaning: '다음 주' },
        { emoji: '🎍', jp: 'らいねん', romaji: 'rainen', meaning: '내년' },
        { emoji: '😌', jp: 'らく', romaji: 'raku', meaning: '편함 / 수월함' },
        { emoji: '📻', jp: 'らじお', romaji: 'rajio', meaning: '라디오' }
      ],
      examples: [
        { jp: 'ゆうめいな みせで らーめんを たべます。', romaji: 'yuumei na mise de raamen o tabemasu.', meaning: '유명한 가게에서 라멘을 먹습니다.' },
        { jp: 'らいしゅう また にほんへ きます。', romaji: 'raishuu mata nihon e kimasu.', meaning: '다음 주에 다시 일본에 옵니다.' },
        { jp: 'らいねんは おきなわへ いきたいです。', romaji: 'rainen wa okinawa e ikitai desu.', meaning: '내년에는 오키나와에 가고 싶습니다.' },
        { jp: 'たくしーで いくと らくです。', romaji: 'takushii de iku to raku desu.', meaning: '택시로 가면 편합니다.' },
        { jp: 'あさ らじおを ききます。', romaji: 'asa rajio o kikimasu.', meaning: '아침에 라디오를 듣습니다.' }
      ]
    },
    {
      id: 'h_ri',
      category: 'hiragana',
      row: 'ら행',
      jp: 'り',
      romaji: 'ri',
      meaning: '리',
      pronTip: '혀끝을 윗잇몸에 가볍게 대며 "리"라고 발음합니다.',
      mnemonic: '예쁜 리본 모양입니다.',
      mnemonicQuiz: {
        q: '「り」의 연상 기법으로 알맞은 것은?',
        choices: ['예쁜 리본 모양', '캥거루의 주머니 부분', '레슬링하는 모습'],
        answer: 0
      },
      strokes: [
        { d: 'M 30 24 C 26 42, 28 58, 36 64', tip: '1획: 왼쪽 리본 자락을 부드럽게 내립니다.' },
        { d: 'M 68 22 C 74 44, 72 68, 48 80', tip: '2획: 오른쪽 획을 길게 내리며 아래로 휘어 긋습니다.' }
      ],
      words: [
        { emoji: '✈️', jp: 'りょこう', romaji: 'ryokou', meaning: '여행' },
        { emoji: '🍳', jp: 'りょうり', romaji: 'ryouri', meaning: '요리' },
        { emoji: '🍎', jp: 'りんご', romaji: 'ringo', meaning: '사과' },
        { emoji: '🔄', jp: 'りよう', romaji: 'riyou', meaning: '이용' },
        { emoji: '👪', jp: 'りょうしん', romaji: 'ryoushin', meaning: '부모님' }
      ],
      examples: [
        { jp: 'ともだちと にほんへ りょこうに いきます。', romaji: 'tomodachi to nihon e ryokou ni ikimasu.', meaning: '친구와 일본으로 여행을 갑니다.' },
        { jp: 'おいしい にほんりょうりを たべます。', romaji: 'oishii nihonryouri o tabemasu.', meaning: '맛있는 일본 요리를 먹습니다.' },
        { jp: 'あかい りんごを かいます。', romaji: 'akai ringo o kaimasu.', meaning: '빨간 사과를 삽니다.' },
        { jp: 'ちかてつを りようして いきます。', romaji: 'chikatetsu o riyou shite ikimasu.', meaning: '지하철을 이용해서 갑니다.' },
        { jp: 'りょうしんに おみやげを わたします。', romaji: 'ryoushin ni omiyage o watashimasu.', meaning: '부모님께 기념품을 드립니다.' }
      ]
    },
    {
      id: 'h_ru',
      category: 'hiragana',
      row: 'ら행',
      jp: 'る',
      romaji: 'ru',
      meaning: '루',
      pronTip: '"루"라고 부드럽게 발음합니다.',
      mnemonic: '캥거루의 주머니 부분을 강조해서 외웁니다.',
      mnemonicQuiz: {
        q: '「る」의 연상 기법으로 알맞은 것은?',
        choices: ['캥거루의 주머니 부분', '예쁜 리본 모양', '롤러 스케이트의 바퀴 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 28 24 L 68 22 L 36 52 C 54 46, 76 52, 76 68 C 76 80, 56 84, 44 76 C 38 72, 46 64, 56 68', tip: '1획: 캥거루 주머니 고리를 감아 마무리하는 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '🚶', jp: 'あるく', romaji: 'aruku', meaning: '걷다' },
        { emoji: '🌙', jp: 'よる', romaji: 'yoru', meaning: '밤' },
        { emoji: '📋', jp: 'るーる', romaji: 'ruuru', meaning: '규칙 / 룰' },
        { emoji: '🗺️', jp: 'るーと', romaji: 'ruuto', meaning: '경로 / 루트' },
        { emoji: '🏠', jp: 'るす', romaji: 'rusu', meaning: '부재중' }
      ],
      examples: [
        { jp: 'えきから ほてるまで あるきます。', romaji: 'eki kara hoteru made arukimasu.', meaning: '역에서 호텔까지 걸어갑니다.' },
        { jp: 'よるに ともだちと ごはんを たべます。', romaji: 'yoru ni tomodachi to gohan o tabemasu.', meaning: '밤에 친구와 밥을 먹습니다.' },
        { jp: 'でんしゃの なかの るーるを まもります。', romaji: 'densha no naka no ruuru o mamorimasu.', meaning: '전철 안의 규칙을 지킵니다.' },
        { jp: 'かんこうの るーとを きめます。', romaji: 'kankou no ruuto o kimemasu.', meaning: '관광 경로를 정합니다.' },
        { jp: 'きょうは いえが るすです。', romaji: 'kyou wa ie ga rusu desu.', meaning: '오늘은 집이 부재중입니다.' }
      ]
    },
    {
      id: 'h_re',
      category: 'hiragana',
      row: 'ら행',
      jp: 'れ',
      romaji: 're',
      meaning: '레',
      pronTip: '"레"라고 발음합니다.',
      mnemonic: '뒷다리를 뻗고 레슬링하는 모습입니다.',
      mnemonicQuiz: {
        q: '「れ」의 연상 기법으로 알맞은 것은?',
        choices: ['뒷다리를 뻗고 레슬링하는 모습', '캥거루의 주머니 부분', '라디오의 안테나와 몸체'],
        answer: 0
      },
      strokes: [
        { d: 'M 32 18 L 30 80', tip: '1획: 세로축을 위에서 아래로 긋습니다.' },
        { d: 'M 24 38 C 44 26, 74 28, 74 44 C 74 56, 42 64, 34 62 C 48 64, 62 76, 78 76', tip: '2획: 레슬링 자세 곡선과 뻗은 다리를 이어 씁니다.' }
      ],
      words: [
        { emoji: '🧾', jp: 'れしーと', romaji: 'reshiito', meaning: '영수증' },
        { emoji: '🍽️', jp: 'れすとらん', romaji: 'resutoran', meaning: '레스토랑 / 식당' },
        { emoji: '🚶', jp: 'れつ', romaji: 'retsu', meaning: '줄 / 대열' },
        { emoji: '📱', jp: 'れんらく', romaji: 'renraku', meaning: '연락' },
        { emoji: '✍️', jp: 'れんしゅう', romaji: 'renshuu', meaning: '연습' }
      ],
      examples: [
        { jp: 'れしーとを ください。', romaji: 'reshiito o kudasai.', meaning: '영수증 주세요.' },
        { jp: 'れすとらんで ばんごはんを たべます。', romaji: 'resutoran de bangohan o tabemasu.', meaning: '레스토랑에서 저녁밥을 먹습니다.' },
        { jp: 'にんきの おみせの れつに ならびます。', romaji: 'ninki no omise no retsu ni narabimasu.', meaning: '인기 가게의 줄에 섭니다.' },
        { jp: 'ほてるに れんらくします。', romaji: 'hoteru ni renraku shimasu.', meaning: '호텔에 연락합니다.' },
        { jp: 'にほんごの かいわを れんしゅうします。', romaji: 'nihongo no kaiwa o renshuu shimasu.', meaning: '일본어 회화를 연습합니다.' }
      ]
    },
    {
      id: 'h_ro',
      category: 'hiragana',
      row: 'ら행',
      jp: 'ろ',
      romaji: 'ro',
      meaning: '로',
      pronTip: '"로"라고 발음합니다.',
      mnemonic: '롤러 스케이트의 바퀴 모양을 연상합니다.',
      mnemonicQuiz: {
        q: '「ろ」의 연상 기법으로 알맞은 것은?',
        choices: ['롤러 스케이트의 바퀴 모양', '뒷다리를 뻗고 레슬링하는 모습', '예쁜 리본 모양'],
        answer: 0
      },
      strokes: [
        { d: 'M 28 24 L 68 22 L 36 52 C 54 46, 76 52, 76 68 C 76 80, 52 84, 36 78', tip: '1획: 롤러 스케이트 바퀴처럼 둥글게 감아 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '🏨', jp: 'ろびー', romaji: 'robii', meaning: '로비' },
        { emoji: '6️⃣', jp: 'ろく', romaji: 'roku', meaning: '육 (6)' },
        { emoji: '🏢', jp: 'ろうか', romaji: 'rouka', meaning: '복도' },
        { emoji: '🛣️', jp: 'どうろ', romaji: 'douro', meaning: '도로' },
        { emoji: '🔤', jp: 'ろーまじ', romaji: 'roomaji', meaning: '로마자' }
      ],
      examples: [
        { jp: 'ほてるの ろびーで まちます。', romaji: 'hoteru no robii de machimasu.', meaning: '호텔 로비에서 기다립니다.' },
        { jp: 'ろくじに ほてるを でます。', romaji: 'rokuji ni hoteru o demasu.', meaning: '6시에 호텔에서 나옵니다.' },
        { jp: 'ろうかを しずかに あるきます。', romaji: 'rouka o shizuka ni arukimasu.', meaning: '복도를 조용히 걷습니다.' },
        { jp: 'ひろい どうろを わたります。', romaji: 'hiroi douro o watarimasu.', meaning: '넓은 도로를 건넙니다.' },
        { jp: 'えきの なまえを ろーまじで よみます。', romaji: 'eki no namae o roomaji de yomimasu.', meaning: '역 이름을 로마자로 읽습니다.' }
      ]
    },

    // ==================== 10. 기타 (와행: わ, を, ん) ====================
    {
      id: 'h_wa',
      category: 'hiragana',
      row: 'わ행',
      jp: 'わ',
      romaji: 'wa',
      meaning: '와',
      pronTip: '"와"라고 밝게 발음합니다.',
      mnemonic: '\'와\'라고 크게 말하는 입 모양입니다.',
      mnemonicQuiz: {
        q: '「わ」의 연상 기법으로 알맞은 것은?',
        choices: ['\'와\'라고 크게 말하는 입 모양', '복잡하게 생긴 오징어 모양', '음목걸이의 꼬리 부분'],
        answer: 0
      },
      strokes: [
        { d: 'M 28 22 L 26 78', tip: '1획: 왼쪽 세로 획을 아래로 긋습니다.' },
        { d: 'M 22 38 C 44 26, 76 32, 76 56 C 76 74, 54 84, 34 78', tip: '2획: 크게 벌린 입 모양처럼 둥글게 감아 씁니다.' }
      ],
      words: [
        { emoji: '🙋', jp: 'わたし', romaji: 'watashi', meaning: '나 / 저' },
        { emoji: '💡', jp: 'わかる', romaji: 'wakaru', meaning: '알다 / 이해하다' },
        { emoji: '💭', jp: 'わすれる', romaji: 'wasureru', meaning: '잊다 / 두고 오다' },
        { emoji: '🧑', jp: 'わかい', romaji: 'wakai', meaning: '젊다 / 어리다' },
        { emoji: '🤝', jp: 'わたす', romaji: 'watasu', meaning: '건네주다' }
      ],
      examples: [
        { jp: 'わたしは かんこくから きました。', romaji: 'watashi wa kankoku kara kimashita.', meaning: '저는 한국에서 왔습니다.' },
        { jp: 'はい、よく わかりました。', romaji: 'hai, yoku wakarimashita.', meaning: '네, 잘 알겠습니다.' },
        { jp: 'でんしゃに かさを わすれました。', romaji: 'densha ni kasa o wasuremashita.', meaning: '전철에 우산을 두고 내렸습니다.' },
        { jp: 'わかい ひとが たくさん います。', romaji: 'wakai hito ga takusan imasu.', meaning: '젊은 사람들이 많이 있습니다.' },
        { jp: 'ぱすぽーとを わたします。', romaji: 'pasupooto o watashimasu.', meaning: '여권을 건네줍니다.' }
      ]
    },
    {
      id: 'h_wo',
      category: 'hiragana',
      row: 'わ행',
      jp: 'を',
      romaji: 'wo (o)',
      meaning: '오(조사)',
      pronTip: '조사로 쓰일 때는 주로 "오"에 가깝게 발음합니다.',
      mnemonic: '복잡하게 생긴 오징어 모양입니다.',
      mnemonicQuiz: {
        q: '「を」의 연상 기법으로 알맞은 것은?',
        choices: ['복잡하게 생긴 오징어 모양', '\'와\'라고 크게 말하는 입 모양', '음목걸이의 꼬리 부분'],
        answer: 0
      },
      strokes: [
        { d: 'M 22 32 L 72 28', tip: '1획: 위 가로선을 긋습니다.' },
        { d: 'M 52 16 L 34 62', tip: '2획: 세로 방향으로 내려 긋습니다.' },
        { d: 'M 36 52 C 52 44, 76 48, 76 66 C 76 78, 54 84, 34 78 C 24 74, 28 62, 46 60', tip: '3획: 오징어 다리처럼 아래 곡선을 감아 마무리합니다.' }
      ],
      words: [
        { emoji: '🎫', jp: 'きっぷを かう', romaji: 'kippu o kau', meaning: '표를 사다' },
        { emoji: '📷', jp: 'しゃしんを とる', romaji: 'shashin o toru', meaning: '사진을 찍다' },
        { emoji: '🚶', jp: 'みちを わたる', romaji: 'michi o wataru', meaning: '길을 건너다' }
      ],
      examples: [
        { jp: 'けんばいきで きっぷを かいます。', romaji: 'kenbaiki de kippu o kaimasu.', meaning: '발권기에서 표를 삽니다.' },
        { jp: 'ここで しゃしんを とります。', romaji: 'koko de shashin o torimasu.', meaning: '여기서 사진을 찍습니다.' },
        { jp: 'おうだんほどうを わたります。', romaji: 'oudanhodou o watarimasu.', meaning: '횡단보도를 건넙니다.' }
      ]
    },
    {
      id: 'h_n',
      category: 'hiragana',
      row: 'わ행',
      jp: 'ん',
      romaji: 'n',
      meaning: '응(받침)',
      pronTip: '단어 맨 앞에는 올 수 없으며, 뒤에 오는 소리에 따라 받침(ㄴ/ㅁ/ㅇ)처럼 유연하게 발음됩니다.',
      mnemonic: '음목걸이의 꼬리 부분을 떠올립니다.',
      mnemonicQuiz: {
        q: '「ん」의 연상 기법과 특징으로 알맞은 것은?',
        choices: ['음목걸이의 꼬리 부분 (단어 첫머리 불가)', '오징어 모양 (단어 첫머리 가능)', '산 모양 (장음 기호)'],
        answer: 0
      },
      strokes: [
        { d: 'M 38 22 C 34 44, 28 66, 26 76 C 36 60, 52 46, 62 52 C 70 58, 62 76, 78 72', tip: '1획: 음목걸이 꼬리처럼 내려왔다가 곡선으로 이어 한 획으로 씁니다.' }
      ],
      words: [
        { emoji: '🍞', jp: 'ぱん', romaji: 'pan', meaning: '빵 (단어 끝 ん)' },
        { emoji: '📕', jp: 'ほん', romaji: 'hon', meaning: '책 (단어 끝 ん)' },
        { emoji: '🚃', jp: 'でんしゃ', romaji: 'densha', meaning: '전철 (단어 중간 ん)' },
        { emoji: '🏪', jp: 'こんびに', romaji: 'konbini', meaning: '편의점 (단어 중간 ん)' },
        { emoji: '♨️', jp: 'おんせん', romaji: 'onsen', meaning: '온천 (중간·끝 ん)' }
      ],
      examples: [
        { jp: 'あさごはんに ぱんを たべます。', romaji: 'asagohan ni pan o tabemasu.', meaning: '아침밥으로 빵을 먹습니다.' },
        { jp: 'ほんやで にほんの ほんを かいます。', romaji: 'honya de nihon no hon o kaimasu.', meaning: '서점에서 일본 책을 삽니다.' },
        { jp: 'でんしゃで とうきょうへ いきます。', romaji: 'densha de toukyou e ikimasu.', meaning: '전철로 도쿄에 갑니다.' },
        { jp: 'こんびにで おにぎりを かいます。', romaji: 'konbini de onigiri o kaimasu.', meaning: '편의점에서 주먹밥을 삽니다.' },
        { jp: 'はこねの おんせんに はいります。', romaji: 'hakone no onsen ni hairimasu.', meaning: '하코네 온천에 들어갑니다.' }
      ]
    }
  ];

  // 히라가나 심화 규칙 데이터 (탁음 · 반탁음 · 요음 · 특수규칙 · 장음)
  const HIRAGANA_ADVANCED_RULES = [
    {
      id: 'rule_dakuon',
      badge: '심화 1 · 탁음 (゛)',
      title: '탁음 규칙 — 오른쪽 상단 점 두 개(")',
      summary: '기본 히라가나 글자 오른쪽 상단에 점 두 개(")를 붙여 발음을 탁하게 만드는 규칙입니다.',
      items: [
        { pair: 'か행(카키쿠케코) → が행(가기구게고)', example: 'がっこう(학교), ごはん(밥)' },
        { pair: 'さ행(사시스세소) → ざ행(자지즈제조)', example: 'じかん(시간), ぜんぶ(전부)' },
        { pair: 'た행(타치츠테토) → だ행(다지즈데도)', example: 'だいじょうぶ(괜찮아요), でんしゃ(전차)' },
        { pair: 'は행(하히후헤호) → ば행(바비부베보)', example: 'ばしょ(장소), ばんごはん(저녁밥)' }
      ]
    },
    {
      id: 'rule_handakuon',
      badge: '심화 2 · 반탁음 (゜)',
      title: '반탁음 규칙 — 오른쪽 상단 동그라미(゜)',
      summary: 'は행 글자 오른쪽 상단에 동그라미(゜)를 붙여 ㅍ 계열 발음으로 바꾸는 규칙입니다.',
      items: [
        { pair: 'は행(하히후헤호) → ぱ행(파피푸페포)', example: 'ぱん(빵), ぴかぴか(반짝반짝), ぷーる(수영장)' }
      ]
    },
    {
      id: 'rule_yoon',
      badge: '심화 3 · 요음 (ゃ, ゅ, ょ)',
      title: '요음 규칙 — い단(い 제외) + 작은 야·유·요 결합',
      summary: 'い단 글자(い 제외) 뒤에 작은 ゃ, ゅ, ょ를 붙여 한 음절로 합쳐 발음합니다. 탁음·반탁음에도 동일하게 적용됩니다.',
      items: [
        { pair: '기본 요음 (예: き + ゃ = きゃ [캬])', example: 'きゃく(손님), しゃしん(사진), ちょこれーと(초콜릿)' },
        { pair: '탁음·반탁음 요음 (예: び + ゅ = びゅ [뷰])', example: 'びょういん(병원), ぎゅうにく(소고기), ぴゅあ(퓨어)' }
      ]
    },
    {
      id: 'rule_special',
      badge: '심화 4 · 특수 발음 (ん · 촉음 っ)',
      title: '응(ん)과 촉음(작은 つ) 규칙',
      summary: '응(ん)은 받침 역할을 하며 단어 맨 앞에는 올 수 없고, 촉음(작은 つ)은 뒤 자음의 받침처럼 한 박자 쉬어 된소리로 읽습니다.',
      items: [
        { pair: '응(ん) 받침 규칙', example: 'ほん(책), せんせい(선생님) — 단어 첫머리 불가' },
        { pair: '촉음(작은 つ) 된소리 규칙', example: 'きって(우표), がっこう(학교), まって(기다려)' }
      ]
    },
    {
      id: 'rule_choon',
      badge: '심화 5 · 장음 규칙',
      title: '장음 규칙 — 모음을 길게 끌어 발음하기',
      summary: '모음 뒤에 같은 모음을 연결하거나 특정 글자(い, う)를 붙여 길게 발음하는 규칙입니다.',
      items: [
        { pair: 'あ단 + あ / い단 + い / う단 + う', example: 'おかあさん(어머니), おにいさん(형/오빠), くうき(공기)' },
        { pair: 'え단 + え 또는 い / お단 + お 또는 う', example: 'せんせい(선생님), おおきい(크다), とうきょう(도쿄)' }
      ]
    }
  ];

  global.HIRAGANA_DATA = HIRAGANA_DATA;
  global.HIRAGANA_ADVANCED_RULES = HIRAGANA_ADVANCED_RULES;
})(window);

가타카나 DB 파일이나 형용사·동사 DB 파일도 이어서 같은 수준으로 정비해 드릴까요?

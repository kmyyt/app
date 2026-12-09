// い형용사 DB Part 2 (101 ~ 200) : 상황별 분류 + 난이도(1~5레벨) + 한자풀이 + 짝꿍표현 + 예문 3줄
(function (global) {
  const PART_2 = [
    // ==================== 1레벨 (101 ~ 120) ====================
    {
      id: 'ia_101', category: 'i_adj', jp: 'あかい', kanji: '赤い', romaji: 'akai', meaning: '빨갛다', emoji: '🍎',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: '赤(붉을 적)',
      collocations: [{ jp: 'あかい りんご', meaning: '빨간 사과' }, { jp: 'あかい バッグ', meaning: '빨간 가방' }],
      examples: [
        { jp: 'あかい りんごを みっつ かいました。', romaji: 'akai ringo o mittsu kaimashita.', meaning: '빨간 사과를 세 개 샀습니다.' },
        { jp: 'あの あかい ぼうしの ひとが ともだちです。', romaji: 'ano akai boushi no hito ga tomodachi desu.', meaning: '저 빨간 모자를 쓴 사람이 친구입니다.' },
        { jp: 'はずかしくて かおが あかく なりました。', romaji: 'hazukashikute kao ga akaku narimashita.', meaning: '부끄러워서 얼굴이 빨개졌습니다.' }
      ]
    },
    {
      id: 'ia_102', category: 'i_adj', jp: 'あおい', kanji: '青い', romaji: 'aoi', meaning: '파랗다 / 푸르다', emoji: '🧢',
      situation: ['일상대화', '쇼핑·편의점', '지하철에서'], level: 1,
      kanjiNote: '青(푸를 청) — 일본에서는 초록 신호등도 あおい しんごう라고 함',
      collocations: [{ jp: 'あおい そら', meaning: '파란 하늘' }, { jp: 'あおい うみ', meaning: '푸른 바다' }],
      examples: [
        { jp: 'きょうは あおい そらが とても きれいです。', romaji: 'kyou wa aoi sora ga totemo kirei desu.', meaning: '오늘은 파란 하늘이 매우 예쁩니다.' },
        { jp: 'あおい しんごうに なったら わたります。', romaji: 'aoi shingou ni nattara watarimasu.', meaning: '파란 신호등이 되면 건넙니다.' },
        { jp: 'あおい シャツを きて います。', romaji: 'aoi shatsu o kite imasu.', meaning: '파란 셔츠를 입고 있습니다.' }
      ]
    },
    {
      id: 'ia_103', category: 'i_adj', jp: 'しろい', kanji: '白い', romaji: 'shiroi', meaning: '하얗다', emoji: '⬜',
      situation: ['쇼핑·편의점', '식당·카페', '일상대화'], level: 1,
      kanjiNote: '白(흰 백)',
      collocations: [{ jp: 'しろい ごはん', meaning: '흰쌀밥' }, { jp: 'しろい くつ', meaning: '하얀 신발' }],
      examples: [
        { jp: 'しろい ごはんと みそしるを たべます。', romaji: 'shiroi gohan to misoshiru o tabemasu.', meaning: '흰쌀밥과 된장국을 먹습니다.' },
        { jp: 'しろい スニーカーを さがして います。', romaji: 'shiroi suniikaa o sagashite imasu.', meaning: '하얀 운동화를 찾고 있습니다.' },
        { jp: 'ふゆに なると やまが しろく なります。', romaji: 'fuyu ni naru to yama ga shiroku narimasu.', meaning: '겨울이 되면 산이 하얘집니다.' }
      ]
    },
    {
      id: 'ia_104', category: 'i_adj', jp: 'くろい', kanji: '黒い', romaji: 'kuroi', meaning: '까맣다 / 검다', emoji: '⬛',
      situation: ['쇼핑·편의점', '공항', '일상대화'], level: 1,
      kanjiNote: '黒(검을 흑)',
      collocations: [{ jp: 'くろい かばん', meaning: '검은 가방' }, { jp: 'くろい スーツケース', meaning: '검은 캐리어' }],
      examples: [
        { jp: 'わたしの にもつは くろい スーツケースです。', romaji: 'watashi no nimotsu wa kuroi suutsukeesu desu.', meaning: '제 수하물은 검은색 캐리어입니다.' },
        { jp: 'くろい コートは どんな ふくにも あいます。', romaji: 'kuroi kooto wa donna fuku ni mo aimasu.', meaning: '검은 코트는 어떤 옷에도 잘 어울립니다.' },
        { jp: 'くろい ねこが みちを わたりました。', romaji: 'kuroi neko ga michi o watarimashita.', meaning: '검은 고양이가 길을 건넜습니다.' }
      ]
    },
    {
      id: 'ia_105', category: 'i_adj', jp: 'きいろい', kanji: '黄色い', romaji: 'kiiroi', meaning: '노랗다', emoji: '🍋',
      situation: ['지하철에서', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '黄(누를 황) + 色(빛 색)',
      collocations: [{ jp: 'きいろい せん', meaning: '노란 선' }, { jp: 'きいろい はな', meaning: '노란 꽃' }],
      examples: [
        { jp: 'きいろい せんの うちがわで おまち ください。', romaji: 'kiiroi sen no uchigawa de omachi kudasai.', meaning: '노란 선 안쪽에서 기다려 주세요.' },
        { jp: 'きいろい バナナを いっぽん たべました。', romaji: 'kiiroi banana o ippon tabemashita.', meaning: '노란 바나나를 한 개 먹었습니다.' },
        { jp: 'きいろい タクシーに のりました。', romaji: 'kiiroi takushii ni norimashita.', meaning: '노란 택시를 탔습니다.' }
      ]
    },
    {
      id: 'ia_106', category: 'i_adj', jp: 'ちゃいろい', kanji: '茶色い', romaji: 'chairoi', meaning: '갈색이다', emoji: '🐻',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '茶(차 다) + 色(빛 색) — 차(茶)의 빛깔',
      collocations: [{ jp: 'ちゃいろい くつ', meaning: '갈색 구두' }, { jp: 'ちゃいろい いぬ', meaning: '갈색 강아지' }],
      examples: [
        { jp: 'ちゃいろい かわの かばんを かいました。', romaji: 'chairoi kawa no kaban o kaimashita.', meaning: '갈색 가죽 가방을 샀습니다.' },
        { jp: 'ちゃいろい いぬが とても かわいいです。', romaji: 'chairoi inu ga totemo kawaii desu.', meaning: '갈색 강아지가 매우 귀엽습니다.' },
        { jp: 'あきに なると はっぱが ちゃいろく なります。', romaji: 'aki ni naru to happa ga chairoku narimasu.', meaning: '가을이 되면 나뭇잎이 갈색이 됩니다.' }
      ]
    },
    {
      id: 'ia_107', category: 'i_adj', jp: 'まるい', kanji: '丸い', romaji: 'marui', meaning: '둥글다 / 동그랗다', emoji: '⭕',
      situation: ['식당·카페', '쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '丸(둥글 환)',
      collocations: [{ jp: 'まるい テーブル', meaning: '둥근 테이블' }, { jp: 'まるい おさら', meaning: '동그란 접시' }],
      examples: [
        { jp: 'まるい テーブルの せきに すわりましょう。', romaji: 'marui teeburu no seki ni suwarimashou.', meaning: '둥근 테이블 자리에 앉읍시다.' },
        { jp: 'きょうは まるい おつきさまが よく みえます。', romaji: 'kyou wa marui otsukisama ga yoku miemasu.', meaning: '오늘은 둥근 달님이 잘 보입니다.' },
        { jp: 'まるい メガネを かけた ひとです。', romaji: 'marui megane o kaketa hito desu.', meaning: '동그란 안경을 쓴 사람입니다.' }
      ]
    },
    {
      id: 'ia_108', category: 'i_adj', jp: 'しかくい', kanji: '四角い', romaji: 'shikakui', meaning: '네모나다 / 사각형이다', emoji: '🟦',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '四(넉 사) + 角(뿔/모서리 각)',
      collocations: [{ jp: 'しかくい はこ', meaning: '네모난 상자' }, { jp: 'しかくい かお', meaning: '각진 얼굴' }],
      examples: [
        { jp: 'しかくい はこの なかに おかしが はいっています。', romaji: 'shikakui hako no naka ni okashi ga haitte imasu.', meaning: '네모난 상자 안에 과자가 들어 있습니다.' },
        { jp: 'この しかくい おべんとうばこを ください。', romaji: 'kono shikakui obentoubako o kudasai.', meaning: '이 네모난 도시락통을 주세요.' },
        { jp: 'しかくい タイルが きれいに ならんでいます。', romaji: 'shikakui tairu ga kirei ni narande imasu.', meaning: '네모난 타일이 예쁘게 늘어서 있습니다.' }
      ]
    },
    {
      id: 'ia_109', category: 'i_adj', jp: 'ぬるい', kanji: '温い', romaji: 'nurui', meaning: '미지근하다', emoji: '🥤',
      situation: ['식당·카페', '이자카야'], level: 1,
      kanjiNote: '温(따뜻할 온) — 뜨겁지도 차갑지도 않은 상태',
      collocations: [{ jp: 'ぬるい ビール', meaning: '미지근한 맥주' }, { jp: 'ぬるい おゆ', meaning: '미지근한 물' }],
      examples: [
        { jp: 'この おちゃは ぬるいので もう少し あつくして ください。', romaji: 'kono ocha wa nurui node mou sukoshi atsuku shite kudasai.', meaning: '이 차는 미지근하니 조금 더 뜨겁게 해 주세요.' },
        { jp: 'ビールが ぬるく ならない うちに のみましょう。', romaji: 'biiru ga nuruku naranai uchi ni nomimashou.', meaning: '맥주가 미지근해지기 전에 마십시다.' },
        { jp: 'ぬるい おゆで かおを あらいます。', romaji: 'nurui oyu de kao o araimasu.', meaning: '미지근한 물로 세수를 합니다.' }
      ]
    },
    {
      id: 'ia_110', category: 'i_adj', jp: 'おかしい', kanji: '可笑しい', romaji: 'okashii', meaning: '이상하다 / 웃기다', emoji: '🤪',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '可(옳을 가) + 笑(웃음 소) — 보통 히라가나로 표기',
      collocations: [{ jp: 'おなかが おかしい', meaning: '배가 이상하다(탈나다)' }, { jp: 'おかしい はなし', meaning: '웃긴 이야기' }],
      examples: [
        { jp: 'スマホの ちょうしが ちょっと おかしいです。', romaji: 'sumaho no choushi ga chotto okashii desu.', meaning: '스마트폰 상태가 조금 이상합니다.' },
        { jp: 'かれの はなしは いつも おかしくて わらって しまいます。', romaji: 'kare no hanashi wa itsumo okashikute waratte shimaimasu.', meaning: '그의 이야기는 언제나 웃겨서 웃어 버립니다.' },
        { jp: 'レシートの けいさんが おかしい ようです。', romaji: 'reshiito no keisan ga okashii you desu.', meaning: '영수증 계산이 이상한 것 같습니다.' }
      ]
    },
    {
      id: 'ia_111', category: 'i_adj', jp: 'だるい', kanji: '怠い', romaji: 'darui', meaning: '나른하다 / 몸이 무겁다', emoji: '😪',
      situation: ['일상대화', '공항'], level: 1,
      kanjiNote: '怠(게으를 태) — 피곤해서 몸에 힘이 빠진 상태',
      collocations: [{ jp: 'からだが だるい', meaning: '몸이 나른하다' }, { jp: 'あしが だるい', meaning: '다리가 뻐근하다' }],
      examples: [
        { jp: 'きのう よく ねられなくて からだが だるいです。', romaji: 'kinou yoku nerarenakute karada ga darui desu.', meaning: '어제 잘 못 자서 몸이 나른합니다.' },
        { jp: 'いちにちじゅう あるいたので あしが だるいです。', romaji: 'ichinichijuu aruita node ashi ga darui desu.', meaning: '하루 종일 걸어서 다리가 뻐근합니다.' },
        { jp: 'かぜの ひきはじめで すこし だるいです。', romaji: 'kaze no hikihajime de sukoshi darui desu.', meaning: '초기 감기 기운으로 조금 나른합니다.' }
      ]
    },
    {
      id: 'ia_112', category: 'i_adj', jp: 'かゆい', kanji: '痒い', romaji: 'kayui', meaning: '가렵다', emoji: '🦟',
      situation: ['일상대화', '쇼핑·편의점'], level: 1,
      kanjiNote: '痒(가려울 양) — 보통 히라가나로 표기',
      collocations: [{ jp: 'かが さして かゆい', meaning: '모기에 물려 가렵다' }, { jp: 'めが かゆい', meaning: '눈이 가렵다' }],
      examples: [
        { jp: 'かに さされて うでが とても かゆいです。', romaji: 'ka ni sasarete ude ga totemo kayui desu.', meaning: '모기에 물려서 팔이 매우 가렵습니다.' },
        { jp: 'かゆい ところを かかないように して ください。', romaji: 'kayui tokoro o kakanai you ni shite kudasai.', meaning: '가려운 곳을 긁지 않도록 해 주세요.' },
        { jp: 'はな粉しょうで めが かゆいです。', romaji: 'kafunshou de me ga kayui desu.', meaning: '꽃가루 알레르기 때문에 눈이 가렵습니다.' }
      ]
    },
    {
      id: 'ia_113', category: 'i_adj', jp: 'くさい', kanji: '臭い', romaji: 'kusai', meaning: '냄새나다 (구리다)', emoji: '👃',
      situation: ['일상대화', '식당·카페'], level: 1,
      kanjiNote: '臭(냄새 취) — 불쾌한 냄새가 날 때 사용',
      collocations: [{ jp: 'タバコくさい', meaning: '담배 냄새가 나다' }, { jp: 'あせくさい', meaning: '땀 냄새가 나다' }],
      examples: [
        { jp: 'なっとうは すこし くさいですが おいしいです。', romaji: 'nattou wa sukoshi kusai desu ga oishii desu.', meaning: '낫토는 조금 냄새가 나지만 맛있습니다.' },
        { jp: 'タバコくさいので まどを あけましょう。', romaji: 'tabakokusai node mado o akemashou.', meaning: '담배 냄새가 나니까 창문을 엽시다.' },
        { jp: 'れいぞうこの なかが ちょっと くさいです。', romaji: 'reizouko no naka ga chotto kusai desu.', meaning: '냉장고 안이 조금 냄새가 납니다.' }
      ]
    },
    {
      id: 'ia_114', category: 'i_adj', jp: 'けむい', kanji: '煙い', romaji: 'kemui', meaning: '연기 나다 / 매캐하다', emoji: '💨',
      situation: ['이자카야', '식당·카페'], level: 1,
      kanjiNote: '煙(연기 연) — 고기 구울 때나 담배 연기로 눈·목이 따가울 때 사용',
      collocations: [{ jp: 'けむくて めが いたい', meaning: '연기 때문에 눈이 아프다' }, { jp: 'けむい みせ', meaning: '연기 자욱한 가게' }],
      examples: [
        { jp: 'やきにくやの なかは すこし けむいですね。', romaji: 'yakinikuya no naka wa sukoshi kemui desu ne.', meaning: '고깃집 안은 조금 연기가 자욱하네요.' },
        { jp: 'けむいので かんきせんを つけましょう。', romaji: 'kemui node kankisen o tsukemashou.', meaning: '연기가 매캐하니 환풍기를 켭시다.' },
        { jp: 'けむくて しかたが ありません。', romaji: 'kemukute shikata ga arimasen.', meaning: '연기가 너무 나서 어쩔 수가 없습니다.' }
      ]
    },
    {
      id: 'ia_115', category: 'i_adj', jp: 'ゆるい', kanji: '緩い', romaji: 'yurui', meaning: '헐렁하다 / 느슨하다 / 완만하다', emoji: '👖',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '緩(느슨할 완)',
      collocations: [{ jp: 'ズボンが ゆるい', meaning: '바지가 헐렁하다' }, { jp: 'ゆるい さか', meaning: '완만한 언덕' }],
      examples: [
        { jp: 'この ズボンは ウエストが すこし ゆるいです。', romaji: 'kono zubon wa uesuto ga sukoshi yurui desu.', meaning: '이 바지는 허리가 조금 헐렁합니다.' },
        { jp: 'くつの ひもが ゆるく なって いますよ。', romaji: 'kutsu no himo ga yuruku natte imasu yo.', meaning: '신발 끈이 느슨해져 있어요.' },
        { jp: 'この ゆるい さかを のぼると こうえんが あります。', romaji: 'kono yurui saka o noboru to kouen ga arimasu.', meaning: '이 완만한 언덕을 오르면 공원이 있습니다.' }
      ]
    },
    {
      id: 'ia_116', category: 'i_adj', jp: 'きつい', kanji: 'きつい', romaji: 'kitsui', meaning: '꽉 끼다 / 힘들다 / 독하다', emoji: '😣',
      situation: ['쇼핑·편의점', '일상대화', '공항'], level: 1,
      kanjiNote: '옷·신발이 작아 꽉 낄 때, 또는 일정·일이 빡빡할 때 사용',
      collocations: [{ jp: 'くつが きつい', meaning: '신발이 꽉 끼다' }, { jp: 'スケジュールが きつい', meaning: '일정이 빡빡하다' }],
      examples: [
        { jp: 'この くつは すこし きついので おおきい サイズに します。', romaji: 'kono kutsu wa sukoshi kitsui node ookii saizu ni shimasu.', meaning: '이 신발은 조금 꽉 끼어서 큰 사이즈로 하겠습니다.' },
        { jp: 'きょうの スケジュールは かなり きついです。', romaji: 'kyou no sukejuuru wa kanari kitsui desu.', meaning: '오늘 일정은 꽤 빡빡합니다.' },
        { jp: 'おさけが きつくて すぐ よって しまいました。', romaji: 'osake ga kitsukute sugu yotte shimaimashita.', meaning: '술이 독해서 금방 취해 버렸습니다.' }
      ]
    },
    {
      id: 'ia_117', category: 'i_adj', jp: 'あらい', kanji: '荒い', romaji: 'arai', meaning: '거칠다', emoji: '🌊',
      situation: ['일상대화'], level: 1,
      kanjiNote: '荒(거칠 황) — 파도·숨결·성격·언행이 거칠 때 (결이 거칠 때는 粗い)',
      collocations: [{ jp: 'なみが あらい', meaning: '파도가 거칠다' }, { jp: 'ことばづかいが あらい', meaning: '말투가 거칠다' }],
      examples: [
        { jp: 'きょうは かぜが つよくて なみが あらいです。', romaji: 'kyou wa kaze ga tsuyokute nami ga arai desu.', meaning: '오늘은 바람이 세서 파도가 거칩니다.' },
        { jp: 'はしって きたので いきが あらいです。', romaji: 'hashitte kita node iki ga arai desu.', meaning: '뛰어와서 숨이 거칩니다.' },
        { jp: 'かれは ちょっぴり きが あらい ところがあります。', romaji: 'kare wa choppiri ki ga arai tokoro ga arimasu.', meaning: '그는 살짝 성격이 거친 면이 있습니다.' }
      ]
    },
    {
      id: 'ia_118', category: 'i_adj', jp: 'するどい', kanji: '鋭い', romaji: 'surudoi', meaning: '날카롭다 / 예리하다', emoji: '🗡️',
      situation: ['일상대화'], level: 1,
      kanjiNote: '鋭(날카로울 예)',
      collocations: [{ jp: 'するどい しつもん', meaning: '예리한 질문' }, { jp: 'するどい めつき', meaning: '날카로운 눈빛' }],
      examples: [
        { jp: 'とても するどい しつもんですね。', romaji: 'totemo surudoi shitsumon desu ne.', meaning: '매우 예리한 질문이네요.' },
        { jp: 'この ほうちょうは とても するどくて よく きれます。', romaji: 'kono houchou wa totemo surudokute yoku kiremasu.', meaning: '이 식칼은 매우 날카로워서 잘 듭니다.' },
        { jp: 'いぬは はなが するどいです。', romaji: 'inu wa hana ga surudoi desu.', meaning: '개는 후각(코)이 예민합니다.' }
      ]
    },
    {
      id: 'ia_119', category: 'i_adj', jp: 'にぶい', kanji: '鈍い', romaji: 'nibui', meaning: '무디다 / 둔하다', emoji: '🔨',
      situation: ['일상대화'], level: 1,
      kanjiNote: '鈍(무딜 둔)',
      collocations: [{ jp: 'うごきが にぶい', meaning: '움직임이 둔하다' }, { jp: 'はんのうが にぶい', meaning: '반응이 느리다' }],
      examples: [
        { jp: 'あさは あたまの はたらきが にぶいです。', romaji: 'asa wa atama no hataraki ga nibui desu.', meaning: '아침에는 머리 회전이 둔합니다.' },
        { jp: 'うんどうぶそくで からだの うごきが にぶく なりました。', romaji: 'undoubusoku de karada no ugoki ga nibuku narimashita.', meaning: '운동 부족으로 몸의 움직임이 둔해졌습니다.' },
        { jp: 'かれは じょうだんに たいする はんのうが にぶいです。', romaji: 'kare wa joudan ni taisuru hannou ga nibui desu.', meaning: '그는 농담에 대한 반응이 둔합니다.' }
      ]
    },
    {
      id: 'ia_120', category: 'i_adj', jp: 'こまかい', kanji: '細かい', romaji: 'komakai', meaning: '잔돈이다 / 세세하다 / 작다', emoji: '🪙',
      situation: ['쇼핑·편의점', '일상대화'], level: 1,
      kanjiNote: '細(가늘 세) — 동전(잔돈)이나 설명·성격이 세밀할 때 사용',
      collocations: [{ jp: 'こまかい おかね', meaning: '잔돈' }, { jp: 'こまかい せつめい', meaning: '세세한 설명' }],
      examples: [
        { jp: 'すみません、こまかい おかねが ありません。', romaji: 'sumimasen, komakai okane ga arimasen.', meaning: '죄송합니다, 잔돈이 없습니다.' },
        { jp: 'こまかい ところまで きを つかって くれて ありがとう。', romaji: 'komakai tokoro made ki o tsukatte kurete arigatou.', meaning: '세세한 부분까지 신경 써 주어서 고마워요.' },
        { jp: 'こまかい じが ちょっと みえにくいです。', romaji: 'komakai ji ga chotto mienikui desu.', meaning: '작은 글씨가 조금 잘 안 보입니다.' }
      ]
    },

    // ==================== 2레벨 (121 ~ 140) ====================
    {
      id: 'ia_121', category: 'i_adj', jp: 'たべやすい', kanji: '食べやすい', romaji: 'tabeyasui', meaning: '먹기 편하다 / 먹기 좋다', emoji: '🍱',
      situation: ['식당·카페', '이자카야', '쇼핑·편의점'], level: 2,
      kanjiNote: '食(먹을 식) + 易(쉬울 이) — 동사 ます형 + やすい(~하기 쉽다)',
      collocations: [{ jp: 'たべやすい おおきさ', meaning: '먹기 좋은 크기' }, { jp: 'はしで たべやすい', meaning: '젓가락으로 먹기 편하다' }],
      examples: [
        { jp: 'ひとくちサイズに きって あって とても たべやすいです。', romaji: 'hitokuchi saizu ni kitte atte totemo tabeyasui desu.', meaning: '한입 크기로 잘려 있어서 매우 먹기 편합니다.' },
        { jp: 'この おにぎりは フィルムが あけやすくて たべやすいです。', romaji: 'kono onigiri wa firumu ga akeyasukute tabeyasui desu.', meaning: '이 주먹밥은 비닐을 뜯기 쉽고 먹기 편합니다.' },
        { jp: 'からすぎないので こどもでも たべやすいです。', romaji: 'karasuginai node kodomo demo tabeyasui desu.', meaning: '너무 맵지 않아서 아이도 먹기 좋습니다.' }
      ]
    },
    {
      id: 'ia_122', category: 'i_adj', jp: 'のみやすい', kanji: '飲みやすい', romaji: 'nomiyasui', meaning: '마시기 편하다 / 목 넘김이 좋다', emoji: '🍹',
      situation: ['이자카야', '식당·카페'], level: 2,
      kanjiNote: '飲(마실 음) + 易(쉬울 이)',
      collocations: [{ jp: 'のみやすい おさけ', meaning: '마시기 편한 술' }, { jp: 'すっきりと のみやすい', meaning: '깔끔하고 마시기 좋다' }],
      examples: [
        { jp: 'この にほんしゅは フルーティーで とても のみやすいです。', romaji: 'kono nihonshu wa furuutii de totemo nomiyasui desu.', meaning: '이 사케는 과일 향이 나서 매우 마시기 편합니다.' },
        { jp: 'くせが なくて のみやすい おちゃですね。', romaji: 'kuse ga nakute nomiyasui ocha desu ne.', meaning: '특유의 쓴맛(개성)이 없어서 마시기 편한 차네요.' },
        { jp: 'つめたく ひやすと さらに のみやすく なります。', romaji: 'tsumetaku hiyasu to sara ni nomiyasuku narimasu.', meaning: '차갑게 식히면 한층 더 마시기 좋아집니다.' }
      ]
    },
    {
      id: 'ia_123', category: 'i_adj', jp: 'つかいやすい', kanji: '使いやすい', romaji: 'tsukaiyasui', meaning: '사용하기 편하다', emoji: '📱',
      situation: ['쇼핑·편의점', '지하철에서', '일상대화'], level: 2,
      kanjiNote: '使(부릴 사) + 易(쉬울 이)',
      collocations: [{ jp: 'つかいやすい アプリ', meaning: '사용하기 편한 앱' }, { jp: 'つかいやすい さいふ', meaning: '쓰기 편한 지갑' }],
      examples: [
        { jp: 'ICカードは どこでも つかえて とても つかいやすいです。', romaji: 'aishii kaado wa doko demo tsukaete totemo tsukaiyasui desu.', meaning: '교통카드는 어디서나 쓸 수 있어서 매우 편리합니다.' },
        { jp: 'この ちずアプリは とても つかいやすいですね。', romaji: 'kono chizu apuri wa totemo tsukaiyasui desu ne.', meaning: '이 지도 앱은 매우 사용하기 편하네요.' },
        { jp: 'ポケットが おおくて つかいやすい かばんです。', romaji: 'poketto ga ookute tsukaiyasui kaban desu.', meaning: '주머니가 많아서 쓰기 편한 가방입니다.' }
      ]
    },
    {
      id: 'ia_124', category: 'i_adj', jp: 'わかりやすい', kanji: '分かりやすい', romaji: 'wakariyasui', meaning: '이해하기 쉽다 / 알기 쉽다', emoji: '💡',
      situation: ['일상대화', '지하철에서', '새로운 만남·자기소개'], level: 2,
      kanjiNote: '分(나눌 분) + 易(쉬울 이)',
      collocations: [{ jp: 'わかりやすい せつめい', meaning: '알기 쉬운 설명' }, { jp: 'わかりやすい あんない', meaning: '보기 쉬운 안내' }],
      examples: [
        { jp: 'せんせいの せつめいは とても わかりやすいです。', romaji: 'sensei no setsumei wa totemo wakariyasui desu.', meaning: '선생님의 설명은 매우 이해하기 쉽습니다.' },
        { jp: 'えきの あんないひょうじが わかりやすく なりました。', romaji: 'eki no annai hyouji ga wakariyasuku narimashita.', meaning: '역 안내 표지판이 알기 쉽게 바뀌었습니다.' },
        { jp: 'れいを あげて くれると わかりやすいです。', romaji: 'rei o agete kureru to wakariyasui desu.', meaning: '예시를 들어 주시면 이해하기 쉽습니다.' }
      ]
    },
    {
      id: 'ia_125', category: 'i_adj', jp: 'わかりにくい', kanji: '分かりにくい', romaji: 'wakarinikui', meaning: '이해하기 어렵다 / 헷갈리다', emoji: '❓',
      situation: ['지하철에서', '일상대화'], level: 2,
      kanjiNote: '分(나눌 분) + 難(어려울 난) — 동사 ます형 + にくい(~하기 어렵다)',
      collocations: [{ jp: 'ばしょが わかりにくい', meaning: '위치를 찾기 어렵다' }, { jp: 'わかりにくい せつめい', meaning: '이해하기 어려운 설명' }],
      examples: [
        { jp: 'おみせの いりぐちが すこし わかりにくいです。', romaji: 'omise no iriguchi ga sukoshi wakarinikui desu.', meaning: '가게 입구가 조금 찾기 어렵습니다.' },
        { jp: 'その ぶんぽうの ちがいは わかりにくいですね。', romaji: 'sono bunpou no chigai wa wakarinikui desu ne.', meaning: '그 문법 차이는 이해하기 어렵네요.' },
        { jp: 'わかりにくい ところが あれば いつでも きいて ください。', romaji: 'wakarinikui tokoro ga areba itsumo kiite kudasai.', meaning: '이해하기 어려운 부분이 있으면 언제든 물어보세요.' }
      ]
    },
    {
      id: 'ia_126', category: 'i_adj', jp: 'みやすい', kanji: '見やすい', romaji: 'miyasui', meaning: '보기 편하다 / 잘 보이다', emoji: '👀',
      situation: ['식당·카페', '지하철에서', '공항'], level: 2,
      kanjiNote: '見(볼 견) + 易(쉬울 이)',
      collocations: [{ jp: 'みやすい メニュー', meaning: '보기 편한 메뉴판' }, { jp: 'みやすい せき', meaning: '잘 보이는 자리' }],
      examples: [
        { jp: 'しゃしんが ついて いて とても みやすい メニューです。', romaji: 'shashin ga tsuite ite totemo miyasui menyuu desu.', meaning: '사진이 붙어 있어서 매우 보기 편한 메뉴판입니다.' },
        { jp: 'じが おおきくて みやすいですね。', romaji: 'ji ga ookikute miyasui desu ne.', meaning: '글씨가 커서 보기 편하네요.' },
        { jp: 'ステージが よく みやすい せきでした。', romaji: 'suteeji ga yoku miyasui seki deshita.', meaning: '무대가 아주 잘 보이는 자리였습니다.' }
      ]
    },
    {
      id: 'ia_127', category: 'i_adj', jp: 'みにくい', kanji: '見にくい', romaji: 'minikui', meaning: '보기 어렵다 / 잘 안 보이다', emoji: '👓',
      situation: ['지하철에서', '일상대화'], level: 2,
      kanjiNote: '見(볼 견) + 難(어려울 난) — "못생겼다(醜い)"와 구분 주의',
      collocations: [{ jp: 'じが みにくい', meaning: '글씨가 잘 안 보이다' }, { jp: 'くらくて みにくい', meaning: '어두워서 잘 안 보이다' }],
      examples: [
        { jp: 'あめが ふって まえが とても みにくいです。', romaji: 'ame ga futte mae ga totemo minikui desu.', meaning: '비가 내려서 앞이 매우 잘 안 보입니다.' },
        { jp: 'この いろは はいけいと おなじで みにくいです。', romaji: 'kono iro wa haikei to onaji de minikui desu.', meaning: '이 색깔은 배경과 같아서 잘 안 보입니다.' },
        { jp: 'とおくて かんばんの じが みにくいです。', romaji: 'tookute kanban no ji ga minikui desu.', meaning: '멀어서 간판 글씨가 잘 안 보입니다.' }
      ]
    },
    {
      id: 'ia_128', category: 'i_adj', jp: 'いきやすい', kanji: '行きやすい', romaji: 'ikiyasui', meaning: '가기 편하다 / 접근성이 좋다', emoji: '🚶',
      situation: ['지하철에서', '식당·카페', '공항'], level: 2,
      kanjiNote: '行(갈 행) + 易(쉬울 이)',
      collocations: [{ jp: 'えきから いきやすい', meaning: '역에서 가기 편하다' }, { jp: 'いきやすい ばしょ', meaning: '찾아가기 쉬운 장소' }],
      examples: [
        { jp: 'えきの すぐ まえなので とても いきやすいです。', romaji: 'eki no sugu mae nanode totemo ikiyasui desu.', meaning: '역 바로 앞이라서 매우 가기 편합니다.' },
        { jp: 'のりかえなしで いきやすい ルートを えらびました。', romaji: 'norikae nashi de ikiyasui ruuto o erabimashita.', meaning: '환승 없이 가기 편한 경로를 선택했습니다.' },
        { jp: 'ひとりでも いきやすい ふんいきの カフェです。', romaji: 'hitori demo ikiyasui funiki no kafe desu.', meaning: '혼자서도 가기 편한 분위기의 카페입니다.' }
      ]
    },
    {
      id: 'ia_129', category: 'i_adj', jp: 'あるきやすい', kanji: '歩きやすい', romaji: 'arukiyasui', meaning: '걷기 편하다', emoji: '👟',
      situation: ['쇼핑·편의점', '일상대화'], level: 2,
      kanjiNote: '歩(걸음 보) + 易(쉬울 이)',
      collocations: [{ jp: 'あるきやすい くつ', meaning: '걷기 편한 신발' }, { jp: 'あるきやすい みち', meaning: '걷기 좋은 길' }],
      examples: [
        { jp: 'りょこうの ときは あるきやすい スニーカーが いちばんです。', romaji: 'ryokou no toki wa arukiyasui suniikaa ga ichiban desu.', meaning: '여행할 때는 걷기 편한 운동화가 최고입니다.' },
        { jp: 'この こうえんは みちが ひろくて あるきやすいです。', romaji: 'kono kouen wa michi ga hirokute arukiyasui desu.', meaning: '이 공원은 길이 넓어서 걷기 좋습니다.' },
        { jp: 'かるくて あるきやすい くつを かいました。', romaji: 'karukute arukiyasui kutsu o kaimashita.', meaning: '가볍고 걷기 편한 신발을 샀습니다.' }
      ]
    },
    {
      id: 'ia_130', category: 'i_adj', jp: 'すみやすい', kanji: '住みやすい', romaji: 'sumiyasui', meaning: '살기 좋다', emoji: '🏘️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 2,
      kanjiNote: '住(살 주) + 易(쉬울 이)',
      collocations: [{ jp: 'すみやすい まち', meaning: '살기 좋은 도시' }, { jp: 'とても すみやすい', meaning: '매우 살기 좋다' }],
      examples: [
        { jp: 'この まちは スーパーも えきも ちかくて すみやすいです。', romaji: 'kono machi wa suupaa mo eki mo chikakute sumiyasui desu.', meaning: '이 동네는 슈퍼도 역도 가까워서 살기 좋습니다.' },
        { jp: 'にほんは こうつうが べんりで すみやすい くにです。', romaji: 'nihon wa koutsuu ga benri de sumiyasui kuni desu.', meaning: '일본은 교통이 편리해서 살기 좋은 나라입니다.' },
        { jp: 'しずかで あんぜんな ので とても すみやすいです。', romaji: 'shizuka de anzen na node totemo sumiyasui desu.', meaning: '조용하고 안전해서 매우 살기 좋습니다.' }
      ]
    },
    {
      id: 'ia_131', category: 'i_adj', jp: 'もちやすい', kanji: '持ちやすい', romaji: 'mochiyasui', meaning: '들기 편하다 / 잡기 좋다', emoji: '👜',
      situation: ['쇼핑·편의점', '공항'], level: 2,
      kanjiNote: '持(가질 지) + 易(쉬울 이)',
      collocations: [{ jp: 'もちやすい かばん', meaning: '들기 편한 가방' }, { jp: 'もちやすい カップ', meaning: '잡기 편한 컵' }],
      examples: [
        { jp: 'とってが しっかり していて もちやすい バッグです。', romaji: 'totte ga shikkari shite ite mochiyasui baggu desu.', meaning: '손잡이가 튼튼해서 들기 편한 가방입니다.' },
        { jp: 'かるくて もちやすい おりたたみがさを かいました。', romaji: 'karukute mochiyasui oritatamigasa o kaimashita.', meaning: '가볍고 휴대하기 편한 접이식 우산을 샀습니다.' },
        { jp: 'こどもの てでも もちやすい スプーンです。', romaji: 'kodomo no te demo mochiyasui supuun desu.', meaning: '아이 손으로도 잡기 편한 숟가락입니다.' }
      ]
    },
    {
      id: 'ia_132', category: 'i_adj', jp: 'きやすい', kanji: '着やすい', romaji: 'kiyasui', meaning: '입기 편하다', emoji: '👕',
      situation: ['쇼핑·편의점'], level: 2,
      kanjiNote: '着(입을 착) + 易(쉬울 이)',
      collocations: [{ jp: 'きやすい ふく', meaning: '입기 편한 옷' }, { jp: 'きやすい 素材', meaning: '입기 편한 소재' }],
      examples: [
        { jp: 'この Tシャツは やわらかくて とても きやすいです。', romaji: 'kono tiishatsu wa yawarakakute totemo kiyasui desu.', meaning: '이 티셔츠는 부드러워서 매우 입기 편합니다.' },
        { jp: 'うごきやすくて きやすい ジャケットを さがしています。', romaji: 'ugokiyasukute kiyasui jaketto o sagashite imasu.', meaning: '활동하기 좋고 입기 편한 재킷을 찾고 있습니다.' },
        { jp: 'どんな ふくにも あわせやすくて きやすいです。', romaji: 'donna fuku ni mo awaseやすkute kiyasui desu.', meaning: '어떤 옷에도 매치하기 쉽고 입기 편합니다.' }
      ]
    },
    {
      id: 'ia_133', category: 'i_adj', jp: 'やりやすい', kanji: 'やりやすい', romaji: 'yariyasui', meaning: '하기 쉽다 / 수월하다', emoji: '👌',
      situation: ['일상대화'], level: 2,
      kanjiNote: '동사 やる(하다)의 ます형 + やすい',
      collocations: [{ jp: 'しごとが やりやすい', meaning: '일하기 수월하다' }, { jp: 'やりやすい ほうほう', meaning: '하기 쉬운 방법' }],
      examples: [
        { jp: 'じぶんの やりやすい ほうほうで やって みてください。', romaji: 'jibun no yariyasui houhou de yatte mite kudasai.', meaning: '자신이 하기 편한 방법으로 해 보세요.' },
        { jp: 'この ツールを つかうと さぎょうが とても やりやすいです。', romaji: 'kono tsuuru o tsukau to sagyou ga totemo yariyasui desu.', meaning: '이 도구를 사용하면 작업이 매우 수월합니다.' },
        { jp: 'きょうは すずしくて うんどうが やりやすいです。', romaji: 'kyou wa suzushikute undou ga yariyasui desu.', meaning: '오늘은 선선해서 운동하기 좋습니다.' }
      ]
    },
    {
      id: 'ia_134', category: 'i_adj', jp: 'いいづらい', kanji: '言いづらい', romaji: 'iizurai', meaning: '말하기 곤란하다 / 입이 떨어지지 않다', emoji: '🤐',
      situation: ['일상대화', '식당·카페'], level: 2,
      kanjiNote: '言(말씀 언) + 辛(괴로울 신) — ~づらい는 심리적으로 하기 어렵다는 뜻',
      collocations: [{ jp: 'ちょっと いいづらい', meaning: '조금 말하기 곤란하다' }, { jp: 'いいづらい こと', meaning: '꺼내기 어려운 말' }],
      examples: [
        { jp: 'ちょっと いいづらいのですが、ねだんが まちがって います。', romaji: 'chotto iizurai no desu ga, nedan ga machigatte imasu.', meaning: '조금 말씀드리기 곤란합니다만, 가격이 잘못 계산되었습니다.' },
        { jp: 'ことわるのは いいづらいですが しかたありません。', romaji: 'kotowaru no wa iizurai desu ga shikata arimasen.', meaning: '거절하는 것은 말 꺼내기 어렵지만 어쩔 수 없습니다.' },
        { jp: 'ほんねは なかなか いいづらい ものです。', romaji: 'honne wa nakanaka iizurai mono desu.', meaning: '속마음은 좀처럼 말하기 어려운 법입니다.' }
      ]
    },
    {
      id: 'ia_135', category: 'i_adj', jp: 'ねむたい', kanji: '眠たい', romaji: 'nemutai', meaning: '졸리다 / 잠이 오다', emoji: '🥱',
      situation: ['일상대화', '지하철에서'], level: 2,
      kanjiNote: '眠(잘 면) — ねむい와 거의 같은 뜻으로 구어체에서 자주 사용',
      collocations: [{ jp: 'すごく ねむたい', meaning: '엄청 졸리다' }, { jp: 'ねむたく なる', meaning: '잠이 쏟아지다' }],
      examples: [
        { jp: 'おひるごはんを たべたら 急に ねむたく なりました。', romaji: 'ohirugohan o tabetara kyuu ni nemutaku narimashita.', meaning: '점심을 먹었더니 갑자기 졸려졌습니다.' },
        { jp: 'ねむたくて めが あきません。', romaji: 'nemutakute me ga akimasen.', meaning: '졸려서 눈이 떠지지 않습니다.' },
        { jp: 'ねむたい ときは コーヒーを のみます。', romaji: 'nemutai toki wa koohii o nomimasu.', meaning: '졸릴 때는 커피를 마십니다.' }
      ]
    },
    {
      id: 'ia_136', category: 'i_adj', jp: 'むしあつい', kanji: '蒸し暑い', romaji: 'mushiatsui', meaning: '무덥다 / 푹푹 찌다', emoji: '💦',
      situation: ['일상대화'], level: 2,
      kanjiNote: '蒸(찔 증) + 暑(더울 서) — 습도가 높고 더운 날씨',
      collocations: [{ jp: 'むしあつい なつ', meaning: '무더운 여름' }, { jp: 'むしあつい よる', meaning: '후덥지근한 밤' }],
      examples: [
        { jp: 'とうきょうの なつは しつどが たかくて むしあついです。', romaji: 'toukyou no natsu wa shitsudo ga takakute mushiatsui desu.', meaning: '도쿄의 여름은 습도가 높아서 무덥습니다.' },
        { jp: 'きょうは とても むしあついですね。', romaji: 'kyou wa totemo mushiatsui desu ne.', meaning: '오늘은 매우 후덥지근하네요.' },
        { jp: 'むしあつい ひは さっぱりした ものが たべたいです。', romaji: 'mushiatsui hi wa sappari shita mono ga tabetai desu.', meaning: '무더운 날에는 산뜻한 음식이 먹고 싶습니다.' }
      ]
    },
    {
      id: 'ia_137', category: 'i_adj', jp: 'はださむい', kanji: '肌寒い', romaji: 'hadasamui', meaning: '쌀쌀하다 / 으슬으슬 춥다', emoji: '🧥',
      situation: ['일상대화', '쇼핑·편의점'], level: 2,
      kanjiNote: '肌(살갗 기) + 寒(찰 한) — 피부에 닿는 공기가 서늘하고 추운 느낌',
      collocations: [{ jp: 'すこし はださむい', meaning: '조금 쌀쌀하다' }, { jp: 'あさばんは はださむい', meaning: '아침저녁으로는 쌀쌀하다' }],
      examples: [
        { jp: 'あさばんは すこし はださむく なりましたね。', romaji: 'asaban wa sukoshi hadasamuku narimashita ne.', meaning: '아침저녁으로는 조금 쌀쌀해졌네요.' },
        { jp: 'はださむいので カーディガンを はおります。', romaji: 'hadasamui node kaadigan o haorimasu.', meaning: '쌀쌀하니까 카디건을 걸칩니다.' },
        { jp: 'あめが ふると 急に はださむく なります。', romaji: 'ame ga furu to kyuu ni hadasamuku narimasu.', meaning: '비가 내리면 갑자기 쌀쌀해집니다.' }
      ]
    },
    {
      id: 'ia_138', category: 'i_adj', jp: 'まっしろい', kanji: '真っ白い', romaji: 'masshiroi', meaning: '새하얗다', emoji: '⛄',
      situation: ['일상대화', '쇼핑·편의점'], level: 2,
      kanjiNote: '真(참 진) + 白(흰 백) — しろい를 강조한 표현',
      collocations: [{ jp: 'まっしろい ゆき', meaning: '새하얀 눈' }, { jp: 'まっしろい シャツ', meaning: '새하얀 셔츠' }],
      examples: [
        { jp: 'そとは まっしろい ゆきが つもって います。', romaji: 'soto wa masshiroi yuki ga tsumotte imasu.', meaning: '밖에는 새하얀 눈이 쌓여 있습니다.' },
        { jp: 'まっしろい ページに えを かきます。', romaji: 'masshiroi peeji ni e o kakimasu.', meaning: '새하얀 페이지에 그림을 그립니다.' },
        { jp: 'まっしろい ふわふわの ねこが います。', romaji: 'masshiroi fuwafuwa no neko ga imasu.', meaning: '새하얗고 복슬복슬한 고양이가 있습니다.' }
      ]
    },
    {
      id: 'ia_139', category: 'i_adj', jp: 'まっくろい', kanji: '真っ黒い', romaji: 'makkuroi', meaning: '새까맣다', emoji: '🐈‍⬛',
      situation: ['일상대화', '식당·카페'], level: 2,
      kanjiNote: '真(참 진) + 黒(검을 흑) — くろい를 강조한 표현',
      collocations: [{ jp: 'まっくろい くも', meaning: '새까만 구름' }, { jp: 'まっくろい コーヒー', meaning: '새까만 커피' }],
      examples: [
        { jp: 'そらに まっくろい くもが ひろがって います。', romaji: 'sora ni makkuroi kumo ga hirogatte imasu.', meaning: '하늘에 새까만 구름이 퍼져 있습니다.' },
        { jp: 'うみで あそんで かおが まっくろく やけました。', romaji: 'umi de asonde kao ga makkuroku yakemashita.', meaning: '바다에서 놀아서 얼굴이 새까맣게 탔습니다.' },
        { jp: 'まっくろい スープの ラーメンを たべました。', romaji: 'makkuroi suupu no raamen o tabemashita.', meaning: '새까만 국물의 라멘을 먹었습니다.' }
      ]
    },
    {
      id: 'ia_140', category: 'i_adj', jp: 'ほそながい', kanji: '細長い', romaji: 'hosonagai', meaning: '길쭉하다 / 가늘고 길다', emoji: '🥖',
      situation: ['식당·카페', '쇼핑·편의점'], level: 2,
      kanjiNote: '細(가늘 세) + 長(길 장)',
      collocations: [{ jp: 'ほそながい パン', meaning: '길쭉한 빵' }, { jp: 'ほそながい かたち', meaning: '길쭉한 모양' }],
      examples: [
        { jp: 'この ほそながい パンは フランスパンです。', romaji: 'kono hosonagai pan wa furansupan desu.', meaning: '이 길쭉한 빵은 바게트(프랑스빵)입니다.' },
        { jp: 'ほそながい はこに ながい かさを いれます。', romaji: 'hosonagai hako ni nagai kasa o iremasu.', meaning: '길쭉한 상자에 긴 우산을 넣습니다.' },
        { jp: 'にほんれっとうは きたから みなみへ ほそながいです。', romaji: 'nihon rettou wa kita kara minami e hosonagai desu.', meaning: '일본 열도는 북쪽에서 남쪽으로 길쭉합니다.' }
      ]
    },

    // ==================== 3레벨 (141 ~ 160) ====================
    {
      id: 'ia_141', category: 'i_adj', jp: 'すごしやすい', kanji: '過ごしやすい', romaji: 'sugoshiyasui', meaning: '지내기 좋다 / 쾌적하다', emoji: '🌤️',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '過(지날 과) + 易(쉬울 이) — 기후나 환경이 살기·지내기 좋을 때 사용',
      collocations: [{ jp: 'すごしやすい きせつ', meaning: '지내기 좋은 계절' }, { jp: 'すごしやすい きおん', meaning: '쾌적한 기온' }],
      examples: [
        { jp: 'じゅうがつは とても すごしやすい きせつです。', romaji: 'juugatsu wa totemo sugoshiyasui kisetsu desu.', meaning: '10월은 매우 지내기 좋은 계절입니다.' },
        { jp: 'きょうは あつくも さむくも なくて すごしやすいですね。', romaji: 'kyou wa atsuku mo samuku mo nakute sugoshiyasui desu ne.', meaning: '오늘은 덥지도 춥지도 않아서 지내기 좋네요.' },
        { jp: 'この ホテルは へやが しずかで すごしやすかったです。', romaji: 'kono hoteru wa heya ga shizuka de sugoshiyasukatta desu.', meaning: '이 호텔은 방이 조용해서 지내기 편했습니다.' }
      ]
    },
    {
      id: 'ia_142', category: 'i_adj', jp: 'めんどうくさい', kanji: '面倒くさい', romaji: 'mendoukusai', meaning: '귀찮다 / 번거롭다', emoji: '😩',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '面(낯 면) + 倒(넘어질 도) + 臭(냄새 취) — 구어체에서 자주 쓰는 표현',
      collocations: [{ jp: 'てつづきが めんどうくさい', meaning: '절차가 귀찮다' }, { jp: 'うごくのが めんどうくさい', meaning: '움직이기 귀찮다' }],
      examples: [
        { jp: 'あめの ひは そとに でるのが めんどうくさいです。', romaji: 'ame no hi wa soto ni deru no ga mendoukusai desu.', meaning: '비 오는 날은 밖에 나가기가 귀찮습니다.' },
        { jp: 'めんどうくさがらずに ちゃんと かくにんしましょう。', romaji: 'mendoukusagarazu ni chanto kakunin shimashou.', meaning: '귀찮아하지 말고 제대로 확인합시다.' },
        { jp: 'りょうりをするのが めんどうくさい ときは コンビニに いきます。', romaji: 'ryouri o suru no ga mendoukusai toki wa konbini ni ikimasu.', meaning: '요리하기 귀찮을 때는 편의점에 갑니다.' }
      ]
    },
    {
      id: 'ia_143', category: 'i_adj', jp: 'しつこい', kanji: '執拗い', romaji: 'shitsukoi', meaning: '끈질기다 / 느끼하다 (맛)', emoji: '🧈',
      situation: ['식당·카페', '일상대화'], level: 3,
      kanjiNote: '執(잡을 집) + 拗(비틀 요) — 맛이나 태도가 지나치게 진하고 끈질길 때 사용',
      collocations: [{ jp: 'あじが しつこい', meaning: '맛이 느끼하다' }, { jp: 'しつこく きく', meaning: '끈질기게 묻다' }],
      examples: [
        { jp: 'この クリームは あまくても しつこくないです。', romaji: 'kono kuriimu wa amakute mo shitsukokunai desu.', meaning: '이 크림은 달콤하면서도 느끼하지 않습니다.' },
        { jp: 'あぶらっこくて しつこい りょうりは あまり たべられません。', romaji: 'aburakkokute shitsukoi ryouri wa amari taberaremasen.', meaning: '기름지고 느끼한 요리는 많이 못 먹습니다.' },
        { jp: 'なんども おなじ ことを きくのは しつこいですよ。', romaji: 'nando mo onaji koto o kiku no wa shitsukoi desu yo.', meaning: '몇 번이나 같은 것을 묻는 건 끈질기네요.' }
      ]
    },
    {
      id: 'ia_144', category: 'i_adj', jp: 'くどい', kanji: 'くどい', romaji: 'kudoi', meaning: '장황하다 / 맛이 텁텁하고 느끼하다', emoji: '🔁',
      situation: ['일상대화', '식당·카페'], level: 3,
      kanjiNote: '말이 길고 반복적일 때, 또는 음식 맛이 지나치게 진할 때 사용',
      collocations: [{ jp: 'せつめいが くどい', meaning: '설명이 장황하다' }, { jp: 'あじが くどい', meaning: '맛이 느끼하다' }],
      examples: [
        { jp: 'くどい ようですが、もう いちど かくにんします。', romaji: 'kudoi you desu ga, mou ichido kakunin shimasu.', meaning: '잔소리(장황한 말) 같지만, 한 번 더 확인하겠습니다.' },
        { jp: 'この ソースは すこし あじが くどいです。', romaji: 'kono soosu wa sukoshi aji ga kudoi desu.', meaning: '이 소스는 맛이 조금 느끼하고 진합니다.' },
        { jp: 'はなしが くどくて なかなか おわりません。', romaji: 'hanashi ga kudokute nakanaka owarimasen.', meaning: '이야기가 길고 장황해서 좀처럼 끝나지 않습니다.' }
      ]
    },
    {
      id: 'ia_145', category: 'i_adj', jp: 'おとなっぽい', kanji: '大人っぽい', romaji: 'otonappoi', meaning: '어른스럽다 / 성숙하다', emoji: '🎩',
      situation: ['새로운 만남·자기소개', '쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '大(큰 대) + 人(사람 인) + っぽい(~스럽다)',
      collocations: [{ jp: 'おとなっぽい ふく', meaning: '성숙한 스타일의 옷' }, { jp: 'おとなっぽい ふんいき', meaning: '어른스러운 분위기' }],
      examples: [
        { jp: 'その ワンピース、とても おとなっぽくて にて いますね。', romaji: 'sono wanpiisu, totemo otonappokute niatte imasu ne.', meaning: '그 원피스, 매우 성숙해 보이고 잘 어울리네요.' },
        { jp: 'かれは ねんれいより おとなっぽく みえます。', romaji: 'kare wa nenrei yori otonappoku miemasu.', meaning: '그는 실제 나이보다 어른스러워 보입니다.' },
        { jp: 'おとなっぽい しずかな バーで のみました。', romaji: 'otonappoi shizukana baa de nomimashita.', meaning: '차분하고 어른스러운 바에서 술을 마셨습니다.' }
      ]
    },
    {
      id: 'ia_146', category: 'i_adj', jp: 'こどもっぽい', kanji: '子供っぽい', romaji: 'kodomoppoi', meaning: '어린애 같다 / 유치하다', emoji: '🧸',
      situation: ['일상대화', '쇼핑·편의점'], level: 3,
      kanjiNote: '子(아들 자) + 供(이바지할 공) + っぽい(~같다)',
      collocations: [{ jp: 'こどもっぽい たいど', meaning: '유치한 태도' }, { jp: 'こどもっぽい デザイン', meaning: '어린애 같은 디자인' }],
      examples: [
        { jp: 'そんな ことで おこる なんて こどもっぽいですよ。', romaji: 'sonna koto de okoru nante kodomoppoi desu yo.', meaning: '그런 일로 화를 내다니 어린애 같아요.' },
        { jp: 'この がらは わたしには すこし こどもっぽいです。', romaji: 'kono gara wa watashi ni wa sukoshi kodomoppoi desu.', meaning: '이 무늬는 저에게는 조금 어린애 같습니다.' },
        { jp: 'いくつに なっても こどもっぽい ところが のこっています。', romaji: 'ikutsu ni natte mo kodomoppoi tokoro ga nokotte imasu.', meaning: '몇 살이 되어도 어린아이 같은 면이 남아 있습니다.' }
      ]
    },
    {
      id: 'ia_147', category: 'i_adj', jp: 'わすれっぽい', kanji: '忘れっぽい', romaji: 'wasureppoi', meaning: '건망증이 심하다 / 잘 잊어버리다', emoji: '🤦',
      situation: ['일상대화', '공항'], level: 3,
      kanjiNote: '忘(잊을 망) + っぽい(~하는 경향이 강하다)',
      collocations: [{ jp: 'さいきん わすれっぽい', meaning: '요즘 잘 잊어버린다' }, { jp: 'わすれっぽい せいかく', meaning: '건망증이 있는 성격' }],
      examples: [
        { jp: 'わたしは わすれっぽいので メモを とるように して います。', romaji: 'watashi wa wasureppoi node memo o toru you ni shite imasu.', meaning: '저는 잘 잊어버리는 편이라 메모를 하려고 합니다.' },
        { jp: 'わすれっぽいから パスポートを なんども かくにんします。', romaji: 'wasureppoi kara pasupooto o nando mo kakunin shimasu.', meaning: '건망증이 있어서 여권을 몇 번이나 확인합니다.' },
        { jp: 'かさを でんしゃに おきわすれる なんて わすれっぽいですね。', romaji: 'kasa o densha ni okiwasureru nante wasureppoi desu ne.', meaning: '우산을 전철에 두고 내리다니 건망증이 심하네요.' }
      ]
    },
    {
      id: 'ia_148', category: 'i_adj', jp: 'おこりっぽい', kanji: '怒りっぽい', romaji: 'okorippoi', meaning: '화를 잘 내다 / 성급하다', emoji: '💢',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 3,
      kanjiNote: '怒(성낼 노) + っぽい',
      collocations: [{ jp: 'おこりっぽい ひと', meaning: '화를 잘 내는 사람' }, { jp: 'おこりっぽい せいかく', meaning: '다혈질 성격' }],
      examples: [
        { jp: 'かれは すこし おこりっぽい せいかくです。', romaji: 'kare wa sukoshi okorippoi seikaku desu.', meaning: '그는 조금 화를 잘 내는 성격입니다.' },
        { jp: 'おなかが すくと おこりっぽく なります。', romaji: 'onaka ga suku to okorippoku narimasu.', meaning: '배가 고프면 예민해져서 화를 잘 내게 됩니다.' },
        { jp: 'おこりっぽく ならないように しんこきゅうします。', romaji: 'okorippoku naranai you ni shinkokyuu shimasu.', meaning: '화를 내지 않도록 심호흡을 합니다.' }
      ]
    },
    {
      id: 'ia_149', category: 'i_adj', jp: 'あきっぽい', kanji: '飽きっぽい', romaji: 'akippoi', meaning: '쉽게 질리다 / 싫증을 잘 내다', emoji: '😑',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '飽(배부를 포/질릴 포) + っぽい',
      collocations: [{ jp: 'あきっぽい せいかく', meaning: '쉽게 질리는 성격' }, { jp: 'すぐ あきっぽく なる', meaning: '금방 싫증 내다' }],
      examples: [
        { jp: 'わたしは あきっぽいので ながく つづく しゅみが ありません。', romaji: 'watashi wa akippoi node nagaku tsuzuku shumi ga arimasen.', meaning: '저는 쉽게 질리는 성격이라 오래 계속하는 취미가 없습니다.' },
        { jp: 'あきっぽい わたしでも この アプリは まいにち つづけて います。', romaji: 'akippoi watashi demo kono apuri wa mainichi tsuzukete imasu.', meaning: '쉽게 싫증 내는 저라도 이 앱은 매일 계속하고 있습니다.' },
        { jp: 'こどもは あきっぽいので いろいろな あそびを よういします。', romaji: 'kodomo wa akippoi node iroirona asobi o youi shimasu.', meaning: '아이는 쉽게 질리니까 여러 가지 놀이를 준비합니다.' }
      ]
    },
    {
      id: 'ia_150', category: 'i_adj', jp: 'みずっぽい', kanji: '水っぽい', romaji: 'mizuppoi', meaning: '물기가 많다 / 싱겁다', emoji: '💧',
      situation: ['식당·카페'], level: 3,
      kanjiNote: '水(물 수) + っぽい — 음식이 묽거나 물이 많이 생겼을 때 사용',
      collocations: [{ jp: 'みずっぽい カレー', meaning: '묽은 카레' }, { jp: 'みずっぽい コーヒー', meaning: '맹물 같은 커피' }],
      examples: [
        { jp: 'こおりが とけて アイスコーヒーが みずっぽく なりました。', romaji: 'koori ga tokete aisu koohii ga mizuppoku narimashita.', meaning: '얼음이 녹아서 아이스커피가 맹물처럼 연해졌습니다.' },
        { jp: 'やさいから みずが でて すこし みずっぽいですね。', romaji: 'yasai kara mizu ga dete sukoshi mizuppoi desu ne.', meaning: '채소에서 물이 나와서 조금 물기가 많네요.' },
        { jp: 'この スイカは あまみが なくて みずっぽいです。', romaji: 'kono suika wa amami ga nakute mizuppoi desu.', meaning: '이 수박은 단맛이 없고 물맛만 납니다.' }
      ]
    },
    {
      id: 'ia_151', category: 'i_adj', jp: 'あぶらっこい', kanji: '脂っこい', romaji: 'aburakkoi', meaning: '기름지다', emoji: '🍗',
      situation: ['식당·카페', '이자카야'], level: 3,
      kanjiNote: '脂(기름 지) — 육류나 튀김 요리에 기름기가 많을 때 사용',
      collocations: [{ jp: 'あぶらっこい りょうり', meaning: '기름진 요리' }, { jp: 'あぶらっこい ものが にがて', meaning: '기름진 음식을 잘 못 먹음' }],
      examples: [
        { jp: 'あぶらっこい ものを たべた あとは ウーロンちゃが のみたいです。', romaji: 'aburakkoi mono o tabeta ato wa uuroncha ga nomitai desu.', meaning: '기름진 음식을 먹은 뒤에는 우롱차가 마시고 싶습니다.' },
        { jp: 'この からあげは あぶらっこくなくて カリッと して います。', romaji: 'kono karaage wa aburakkokunakute karitto shite imasu.', meaning: '이 가라아게는 기름지지 않고 바삭바삭합니다.' },
        { jp: 'よる おそくに あぶらっこい ものは ひかえて います。', romaji: 'yoru osoku ni aburakkoi mono wa hikaete imasu.', meaning: '밤늦게는 기름진 음식을 자제하고 있습니다.' }
      ]
    },
    {
      id: 'ia_152', category: 'i_adj', jp: 'しおからい', kanji: '塩辛い', romaji: 'shiokarai', meaning: '짭짤하다 / 몹시 짜다', emoji: '🧂',
      situation: ['식당·카페', '이자카야'], level: 3,
      kanjiNote: '塩(소금 염) + 辛(매울 신) — 관서 지방에서는 단순히 "짜다"라는 뜻',
      collocations: [{ jp: 'しおからい しゃけ', meaning: '짭짤한 연어구이' }, { jp: 'すこし しおからい', meaning: '조금 짜다' }],
      examples: [
        { jp: 'この しゃけは しおからくて しろい ごはんに よく あいます。', romaji: 'kono shake wa shiokarakute shiroi gohan ni yoku aimasu.', meaning: '이 연어는 짭짤해서 흰쌀밥에 잘 어울립니다.' },
        { jp: 'しおからい ものを たべすぎると のどが かわきます。', romaji: 'shiokarai mono o tabesugiru to nodo ga kawakimasu.', meaning: '짠 음식을 너무 많이 먹으면 목이 마릅니다.' },
        { jp: 'スープが ちょっと しおからいですね。', romaji: 'suupu ga chotto shiokarai desu ne.', meaning: '수프가 조금 짜네요.' }
      ]
    },
    {
      id: 'ia_153', category: 'i_adj', jp: 'あまずっぱい', kanji: '甘酸っぱい', romaji: 'amazuppai', meaning: '새콤달콤하다', emoji: '🍓',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: '甘(달 감) + 酸(실 산) — 연탁 현상으로 ずっぱい로 발음',
      collocations: [{ jp: 'あまずっぱい いちご', meaning: '새콤달콤한 딸기' }, { jp: 'あまずっぱい おもいで', meaning: '풋풋하고 아련한 추억' }],
      examples: [
        { jp: 'この いちごタルトは あまずっぱくて とても おいしいです。', romaji: 'kono ichigo taruto wa amazuppakute totemo oishii desu.', meaning: '이 딸기 타르트는 새콤달콤해서 매우 맛있습니다.' },
        { jp: 'あまずっぱい ソースが おにくに よく あいます。', romaji: 'amazuppai soosu ga oniku ni yoku aimasu.', meaning: '새콤달콤한 소스가 고기에 잘 어울립니다.' },
        { jp: 'はつこいの あまずっぱい おもいでです。', romaji: 'hatsukoi no amazuppai omoide desu.', meaning: '첫사랑의 풋풋한 추억입니다.' }
      ]
    },
    {
      id: 'ia_154', category: 'i_adj', jp: 'ほろあまい', kanji: 'ほろ甘い', romaji: 'horoamai', meaning: '은은하게 달콤하다', emoji: '🍯',
      situation: ['식당·카페', '쇼핑·편의점'], level: 3,
      kanjiNote: 'ほろ(살짝) + 甘(달 감)',
      collocations: [{ jp: 'ほろあまい かおり', meaning: '은은하게 달콤한 향기' }, { jp: 'ほろあまい おさけ', meaning: '살짝 달콤한 술' }],
      examples: [
        { jp: 'ほろあまい みるくティーを のんで ほっとしました。', romaji: 'horoamai mirukutii o nonde hotto shimashita.', meaning: '은은하게 달콤한 밀크티를 마시고 한숨 돌렸습니다.' },
        { jp: 'うめしゅの ほろあまい あじが すきです。', romaji: 'umeshu no horoamai aji ga suki desu.', meaning: '매실주의 은은하게 달콤한 맛을 좋아합니다.' },
        { jp: 'やきいもの ほろあまい かおりが ただよって います。', romaji: 'yakiimo no horoamai kaori ga tadayotte imasu.', meaning: '군고구마의 은은하고 달콤한 향기가 감돌고 있습니다.' }
      ]
    },
    {
      id: 'ia_155', category: 'i_adj', jp: 'かわいらしい', kanji: '可愛らしい', romaji: 'kawairashii', meaning: '사랑스럽다 / 앙증맞다', emoji: '🎀',
      situation: ['쇼핑·편의점', '일상대화'], level: 3,
      kanjiNote: '可(옳을 가) + 愛(사랑 애) + らしい(~답다)',
      collocations: [{ jp: 'かわいらしい こえ', meaning: '사랑스러운 목소리' }, { jp: 'かわいらしい おみせ', meaning: '아기자기하고 예쁜 가게' }],
      examples: [
        { jp: 'まちかどに かわいらしい ケーキやさんが あります。', romaji: 'machikado ni kawairashii keekiyasan ga arimasu.', meaning: '길모퉁이에 아기자기하고 예쁜 케이크 가게가 있습니다.' },
        { jp: 'ちいさくて かわいらしい おみやげを かいました。', romaji: 'chiisakute kawairashii omiyage o kaimashita.', meaning: '작고 앙증맞은 기념품을 샀습니다.' },
        { jp: 'かわいらしい えがおが いんしょうてきでした。', romaji: 'kawairashii egao ga inshouteki deshita.', meaning: '사랑스러운 미소가 인상적이었습니다.' }
      ]
    },
    {
      id: 'ia_156', category: 'i_adj', jp: 'おとこらしい', kanji: '男らしい', romaji: 'otokorashii', meaning: '남자답다 / 씩씩하다', emoji: '🧔',
      situation: ['일상대화'], level: 3,
      kanjiNote: '男(사내 남) + らしい',
      collocations: [{ jp: 'おとこらしい けつだん', meaning: '남자다운 결단' }, { jp: 'おとこらしい せいかく', meaning: '씩씩하고 호탕한 성격' }],
      examples: [
        { jp: 'かれは こまった ときに たすけて くれる おとこらしい ひとです。', romaji: 'kare wa komatta toki ni tasukete kureru otokorashii hito desu.', meaning: '그는 곤란할 때 도와주는 씩씩하고 믿음직한 사람입니다.' },
        { jp: 'いさぎよく あやまる すがたが おとこらしかったです。', romaji: 'isagiyoku ayamaru sugata ga otokorashikatta desu.', meaning: '깨끗하게 사과하는 모습이 남자다웠습니다.' },
        { jp: 'おとこらしい どっしりとした こえですね。', romaji: 'otokorashii dosshiri to shita koe desu ne.', meaning: '듬직하고 남자다운 목소리네요.' }
      ]
    },
    {
      id: 'ia_157', category: 'i_adj', jp: 'おんならしい', kanji: '女らしい', romaji: 'onnarashii', meaning: '여성스럽다 / 상냥하다', emoji: '👩',
      situation: ['일상대화'], level: 3,
      kanjiNote: '女(계집 녀) + らしい',
      collocations: [{ jp: 'おんならしい しぐさ', meaning: '여성스러운 몸짓' }, { jp: 'おんならしい 装い', meaning: '여성스러운 옷차림' }],
      examples: [
        { jp: 'かのじょは ことばづかいが ていねいで おんならしいです。', romaji: 'kanojo wa kotobazukai ga teinei de onnarashii desu.', meaning: '그녀는 말씨가 공손하고 여성스럽습니다.' },
        { jp: 'はるらしい おんならしい いろの ワンピースですね。', romaji: 'harurashii onnarashii iro no wanpiisu desu ne.', meaning: '봄답고 여성스러운 색깔의 원피스네요.' },
        { jp: 'こまやかな きくばりが できる おんならしい ひとです。', romaji: 'komayakana kikubari ga dekiru onnarashii hito desu.', meaning: '세심한 배려를 할 줄 아는 다정한 사람입니다.' }
      ]
    },
    {
      id: 'ia_158', category: 'i_adj', jp: 'じぶんらしい', kanji: '自分らしい', romaji: 'jibunrashii', meaning: '자기답다 / 나답다', emoji: '🌈',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 3,
      kanjiNote: '自(스스로 자) + 分(나눌 분) + らしい',
      collocations: [{ jp: 'じぶんらしい いきかた', meaning: '자기다운 삶의 방식' }, { jp: 'じぶんらしく いる', meaning: '나답게 지내다' }],
      examples: [
        { jp: 'むりを しないで じぶんらしく すごしたいです。', romaji: 'muri o shinaide jibunrashiku sugoshitai desu.', meaning: '무리하지 않고 나답게 지내고 싶습니다.' },
        { jp: 'その せんたくは とても あなたらしくて すてきです。', romaji: 'sono sentaku wa totemo anatarashikute suteki desu.', meaning: '그 선택은 매우 당신다워서 멋집니다.' },
        { jp: 'じぶんらしい ひょうげんで はなして みましょう。', romaji: 'jibunrashii hyougen de hanashite mimashou.', meaning: '자기다운 표현으로 이야기해 봅시다.' }
      ]
    },
    {
      id: 'ia_159', category: 'i_adj', jp: 'はるらしい', kanji: '春らしい', romaji: 'harurashii', meaning: '봄답다 / 봄기운이 완연하다', emoji: '🌸',
      situation: ['일상대화'], level: 3,
      kanjiNote: '春(봄 춘) + らしい',
      collocations: [{ jp: 'はるらしい ようき', meaning: '봄다운 날씨' }, { jp: 'はるらしい いろ', meaning: '봄 느낌 나는 색' }],
      examples: [
        { jp: 'きょうは あたたかくて はるらしい ようきですね。', romaji: 'kyou wa atatakakute harurashii youki desu ne.', meaning: '오늘은 따뜻해서 봄다운 날씨네요.' },
        { jp: 'はるらしい ピンクいろの スイーツが ならんで います。', romaji: 'harurashii pinkuiro no suiitsu ga narande imasu.', meaning: '봄 느낌 물씬 나는 분홍색 디저트가 진열되어 있습니다.' },
        { jp: 'ようやく はるらしく なって きました。', romaji: 'youyaku harurashiku natte kimashita.', meaning: '드디어 봄다워지기 시작했습니다.' }
      ]
    },
    {
      id: 'ia_160', category: 'i_adj', jp: 'なつらしい', kanji: '夏らしい', romaji: 'natsurashii', meaning: '여름답다 / 한여름 같다', emoji: '🌻',
      situation: ['일상대화'], level: 3,
      kanjiNote: '夏(여름 하) + らしい',
      collocations: [{ jp: 'なつらしい てんき', meaning: '여름다운 날씨' }, { jp: 'なつらしい イベント', meaning: '여름다운 행사' }],
      examples: [
        { jp: 'はなびたいかいは にほんの なつらしい イベントです。', romaji: 'hanabitaikai wa nihon no natsurashii ibento desu.', meaning: '불꽃놀이는 일본의 여름다운 행사입니다.' },
        { jp: 'あおい そらに しろい くもで なつらしい けしきです。', romaji: 'aoi sora ni shiroi kumo de natsurashii keshiki desu.', meaning: '파란 하늘에 흰 구름이 떠서 여름다운 풍경입니다.' },
        { jp: 'なつらしい すずしげな ゆかたを きました。', romaji: 'natsurashii suzushigena yukata o kimashita.', meaning: '여름답고 시원해 보이는 유카타를 입었습니다.' }
      ]
    },

    // ==================== 4레벨 (161 ~ 180) ====================
    {
      id: 'ia_161', category: 'i_adj', jp: 'たくましい', kanji: '逞しい', romaji: 'takumashii', meaning: '씩씩하다 / 다부지다 / 강인하다', emoji: '🏋️',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 4,
      kanjiNote: '逞(씩씩할 령) — 체격이나 정신력이 튼튼하고 강인할 때 사용',
      collocations: [{ jp: 'たくましい からだ', meaning: '다부진 몸' }, { jp: 'たくましく そだつ', meaning: '씩씩하게 자라다' }],
      examples: [
        { jp: 'かれは ひとりで せかいを たびする たくましい ひとです。', romaji: 'kare wa hitori de sekai o tabi suru takumashii hito desu.', meaning: '그는 혼자서 세계를 여행하는 강인한 사람입니다.' },
        { jp: 'どんな こんきょうでも めげない たくましい せいしんりょくです。', romaji: 'donna konkyou demo megenai takumashii seishinryoku desu.', meaning: '어떤 역경에도 굴하지 않는 강인한 정신력입니다.' },
        { jp: 'スポーツをしていて たくましい たいかくを して います。', romaji: 'supootsu o shite ite takumashii taikaku o shite imasu.', meaning: '운동을 하고 있어서 다부진 체격을 가지고 있습니다.' }
      ]
    },
    {
      id: 'ia_162', category: 'i_adj', jp: 'いさましい', kanji: '勇ましい', romaji: 'isamashii', meaning: '용감하다 / 씩씩하고 기운차다', emoji: '🦁',
      situation: ['일상대화'], level: 4,
      kanjiNote: '勇(날랠 용)',
      collocations: [{ jp: 'いさましい すがた', meaning: '용감한 모습' }, { jp: 'いさましい こえ', meaning: '기운찬 목소리' }],
      examples: [
        { jp: 'おまつりで たいこを たたく すがたが とても いさましかったです。', romaji: 'omatsuri de taiko o tataku sugata ga totemo isamashikatta desu.', meaning: '축제에서 북을 치는 모습이 매우 씩씩하고 멋졌습니다.' },
        { jp: 'いさましく ちょうせんする きもちが たいせつです。', romaji: 'isamashiku chousen suru kimochi ga taisetsu desu.', meaning: '용감하게 도전하는 마음이 중요합니다.' },
        { jp: 'いさましい かけごえが まちに ひびきました。', romaji: 'isamashii kakegoe ga machi ni hibikimashita.', meaning: '기운찬 구령 소리가 거리에 울려 퍼졌습니다.' }
      ]
    },
    {
      id: 'ia_163', category: 'i_adj', jp: 'はげしい', kanji: '激しい', romaji: 'hageshii', meaning: '격렬하다 / 세차다 / 심하다', emoji: '⛈️',
      situation: ['일상대화', '공항'], level: 4,
      kanjiNote: '激(격할 격) — 비바람·감정·움직임의 기세가 매우 강할 때 사용',
      collocations: [{ jp: 'はげしい あめ', meaning: '세찬 비' }, { jp: 'はげしい うんどう', meaning: '격렬한 운동' }],
      examples: [
        { jp: 'とつぜん はげしい あめが ふりだしました。', romaji: 'totsuzen hageshii ame ga furidashimashita.', meaning: '갑자기 세찬 비가 내리기 시작했습니다.' },
        { jp: 'ひこうきが はげしく ゆれて びっくりしました。', romaji: 'hikouki ga hageshiku yurete bikkuri shimashita.', meaning: '비행기가 심하게 흔들려서 깜짝 놀랐습니다.' },
        { jp: 'はげしい うんどうの あとは すいぶんほきゅうを します。', romaji: 'hageshii undou no ato wa suibun hokyuu o shimasu.', meaning: '격렬한 운동 뒤에는 수분 보충을 합니다.' }
      ]
    },
    {
      id: 'ia_164', category: 'i_adj', jp: 'おそろしい', kanji: '恐ろしい', romaji: 'osoroshii', meaning: '무섭다 / 두렵다 / 끔찍하다', emoji: '😨',
      situation: ['일상대화'], level: 4,
      kanjiNote: '恐(두려울 공) — こわい보다 재해·사건 등 객관적으로 두렵고 끔찍한 뉘앙스',
      collocations: [{ jp: 'おそろしい じけん', meaning: '끔찍한 사건' }, { jp: 'おそろしい たいふう', meaning: '무서운 태풍' }],
      examples: [
        { jp: 'じしんの ゆれは ほんとうに おそろしかったです。', romaji: 'jishin no yure wa hontou ni osoroshikatta desu.', meaning: '지진의 흔들림은 정말 무서웠습니다.' },
        { jp: 'しぜんさいがいの ちからは おそろしい ものです。', romaji: 'shizen saigai no chikara wa osoroshii mono desu.', meaning: '자연재해의 힘은 무서운 법입니다.' },
        { jp: 'おそろしい ゆめを みて めが さめました。', romaji: 'osoroshii yume o mite me ga samemashita.', meaning: '무서운 꿈을 꾸고 잠에서 깼습니다.' }
      ]
    },
    {
      id: 'ia_165', category: 'i_adj', jp: 'あやうい', kanji: '危うい', romaji: 'ayaui', meaning: '위태롭다 / 아슬아슬하다', emoji: '😰',
      situation: ['지하철에서', '공항', '일상대화'], level: 4,
      kanjiNote: '危(위태할 위) — 실패하거나 사고가 날 뻔한 아슬아슬한 상황',
      collocations: [{ jp: 'あやうく まにあう', meaning: '아슬아슬하게 제때 도착하다' }, { jp: 'あやうい ところ', meaning: '위태로운 순간' }],
      examples: [
        { jp: 'あやうく しゅうでんに のりおくれる ところでした。', romaji: 'ayauku shuuden ni noriokureru tokoro deshita.', meaning: '하마터면(아슬아슬하게) 막차를 놓칠 뻔했습니다.' },
        { jp: 'はしって なんとか あやうく ひこうきに まにあいました。', romaji: 'hashitte nantoka ayauku hikouki ni maniaimashita.', meaning: '뛰어서 간신히 아슬아슬하게 비행기 시간에 맞췄습니다.' },
        { jp: 'バランスを くずして あやうい ところでした。', romaji: 'baransu o kuzushite ayaui tokoro deshita.', meaning: '균형을 잃어서 위태로운 순간이었습니다.' }
      ]
    },
    {
      id: 'ia_166', category: 'i_adj', jp: 'とうとい', kanji: '尊い', romaji: 'toutoi', meaning: '고귀하다 / 소중하다', emoji: '💎',
      situation: ['일상대화'], level: 4,
      kanjiNote: '尊(높을 존) — 가치 있고 소중한 경험·생명·노력 등에 사용',
      collocations: [{ jp: 'とうとい けいけん', meaning: '소중한 경험' }, { jp: 'とうとい いのち', meaning: '고귀한 생명' }],
      examples: [
        { jp: 'にほんの ともだちと すごした じかんは とうとい けいけんです。', romaji: 'nihon no tomodachi to sugoshita jikan wa toutoi keiken desu.', meaning: '일본 친구와 보낸 시간은 소중한 경험입니다.' },
        { jp: 'しっぱいから まなぶ ことは とても とうといです。', romaji: 'shippai kara manabu koto wa totemo toutoi desu.', meaning: '실패에서 배우는 것은 매우 값집니다.' },
        { jp: 'とうとい いのちを たいせつに しましょう。', romaji: 'toutoi inochi o taisetsu ni shimashou.', meaning: '고귀한 생명을 소중히 합시다.' }
      ]
    },
    {
      id: 'ia_167', category: 'i_adj', jp: 'かしこい', kanji: '賢い', romaji: 'kashikoi', meaning: '영리하다 / 똑똑하다 / 현명하다', emoji: '🦉',
      situation: ['쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '賢(어질 현) — 사람·동물뿐만 아니라 "현명한 소비"에도 자주 쓰임',
      collocations: [{ jp: 'かしこい かいもの', meaning: '현명한 쇼핑' }, { jp: 'かしこい いぬ', meaning: '똑똑한 강아지' }],
      examples: [
        { jp: 'クーポンを つかって かしこく かいものを しました。', romaji: 'kuupon o tsukatte kashikoku kaimono o shimashita.', meaning: '쿠폰을 써서 현명하게 쇼핑을 했습니다.' },
        { jp: 'その いぬは とても かしこくて ひとことばが わかります。', romaji: 'sono inu wa totemo kashikokute hito no kotoba ga wakarimasu.', meaning: '그 강아지는 매우 똑똑해서 사람 말을 알아듣습니다.' },
        { jp: 'かのじょは とても かしこい ひとです。', romaji: 'kanojo wa totemo kashikoi hito desu.', meaning: '그녀는 매우 현명한 사람입니다.' }
      ]
    },
    {
      id: 'ia_168', category: 'i_adj', jp: 'ずるい', kanji: '狡い', romaji: 'zurui', meaning: '교활하다 / 치사하다 / 부럽다(장난)', emoji: '🦊',
      situation: ['일상대화', '이자카야'], level: 4,
      kanjiNote: '狡(교활할 교) — 보통 히라가나 표기. 친한 사이에서는 "너만 좋은 거 먹기야? 부럽다!" 뜻으로도 씀',
      collocations: [{ jp: 'それは ずるいよ', meaning: '그건 반칙이지 / 너만 좋기야?' }, { jp: 'ずるい やりかた', meaning: '교활한 수법' }],
      examples: [
        { jp: 'じぶんだけ おいしい ものを たべる なんて ずるいですよ！', romaji: 'jibun dake oishii mono o taberu nante zurui desu yo!', meaning: '혼자만 맛있는 걸 먹다니 치사해요(부러워요)!' },
        { jp: 'そんな ずるい やりかたは よくないです。', romaji: 'sonna zurui yarikata wa yokunai desu.', meaning: '그런 교활한 방식은 좋지 않습니다.' },
        { jp: 'ずるい ことは しないで しょうぶしましょう。', romaji: 'zurui koto wa shinaide shoubu shimashou.', meaning: '반칙하지 말고 정정당당히 승부합시다.' }
      ]
    },
    {
      id: 'ia_169', category: 'i_adj', jp: 'けちくさい', kanji: 'けち臭い', romaji: 'kechikusai', meaning: '인색하다 / 쩨쩨하다', emoji: '🪙',
      situation: ['일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: 'けち(인색함) + 臭(냄새 취)',
      collocations: [{ jp: 'けちくさい ことを いう', meaning: '쩨쩨한 소리를 하다' }, { jp: 'けちくさい ひと', meaning: '인색한 사람' }],
      examples: [
        { jp: 'じゅうえんの ことで おこる なんて けちくさいですね。', romaji: 'juuen no koto de okoru nante kechikusai desu ne.', meaning: '10엔 때문에 화를 내다니 쩨쩨하네요.' },
        { jp: 'けちくさく しないで みんなで たのしみましょう。', romaji: 'kechikusaku shinaide minna de tanoshimimashou.', meaning: '인색하게 굴지 말고 다 같이 즐깁시다.' },
        { jp: 'せつやくは だいじですが けちくさくは なりたくないです。', romaji: 'setsuyaku wa daiji desu ga kechikusaku wa naritakunai desu.', meaning: '절약은 중요하지만 쩨쩨해지고 싶지는 않습니다.' }
      ]
    },
    {
      id: 'ia_170', category: 'i_adj', jp: 'ふるくさい', kanji: '古臭い', romaji: 'furukusai', meaning: '구식이다 / 케케묵다', emoji: '📠',
      situation: ['일상대화', '쇼핑·편의점'], level: 4,
      kanjiNote: '古(옛 고) + 臭(냄새 취)',
      collocations: [{ jp: 'ふるくさい かんがえ', meaning: '구식 생각' }, { jp: 'ふるくさい デザイン', meaning: '촌스러운 구식 디자인' }],
      examples: [
        { jp: 'その かんがえかたは ちょっと ふるくさいと おもいます。', romaji: 'sono kangaekata wa chotto furukusai to omoimasu.', meaning: '그 사고방식은 조금 구식이라고 생각합니다.' },
        { jp: 'ふるくさい 建物ですが なかは きれいに リフォームされて います。', romaji: 'furukusai tatemono desu ga naka wa kirei ni rifoomu sarete imasu.', meaning: '오래된 구식 건물이지만 내부는 깔끔하게 리모델링되어 있습니다.' },
        { jp: 'ふるくさく みえない シンプルな ふくを えらびました。', romaji: 'furukusaku mienai shinpuruna fuku o erabimashita.', meaning: '촌스러워 보이지 않는 심플한 옷을 골랐습니다.' }
      ]
    },
    {
      id: 'ia_171', category: 'i_adj', jp: 'めんどうい', kanji: '面倒い', romaji: 'mendoi', meaning: '번거롭다 / 귀찮다 (구어)', emoji: '😒',
      situation: ['일상대화'], level: 4,
      kanjiNote: '面(낯 면) + 倒(넘어질 도) — めんどうくさい의 회화적 축약형',
      collocations: [{ jp: 'ちょっと めんどうい', meaning: '좀 귀찮다' }, { jp: 'じゅんびが めんどうい', meaning: '준비가 번거롭다' }],
      examples: [
        { jp: 'あしたの にもつを まとめるのが ちょっと めんどういです。', romaji: 'ashita no nimotsu o matomeru no ga chotto mendoi desu.', meaning: '내일 짐을 싸는 게 조금 귀찮습니다.' },
        { jp: 'めんどうい ことは はやめに おわらせて しまいましょう。', romaji: 'mendoi koto wa hayame ni owarasete shimaimashou.', meaning: '번거로운 일은 일찍 끝내 버립시다.' },
        { jp: 'のりかえが おおくて めんどういですね。', romaji: 'norikae ga ookute mendoi desu ne.', meaning: '환승이 많아서 번거롭네요.' }
      ]
    },
    {
      id: 'ia_172', category: 'i_adj', jp: 'けだるい', kanji: '気怠い', romaji: 'kedarui', meaning: '나른하다 / 무기력하다', emoji: '🫠',
      situation: ['일상대화'], level: 4,
      kanjiNote: '気(기운 기) + 怠(게으를 태) — 봄날 오후나 더위 때문에 온몸이 나른한 느낌',
      collocations: [{ jp: 'はるの けだるい ごご', meaning: '봄의 나른한 오후' }, { jp: 'なんだか けだるい', meaning: '왠지 나른하다' }],
      examples: [
        { jp: 'あたたかい ごごは なんだか けだるく なりますね。', romaji: 'atatakai gogo wa nandaka kedaruku narimasu ne.', meaning: '따뜻한 오후에는 왠지 나른해지네요.' },
        { jp: 'つかれが たまって いて からだが けだるいです。', romaji: 'tsukare ga tamatte ite karada ga kedarui desu.', meaning: '피로가 쌓여 있어서 몸이 나른합니다.' },
        { jp: 'けだるい きぶんを 吹きとばす ために さんぽに でました。', romaji: 'kedarui kibun o fukitobasu tame ni sanpo ni demashita.', meaning: '나른한 기분을 날려 버리기 위해 산책을 나갔습니다.' }
      ]
    },
    {
      id: 'ia_173', category: 'i_adj', jp: 'こころぼそい', kanji: '心細い', romaji: 'kokorobosoi', meaning: '마음이 허전하다 / 의지할 데 없어 불안하다', emoji: '😟',
      situation: ['공항', '지하철에서', '일상대화'], level: 4,
      kanjiNote: '心(마음 심) + 細(가늘 세) — 낯선 곳에 혼자 있거나 준비가 부족해 불안한 마음',
      collocations: [{ jp: 'ひとりだと こころぼそい', meaning: '혼자라 불안하다' }, { jp: 'おかねが なくて こころぼそい', meaning: '돈이 없어서 불안하다' }],
      examples: [
        { jp: 'はじめての かいがいりょこうで すこし こころぼそかったです。', romaji: 'hajimete no kaigai ryokou de sukoshi kokorobosokatta desu.', meaning: '첫 해외여행이라 조금 마음이 불안했습니다.' },
        { jp: 'スマホの じゅうでんが なくなって こころぼそいです。', romaji: 'sumaho no juuden ga nakunatte kokorobosoi desu.', meaning: '스마트폰 배터리가 다 되어서 불안합니다.' },
        { jp: 'ともだちが かえって しまって こころぼそく なりました。', romaji: 'tomodachi ga kaette shimatte kokorobosoku narimashita.', meaning: '친구가 돌아가 버려서 마음이 허전해졌습니다.' }
      ]
    },
    {
      id: 'ia_174', category: 'i_adj', jp: 'なさけない', kanji: '情けない', romaji: 'nasakenai', meaning: '한심하다 / 딱하다 / 비참하다', emoji: '🤦‍♂️',
      situation: ['일상대화'], level: 4,
      kanjiNote: '情(뜻 정) — 자기 자신의 실수나 나약함에 실망할 때 자주 사용',
      collocations: [{ jp: 'じぶんが なさけない', meaning: '내 자신이 한심하다' }, { jp: 'なさけない はなし', meaning: '한심한 이야기' }],
      examples: [
        { jp: 'かんたんな にほんごも わからなくて じぶんが なさけないです。', romaji: 'kantan na nihongo mo wakaranakute jibun ga nasakenai desu.', meaning: '간단한 일본어도 못 알아들어서 제 자신이 한심합니다.' },
        { jp: 'パスポートを わすれる なんて なさけない ミスを しました。', romaji: 'pasupooto o wasureru nante nasakenai misu o shimashita.', meaning: '여권을 잊어버리다니 한심한 실수를 했습니다.' },
        { jp: 'そんな なさけない かおを しないで げんきを だして ください。', romaji: 'sonna nasakenai kao o shinaide genki o dashite kudasai.', meaning: '그런 풀이 죽은(한심한) 표정 짓지 말고 기운 내세요.' }
      ]
    },
    {
      id: 'ia_175', category: 'i_adj', jp: 'もどかしい', kanji: 'もどかしい', romaji: 'modokashii', meaning: '답답하다 / 애타다', emoji: '😫',
      situation: ['일상대화', '식당·카페'], level: 4,
      kanjiNote: '마음대로 잘 되지 않거나 말로 표현이 안 되어 답답할 때 사용',
      collocations: [{ jp: 'うまく いえなくて もどかしい', meaning: '잘 말할 수 없어서 답답하다' }, { jp: 'もどかしい きもち', meaning: '답답한 마음' }],
      examples: [
        { jp: 'いいたい ことが にほんごで うまく いえなくて もどかしいです。', romaji: 'iitai koto ga nihongo de umaku ienakute modokashii desu.', meaning: '하고 싶은 말을 일본어로 잘 표현할 수 없어서 답답합니다.' },
        { jp: 'あと 少しで とどきそうなのに もどかしいですね。', romaji: 'ato sukoshi de todokisou nanoni modokashii desu ne.', meaning: '조금만 더 하면 닿을 것 같은데 애타네요.' },
        { jp: 'しあいの けっかが 気になっ て もどかしいです。', romaji: 'shiai no kekka ga ki ni natte modokashii desu.', meaning: '경기 결과가 궁금해서 애가 탑니다.' }
      ]
    },
    {
      id: 'ia_176', category: 'i_adj', jp: 'わずらわしい', kanji: '煩わしい', romaji: 'wazurawashii', meaning: '번거롭다 / 성가시다', emoji: '🌀',
      situation: ['공항', '쇼핑·편의점', '일상대화'], level: 4,
      kanjiNote: '煩(번거로울 번) — 절차가 복잡하고 신경 쓸 게 많아 귀찮을 때 사용',
      collocations: [{ jp: 'わずらわしい てつづき', meaning: '번거로운 절차' }, { jp: 'にんげんかんけいが わずらわしい', meaning: '인간관계가 피곤하다' }],
      examples: [
        { jp: 'めんぜいの てつづきが まえより わずらわしく なくなりました。', romaji: 'menzei no tetsuzuki ga mae yori wazurawashiku nakunarimashita.', meaning: '면세 절차가 예전보다 번거롭지 않게 되었습니다.' },
        { jp: 'わずらわしい じゅんびは すべて おまかせ ください。', romaji: 'wazurawashii junbi wa subete omakase kudasai.', meaning: '번거로운 준비는 모두 맡겨 주세요.' },
        { jp: 'おおきい にもつを もって いどうするのは わずらわしいです。', romaji: 'ookii nimotsu o motte idou suru no wa wazurawashii desu.', meaning: '큰 짐을 들고 이동하는 것은 번거롭습니다.' }
      ]
    },
    {
      id: 'ia_177', category: 'i_adj', jp: 'いやらしい', kanji: '嫌らしい', romaji: 'iyarashii', meaning: '불쾌하다 / 얄밉다 / 음흉하다', emoji: '😒',
      situation: ['일상대화'], level: 4,
      kanjiNote: '嫌(싫어할 혐) + らしい — 상대의 말투·태도가 얄밉고 불쾌할 때 사용',
      collocations: [{ jp: 'いやらしい いいかた', meaning: '얄미운 말투' }, { jp: 'いやらしい わらいかた', meaning: '음흉한 웃음소리' }],
      examples: [
        { jp: 'そんな いやらしい いいかたを しなくても いいのに。', romaji: 'sonna iyarashii iikata o shinakute mo ii noni.', meaning: '그렇게 얄밉게 말하지 않아도 될 텐데.' },
        { jp: 'じまんばかり して いやらしい ひとだと おもいました。', romaji: 'jiman bakari shite iyarashii hito da to omoimashita.', meaning: '자랑만 늘어놓아서 얄미운 사람이라고 생각했습니다.' },
        { jp: 'いやらしい しつもんには こたえなくて いいですよ。', romaji: 'iyarashii shitsumon ni wa kotaenakute ii desu yo.', meaning: '불쾌한 질문에는 대답하지 않아도 돼요.' }
      ]
    },
    {
      id: 'ia_178', category: 'i_adj', jp: 'にくらしい', kanji: '憎らしい', romaji: 'nikurashii', meaning: '밉살스럽다 / 얄밉다', emoji: '😤',
      situation: ['일상대화'], level: 4,
      kanjiNote: '憎(미워할 증) + らしい',
      collocations: [{ jp: 'にくらしい たいど', meaning: '밉살스러운 태도' }, { jp: 'にくらしい ほど じょうず', meaning: '얄미울 정도로 잘한다' }],
      examples: [
        { jp: 'かれは べんきょうも していないのに まんてんで にくらしいです。', romaji: 'kare wa benkyou mo shite inai noni manten de nikurashii desu.', meaning: '그는 공부도 안 했는데 만점이라 얄밉습니다.' },
        { jp: 'にくらしい ほど おちついて いますね。', romaji: 'nikurashii hodo ochitsuite imasu ne.', meaning: '얄미울 정도로 침착하네요.' },
        { jp: 'にくらしい ことを いって けんかに なりました。', romaji: 'nikurashii koto o itte kenka ni narimashita.', meaning: '밉살스러운 말을 해서 싸움이 났습니다.' }
      ]
    },
    {
      id: 'ia_179', category: 'i_adj', jp: 'まちどおしい', kanji: '待ち遠しい', romaji: 'machidooshii', meaning: '몹시 기다려지다 / 손꼽아 기다리다', emoji: '🗓️',
      situation: ['일상대화', '공항'], level: 4,
      kanjiNote: '待(기다릴 대) + 遠(멀 원) — 기다리는 시간이 길게 느껴질 만큼 설렐 때 사용',
      collocations: [{ jp: 'りょこうが まちどおしい', meaning: '여행이 몹시 기다려지다' }, { jp: 'はるが まちどおしい', meaning: '봄이 기다려지다' }],
      examples: [
        { jp: 'らいげつの にほんりょこうが いまから とても まちどおしいです。', romaji: 'raigetsu no nihon ryokou ga ima kara totemo machidooshii desu.', meaning: '다음 달 일본 여행이 지금부터 몹시 기다려집니다.' },
        { jp: 'さくらが さく きせつが まちどおしいですね。', romaji: 'sakura ga saku kisetsu ga machidooshii desu ne.', meaning: '벚꽃이 피는 계절이 손꼽아 기다려지네요.' },
        { jp: 'また あえる ひが まちどおしいです。', romaji: 'mata aeru hi ga machidooshii desu.', meaning: '다시 만날 날이 몹시 기다려집니다.' }
      ]
    },
    {
      id: 'ia_180', category: 'i_adj', jp: 'こいしい', kanji: '恋しい', romaji: 'koishii', meaning: '그립다 / 보고 싶다', emoji: '💌',
      situation: ['일상대화', '식당·카페'], level: 4,
      kanjiNote: '恋(그리워할 련) — 떨어져 있는 가족·고향·고국 음식 등이 사무치게 그리울 때 사용',
      collocations: [{ jp: 'かぞくが こいしい', meaning: '가족이 보고 싶다' }, { jp: 'かんこくりょうりが こいしい', meaning: '한국 음식이 그립다' }],
      examples: [
        { jp: 'ながい りょこうの あとは かんこくの キムチが こしく なります。', romaji: 'nagai ryokou no ato wa kankoku no kimuchi ga koishiku narimasu.', meaning: '긴 여행 뒤에는 한국 김치가 그리워집니다.' },
        { jp: 'とおくに いる かぞくが とても こいしいです。', romaji: 'tooku ni iru kazoku ga totemo koishii desu.', meaning: '멀리 있는 가족이 매우 보고 싶습니다.' },
        { jp: 'ふるさとの あじが こしく なりました。', romaji: 'furusato no aji ga koishiku narimashita.', meaning: '고향의 맛이 그리워졌습니다.' }
      ]
    },

    // ==================== 5레벨 (181 ~ 200) ====================
    {
      id: 'ia_181', category: 'i_adj', jp: 'いとおしい', kanji: '愛おしい', romaji: 'itooshii', meaning: '사랑스럽다 / 애틋하다', emoji: '🤱',
      situation: ['일상대화'], level: 5,
      kanjiNote: '愛(사랑 애) — 마음 깊이 아끼고 보호해 주고 싶을 만큼 사랑스러울 때 사용',
      collocations: [{ jp: 'いとおしく おもう', meaning: '사랑스럽게 여기다' }, { jp: 'いとおしい そんざい', meaning: '사랑스러운 존재' }],
      examples: [
        { jp: 'すやすや ねむる あかちゃんの かおが とても いとおしいです。', romaji: 'suyasuya nemuru akachan no kao ga totemo itooshii desu.', meaning: '새근새근 잠든 아기의 얼굴이 매우 사랑스럽습니다.' },
        { jp: 'いっしょに すごした なんでもない じかんが いとおしく おもえます。', romaji: 'issho ni sugoshita nandemonai jikan ga itooshiku omoemasu.', meaning: '함께 보낸 평범한 시간들이 애틋하고 소중하게 느껴집니다.' },
        { jp: 'しっぽを ふる こいぬが いとおしくて たまりません。', romaji: 'shippo o furu koinu ga itooshikute tamarimasen.', meaning: '꼬리를 흔드는 강아지가 너무 사랑스러워서 견딜 수가 없습니다.' }
      ]
    },
    {
      id: 'ia_182', category: 'i_adj', jp: 'つつましい', kanji: '慎ましい', romaji: 'tsutsumashii', meaning: '검소하다 / 조신하다 / 겸손하다', emoji: '🍵',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '慎(삼갈 신) — 사치하지 않고 차분하며 예의 바른 태도',
      collocations: [{ jp: 'つつましい せいかつ', meaning: '검소한 생활' }, { jp: 'つつましい たいど', meaning: '조신하고 겸손한 태도' }],
      examples: [
        { jp: 'かのじょは いつも つつましく ていねいな ひとです。', romaji: 'kanojo wa itsumo tsutsumashiku teineina hito desu.', meaning: '그녀는 언제나 조신하고 예의 바른 사람입니다.' },
        { jp: 'はででは ありませんが つつましく しあわせな せいかつです。', romaji: 'hade de wa arimasen ga tsutsumashiku shiawasena seikatsu desu.', meaning: '화려하지는 않지만 검소하고 행복한 생활입니다.' },
        { jp: 'つつましい えがおで おれいを いいました。', romaji: 'tsutsumashii egao de orei o iimashita.', meaning: '수줍고 겸손한 미소로 감사를 표했습니다.' }
      ]
    },
    {
      id: 'ia_183', category: 'i_adj', jp: 'おくゆかしい', kanji: '奥ゆかしい', romaji: 'okuyukashii', meaning: '그윽하다 / 기품 있다 / 속이 깊다', emoji: '🎋',
      situation: ['일상대화', '식당·카페'], level: 5,
      kanjiNote: '奥(깊을 오) — 겉으로 드러내지 않지만 품격과 깊이가 느껴지는 일본 전통 미덕 표현',
      collocations: [{ jp: 'おくゆかしい ふるまい', meaning: '기품 있는 행동' }, { jp: 'おくゆかしい ぶんか', meaning: '그윽한 문화' }],
      examples: [
        { jp: 'きものを きた じょせいの ふるまいが とても おくゆかしいです。', romaji: 'kimono o kita josei no furumai ga totemo okuyukashii desu.', meaning: '기모노를 입은 여성의 몸가짐이 매우 기품 있습니다.' },
        { jp: 'にほんの さどうには おくゆかしい せいしんが あります。', romaji: 'nihon no sadou ni wa okuyukashii seishin ga arimasu.', meaning: '일본의 다도에는 그윽하고 겸손한 정신이 깃들어 있습니다.' },
        { jp: 'ひかえめで おくゆかしい ひとがらに ひかれました。', romaji: 'hikaeme de okuyukashii hitogara ni hikaremashita.', meaning: '겸손하고 기품 있는 인품에 끌렸습니다.' }
      ]
    },
    {
      id: 'ia_184', category: 'i_adj', jp: 'いさぎよい', kanji: '潔い', romaji: 'isagiyoi', meaning: '깨끗하다 / 미련 없다 / 떳떳하다', emoji: '⚔️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '潔(깨끗할 결) — 패배나 잘못을 변명 없이 깨끗이 인정하는 태도',
      collocations: [{ jp: 'いさぎよく みとめる', meaning: '깨끗이 인정하다' }, { jp: 'いさぎよい たいど', meaning: '미련 없는 태도' }],
      examples: [
        { jp: 'じぶんの ミスを いさぎよく みとめる ことは かっこいいです。', romaji: 'jibun no misu o isagiyoku mitomeru koto wa kakkoii desu.', meaning: '자신의 실수를 깨끗이 인정하는 것은 멋집니다.' },
        { jp: 'かれは まけを いさぎよく みとめて あいてを たたえました。', romaji: 'kare wa make o isagiyoku mitomete aite o tataemashita.', meaning: '그는 패배를 깨끗이 인정하고 상대를 칭찬했습니다.' },
        { jp: 'いさぎよい けつだんに みんなが なっとくしました。', romaji: 'isagiyoi ketsudan ni minna ga nattoku shimashita.', meaning: '미련 없는 결단에 모두가 납득했습니다.' }
      ]
    },
    {
      id: 'ia_185', category: 'i_adj', jp: 'はかない', kanji: '儚い', romaji: 'hakanai', meaning: '덧없다 / 허무하다', emoji: '🌸',
      situation: ['일상대화'], level: 5,
      kanjiNote: '儚(꿈/덧없을 몽) — 벚꽃이나 꿈처럼 금방 사라져 아쉬운 느낌',
      collocations: [{ jp: 'はかない ゆめ', meaning: '덧없는 꿈' }, { jp: 'さくらは はかない', meaning: '벚꽃은 덧없다' }],
      examples: [
        { jp: 'さくらは すぐに ちって しまうので はかなく うつくしいです。', romaji: 'sakura wa sugu ni chitte shimau node hakanaku utsukushii desu.', meaning: '벚꽃은 금방 져 버리기 때문에 덧없고 아름답습니다.' },
        { jp: 'たのしい りょこうの じかんは いつも はかなく すぎます。', romaji: 'tanoshii ryokou no jikan wa itsumo hakanaku sugimasu.', meaning: '즐거운 여행 시간은 언제나 덧없이 지나갑니다.' },
        { jp: 'はかない ゆめのように きえて しまいました。', romaji: 'hakanai yume no you ni kiete shimaimashita.', meaning: '덧없는 꿈처럼 사라져 버렸습니다.' }
      ]
    },
    {
      id: 'ia_186', category: 'i_adj', jp: 'むなしい', kanji: '空しい', romaji: 'munashii', meaning: '공허하다 / 허무하다 / 헛되다', emoji: '🌫️',
      situation: ['일상대화'], level: 5,
      kanjiNote: '空(빌 공) — 노력이 보람 없이 끝나거나 마음이 텅 빈 느낌',
      collocations: [{ jp: 'むなしい きもち', meaning: '공허한 마음' }, { jp: 'むなしく おわる', meaning: '허무하게 끝나다' }],
      examples: [
        { jp: 'いっしょうけんめい じゅんびしたのに ちゅうしに なって むなしいです。', romaji: 'isshoukenmei junbi shita noni chuushi ni natte munashii desu.', meaning: '열심히 준비했는데 취소되어 허무합니다.' },
        { jp: 'むなしい どりょくに ならないように けいかくを たてます。', romaji: 'munashii doryoku ni naranai you ni keikaku o tatemasu.', meaning: '헛된 노력이 되지 않도록 계획을 세웁니다.' },
        { jp: 'まつりの あとは なんだか むなしい きぶんに なります。', romaji: 'matsuri no ato wa nandaka munashii kibun ni narimasu.', meaning: '축제가 끝난 뒤에는 왠지 공허한 기분이 듭니다.' }
      ]
    },
    {
      id: 'ia_187', category: 'i_adj', jp: 'そそっかしい', kanji: 'そそっかしい', romaji: 'sosokkashii', meaning: '덤벙대다 / 덜렁거리다', emoji: '🤪',
      situation: ['일상대화', '공항', '지하철에서'], level: 5,
      kanjiNote: '침착하지 못하고 성급해서 실수를 잘 저지르는 성격',
      collocations: [{ jp: 'そそっかしい せいかく', meaning: '덜렁대는 성격' }, { jp: 'そそっかしい ミス', meaning: '덤벙대다 한 실수' }],
      examples: [
        { jp: 'わたしは そそっかしいので よく かさを わすれます。', romaji: 'watashi wa sosokkashii node yoku kasa o wasuremasu.', meaning: '저는 덜렁대는 성격이라 자주 우산을 잊어버립니다.' },
        { jp: 'そそっかしくて はんたいの でんしゃに のって しまいました。', romaji: 'sosokkashikute hantai no densha ni notte shimaimashita.', meaning: '덤벙대다가 반대편 전철을 타고 말았습니다.' },
        { jp: 'そそっかしい ところを なおしたいと おもって います。', romaji: 'sosokkashii tokoro o naoshitai to omoitte imasu.', meaning: '덜렁거리는 면을 고치고 싶다고 생각하고 있습니다.' }
      ]
    },
    {
      id: 'ia_188', category: 'i_adj', jp: 'せわしない', kanji: '忙しない', romaji: 'sewashinai', meaning: '분주하다 / 쉴 틈 없다 / 부산스럽다', emoji: '🏃‍♂️',
      situation: ['지하철에서', '공항', '일상대화'], level: 5,
      kanjiNote: '忙(바쁠 망) — 마음에 여유가 없이 계속 움직여야 하는 상태',
      collocations: [{ jp: 'せわしない まいにち', meaning: '쉴 틈 없는 매일' }, { jp: 'せわしなく うごく', meaning: '부산스럽게 움직이다' }],
      examples: [
        { jp: 'あさの つうきんラッシュは みんな せわしなく あるいて います。', romaji: 'asa no tsuukin rasshu wa minna sewashinaku aruite imasu.', meaning: '아침 출근길에는 모두가 분주하게 걷고 있습니다.' },
        { jp: 'にじかんだけの たいざいで とても せわしなかったです。', romaji: 'nijikan dake no taizai de totemo sewashinakatta desu.', meaning: '2시간만의 체류라서 매우 정신없었습니다.' },
        { jp: 'せわしない にちじょうを はなれて ゆっくり したいです。', romaji: 'sewashinai nichijou o hanarete yukkuri shitai desu.', meaning: '분주한 일상을 벗어나 느긋하게 쉬고 싶습니다.' }
      ]
    },
    {
      id: 'ia_189', category: 'i_adj', jp: 'ものたりない', kanji: '物足りない', romaji: 'monotarinai', meaning: '어딘가 부족하다 / 아쉽다 / 양이 적다', emoji: '🍽️',
      situation: ['식당·카페', '일상대화'], level: 5,
      kanjiNote: '物(물건 물) + 足(족할 족) — 기대에 조금 못 미쳐 아쉬운 느낌',
      collocations: [{ jp: 'りょうが ものたりない', meaning: '양이 좀 부족하다' }, { jp: 'あじが ものたりない', meaning: '간이 좀 심심하다' }],
      examples: [
        { jp: 'この ラーメンだけだと おとこには すこし ものたりないかも しれません。', romaji: 'kono raamen dake da to otoko ni wa sukoshi monotarinai kamo shiremasen.', meaning: '이 라멘만으로는 남자에게는 조금 양이 부족할지도 모릅니다.' },
        { jp: 'しおが たりなくて あじが ものたりないです。', romaji: 'shio ga tarinakute aji ga monotarinai desu.', meaning: '소금이 부족해서 맛이 좀 심심합니다.' },
        { jp: 'いっしゅうかんの りょこうでも まだ ものたりない きもちです。', romaji: 'isshuukan no ryokou demo mada monotarinai kimochi desu.', meaning: '일주일 여행으로도 아직 아쉬운 기분입니다.' }
      ]
    },
    {
      id: 'ia_190', category: 'i_adj', jp: 'やりきれない', kanji: 'やり切れない', romaji: 'yarikirenai', meaning: '견딜 수 없다 / 참담하다 / 끝낼 수 없다', emoji: '😞',
      situation: ['일상대화'], level: 5,
      kanjiNote: '切(끊을 절) — 감정이 북받쳐 견디기 힘들 때, 또는 양이 너무 많아 다 못 끝낼 때 사용',
      collocations: [{ jp: 'やりきれない きもち', meaning: '참담하고 견딜 수 없는 마음' }, { jp: 'しごとが やりきれない', meaning: '일이 너무 많아 다 못 끝내다' }],
      examples: [
        { jp: 'くやしくて やりきれない きもちで いっぱいです。', romaji: 'kuyashikute yarikirenai kimochi de ippai desu.', meaning: '분하고 견딜 수 없는 마음으로 가득합니다.' },
        { jp: 'きょうじゅうには やりきれない ほどの しごとが あります。', romaji: 'kyoujuu ni wa yarikirenai hodo no shigoto ga arimasu.', meaning: '오늘 안에는 도저히 다 끝낼 수 없을 만큼 일이 있습니다.' },
        { jp: 'そんな ことを いわれて やりきれない おもいです。', romaji: 'sonna koto o iwarete yarikirenai omoi desu.', meaning: '그런 말을 들어서 참담한 심정입니다.' }
      ]
    },
    {
      id: 'ia_191', category: 'i_adj', jp: 'たまらない', kanji: '堪らない', romaji: 'tamaranai', meaning: '참을 수 없다 / 몹시 ~하다', emoji: '🤩',
      situation: ['식당·카페', '이자카야', '일상대화'], level: 5,
      kanjiNote: '堪(견딜 감) — "~て たまらない" 형태로 "너무 ~해서 견딜 수 없다"는 강조 표현',
      collocations: [{ jp: 'うれしくて たまらない', meaning: '기뻐서 견딜 수 없다' }, { jp: 'おいしいすぎて たまらない', meaning: '너무 맛있어서 죽겠다' }],
      examples: [
        { jp: 'あつい ひに のむ ビールは おいしくて たまりません。', romaji: 'atsui hi ni nomu biiru wa oishikute tamarimasen.', meaning: '더운 날 마시는 맥주는 너무 맛있어서 견딜 수가 없습니다.' },
        { jp: 'にほんに いくのが たのしみで たまりません。', romaji: 'nihon ni iku no ga tanoshimi de tamarimasen.', meaning: '일본에 가는 것이 너무 기대되어 견딜 수가 없습니다.' },
        { jp: 'ねむくて たまらないので はやく ねます。', romaji: 'nemukute tamaranai node hayaku nemasu.', meaning: '너무 졸려서 참을 수 없으니 일찍 자겠습니다.' }
      ]
    },
    {
      id: 'ia_192', category: 'i_adj', jp: 'くだらない', kanji: '下らない', romaji: 'kudaranai', meaning: '시시하다 / 하찮다 / 쓸데없다', emoji: '🗑️',
      situation: ['일상대화', '이자카야'], level: 5,
      kanjiNote: '下(아래 하) — 가치나 의미가 없다는 뉘앙스 (친한 사이 농담에는 "실없는 얘기" 뜻으로 씀)',
      collocations: [{ jp: 'くだらない はなし', meaning: '실없는 이야기' }, { jp: 'くだらない ことで けんかする', meaning: '사소한 일로 싸우다' }],
      examples: [
        { jp: 'いざかやで くだらない はなしを して わらいました。', romaji: 'izakaya de kudaranai hanashi o shite waraimashita.', meaning: '이자카야에서 실없는 이야기를 하며 웃었습니다.' },
        { jp: 'そんな くだらない ことで なやまないで ください。', romaji: 'sonna kudaranai koto de nayamanaide kudasai.', meaning: '그런 하찮은 일로 고민하지 마세요.' },
        { jp: 'くだらない じょうだんばかり いっています。', romaji: 'kudaranai joudan bakari itte imasu.', meaning: '쓸데없는 농담만 하고 있습니다.' }
      ]
    },
    {
      id: 'ia_193', category: 'i_adj', jp: 'しょうがない', kanji: '仕様がない', romaji: 'shouganai', meaning: '어쩔 수 없다 / 소용없다', emoji: '🤷',
      situation: ['일상대화', '지하철에서', '공항'], level: 5,
      kanjiNote: '仕(섬길 사) + 様(모양 양) — しかたがない의 구어체 표현',
      collocations: [{ jp: 'もう しょうがない', meaning: '이제 어쩔 수 없다' }, { jp: 'あめだから しょうがない', meaning: '비가 오니 어쩔 수 없다' }],
      examples: [
        { jp: 'たいふうで ひこうきが おくれたのは しょうがないですね。', romaji: 'taifuu de hikouki ga okureta no wa shouganai desu ne.', meaning: '태풍 때문에 비행기가 지연된 건 어쩔 수 없네요.' },
        { jp: 'すぎた ことを なげいても しょうがないです。', romaji: 'sugita koto o nageite mo shouganai desu.', meaning: '지나간 일을 한탄해 봐야 소용없습니다.' },
        { jp: 'おなかが すいて しょうがないです。', romaji: 'onaka ga suite shouganai desu.', meaning: '배가 고파서 견딜 수가 없습니다.' }
      ]
    },
    {
      id: 'ia_194', category: 'i_adj', jp: 'とんでもない', kanji: 'とんでもない', romaji: 'tondemonai', meaning: '당치도 않다 / 천만에요 / 엄청나다', emoji: '🙌',
      situation: ['새로운 만남·자기소개', '일상대화', '식당·카페'], level: 5,
      kanjiNote: '칭찬·감사에 겸손하게 "천만에요, 별말씀을요"라고 답할 때 핵심 회화어',
      collocations: [{ jp: 'とんでもないです', meaning: '천만에요 / 당치도 않습니다' }, { jp: 'とんでもない じかん', meaning: '엄청난 시간' }],
      examples: [
        { jp: '「にほんごが おじょうずですね」「いいえ、とんでもないです。」', romaji: 'nihongo ga ojouzu desu ne. iie, tondemonai desu.', meaning: '「일본어를 잘하시네요」「아니요, 천만에요.」' },
        { jp: 'とんでもない ところに かぎを おきわすれました。', romaji: 'tondemonai tokoro ni kagi o okiwasuremashita.', meaning: '엉뚱한 곳에 열쇠를 두고 잊어버렸습니다.' },
        { jp: 'ごめいわくを おかけして とんでもない ことに なりました。', romaji: 'gomeiwaku o okake shite tondemonai koto ni narimashita.', meaning: '폐를 끼쳐 드려 엄청난 일이 되어 버렸습니다.' }
      ]
    },
    {
      id: 'ia_195', category: 'i_adj', jp: 'さりげない', kanji: 'さりげない', romaji: 'sarigenai', meaning: '태연하다 / 무심한 듯 자연스럽다', emoji: '🍃',
      situation: ['일상대화', '새로운 만남·자기소개'], level: 5,
      kanjiNote: '티 내지 않고 은근하며 세련되게 배려하는 모습에 자주 쓰임',
      collocations: [{ jp: 'さりげない きくばり', meaning: '티 내지 않는 배려' }, { jp: 'さりげなく たすける', meaning: '자연스럽게 도와주다' }],
      examples: [
        { jp: 'かれの さりげない やさしさに かんどうしました。', romaji: 'kare no sarigenai yasashisa ni kandou shimashita.', meaning: '그의 티 내지 않는 다정함에 감동했습니다.' },
        { jp: 'さりげなく にもつを もって くれました。', romaji: 'sarigenaku nimotsu o motte kuremashita.', meaning: '무심한 듯 자연스럽게 짐을 들어 주었습니다.' },
        { jp: 'さりげない ひとことに こころが あたたまりました。', romaji: 'sarigenai hitokoto ni kokoro ga atatamarimashita.', meaning: '무심코 건넨 한마디에 마음이 따뜻해졌습니다.' }
      ]
    },
    {
      id: 'ia_196', category: 'i_adj', jp: 'なにげない', kanji: '何気ない', romaji: 'nanigenai', meaning: '무심코 한 / 아무렇지 않은 / 평범한', emoji: '☕',
      situation: ['일상대화'], level: 5,
      kanjiNote: '何(무엇 하) + 気(기운 기) — 특별한 의도 없이 스쳐 지나가는 일상적 순간',
      collocations: [{ jp: 'なにげない かいわ', meaning: '소소한 일상 대화' }, { jp: 'なにげなく いう', meaning: '무심코 말하다' }],
      examples: [
        { jp: 'ともだちとの なにげない かいわが いちばん たのしいです。', romaji: 'tomodachi to no nanigenai kaiwa ga ichiban tanoshii desu.', meaning: '친구와의 소소한 일상 대화가 가장 즐겁습니다.' },
        { jp: 'なにげなく みた ニュースで その おみせを しりました。', romaji: 'nanigenaku mita nyuusu de sono omise o shirimashita.', meaning: '무심코 본 뉴스에서 그 가게를 알게 되었습니다.' },
        { jp: 'なにげない にちじょうの しゃしんを とります。', romaji: 'nanigenai nichijou no shashin o torimasu.', meaning: '평범한 일상의 사진을 찍습니다.' }
      ]
    },
    {
      id: 'ia_197', category: 'i_adj', jp: 'あっけない', kanji: '呆気ない', romaji: 'akkenai', meaning: '너무 싱겁다 / 허무할 정도로 빨리 끝나다', emoji: '😮',
      situation: ['일상대화', '공항'], level: 5,
      kanjiNote: '呆(어리석을 매) + 気(기운 기) — 예상보다 너무 간단히 끝나 맥이 빠지는 느낌',
      collocations: [{ jp: 'あっけなく おわる', meaning: '싱겁게 끝나다' }, { jp: 'あっけない けつまつ', meaning: '허무한 결말' }],
      examples: [
        { jp: 'しんぱいしていた にゅうこくしんさは あっけなく おわりました。', romaji: 'shinpai shite ita nyuukoku shinsa wa akkenaku owarimashita.', meaning: '걱정했던 입국 심사는 허무할 정도로 금방 끝났습니다.' },
        { jp: 'たのしみにしていた ライブが あっけなく おわって しまいました。', romaji: 'tanoshimi ni shite ita raibu ga akkenaku owatte shimaimashita.', meaning: '기대하던 라이브 공연이 너무 금방 끝나 버렸습니다.' },
        { jp: 'あっけない ほど かんたんに とけました。', romaji: 'akkenai hodo kantan ni tokemashita.', meaning: '싱거울 정도로 간단하게 풀렸습니다.' }
      ]
    },
    {
      id: 'ia_198', category: 'i_adj', jp: 'みっともない', kanji: 'みっともない', romaji: 'mittomonai', meaning: '볼썽사납다 / 창피하다 / 꼴불견이다', emoji: '🙈',
      situation: ['일상대화', '지하철에서'], level: 5,
      kanjiNote: '見ともない(보기 싫다)에서 변한 말 — 남 보기에 부끄러운 행동·모습에 사용',
      collocations: [{ jp: 'みっともない まね', meaning: '볼썽사나운 짓' }, { jp: 'みっともなく なく', meaning: '꼴사납게 울다' }],
      examples: [
        { jp: 'ひとまえで おおごえで けんかするのは みっともないです。', romaji: 'hitomae de oogoe de kenka suru no wa mittomonai desu.', meaning: '사람들 앞에서 큰 소리로 싸우는 것은 볼썽사납습니다.' },
        { jp: 'よっぱらって みっともない すがたを みせて しまいました。', romaji: 'yopparatte mittomonai sugata o misete shimaimashita.', meaning: '술에 취해 꼴불견인 모습을 보여 버렸습니다.' },
        { jp: 'そんな みっともない ことは しないで ください。', romaji: 'sonna mittomonai koto wa shinaide kudasai.', meaning: '그런 창피한 짓은 하지 마세요.' }
      ]
    },
    {
      id: 'ia_199', category: 'i_adj', jp: 'ばからしい', kanji: '馬鹿らしい', romaji: 'bakarashii', meaning: '어리석다 / 바보 같다 / 어처구니없다', emoji: '🤦‍♀️',
      situation: ['일상대화', '쇼핑·편의점'], level: 5,
      kanjiNote: '馬(말 마) + 鹿(사슴 록) + らしい — 진지하게 상대할 가치가 없을 만큼 한심한 느낌',
      collocations: [{ jp: 'ばからしい はなし', meaning: '어처구니없는 이야기' }, { jp: 'ばからしく なる', meaning: '어이가 없어지다' }],
      examples: [
        { jp: 'おこるのが ばからしく なって わらって しまいました。', romaji: 'okoru no ga bakarashiku natte waratte shimaimashita.', meaning: '화내는 게 바보 같아져서 웃어 버렸습니다.' },
        { jp: 'そんな ばからしい うわさを しんじては いけません。', romaji: 'sonna bakarashii uwasa o shinjite wa ikemasen.', meaning: '그런 어처구니없는 소문을 믿어서는 안 됩니다.' },
        { jp: 'たかい おかねを はらうのが ばからしく おもえました。', romaji: 'takai okane o harau no ga bakarashiku omoemashita.', meaning: '비싼 돈을 내는 것이 바보 같다는 생각이 들었습니다.' }
      ]
    },
    {
      id: 'ia_200', category: 'i_adj', jp: 'ほこらしい', kanji: '誇らしい', romaji: 'hokorashii', meaning: '자랑스럽다 / 뿌듯하다', emoji: '🏆',
      situation: ['새로운 만남·자기소개', '일상대화'], level: 5,
      kanjiNote: '誇(자랑할 과) — 자신이나 동료의 성취가 자랑스럽고 뿌듯할 때 사용',
      collocations: [{ jp: 'ほこらしく おもう', meaning: '자랑스럽게 여기다' }, { jp: 'ほこらしい きもち', meaning: '뿌듯한 마음' }],
      examples: [
        { jp: 'にほんごで かいわが できて とても ほこらしい きもちです。', romaji: 'nihongo de kaiwa ga dekite totemo hokorashii kimochi desu.', meaning: '일본어로 대화가 되어서 매우 뿌듯한 기분입니다.' },
        { jp: 'ともだちの かつやくを ほこらしく おもいます。', romaji: 'tomodachi no katsuyaku o hokorashiku omoimasu.', meaning: '친구의 활약을 자랑스럽게 생각합니다.' },
        { jp: 'ほこらしい えがおで しょうじょうを うけとりました。', romaji: 'hokorashii egao de shoujou o uketorimashita.', meaning: '자랑스러운 미소로 상장을 받았습니다.' }
      ]
    }
  ];

  global.I_ADJ_DATA = (global.I_ADJ_DATA || []).concat(PART_2);
})(window);
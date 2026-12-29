
const songs = [
  // ===== ニコニコ動画・ソロ =====
  {title:"ヤキモチの答え",artist:"HoneyWorks",originalVocal:"GUMI",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画","YouTube"],satomiUrl:""},
  {title:"バッド・ダンス・ホール",artist:"カラスヤサボウ",originalVocal:"鏡音リン",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"ヒバナ",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"リバーシブル・キャンペーン",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"プロトディスコ",artist:"ぬゆり",originalVocal:"flower",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"曖昧劣情Lover",artist:"koyori（電ポルP）",originalVocal:"flower",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"ロキ",artist:"みきとP",originalVocal:"鏡音リン・みきとP",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画","YouTube"],satomiUrl:""},
  {title:"ハローディストピア",artist:"まふまふ",originalVocal:"鏡音リン・鏡音レン",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"アイのシナリオ",artist:"HoneyWorks",originalVocal:"CHiCO",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画"],satomiUrl:""},
  {title:"乙女解剖",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["ニコニコ動画","YouTube"],satomiUrl:""},

  // ===== さとみくんソロYouTube =====
  {title:"アウトサイダー",artist:"Eve",originalVocal:"Eve",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"一騎当千",artist:"梅とら",originalVocal:"巡音ルカ・初音ミク・GUMI・IA・鏡音リン",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"命に嫌われている。",artist:"カンザキイオリ",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ファンサ",artist:"HoneyWorks",originalVocal:"mona（CV：夏川椎菜）",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"少女レイ",artist:"みきとP",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"コールボーイ",artist:"syudou",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"KING",artist:"Kanaria",originalVocal:"GUMI",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"うっせぇわ",artist:"syudou",originalVocal:"Ado",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"エンヴィーベイビー",artist:"Kanaria",originalVocal:"GUMI",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"アイロニ",artist:"すこっぷ",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ヴァンパイア",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"シル・ヴ・プレジデント",artist:"ナナホシ管弦楽団",originalVocal:"P丸様。",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"グッバイ宣言",artist:"Chinozo",originalVocal:"flower",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"フォニイ",artist:"ツミキ",originalVocal:"可不",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"阿修羅ちゃん",artist:"Neru",originalVocal:"Ado",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"パラサイト",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"バレリーコ",artist:"みきとP",originalVocal:"GUMI",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ロウワー",artist:"ぬゆり",originalVocal:"flower",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"可愛くてごめん",artist:"HoneyWorks",originalVocal:"ちゅーたん（CV：早見沙織）",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"強風オールバック",artist:"ゆこぴ",originalVocal:"歌愛ユキ",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"シャンティ",artist:"wotaku",originalVocal:"KAITO",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ハオ",artist:"DECO*27",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ルマ",artist:"かいりきベア",originalVocal:"鏡音リン",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"ダーリンダンス",artist:"かいりきベア",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"神っぽいな",artist:"ピノキオピー",originalVocal:"初音ミク",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},
  {title:"だいよげん",artist:"みきとP",originalVocal:"ころん（すとぷり）",rarity:"SSR",category:"個人歌ってみた",tags:["YouTube"],satomiUrl:""},

  // ===== コラボYouTube =====
  {title:"ロメオ",artist:"HoneyWorks",originalVocal:"LIP×LIP（勇次郎・愛蔵）",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"にっこり^^調査隊のテーマ",artist:"じーざすP（ワンダフル☆オポチュニティ！）",originalVocal:"鏡音リン・鏡音レン",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"ドーナツホール",artist:"ハチ",originalVocal:"GUMI",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"ヤンキーボーイ・ヤンキーガール",artist:"トーマ",originalVocal:"GUMI",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"ジュリエッタ",artist:"HoneyWorks",originalVocal:"LIP×LIP（勇次郎・愛蔵）",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"MAFIA",artist:"wotaku",originalVocal:"初音ミク",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},
  {title:"メランコリック",artist:"Junky",originalVocal:"鏡音リン",rarity:"SSR",category:"コラボ歌ってみた",tags:["YouTube","コラボ"],satomiUrl:""},

  // ===== コラボ・ニコニコ動画 =====
  {title:"聖槍爆裂ボーイ",artist:"れるりり・もじゃ",originalVocal:"鏡音レン",rarity:"SSR",category:"コラボ歌ってみた",tags:["ニコニコ動画","コラボ"],satomiUrl:""},
  {title:"虎視眈々",artist:"梅とら",originalVocal:"巡音ルカ・初音ミク・GUMI・IA・鏡音リン",rarity:"SSR",category:"コラボ歌ってみた",tags:["ニコニコ動画","コラボ"],satomiUrl:""},
  {title:"神様の云う通り",artist:"TOKOTOKO（西沢さんP）",originalVocal:"GUMI",rarity:"SSR",category:"コラボ歌ってみた",tags:["ニコニコ動画","コラボ"],satomiUrl:""},
  {title:"心做し",artist:"蝶々P",originalVocal:"GUMI",rarity:"SSR",category:"コラボ歌ってみた",tags:["ニコニコ動画","コラボ"],satomiUrl:""},

  // ===== すとぷりYouTube =====
  {title:"推しの魔法",artist:"HoneyWorks",originalVocal:"LIP×LIP（勇次郎・愛蔵）",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"ラヴィ",artist:"すりぃ",originalVocal:"鏡音レン",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"猫猫的宇宙論",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"千本桜",artist:"黒うさP",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"ダンスロボットダンス",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"東京ウインターセッション",artist:"HoneyWorks",originalVocal:"告白実行委員会キャラクター6名",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"彗星ハネムーン",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"Blessing",artist:"halyosy",originalVocal:"初音ミク・鏡音リン・鏡音レン・巡音ルカ・KAITO・MEIKO",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"酔いどれ知らず",artist:"Kanaria",originalVocal:"GUMI",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"きょうもハレバレ",artist:"ふわりP",originalVocal:"GUMI",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"木星のビート",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"チーズ",artist:"Chinozo",originalVocal:"可不",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"Mr.Music",artist:"れるりり・ロンチーノ＝ペペ",originalVocal:"初音ミク・巡音ルカ・鏡音リン・鏡音レン・GUMI・歌愛ユキ",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"金星のダンス",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"おちゃめ機能",artist:"ゴジマジP",originalVocal:"重音テト",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"パーフェクト生命",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"メロメロイド",artist:"かいりきベア",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"エゴロック",artist:"すりぃ",originalVocal:"鏡音レン",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"病み垢ステロイド",artist:"かいりきベア",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"のぼせもんHERO",artist:"チバニャン・Giga",originalVocal:"鏡音レン・ずんだもん",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"これ青春アンダースタンド",artist:"HoneyWorks",originalVocal:"CHiCO・sana",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"神のまにまに",artist:"れるりり",originalVocal:"初音ミク・鏡音リン・GUMI",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"メズマライザー",artist:"サツキ",originalVocal:"初音ミク・重音テトSV",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"エスパーエスパー",artist:"ナユタン星人",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"ロミオとシンデレラ",artist:"doriko",originalVocal:"初音ミク",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},
  {title:"Beyond the way",artist:"Giga・q*Left",originalVocal:"初音ミク・鏡音リン・鏡音レン",rarity:"SSR",category:"すとぷり歌唱",tags:["YouTube","すとぷり"],satomiUrl:""},

  // ===== アルバム特典 =====
  {title:"ワールド・ランプシェード",artist:"buzzG",originalVocal:"GUMI",rarity:"SSR",category:"アルバム特典",tags:["アルバム特典"],satomiUrl:""}
];


const addedSongs = [
  {
    title: "エンヴィーキャットウォーク",
    artist: "トーマ",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm15956806"
  },
  {
    title: "クイーンオブハート",
    artist: "奏音69",
    originalVocal: "巡音ルカ",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/jbVVlJU3Nqg?si=XG7-P4eAnbcM5SeD"
  },
  {
    title: "東京テディベア",
    artist: "Neru",
    originalVocal: "鏡音リン",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/eSI7RsjZy1E?si=4hO1gi1nc_afOcR2"
  },
  {
    title: "小夜子",
    artist: "みきとP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/dHm6BjJqIsE?si=eA33fybWjinVqNDw"
  },
  {
    title: "ゴーストルール",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/KushW6zvazM?si=aPG6aT0QGDTD-7Za"
  },
  {
    title: "ハイドアンド・シーク",
    artist: "19 -iku-",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm24841816"
  },
  {
    title: "エンゼルフィッシュ",
    artist: "パトリチェフ",
    originalVocal: "鏡音レン",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm21436114"
  },
  {
    title: "シャルル",
    artist: "バルーン",
    originalVocal: "flower",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/TA5OFS_xX0c?si=PbuIKr1_eumUv--u"
  },
  {
    title: "夏の半券",
    artist: "みきとP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/lYW5kdbMQUg?si=7r8SfhrziOKYcPMJ"
  },
  {
    title: "サリシノハラ",
    artist: "みきとP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/fAbO6CV7Qko?si=FvolL_Foo_7aCPto"
  },
  {
    title: "天ノ弱",
    artist: "164",
    originalVocal: "GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/2-zPY0vrpjQ?si=5cnzC2F3Uw4FHqRt"
  },
  {
    title: "夜もすがら君想ふ",
    artist: "TOKOTOKO（西沢さんP）",
    originalVocal: "GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/sFhKP57Nk1U?si=8tIdrc1a3955pEz8"
  },
  {
    title: "夕立のりぼん",
    artist: "みきとP",
    originalVocal: "MAYU",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/S-t2RgMpDvY?si=pX3GcPfI2KAMXBHD"
  },
  {
    title: "シリョクケンサ",
    artist: "40mP",
    originalVocal: "GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/aB-pIUzPB-I?si=3H9z8riQ1MwaM2PU"
  },
  {
    title: "しわ",
    artist: "buzzG",
    originalVocal: "GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/5-VIKa-8CoM?si=XtCcACcKJ0wY6BTd"
  },
  {
    title: "ハロ／ハワユ",
    artist: "ナノウ",
    originalVocal: "初音ミク・GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/-M4sAQYi6r4?si=oNmUQS985YThCXGC"
  },
  {
    title: "妄想感傷代償連盟",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/8pGRdRhjX3o?si=C-7E-1sjwNcZBkHF"
  },
  {
    title: "Fire◎Flower",
    artist: "halyosy",
    originalVocal: "鏡音レン",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/myEsj-qf73A?si=mpQmoVOOQqHV374M"
  },
  {
    title: "Calc.",
    artist: "ジミーサムP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm12050471"
  },
  {
    title: "おじゃま虫",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm22872605"
  },
  {
    title: "ストリーミングハート",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm23144598"
  },
  {
    title: "ドミノ倒シ",
    artist: "すこっぷ",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/2D2vcHw-5qc?si=66R5T2u9BunmyYa4"
  },
  {
    title: "ロストワンの号哭",
    artist: "Neru",
    originalVocal: "鏡音リン",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/8oBV3jPTW4s?si=kZI_EOTivWrcwEEw"
  },
  {
    title: "脱法ロック",
    artist: "Neru",
    originalVocal: "鏡音レン",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/u5mHVUwDf_0?si=32Nl2yGgSVhDFNVI"
  },
  {
    title: "サマータイムレコード",
    artist: "じん",
    originalVocal: "IA",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/qB4xRKllyeI?si=smluxsYvnicChFtW"
  },
  {
    title: "独りんぼエンヴィー",
    artist: "koyori（電ポルP）",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/UKVioegPPds?si=mTVllorMeyNlyUwi"
  },
  {
    title: "rain stops, good-bye",
    artist: "におP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm3075492"
  },
  {
    title: "からくりピエロ",
    artist: "40mP",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/xxFkW3PCT5M?si=S6aTgvwBQtYIKjXY"
  },
  {
    title: "いかないで",
    artist: "想太",
    originalVocal: "歌愛ユキ",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/L0tcMxp8Iy8?si=o3NgM546r3FjpAZq"
  },
  {
    title: "ベノム",
    artist: "かいりきベア",
    originalVocal: "flower",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/oRJBwaZ59fQ?si=ruafQBz_XV0-HT8T"
  },
  {
    title: "弱虫モンブラン",
    artist: "DECO*27",
    originalVocal: "GUMI",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://www.nicovideo.jp/watch/sm10393864"
  },
  {
    title: "吉原ラメント",
    artist: "亜沙",
    originalVocal: "重音テト",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/NKYqJ3UvjIk?si=At-6wP3MLkjklBDI"
  },
  {
    title: "心拍数#0822",
    artist: "蝶々P",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "歌枠",
    tags: ["ボカロ", "歌枠"],
    originalUrl: "https://youtu.be/q2PiY-5sTlE?si=crtIgi9LD_cwqRh6"
  },
  {
  title: "1925",
  artist: "T-POCKET",
  originalVocal: "初音ミク",
  rarity: "R",
  category: "歌枠",
  tags: ["ボカロ", "歌枠", "ニコニコ動画"],
  originalUrl: "https://nico.ms/sm8430328?ref=other_cap_off"
},
  {
  title: "Dear",
  artist: "19's Sound Factory",
  category: "候補曲",
  tags: ["ボカロ", "候補曲", "ニコニコ動画"],
  originalUrl: "https://nico.ms/sm2651288"
},
{
  title: "ケッペキショウ",
  artist: "すこっぷ",
  category: "候補曲",
  tags: ["ボカロ", "候補曲", "ニコニコ動画"],
  originalUrl: "https://youtu.be/6kkSexCUzeA"
},
{
  title: "愛言葉",
  artist: "DECO*27",
  category: "候補曲",
  tags: ["ボカロ", "候補曲", "ニコニコ動画"],
  originalUrl: "https://nico.ms/sm7696158"
},
    {
    title: "愛言葉Ⅱ",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "候補曲",
    tags: ["ボカロ", "候補曲", "ニコニコ動画"],
    originalUrl: "https://nico.ms/sm21986543"
  },
  {
    title: "愛言葉Ⅲ",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "候補曲",
    tags: ["ボカロ", "候補曲", "YouTube"],
    originalUrl: "https://youtu.be/WptXk39wiIQ"
  },
  {
    title: "愛言葉Ⅳ",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "候補曲",
    tags: ["ボカロ", "候補曲", "YouTube"],
    originalUrl: "https://youtu.be/aHNWL7MBXoc"
  },
  {
    title: "愛言葉Ⅴ",
    artist: "DECO*27",
    originalVocal: "初音ミク",
    rarity: "R",
    category: "候補曲",
    tags: ["ボカロ", "候補曲", "YouTube"],
    originalUrl: "https://youtu.be/hK82hfN_ymQ"
}
    ];

songs.push(...addedSongs);


const urlMap = {
  // ニコニコ動画・ソロ
  "ヤキモチの答え": "https://nico.ms/sm28065651?ref=other_cap_off",
  "バッド・ダンス・ホール": "https://nico.ms/sm28290689?ref=other_cap_off",
  "ヒバナ": "https://nico.ms/sm31757306?ref=other_cap_off",
  "リバーシブル・キャンペーン": "https://nico.ms/sm32545703?ref=other_cap_off",
  "プロトディスコ": "https://nico.ms/sm32662642?ref=other_cap_off",
  "曖昧劣情Lover": "https://nico.ms/sm32786401?ref=other_cap_off",
  "ロキ": "https://nico.ms/sm32949396?ref=other_cap_off",
  "ハローディストピア": "https://nico.ms/sm33462311?ref=other_cap_off",
  "アイのシナリオ": "https://nico.ms/sm34312939?ref=other_cap_off",
  "乙女解剖": "https://nico.ms/sm34573263?ref=other_cap_off",

  // さとみくんソロYouTube
  "アウトサイダー": "https://youtu.be/kDDTSbHLPwI?si=TBaf_4WHllZJwnsL",
  "一騎当千": "https://www.youtube.com/watch?v=T3ayFkCeIc8",
  "命に嫌われている。": "https://youtu.be/8WCGn-mnaZ0?si=xJCYkPUCelW-jXua",
  "ファンサ": "https://www.youtube.com/watch?v=5qgpb-sd-Y8",
  "少女レイ": "https://youtu.be/2s-Sda59l_k?si=u3iXR72Kt-3B32zn",
  "コールボーイ": "https://youtu.be/4x-SrYXTR3s?si=0Ed8NQVAAsF2FIYx",
  "KING": "https://youtu.be/HPr5Pz3r3-Y?si=ikKAr53vh-RssHgI",
  "うっせぇわ": "https://www.youtube.com/watch?v=9Lb4LttQA70",
  "エンヴィーベイビー": "https://youtu.be/_UzgqWK1sb4?si=zt875DNZM-PrbnRf",
  "アイロニ": "https://youtu.be/pb5PnrWpNiE?si=nxRZ4jjiwg2lv0fa",
  "ヴァンパイア": "https://www.youtube.com/watch?v=ExfX7pATe8w",
  "シル・ヴ・プレジデント": "https://youtu.be/Wab3_aftKqg?si=AxJ2i2BxouLKz8Iy",
  "グッバイ宣言": "https://youtu.be/5jIxQfNmxEo?si=D3HtJgaTv9lllLKw",
  "フォニイ": "https://www.youtube.com/watch?v=b_2j9bNRZwg",
  "阿修羅ちゃん": "https://www.youtube.com/watch?v=uzFSCvArFEM",
  "パラサイト": "https://www.youtube.com/watch?v=UPP2Sm2YUII",
  "バレリーコ": "https://www.youtube.com/watch?v=kwwJeGXu7i4",
  "ロウワー": "https://www.youtube.com/watch?v=Wl_4Zuqrej0",
  "可愛くてごめん": "https://www.youtube.com/watch?v=0bGibS0r3zc",
  "強風オールバック": "https://youtu.be/hRSDe7lTVGY?si=fmT3s4DpY_7aFgEb",
  "シャンティ": "https://youtu.be/76QcForPRn4?si=hsfwfaeOqaL8JGEv",
  "ハオ": "https://youtu.be/uc5sQXciI8M?si=8Lb7Vsc4RGIiiC_5",
  "ルマ": "https://youtu.be/4yuHcaUaxV0?si=LsGRr4RV67W_ORY7",
  "ダーリンダンス": "https://www.youtube.com/watch?v=rh2gUoDQdfI",
  "神っぽいな": "https://youtu.be/bkK86DZMUaM?si=Nr4isQkFn22aI8RR",
  "だいよげん": "https://youtu.be/b5lSo2FE5BY?si=Iz_gM3KrRrgZnY4w",

  // コラボYouTube
  "ロメオ": "https://youtu.be/ZMqrvU8mw0s?si=lYY8eJ9Nn-DNC6-S",
  "にっこり^^調査隊のテーマ": "https://youtu.be/8bnA-XMTMxc?si=j9s9pKbb15iDUnJQ",
  "ドーナツホール": "https://youtu.be/R9nX_k3IJgM?si=G5zp4xAKgYIeFBY9",
  "ヤンキーボーイ・ヤンキーガール": "https://www.youtube.com/watch?v=ehjntDd8XOY",
  "ジュリエッタ": "https://youtu.be/O0vmrFVudyI?si=_EgDUL5tljIol9n8",
  "MAFIA": "https://youtu.be/E8mXsy20ElU?si=bA6oWNi9i7xFhAGB",
  "メランコリック": "https://youtu.be/8oROjH3KGX4?si=qifAtd4TJAoSNJLZ",

  // コラボ・ニコニコ動画
  "聖槍爆裂ボーイ": "https://nico.ms/sm35778135?ref=other_cap_off",
  "虎視眈々": "https://nico.ms/sm33161063?ref=other_cap_off",
  "神様の云う通り": "https://nico.ms/sm29619735?ref=other_cap_off",
  "心做し": "https://nico.ms/sm28702701?ref=other_cap_off",

  // すとぷりYouTube
  "推しの魔法": "https://youtu.be/Ef38HjC5qrY?si=vpjskeC3DDD-vONd",
  "ラヴィ": "https://youtu.be/wQoe31Sh6IY?si=VZV3Kceep4GKh8N-",
  "猫猫的宇宙論": "https://youtu.be/CZBEaHayX-I?si=ZM3XR9fzhmKDywuK",
  "千本桜": "https://youtu.be/unEPYksk9kk?si=Ggq2eZIjZGcPIvZN",
  "ダンスロボットダンス": "https://youtu.be/zARo2_wEyRQ?si=pp0UUJRcDujBSAZJ",
  "東京ウインターセッション": "https://youtu.be/awARALSbugs?si=509LIPyP3cwDs0pv",
  "彗星ハネムーン": "https://youtu.be/d7MLoNxK7to?si=X-ePPU18VI2Tpth4",
  "Blessing": "https://youtu.be/qVscfzXiQik?si=If1liWjoB3K3FDVN",
  "酔いどれ知らず": "https://youtu.be/XqFd5Y4Vvhk?si=CFlDqBo7y2lhR7aC",
  "きょうもハレバレ": "https://youtu.be/Z8AjtWfNIrE?si=hdiVz-D5YbEFOhPu",
  "木星のビート": "https://youtu.be/QhgNIOzj78o?si=2Naw2xAeIIpOR609",
  "チーズ": "https://youtu.be/5vn_KoYg9fw?si=oUd5GJ7pE1MQQ6Vj",
  "Mr.Music": "https://youtu.be/R9UMmZ5nCfM?si=a_cgpjEaYa-YXP5I",
  "金星のダンス": "https://youtu.be/ICuLhf1OckI?si=ONhwg6KalFoy17Jq",
  "おちゃめ機能": "https://youtu.be/wC2AcxFPj_Q?si=Hb6ZRxQnl5K4n3Fk",
  "パーフェクト生命": "https://youtu.be/wJVBWqYa1jU?si=FCquGQluZN21q3NW",
  "メロメロイド": "https://youtu.be/8ZGETowBneU?si=K-U57RtOEfwPKu9N",
  "エゴロック": "https://youtu.be/1FZhm4w_3U0?si=Vo9tRWtJ-bm-_2To",
  "病み垢ステロイド": "https://youtu.be/yGZCJ7oeP1o?si=Gn0sPKjE5ddcCI0t",
  "のぼせもんHERO": "https://youtu.be/pIpdQELp4TM?si=Tks_78jXKFRRTgwm",
  "これ青春アンダースタンド": "https://youtu.be/-eYwY6v0KPc?si=7DPPBegykM7Pe1Wz",
  "神のまにまに": "https://youtu.be/sqMBIBcgYWY?si=OWW2xFSKKnDSVLoq",
  "メズマライザー": "https://youtu.be/38Y1c6mcE4M?si=uLOFsJyDleTMVqQq",
  "エスパーエスパー": "https://youtu.be/ZgxkUFvn0K8?si=ayiR0flLj4FTlfjp",
  "ロミオとシンデレラ": "https://youtu.be/_g6prm-qBVY?si=7GFfBtn7-LUn4YNr",
  "Beyond the way": "https://youtu.be/zl2h4sAhSR4?si=DfEcqzVSLW88NUO1",

  // アルバム特典
  "ワールド・ランプシェード": "https://youtu.be/eC0vbedkczM?si=ConmbJX_WMcPC5-F"
};

const dualUrlMap = {
  "乙女解剖": {
    youtubeUrl: "https://youtu.be/PZ9OA1dTnls?si=laMU-H1FipYlDvQY",
    niconicoUrl: "https://nico.ms/sm34573263?ref=other_cap_off"
  },
  "ヤキモチの答え": {
    youtubeUrl: "https://youtu.be/_q6exgdVlDw?si=zCwxsKyYtJFRW42i",
    niconicoUrl: "https://nico.ms/sm28065651?ref=other_cap_off"
  },
  "ロキ": {
    youtubeUrl: "https://youtu.be/zt-jZ4L_Xyw?si=fLjD7j6fp8y8GkQi",
    niconicoUrl: "https://nico.ms/sm32949396?ref=other_cap_off"
  }
};

songs.forEach(song => {
  if (dualUrlMap[song.title]) {
    song.youtubeUrl = dualUrlMap[song.title].youtubeUrl;
    song.niconicoUrl = dualUrlMap[song.title].niconicoUrl;
  }
});

songs.forEach(song => {
  song.satomiUrl = urlMap[song.title] || "";
});

window.songs = songs;


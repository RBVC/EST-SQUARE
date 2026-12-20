/* ==========================================================================
   EST SQUARE - Official Database (Artists, History, News)
   ========================================================================== */

const HISTORY_DATA = [
  {
    year: "2012",
    events: [
      "俳優・モデルマネジメントを基盤に、アーティスト（音楽）部門を新設",
      "創設期メンバーとしてJIHO、DOHYUN、NARIがスカウトにより入所"
    ]
  },
  {
    year: "2013",
    events: [
      "外部スカウトによりIANが入所",
      "俳優部門よりTAEHEEが合流"
    ]
  },
  {
    year: "2014",
    events: [
      "グローバルオーディションを通じてSOHUI、およびカナダ出身のZAKが入所"
    ]
  },
  {
    year: "2015",
    events: [
      "JIHOとDOHYUNによるユニット「Deep Jam」が活動を開始",
      "オーディションによりGARAM、HEEJINが入所",
      "モデル部門よりSUIが合流"
    ]
  },
  {
    year: "2016",
    events: [
      "グローバルオーディションによりCYRA（オーストラリア）、RURI（日本）が入所",
      "5人組ボーイズグループ「Z-RHIZ」が正式デビュー"
    ]
  },
  {
    year: "2017",
    events: [
      "スカウトによりUNA、SAEが入所",
      "サバイバル番組『DAY-FLY GIRLS』を経てNARIがプロジェクトグループ「Ephemera」でデビュー",
      "次期ガールズグループ編成に伴い、UNAが合流"
    ]
  },
  {
    year: "2018",
    events: [
      "モデル部門よりELIO、LIZZIEが合流",
      "オーディションによりWOOJIN、JIWOOが入所",
      "7人組ガールズグループ「BiBBiDi」が正式デビュー"
    ]
  },
  {
    year: "2019",
    events: [
      "グローバルオーディションによりCHENG（台湾）、KIRA（日本）が入所"
    ]
  },
  {
    year: "2020",
    events: [
      "日本レーベルとの合同プロジェクト『FRUIT BASKET』を開催",
      "同プロジェクトより6人組ガールズグループ「MeltyFizz」がデビュー",
      "プロジェクトグループ「Ephemera」が活動期間を終了"
    ]
  },
  {
    year: "2021",
    events: [
      "オーディションによりCHAERYN、IHYUNが入所",
      "NARIがソロアーティストとして再始動"
    ]
  },
  {
    year: "2022",
    events: [
      "4人組ボーイズグループ「KNOCKTURN」が正式デビュー"
    ]
  },
  {
    year: "2024",
    events: [
      "長期のトレーニングを経た5人組ガールズグループ「GROVVL」が正式デビュー"
    ]
  },
  {
    year: "2025",
    events: [
      "所属アーティストから選抜された7名によるスペシャルユニット「ASƧEMBLE」が始動"
    ]
  }
];

const ARTISTS_DATA = [
  {
    id: "assemble",
    type: "PROJECT",
    name: "ASƧEMBLE",
    reading: "アッセンブル",
    hangul: "어셈블",
    period: "2025 - PRESENT",
    colorName: "ロイヤルバーガンディ",
    accentHex: "#800020",
    icon: "./image/logo/assemble_icon.png",
    logo: "./image/logo/assemble_font_transparent.png",
    origin: "「集結（Assemble）」を語源とし、それぞれの活動領域を越えて一つに交わる特別プロジェクトを象徴する。",
    concept: "サイバーパンクとダーク・ヒロイズムを掲げるスペシャルユニット。異なるルーツを持つ7名の表現者が年に一度集結し、既存の枠組みを更新する先鋭的なステージを提示する。",
    greeting: "All ready! こんにちは、ASƧEMBLEです。",
    fandom: "ALLY（アライ）",
    fandomOrigin: "グループと歩みを共にし、新たな時代を切り拓く「同盟者（Ally）」を意味する。",
    members: [
      {
        name: "NARI（ナリ）",
        birth: "1997.02.11",
        origin: "韓国",
        height: "168cm",
        colorName: "シルクアイボリー",
        colorHex: "#F5EFE6",
        position: "MAIN VOCAL",
        bio: "圧倒的な声量と繊細な表現力を兼ね備え、ユニットのサウンドの軸を担うメインボーカル。ソロ活動で培った確固たる存在感で、7名の中心として揺るぎないカリスマ性を放つ。"
      },
      {
        name: "MIYU（ミユ）",
        birth: "1998.03.19",
        origin: "日本",
        height: "163cm",
        colorName: "ストロベリーレッド",
        colorHex: "#E11D48",
        position: "LEAD VOCAL",
        bio: "透明感のある歌声と洗練されたビジュアルで、ステージの視覚的魅力を牽引するリードボーカル。多彩なキャリアに裏打ちされた表現力により、楽曲の表情に豊かな彩りを添える。"
      },
      {
        name: "SOHUI（ソヒ）",
        birth: "2000.01.06",
        origin: "韓国",
        height: "161cm",
        colorName: "ダスティローズ",
        colorHex: "#F472B6",
        position: "LEADER / LEAD VOCAL",
        bio: "多言語を操る高い発信力と冷静な判断力で、混成ユニットを一つにまとめるリーダー。安定感のあるボーカルワークと包容力のある姿勢で、グループの精神的支柱を務める。"
      },
      {
        name: "UNA（ウナ）",
        birth: "2000.04.11",
        origin: "韓国",
        height: "168cm",
        colorName: "アイスブルー",
        colorHex: "#BAE6FD",
        position: "MAIN DANCER",
        bio: "鋭利で緻密なダンススキルと近未来的な佇まいで、パフォーマンスのセンターを担うメインダンサー。一糸乱れぬムーブと確かな存在感により、ステージの緊張感を極限まで高める。"
      },
      {
        name: "SENA（セナ）",
        birth: "2000.10.30",
        origin: "日本・韓国",
        height: "166cm",
        colorName: "グレープパープル",
        colorHex: "#9333EA",
        position: "LEAD RAPPER / SUB VOCAL",
        bio: "バイリンガルとしての言語適性と知性あふれるラップフロウで、楽曲に独自の奥行きを与えるラッパー。冷静な観察眼と柔軟な対応力により、グループ全体のバランスを巧みに支える。"
      },
      {
        name: "SAE（サエ）",
        birth: "2002.08.10",
        origin: "日本",
        height: "167cm",
        colorName: "エスプレッソブラウン",
        colorHex: "#78350F",
        position: "MAIN RAPPER",
        bio: "重厚かつ攻撃的なラップデリバリーで、楽曲のダイナミズムを切り拓くメインラッパー。ストリートで培った圧倒的な身体能力とリズム感を武器に、ステージに強烈な推進力を生み出す。"
      },
      {
        name: "CHAERYN（チェリン）",
        birth: "2007.04.11",
        origin: "韓国",
        height: "161cm",
        colorName: "アシッドライム",
        colorHex: "#A3E635",
        position: "MAIN DANCER",
        bio: "ボーカル、ダンス、ラップのすべてを高次元で体現する新世代のオールラウンダー。若きパフォーマーならではの爆発的なエネルギーで、最前線からグループの勢いを加速させる。"
      }
    ],
    history: [
      { year: "2017", text: "サバイバル番組『DAY-FLY GIRLS』放送（NARIが合格しデビュー）。同年、UNAおよびSAEがスカウトにより入所" },
      { year: "2020", text: "合同オーディションプロジェクト『FRUIT BASKET』開催（MIYU、SENAが選抜されMeltyFizzとしてデビュー）" },
      { year: "2025", text: "ソロおよび各グループから選抜された7名によるスペシャルユニット「ASƧEMBLE」が始動し、1stシングルを発表" }
    ]
  },
  {
    id: "grovvl",
    type: "GROUP",
    name: "GROVVL",
    reading: "グラウル",
    hangul: "그라울",
    period: "2024 - PRESENT",
    colorName: "アーバンスレート",
    accentHex: "#64748B",
    icon: "./image/logo/grovvl_icon.png",
    logo: "./image/logo/grovvl_font_transparent.png",
    origin: "情熱的な咆哮を意味する「Growl」と、グループを象徴する記号「VV」を掛け合わせた造語。",
    concept: "本格派ヒップホップとハイレベルなパフォーマンスに特化した5人組ガールズグループ。野心と情熱を剥き出しにしたアグレッシブかつ洗練された音楽性を追求する。",
    greeting: "Grrr! こんにちは、GROVVLです。",
    fandom: "PROVVL（プラウル）",
    fandomOrigin: "獲物を狙い歩み進む「Prowl」とグループ名を掛け合わせ、音楽と共に世界へ踏み出す仲間を意味する。",
    members: [
      {
        name: "SAE（サエ）",
        birth: "2002.08.10",
        origin: "日本",
        height: "167cm",
        colorName: "エスプレッソブラウン",
        colorHex: "#78350F",
        position: "LEADER / MAIN RAPPER",
        bio: "ストリートダンスとヒップホップをルーツに持つGROVVLのリーダー。鋭利で力強いラップパフォーマンスにより、グループが掲げる音楽性の先陣を切る。"
      },
      {
        name: "JIWOO（ジウ）",
        birth: "2004.03.20",
        origin: "韓国",
        height: "154cm",
        colorName: "アイリスバイオレット",
        colorHex: "#818CF8",
        position: "MAIN VOCAL",
        bio: "正統派R&Bに根ざしたソウルフルな歌声と豊かな声量を持つメインボーカル。品格ある佇まいと芯の通ったハイトーンで、重厚なサウンドの核を支える。"
      },
      {
        name: "LIZZIE（リジー）",
        birth: "2004.07.27",
        origin: "フランス",
        height: "158cm",
        colorName: "エレクトリックマゼンタ",
        colorHex: "#D946EF",
        position: "LEAD VOCAL / SUB RAPPER",
        bio: "モデル部門出身の洗練されたスタイルと華やかな歌声が際立つパフォーマー。フランスと韓国のルーツが生む優雅な存在感で、グループの世界観に独自の品格をもたらす。"
      },
      {
        name: "CHAERYN（チェリン）",
        birth: "2007.04.11",
        origin: "韓国",
        height: "161cm",
        colorName: "アシッドライム",
        colorHex: "#A3E635",
        position: "MAIN DANCER",
        bio: "高い身体能力と精密な表現管理でステージを牽引するセンター。ダンス、歌唱、ラップの全領域を自在に行き来し、グループのパフォーマンス基準を体現する。"
      },
      {
        name: "IHYUN（イヒョン）",
        birth: "2007.08.15",
        origin: "韓国",
        height: "172cm",
        colorName: "フォレストグリーン",
        colorHex: "#14532D",
        position: "MAIN RAPPER",
        bio: "トレンディでクールなラップフロウと端正なビジュアルを併せ持つ最年少メンバー。シックでエッジの効いた佇まいが、GROVVLのスタイリッシュな側面を際立たせる。"
      }
    ],
    history: [
      { year: "2017", text: "スカウトにより日本からSAEが入所" },
      { year: "2018", text: "モデル部門よりLIZZIEが合流し、オーディションによりJIWOOが入所" },
      { year: "2021", text: "オーディションによりCHAERYN、IHYUNが入所" },
      { year: "2024", text: "長期のトレーニングを経た5名により「GROVVL」として正式デビュー" }
    ]
  },
  {
    id: "knockturn",
    type: "GROUP",
    name: "KNOCKTURN",
    reading: "ノクターン",
    hangul: "녹턴",
    period: "2022 - PRESENT",
    colorName: "ノクターンジェイド",
    accentHex: "#0F766E",
    icon: "./image/logo/knockturn_icon.png",
    logo: "./image/logo/knockturn_font_transparent.png",
    origin: "心を揺さぶる「Knock」、時代を転換する「Turn」、夜想曲を意味する「Nocturne」を掛け合わせた造語。",
    concept: "オリエンタルな美学と夜想曲のような神秘性を融合させた4人組ボーイズグループ。流艶で洗練されたビジュアルと叙情的なサウンドを届ける。",
    greeting: "Knock, Knock! こんにちは、KNOCKTURNです。",
    fandom: "KNOCKIS（ノキス）",
    fandomOrigin: "心の扉を開く「Knock」と愛を贈る「Kiss」を合わせ、グループと深く共鳴する存在を意味する。",
    members: [
      {
        name: "WOOJIN（ウジン）",
        birth: "2000.06.06",
        origin: "韓国",
        height: "178cm",
        colorName: "アクアターコイズ",
        colorHex: "#2DD4BF",
        position: "MAIN VOCAL",
        bio: "澄み渡るハイトーンボイスと圧倒的な歌唱力で楽曲を支配するメインボーカル。グループ最年長としての深い音楽的理解により、KNOCKTURNの叙情性を支える。"
      },
      {
        name: "CHENG（チェン）",
        birth: "2000.12.28",
        origin: "台湾",
        height: "174cm",
        colorName: "テラコッタ",
        colorHex: "#D95D39",
        position: "MAIN DANCER / SUB VOCAL",
        bio: "伝統舞踊をベースにしたしなやかで流麗なダンスが持ち味のセンター。指先まで神経の行き届いた妖艶な表現力により、ステージに唯一無二の美的空間を創り出す。"
      },
      {
        name: "ELIO（エリオ）",
        birth: "2002.08.14",
        origin: "フランス",
        height: "183cm",
        colorName: "シャンパンゴールド",
        colorHex: "#EAB308",
        position: "LEAD VOCAL",
        bio: "3カ国語を操る知性と彫刻のように端正なビジュアルを備えたリードボーカル。モデル部門出身の豊かな表現力を活かし、グループの気品ある世界観を体現する。"
      },
      {
        name: "KIRA（キラ）",
        birth: "2005.12.09",
        origin: "日本",
        height: "183cm",
        colorName: "ディープバイオレット",
        colorHex: "#4C1D95",
        position: "MAIN RAPPER / LEAD DANCER",
        bio: "深みのある低音ラップとシャープでキレのあるダンスを武器とする最年少メンバー。ダークで洗練された音色が、グループの神秘的な楽曲に鋭い輪郭を与える。"
      }
    ],
    history: [
      { year: "2018", text: "オーディションによりWOOJINが入所し、モデル部門よりELIOが合流" },
      { year: "2019", text: "グローバルオーディションにより台湾からCHENG、日本からKIRAが入所" },
      { year: "2022", text: "4名によるボーイズグループ「KNOCKTURN」として正式デビュー" }
    ]
  },
  {
    id: "meltyfizz",
    type: "GROUP",
    name: "MeltyFizz",
    reading: "メルティフィズ",
    hangul: "멜티피즈",
    period: "2020 - PRESENT",
    colorName: "フィズアクア",
    accentHex: "#00E5FF",
    icon: "./image/logo/meltyfizz_icon.png",
    logo: "./image/logo/meltyfizz_font_transparent.png",
    origin: "甘美さを意味する「Melty」と、弾ける炭酸を表す「Fizz」を掛け合わせた造語。",
    concept: "「Y2K」と「ティーンフレッシュ」をテーマに掲げる6人組ガールズグループ。とろけるような甘さと弾ける爽快感が同居する、ポップで躍動的なステージを展開する。",
    greeting: "Get it poppin'! こんにちは、MeltyFizzです。",
    fandom: "Yumms（ヤムズ）",
    fandomOrigin: "グループが届ける音楽の幸福感を「Yummy」になぞらえ、共に楽しむファンを意味する。",
    members: [
      {
        name: "MIYU（ミユ）",
        birth: "1998.03.19",
        origin: "日本",
        height: "163cm",
        colorName: "ストロベリーレッド",
        colorHex: "#E11D48",
        position: "LEAD VOCAL",
        bio: "圧倒的な透明感と気品あふれるビジュアルでグループを牽引するリードボーカル。日韓での豊富な活動経験に裏打ちされた表現力により、楽曲の世界観に洗練された輝きをもたらす。"
      },
      {
        name: "SENA（セナ）",
        birth: "2000.10.30",
        origin: "日本・韓国",
        height: "166cm",
        colorName: "グレープパープル",
        colorHex: "#9333EA",
        position: "LEADER / LEAD RAPPER / SUB VOCAL",
        bio: "落ち着いた人柄と確かな統率力で6名をまとめるMeltyFizzのリーダー。日韓のルーツを活かした豊かな言語感覚と安定感のあるラップで、グループの調和を保つ。"
      },
      {
        name: "YUA（ユア）",
        birth: "2001.10.01",
        origin: "日本",
        height: "158cm",
        colorName: "ピーチブロッサム",
        colorHex: "#FDA4AF",
        position: "SUB VOCAL",
        bio: "愛らしく可憐な佇まいと、甘く澄んだ歌声が魅力のサブボーカル。軽やかで親しみやすいパフォーマンスが、グループのフレッシュでポジティブな空気感を引き立てる。"
      },
      {
        name: "MAHIRO（マヒロ）",
        birth: "2002.01.26",
        origin: "日本",
        height: "165cm",
        colorName: "メロンミント",
        colorHex: "#4ADE80",
        position: "MAIN RAPPER / LEAD DANCER",
        bio: "深みのある低音ラップと切れ味鋭いダンスでステージを引き締める実力派。ポップなサウンドの中にシャープなエッジを加え、グループの表現の幅を広げている。"
      },
      {
        name: "KANON（カノン）",
        birth: "2002.10.08",
        origin: "日本",
        height: "157cm",
        colorName: "マンダリンオレンジ",
        colorHex: "#FB923C",
        position: "MAIN VOCAL",
        bio: "卓越した声量とダイナミックな歌唱表現を誇る絶対的なメインボーカル。伸びやかで芯のある歌声がサビに圧倒的な説得力を与え、楽曲の完成度を決定づける。"
      },
      {
        name: "MEI（メイ）",
        birth: "2004.03.12",
        origin: "日本",
        height: "155cm",
        colorName: "レモンイエロー",
        colorHex: "#FDE047",
        position: "MAIN DANCER / SUB VOCAL",
        bio: "躍動感あふれるダイナミックなダンスでパフォーマンスの中核を担うセンター。小柄な体躯を感じさせないエネルギッシュな表現力で、ステージに弾けるような活力を生み出す。"
      }
    ],
    history: [
      { year: "2018", text: "MIYUがサバイバル番組『DAY-FLY GIRLS』に出演し、注目を集める" },
      { year: "2020", text: "EST SQUARE × 日本レーベル合同プロジェクト『FRUIT BASKET』より6名が選抜され「MeltyFizz」結成。プレデビュー曲『MEOW』およびデビュー曲『POPPY』でデビュー" }
    ]
  },
  {
    id: "bibbidi",
    type: "GROUP",
    name: "BiBBiDi",
    reading: "ビビディ",
    hangul: "비비디",
    period: "2018 - PRESENT",
    colorName: "ミスティックパープル",
    accentHex: "#7B2CBF",
    icon: "./image/logo/bibbidi_icon.png",
    logo: "./image/logo/bibbidi_font_transparent.png",
    origin: "魔法の呪文「ビビディ・バビディ・ブー」の冒頭に由来し、7名が放つ幻想的な魅力を象徴する。",
    concept: "ゴシック・ロックとダークファンタジーを基盤とする7人組ガールズグループ。童話の残酷さや変身をテーマに、ドラマチックで重厚な物語を紡ぎ出す。",
    greeting: "Bibbidi-Bobbidi-Boo! こんにちは、BiBBiDiです。",
    fandom: "Boo（ブー）",
    fandomOrigin: "呪文の結びの言葉であり、英語で「愛しい存在」を意味する語から名付けられた。",
    members: [
      {
        name: "SOHUI（ソヒ）",
        birth: "2000.01.06",
        origin: "韓国",
        height: "161cm",
        colorName: "ダスティローズ",
        colorHex: "#F472B6",
        position: "LEADER / LEAD VOCAL",
        bio: "卓越した語学力と揺るぎない責任感でグループを牽引するBiBBiDiのリーダー。精神的な大黒柱としてメンバーを支えながら、端正なボーカルで楽曲の骨格を整える。"
      },
      {
        name: "UNA（ウナ）",
        birth: "2000.04.11",
        origin: "韓国",
        height: "168cm",
        colorName: "アイスブルー",
        colorHex: "#BAE6FD",
        position: "MAIN DANCER",
        bio: "氷の刃のように研ぎ澄まされた超高速ダンスで魅了するパフォーマンスセンター。近未来的かつクールなビジュアルが、グループの幻想的なコンセプトを鋭く際立たせる。"
      },
      {
        name: "SUI（スイ）",
        birth: "2000.12.29",
        origin: "中国",
        height: "163cm",
        colorName: "エメラルド",
        colorHex: "#10B981",
        position: "LEAD VOCAL",
        bio: "気品あるドールのような佇まいと圧倒的な透明感を放つビジュアルセンター。優雅で端正なボーカルワークにより、ダークファンタジーの世界観に純粋な美しさを添える。"
      },
      {
        name: "GARAM（ガラム）",
        birth: "2001.04.17",
        origin: "韓国",
        height: "164cm",
        colorName: "スモーキーチャコール",
        colorHex: "#52525B",
        position: "MAIN RAPPER",
        bio: "重みと凄みを感じさせるディープな低音ラップを操るメインラッパー。クールで揺るぎない存在感により、ゴシック調の重厚なトラックをさらに深く沈み込ませる。"
      },
      {
        name: "HEEJIN（ヒジン）",
        birth: "2001.10.08",
        origin: "韓国",
        height: "172cm",
        colorName: "アンバーゴールド",
        colorHex: "#D97706",
        position: "SUB VOCAL",
        bio: "ソウルフルで深みのある音色と豊かな表現力を持つボーカリスト。繊細な感情の機微を捉えた歌唱により、ドラマチックなメロディラインに圧倒的な奥行きを与える。"
      },
      {
        name: "RURI（ルリ）",
        birth: "2002.09.21",
        origin: "日本",
        height: "165cm",
        colorName: "ミッドナイトブルー",
        colorHex: "#1E3A8A",
        position: "SUB VOCAL / SUB RAPPER",
        bio: "緻密な表情演技と緩急あるパフォーマンスに定評があるオールラウンダー。無垢な愛らしさから冷徹な眼差しまで自在に操り、ステージに鮮烈なコントラストを描く。"
      },
      {
        name: "CYRA（サイラ）",
        birth: "2002.10.17",
        origin: "オーストラリア",
        height: "165cm",
        colorName: "バーミリオン",
        colorHex: "#EA580C",
        position: "MAIN VOCAL",
        bio: "事務所屈指の広い音域と圧倒的な声量を誇るメインボーカル。クライマックスを貫く力強いハイトーンシャウトにより、グループの音楽的スケールを決定づける。"
      }
    ],
    history: [
      { year: "2014", text: "オーディションによりSOHUIが入所" },
      { year: "2015", text: "オーディションによりGARAM、HEEJINが入所し、モデル部門よりSUIが合流" },
      { year: "2016", text: "グローバルオーディションによりオーストラリアからCYRA、日本からRURIが入所" },
      { year: "2017", text: "スカウトによりUNAが入所" },
      { year: "2018", text: "サバイバル番組の放送を経て7名のラインナップが確定し、「BiBBiDi」として正式デビュー" }
    ]
  },
  {
    id: "z-rhiz",
    type: "GROUP",
    name: "Z-RHIZ",
    reading: "ズィーライズ",
    hangul: "지라이즈",
    period: "2016 - PRESENT",
    colorName: "ブレイズオレンジ",
    accentHex: "#FF5E1A",
    icon: "./image/logo/z_rhiz_icon.png",
    logo: "./image/logo/z_rhiz_font_transparent.png",
    origin: "情熱を意味する「ZEST」と根源を意味する「RHIZ」を組み合わせた、「すべての情熱の始まり」を意味する造語。",
    concept: "「Neo-Chic & Edge」を掲げる5人組ボーイズグループ。ハイファッションの洗練された美学と、妥協なき攻撃的パフォーマンスの融合によりEST SQUAREの音楽的基盤を築いた。",
    greeting: "ZEST & RHIZ! こんにちは、Z-RHIZです。",
    fandom: "EN-CORE（アンコール）",
    fandomOrigin: "「情熱の核（CORE）の中に（EN）存在する」という意味と、鳴り止まぬ「アンコール」の二重の意味を持つ。",
    members: [
      {
        name: "JIHO（ジホ）",
        birth: "1997.09.01",
        origin: "韓国",
        height: "175cm",
        colorName: "ロイヤルブルー",
        colorHex: "#2563EB",
        position: "MAIN VOCAL",
        bio: "圧倒的な声量と誠実で包容力のある歌声で楽曲の軸を支えるメインボーカル。創設期から積み上げた揺るぎない実力により、グループのサウンドに絶対的な安定感をもたらす。"
      },
      {
        name: "DOHYUN（ドヒョン）",
        birth: "1997.10.03",
        origin: "韓国",
        height: "179cm",
        colorName: "プラチナシルバー",
        colorHex: "#D1D5DB",
        position: "LEADER / LEAD VOCAL / LEAD RAPPER",
        bio: "グループのリーダーであり、地下スタジオを拠点に楽曲制作を統括するプロデューサー。メロウなボーカルから鋭いラップまで自在に操り、EST SQUAREの音楽的アイデンティティを牽引する。"
      },
      {
        name: "IAN（イアン）",
        birth: "1999.07.10",
        origin: "韓国",
        height: "175cm",
        colorName: "ディープインディゴ",
        colorHex: "#6D28D9",
        position: "MAIN DANCER / LEAD VOCAL",
        bio: "強靭な体幹から繰り出されるしなやかかつ力強いダンスが武器のセンター。ステージに立った瞬間に空気を一変させる憑依的なパフォーマンスで、観る者を圧倒する。"
      },
      {
        name: "ZAK（ザック）",
        birth: "1999.08.02",
        origin: "カナダ",
        height: "171cm",
        colorName: "ネオンコーラル",
        colorHex: "#F43F5E",
        position: "MAIN RAPPER / SUB VOCAL",
        bio: "超高速のトラップラップと重低音フロウを操るメインラッパー。独自のグルーヴ感と緻密なライミングにより、ハイセンスなトラックへ鋭利なアクセントを刻み込む。"
      },
      {
        name: "TAEHEE（テヒ）",
        birth: "2000.01.17",
        origin: "韓国",
        height: "177cm",
        colorName: "クリアスカイ",
        colorHex: "#38BDF8",
        position: "MAIN DANCER / SUB RAPPER",
        bio: "俳優部門出身ならではの豊かな表情演技と気品ある低音ラップが光るビジュアルセンター。高身長を活かしたダイナミックなダンスで、ステージの視覚的完成度を高める。"
      }
    ],
    history: [
      { year: "2012", text: "音楽部門の設立とともに、創設期メンバーとしてJIHO、DOHYUNが入所" },
      { year: "2013", text: "外部スカウトによりIANが入所し、俳優部門よりTAEHEEが合流" },
      { year: "2014", text: "グローバルオーディションによりカナダからZAKが入所" },
      { year: "2015", text: "JIHOとDOHYUNによるデュオ「Deep Jam」が始動し、グループの音楽的基盤を形成" },
      { year: "2016", text: "5名によるボーイズグループ「Z-RHIZ」として正式デビュー" }
    ]
  },
  {
    id: "nari",
    type: "SOLO",
    name: "NARI",
    reading: "ナリ",
    hangul: "백나리",
    period: "2021 - PRESENT",
    colorName: "シルクアイボリー",
    accentHex: "#F5EFE6",
    icon: "./image/profile/nari.png",
    logo: "",
    origin: "2012年入所の創設期メンバー。グループ活動を経て2021年にソロアーティストとして新たなキャリアをスタートさせた。",
    concept: "繊細な叙情性と孤高のカリスマを併せ持つソロアーティスト。圧倒的な歌唱表現により、EST SQUAREの音楽的象徴として独自の領域を築いている。",
    greeting: "こんにちは、NARIです。",
    fandom: "—",
    fandomOrigin: "ソロアーティストとして確固たる地位を築き、現在はスペシャルユニット「ASƧEMBLE」でも中核を担う。",
    members: [
      {
        name: "NARI（ナリ）",
        birth: "1997.02.11",
        origin: "韓国",
        height: "168cm",
        colorName: "シルクアイボリー",
        colorHex: "#F5EFE6",
        position: "SOLO ARTIST / MAIN VOCAL",
        bio: "繊細なブレスから圧倒的なロングトーンまで自在に操るEST SQUAREの代表ボーカリスト。創設期からのキャリアとグループ活動を経てソロとして覚醒し、韓国音楽シーンに確かな足跡を刻み続けている。"
      }
    ],
    history: [
      { year: "2012", text: "スカウトによりEST SQUARE音楽部門の創設期メンバーとして入所" },
      { year: "2017", text: "サバイバル番組『DAY-FLY GIRLS』に合格し、プロジェクトグループ「Ephemera」でデビュー" },
      { year: "2020", text: "「Ephemera」活動期間終了" },
      { year: "2021", text: "ソロアーティスト「NARI」として再デビュー" },
      { year: "2025", text: "スペシャルユニット「ASƧEMBLE」にメインボーカルとして参加" }
    ]
  }
];

const NEWS_DATA = [
  {
    id: 1,
    category: "PROJECT",
    date: "2026.11.20",
    title: "ASƧEMBLE、2026年スペシャルプロジェクト・ステージ開催決定のご案内",
    excerpt: "所属アーティストから選抜された7名によるスペシャルユニット「ASƧEMBLE」が、年末に向けた特別パフォーマンスを公開いたします。",
    body: "平素よりEST SQUARE所属アーティストへ温かいご声援を賜り、誠にありがとうございます。\n\nこの度、スペシャルユニット「ASƧEMBLE」（NARI、MIYU、SOHUI、UNA、SENA、SAE、CHAERYN）による2026年特別ステージの開催が決定いたしました。\n\nそれぞれ異なるキャリアと個性を持つ7名の表現者が再び集結し、サイバーパンク＆ダーク・ヒロイズムの世界観をさらに深化させたパフォーマンスをお届けいたします。公開スケジュール等の詳細は、後日公式チャンネルにてご案内いたします。"
  },
  {
    id: 2,
    category: "RELEASE",
    date: "2026.10.15",
    title: "Z-RHIZ、デビュー10周年記念アニバーサリー・プロジェクト始動",
    excerpt: "2016年のデビューから10周年を迎えたZ-RHIZが、これまでの軌跡を総括する記念作品の制作を発表いたしました。",
    body: "2016年のデビュー以来、EST SQUAREの音楽的アイデンティティを牽引してきたZ-RHIZ（JIHO、DOHYUN、IAN、ZAK、TAEHEE）が、本年をもちましてデビュー10周年を迎えました。\n\nリーダー兼プロデューサーのDOHYUNが地下スタジオ「THE BASEMENT」にて手掛けた新曲を中心に、「Neo-Chic & Edge」の集大成となる記念プロジェクトを展開予定です。長年にわたり支えてくださったEN-COREの皆様へ、心より御礼申し上げます。"
  },
  {
    id: 3,
    category: "RELEASE",
    date: "2026.09.04",
    title: "GROVVL、New Single配信リリースおよびパフォーマンスビデオ公開のお知らせ",
    excerpt: "本格派ヒップホップと高いパフォーマンス力で注目を集めるGROVVLの最新シングルが、各種音楽配信サービスにて公開されました。",
    body: "5人組ガールズグループGROVVL（SAE、JIWOO、LIZZIE、CHAERYN、IHYUN）の最新シングルが、本日より主要音楽配信プラットフォームにてリリースされました。\n\n重厚なトラックと精緻なコレオグラフィが融合した本楽曲のパフォーマンスビデオも、EST SQUARE公式YouTubeチャンネルにて同時公開されております。ぜひご覧ください。"
  },
  {
    id: 4,
    category: "NOTICE",
    date: "2026.08.12",
    title: "漢南洞本社1F「CAFEST」季節限定メニューおよびご利用案内",
    excerpt: "EST SQUARE自社ビル1階併設のカフェ「CAFEST」にて、期間限定シーズナルメニューの提供を開始いたします。",
    body: "ソウル特別市漢南洞のEST SQUARE本社1階に併設された「CAFEST」におきまして、季節限定メニューの販売を開始いたしました。\n\n一般のお客様にも広くご利用いただける空間となっております。なお、すべてのお客様に安全かつ快適にお過ごしいただくため、ご来店の際は常駐セキュリティスタッフの案内にご協力くださいますようお願い申し上げます。"
  },
  {
    id: 5,
    category: "RELEASE",
    date: "2026.06.28",
    title: "KNOCKTURN、アジア・欧州ショーケースツアー完走のご報告",
    excerpt: "神秘的かつオリエンタルな美学で支持を集めるKNOCKTURNの海外ショーケースツアーが、全公演盛況のうちに終了いたしました。",
    body: "4人組ボーイズグループKNOCKTURN（WOOJIN、CHENG、ELIO、KIRA）が、アジアおよびヨーロッパ主要都市にて開催いたしましたショーケースツアーの全日程を無事終了いたしました。\n\n各都市にて多くのKNOCKISの皆様とお会いできたことに深く感謝申し上げるとともに、今後のさらなるグローバル展開にご期待ください。"
  },
  {
    id: 6,
    category: "RELEASE",
    date: "2026.05.10",
    title: "NARI・BiBBiDi・MeltyFizz、大型音楽フェスティバル出演および特別ステージ披露",
    excerpt: "EST SQUAREを代表する女性アーティスト3組が大型音楽フェスティバルに出演し、合同スペシャルステージを披露いたしました。",
    body: "先週末開催された大型音楽フェスティバルにおきまして、ソロアーティストNARI、ならびにBiBBiDi、MeltyFizzが出演いたしました。\n\n各組の代表曲に加え、レーベルメイトならではの特別コラボステージも披露され、会場の観客から大きな反響をいただきました。引き続き変わらぬご声援を賜りますようお願い申し上げます。"
  }
];
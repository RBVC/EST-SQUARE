/* ==========================================================================
   EST SQUARE - Official Database (Updated Names & Profiles)
   ========================================================================== */

const MEMBER_BIOS = {
  NARI: "繊細なブレスから圧倒的なロングトーンまで自在に操る稀有なボーカリスト。情感豊かな表現力と揺るぎないカリスマ性により、楽曲の世界観に深い余韻と説得力を刻み込む。",
  MIYU: "透明感のある澄んだ歌声と、視線を奪う洗練されたビジュアルを併せ持つ表現者。多彩な経験に裏打ちされた表現力により、楽曲の繊細なニュアンスに鮮やかな彩りを添える。",
  TAO: "柔軟な発信力と、澄み渡る端正なボーカルワークが持ち味のアーティスト。落ち着いた佇まいと豊かな包容力により、聴き手の心に寄り添う安定した表現を届ける。",
  UNA: "氷の刃のように研ぎ澄まされた超高速かつ精密なダンススキルを誇るパフォーマー。近未来的なクールさと一糸乱れぬムーブにより、ステージの緊張感と視覚的インパクトを極限まで高める。",
  SENA: "豊かな表現センスと、知性あふれるラップフロウが光る表現者。柔らかい歌声と冷静なリズム感を自在に操り、楽曲のサウンドに独自の奥行きをもたらす。",
  SAE: "ストリートで培った圧倒的な身体能力と、重厚かつ攻撃的なラップデリバリーを持つアーティスト。鋭利なリズム感と力強いエネルギーにより、楽曲に強烈な推進力を生み出す。",
  CHAERYN: "ボーカル、ダンス、ラップのすべてを高次元で体現するオールラウンダー。精密な表現管理と爆発的なエネルギーを兼ね備え、あらゆるコンセプトを自らの色に染め上げる。",
  JENNA: "正統派R&Bに根ざしたソウルフルな歌声と豊かな声量を持つボーカリスト。品格ある佇まいと芯の通ったハイトーンにより、重厚なサウンドの中で揺るぎない存在感を放つ。",
  LIZZIE: "洗練されたプロポーションと華やかな歌声が際立つマルチな表現者。固有のエレガンスと優雅な存在感により、ステージ全体に気品ある空気感をまとう。",
  IHYUN: "トレンディでクールなラップフロウと、端正でエッジの効いたビジュアルを併せ持つアーティスト。シックかつ都会的な佇まいが、楽曲のスタイリッシュな魅力を鋭く際立たせる。",
  WOOJIN: "澄み渡るハイトーンボイスと圧倒的な歌唱力で楽曲を牽引するボーカリスト。深い音楽的理解に裏打ちされた豊かな表現力により、叙情的なメロディラインを力強く描き出す。",
  CHENG: "伝統舞踊をベースにしたしなやかで流麗なダンスが持ち味のパフォーマー。指先まで神経の行き届いた妖艶な表現力により、ステージ上に唯一無二の美的空間を創り出す。",
  ELIO: "聡明な知性と、彫刻のように端正なビジュアルを備えた表現者。モデル経験で培われた豊かな表現力を活かし、気品あふれる佇まいと柔らかい歌声で魅了する。",
  KIRA: "深みのある低音ラップと、シャープでキレのあるダンスを武器とするパフォーマー。ダークで洗練された音色と圧倒的な身体表現により、楽曲の世界観に鋭い輪郭を与える。",
  YUA: "愛らしく可憐な佇まいと、甘く透明感のある歌声が魅力のボーカリスト。軽やかでみずみずしいパフォーマンスにより、聴く者の心を明るく照らすポジティブな空気感を生み出す。",
  MAHIRO: "深みのある低音ラップと、切れ味鋭いダンスで魅せる実力派パフォーマー。緻密なリズムアプローチによってサウンドにシャープなエッジを加え、表現の幅を大きく広げている。",
  KANON: "卓越した声量とダイナミックな歌唱表現を誇るパワフルなボーカリスト。伸びやかで芯のある歌声がサビに圧倒的な説得力を与え、楽曲のクライマックスを力強く支える。",
  MEI: "躍動感あふれるダイナミックなダンスで視線を惹きつけるパフォーマー。小柄な体躯を感じさせないエネルギッシュな表現力により、ステージに弾けるような活力を生み出す。",
  SUI: "気品あるドールのような佇まいと圧倒的な透明感を放つ表現者。優雅で端正なボーカルワークにより、幻想的な楽曲の世界観に純粋で凛とした美しさを添える。",
  GARAM: "重みと凄みを感じさせるディープな低音ラップを操るラッパー。クールで揺るぎない存在感と重心の低いフロウにより、重厚なトラックをさらに深く印象づける。",
  HEEJIN: "ソウルフルで深みのある音色と豊かな表現力を持つボーカリスト。繊細な感情の機微を捉えた歌唱により、ドラマチックなメロディラインに圧倒的な奥行きを与える。",
  RURI: "緻密な表情演技と緩急あるパフォーマンスに定評があるオールラウンダー。無垢な愛らしさから冷徹な眼差しまで自在に操り、ステージに鮮烈なコントラストを描く。",
  CYRA: "屈指の広い音域と圧倒的な声量を誇るダイナミックなボーカリスト。楽曲のクライマックスを貫く力強いハイトーンシャウトにより、圧倒的な音楽的スケールを体現する。",
  JIHO: "圧倒的な声量と誠実で包容力のある歌声を持つボーカリスト。長年の研鑽によって培われた揺るぎない実力により、どのような楽曲にも絶対的な安定感をもたらす。",
  DOHYUN: "メロウなボーカルから鋭いラップまで自在に操り、楽曲制作も手掛けるマルチアーティスト。地下スタジオを拠点に音作りを追求するクリエイティブな感性で、独自の音楽性を切り拓く。",
  IAN: "強靭な体幹から繰り出されるしなやかかつ力強いダンスを武器とするパフォーマー。ステージに立った瞬間に空気を一変させる憑依的な表現力で、観る者を圧倒する。",
  ZAK: "超高速のトラップラップと重低音フロウを操る実力派ラッパー。独自のグルーヴ感と緻密なライミングにより、ハイセンスなトラックへ鋭利なアクセントを刻み込む。",
  TAEHEE: "俳優経験ならではの豊かな表情演技と、気品ある低音ラップが光る表現者。高身長を活かしたダイナミックなダンスにより、ステージの視覚的完成度を一段と高める。"
};

const SITE_DATA = {
  company: {
    introLead: "Artistic Platform & Lifestyle ── 俳優、モデル、アイドルが交差する芸術の広場。",
    introParagraphs: [
      "EST SQUARE（エスト・スクエア）は、もともとは俳優・モデルのマネジメント事務所として設立され、2012年のスカウトをきっかけにアーティスト（音楽）部門を新設しました。",
      "韓国・ソウル特別市漢南洞のモダンな自社ビルを拠点に、表現者の自主性を何より尊重。俳優・モデル部門との深いコネクションを活かした衣装スタイリングやMVのビジュアルクオリティにおいて、常に業界最高水準の完成度を追求し続けています。"
    ],
    facilities: [
      {
        name: "CAFEST (1F)",
        desc: "一般利用可能な1階併設カフェ。練習生や所属アーティストが稀に「1日バリスタ」を務める特別な空間。店員はSP経験者で高いセキュリティを誇ります。"
      },
      {
        name: "THE BASEMENT (B1)",
        desc: "地下に構える最新鋭レコーディングスタジオ。所属アーティストが24時間利用可能で、Z-RHIZのリーダーでありプロデューサーでもあるDOHYUNの制作拠点。"
      }
    ],
    history: [
      { year: "2012", text: "アーティスト（音楽）部門を新設。創設期メンバーとしてジホ、ドヒョン、ナリが入所。" },
      { year: "2013", text: "スカウトによりイアンが入所。俳優部門よりテヒが合流。" },
      { year: "2014", text: "オーディションにより台湾からタオ（TAO）、カナダからザックが入所。" },
      { year: "2015", text: "ジホとドヒョンのプレデビュー・デュオ「Deep Jam」始動。\nガラム、ヒジンが入所し、モデル部門よりスイが合流。" },
      { year: "2016", text: "グローバルオーディションによりオーストラリアからサイラ、日本からルリが入所。\n5人組ボーイズグループ「Z-RHIZ」が正式デビュー。" },
      { year: "2017", text: "スカウトによりウナ、サエが入所。\nサバイバル番組『DAY-FLY GIRLS』を経てナリが「Ephemera」としてデビュー。" },
      { year: "2018", text: "モデル部門よりエリオ、リジーが合流。オーディションによりウジン、ジェナが入所。\n7人組ガールズグループ「BiBBiDi」が正式デビュー。" },
      { year: "2019", text: "グローバルオーディションにより台湾からチェン、日本からキラが入所。" },
      { year: "2020", text: "合同プロジェクト『FRUIT BASKET』より「MeltyFizz」がデビュー。\n「Ephemera」が活動期間満了に伴い解散。" },
      { year: "2021", text: "オーディションによりチェリン、イヒョンが入所。ナリがソロアーティストとして再始動。" },
      { year: "2022", text: "4人組ボーイズグループ「KNOCKTURN」が正式デビュー。" },
      { year: "2024", text: "5人組ガールズグループ「GROVVL」が正式デビュー。" },
      { year: "2025", text: "所属アーティストから選抜された7名によるスペシャルユニット「ASƧEMBLE」が始動。" }
    ],
    notice: "所在地：大韓民国 ソウル特別市 漢南洞（ハンナムドン）\nArtistic Platform & Lifestyle ── EST SQUARE"
  },

  groups: {
    assemble: {
      id: "assemble",
      isSolo: false,
      name: "ASƧEMBLE",
      kana: "アッセンブル / 어셈블",
      period: "2025 - PRESENT",
      colorName: "ロイヤルバーガンディ",
      colorHex: "#800020",
      icon: "./image/logo/assemble_icon.png",
      logo: "./image/logo/assemble_font_transparent.png",
      concept: "サイバーパンクとダーク・ヒロイズムを掲げるスペシャルユニット。異なるルーツを持つ7名が年に一度集結し、先鋭的なステージを提示する。",
      origin: "「集結（Assemble）」を語源とし、それぞれの活動領域を越えて一つに交わる特別プロジェクトを象徴する。",
      greeting: "All ready! こんにちは、ASƧEMBLEです！",
      fandom: "ALLY（アライ）",
      fandomOrigin: "グループと歩みを共にし、新たな時代を切り拓く「同盟者（Ally）」を意味する。",
      personas: [
        {
          stageName: "NARI",
          colorHex: "#E6D6BE",
          fromGroup: "ソロ",
          fromGroupId: "nari",
          ability: "結晶",
          weapon: "水晶",
          flavor: "凍てつく静寂に輝く水晶を操り、揺るぎない結晶の壁で戦場を支配する。孤高の歌声のように研ぎ澄まされた力が、混沌の夜を切り拓く。"
        },
        {
          stageName: "TAO",
          colorHex: "#F472B6",
          fromGroup: "BiBBiDi",
          fromGroupId: "bibbidi",
          ability: "治癒",
          weapon: "杖",
          flavor: "静謐な光を湛える杖を振るい、傷ついた仲間を癒やし再び立ち上がらせる。揺るぎない包容力と穏やかな光が、乱れた戦局に調和をもたらす。"
        },
        {
          stageName: "UNA",
          colorHex: "#BAE6FD",
          fromGroup: "BiBBiDi",
          fromGroupId: "bibbidi",
          ability: "氷",
          weapon: "槍",
          flavor: "極限まで研ぎ澄まされた氷の槍を手にして、目にも留まらぬ速度で敵陣を貫く。冷徹にして流麗な一撃が、一瞬にして戦場の時を凍りつかせる。"
        },
        {
          stageName: "SAE",
          colorHex: "#78350F",
          fromGroup: "GROVVL",
          fromGroupId: "grovvl",
          ability: "重力",
          weapon: "大鎌",
          flavor: "巨大な大鎌を操り、自在に重力を歪めて周囲に逃れられぬ圧力を放つ。容赦なく大地を引き寄せる豪快な一振りが、戦いの均衡を根底から覆す。"
        },
        {
          stageName: "MIYU",
          colorHex: "#E81C32",
          fromGroup: "MeltyFizz",
          fromGroupId: "meltyfizz",
          ability: "炎",
          weapon: "2丁拳銃",
          flavor: "赤く燃え上がる炎を宿した二丁拳銃を手に、圧倒的な存在感で前線を駆け抜ける。鮮烈な閃光と火花が、闇に閉ざされた視界を塗り替える。"
        },
        {
          stageName: "SENA",
          colorHex: "#9333EA",
          fromGroup: "MeltyFizz",
          fromGroupId: "meltyfizz",
          ability: "毒",
          weapon: "弓",
          flavor: "紫の毒を纏った矢を静かに引き絞り、後方から確かな知略で標的を射抜く。冷静な眼差しと精密な一射が、敵の陣形を音もなく崩していく。"
        },
        {
          stageName: "CHAERYN",
          colorHex: "#FFD400",
          fromGroup: "GROVVL",
          fromGroupId: "grovvl",
          ability: "雷",
          weapon: "太刀",
          flavor: "黄金の雷を纏った太刀を閃かせ、鋭く電撃的な連撃で前線を切り裂く。爆発的な加速力と迷いなき斬撃が、暗闇に一筋の稲妻を走らせる。"
        }
      ],
      history: [
        { year: "2017", text: "サバイバル番組『DAY-FLY GIRLS』放送（ナリが合格、タオ・ミユ脱落）。\n同年、ウナ、サエが入所（2017年入所同期組）。" },
        { year: "2020", text: "合同オーディションプロジェクト『FRUIT BASKET』開催（ミユ、セナが選抜されMeltyFizzデビュー）。" },
        { year: "2025", text: "各グループおよびソロから選抜された7名（ナリ、ミユ、タオ、ウナ、セナ、サエ、チェリン）による選抜プロジェクト「ASƧEMBLE」が始動し、1stシングルで電撃デビュー。" }
      ],
      members: [
        { id: "assemble-nari", stageName: "NARI", kana: "ナリ", role: "", birth: "1997.02.11", origin: "韓国", height: "168cm", position: "メインボーカル", colorName: "バニラベージュ", colorHex: "#E6D6BE", image: "./image/profile/nari.png", bio: MEMBER_BIOS.NARI },
        { id: "assemble-tao", stageName: "TAO", kana: "タオ", role: "", birth: "2000.01.06", origin: "台湾", height: "161cm", position: "リードボーカル", colorName: "ダスティローズ", colorHex: "#F472B6", image: "./image/profile/tao.png", bio: MEMBER_BIOS.TAO },
        { id: "assemble-una", stageName: "UNA", kana: "ウナ", role: "", birth: "2000.04.11", origin: "韓国", height: "168cm", position: "メインダンサー", colorName: "アイスブルー", colorHex: "#BAE6FD", image: "./image/profile/una.png", bio: MEMBER_BIOS.UNA },
        { id: "assemble-sae", stageName: "SAE", kana: "サエ", role: "", birth: "2002.08.10", origin: "日本", height: "167cm", position: "メインラッパー", colorName: "エスプレッソブラウン", colorHex: "#78350F", image: "./image/profile/sae.png", bio: MEMBER_BIOS.SAE },
        { id: "assemble-miyu", stageName: "MIYU", kana: "ミユ", role: "", birth: "1998.03.19", origin: "日本", height: "163cm", position: "リードボーカル", colorName: "ストロベリーレッド", colorHex: "#E81C32", image: "./image/profile/miyu.png", bio: MEMBER_BIOS.MIYU },
        { id: "assemble-sena", stageName: "SENA", kana: "セナ", role: "", birth: "2000.10.30", origin: "日本, 韓国", height: "166cm", position: "リードラッパー / サブボーカル", colorName: "グレープパープル", colorHex: "#9333EA", image: "./image/profile/sena.png", bio: MEMBER_BIOS.SENA },
        { id: "assemble-chaeryn", stageName: "CHAERYN", kana: "チェリン", role: "", birth: "2007.04.11", origin: "韓国", height: "161cm", position: "メインダンサー", colorName: "サンダーイエロー", colorHex: "#FFD400", image: "./image/profile/chaeryn.png", bio: MEMBER_BIOS.CHAERYN }
      ]
    },

    grovvl: {
      id: "grovvl",
      isSolo: false,
      name: "GROVVL",
      kana: "グラウル / 그라울",
      period: "2024 - PRESENT",
      colorName: "アーバンスレート",
      colorHex: "#64748B",
      icon: "./image/logo/grovvl_icon.png",
      logo: "./image/logo/grovvl_font_transparent.png",
      concept: "本格派ヒップホップとハイレベルなパフォーマンスに特化した5人組ガールズグループ。野心と情熱を剥き出しにしたステージを展開。",
      origin: "情熱的な咆哮を意味する「Growl」と、グループを象徴する記号「VV」を掛け合わせた造語。",
      greeting: "Grrr! こんにちは、GROVVLです！",
      fandom: "PROVVL（プラウル）",
      fandomOrigin: "獲物を狙い歩み進む「Prowl」とグループ名を掛け合わせ、音楽と共に世界へ踏み出す仲間を意味する。",
      history: [
        { year: "2017", text: "スカウトにより日本からサエが入所。" },
        { year: "2018", text: "モデル部門よりリジーが合流。\nオーディションによりジェナが入所。" },
        { year: "2021", text: "オーディションによりチェリン、イヒョンが入所。" },
        { year: "2024", text: "7年のトレーニング期間を経たサエ、ジェナ、リジー、チェリン、イヒョンの5名により「GROVVL」として正式デビュー。" }
      ],
      members: [
        { id: "grovvl-sae", stageName: "SAE", kana: "サエ", role: "LEADER", birth: "2002.08.10", origin: "日本", height: "167cm", position: "メインラッパー", colorName: "エスプレッソブラウン", colorHex: "#78350F", image: "./image/profile/sae.png", bio: MEMBER_BIOS.SAE },
        { id: "grovvl-lizzie", stageName: "LIZZIE", kana: "リジー", role: "", birth: "2004.07.27", origin: "アメリカ, 韓国", height: "158cm", position: "リードボーカル / サブラッパー", colorName: "エレクトリックマゼンタ", colorHex: "#D946EF", image: "./image/profile/lizzie.png", bio: MEMBER_BIOS.LIZZIE },
        { id: "grovvl-jenna", stageName: "JENNA", kana: "ジェナ", role: "", birth: "2004.03.20", origin: "アメリカ, 韓国", height: "154cm", position: "メインボーカル", colorName: "アイリスバイオレット", colorHex: "#818CF8", image: "./image/profile/jenna.png", bio: MEMBER_BIOS.JENNA },
        { id: "grovvl-chaeryn", stageName: "CHAERYN", kana: "チェリン", role: "", birth: "2007.04.11", origin: "韓国", height: "161cm", position: "メインダンサー", colorName: "サンダーイエロー", colorHex: "#FFD400", image: "./image/profile/chaeryn.png", bio: MEMBER_BIOS.CHAERYN },
        { id: "grovvl-ihyun", stageName: "IHYUN", kana: "イヒョン", role: "", birth: "2007.08.15", origin: "韓国", height: "172cm", position: "メインラッパー", colorName: "フォレストグリーン", colorHex: "#14532D", image: "./image/profile/ihyun.png", bio: MEMBER_BIOS.IHYUN }
      ]
    },

    knockturn: {
      id: "knockturn",
      isSolo: false,
      name: "KNOCKTURN",
      kana: "ノクターン / 녹턴",
      period: "2022 - PRESENT",
      colorName: "ノクターンジェイド",
      colorHex: "#0F766E",
      icon: "./image/logo/knockturn_icon.png",
      logo: "./image/logo/knockturn_font_transparent.png",
      concept: "オリエンタルな美学と夜想曲の神秘性を融合させた4人組ボーイズグループ。流艶で洗練されたビジュアルと叙情的なサウンドを届ける。",
      origin: "心を揺さぶる「Knock」、時代を転換する「Turn」、夜想曲を意味する「Nocturne」を掛け合わせた造語。",
      greeting: "Knock, Knock! こんにちは、KNOCKTURNです！",
      fandom: "KNOCKIS（ノキス）",
      fandomOrigin: "心の扉を開く「Knock」と愛を贈る「Kiss」を合わせ、グループと深く共鳴する存在を意味する。",
      history: [
        { year: "2018", text: "オーディションによりウジンが入所。\nモデル部門よりエリオが合流。" },
        { year: "2019", text: "グローバルオーディションにより台湾からチェン、日本からキラが入所。" },
        { year: "2022", text: "4名によるボーイズグループ「KNOCKTURN」として正式デビュー。" }
      ],
      members: [
        { id: "knockturn-elio", stageName: "ELIO", kana: "エリオ", role: "", birth: "2002.08.14", origin: "アメリカ, 韓国", height: "183cm", position: "リードボーカル", colorName: "シャンパンゴールド", colorHex: "#D4A017", image: "./image/profile/elio.png", bio: MEMBER_BIOS.ELIO },
        { id: "knockturn-woojin", stageName: "WOOJIN", kana: "ウジン", role: "", birth: "2000.06.06", origin: "韓国", height: "178cm", position: "メインボーカル", colorName: "クリアスカイ", colorHex: "#38BDF8", image: "./image/profile/woojin.png", bio: MEMBER_BIOS.WOOJIN },
        { id: "knockturn-cheng", stageName: "CHENG", kana: "チェン", role: "", birth: "2000.12.28", origin: "台湾", height: "174cm", position: "メインダンサー / サブボーカル", colorName: "テラコッタ", colorHex: "#D95D39", image: "./image/profile/cheng.png", bio: MEMBER_BIOS.CHENG },
        { id: "knockturn-kira", stageName: "KIRA", kana: "キラ", role: "", birth: "2005.12.09", origin: "日本", height: "183cm", position: "メインラッパー / リードダンサー", colorName: "ディープバイオレット", colorHex: "#4C1D95", image: "./image/profile/kira.png", bio: MEMBER_BIOS.KIRA }
      ]
    },

    meltyfizz: {
      id: "meltyfizz",
      isSolo: false,
      name: "MeltyFizz",
      kana: "メルティフィズ / 멜티피즈",
      period: "2020 - PRESENT",
      colorName: "フィズアクア",
      colorHex: "#00E5FF",
      icon: "./image/logo/meltyfizz_icon.png",
      logo: "./image/logo/meltyfizz_font_transparent.png",
      concept: "Y2Kとティーンフレッシュをテーマに掲げる6人組ガールズグループ。とろける甘さと弾けるソーダの爽快感が同居するポップなステージを展開。",
      origin: "甘美さを意味する「Melty」と、弾ける炭酸を表す「Fizz」を掛け合わせた造語。",
      greeting: "Get it poppin'! こんにちは、MeltyFizzです！",
      fandom: "Yumms（ヤムズ）",
      fandomOrigin: "グループが届ける音楽の幸福感を「Yummy」になぞらえ、共に楽しむファンを意味する。",
      history: [
        { year: "2018", text: "ミユがサバイバル番組『DAY-FLY GIRLS』に出演するも脱落。" },
        { year: "2020", text: "EST SQUARE × 日本レーベル合同プロジェクト『FRUIT BASKET』開催。\nメイ(1位)、ミユ(2位)、カノン(3位)、ユア(4位)、マヒロ(5位)、セナ(6位)の6名が選出され結成。\nプレデビュー曲『MEOW』、デビュー曲『POPPY』で電撃デビュー。" }
      ],
      members: [
        { id: "meltyfizz-miyu", stageName: "MIYU", kana: "ミユ", role: "", birth: "1998.03.19", origin: "日本", height: "163cm", position: "リードボーカル", colorName: "ストロベリーレッド", colorHex: "#E81C32", image: "./image/profile/miyu.png", bio: MEMBER_BIOS.MIYU },
        { id: "meltyfizz-sena", stageName: "SENA", kana: "セナ", role: "LEADER", birth: "2000.10.30", origin: "日本, 韓国", height: "166cm", position: "リードラッパー / サブボーカル", colorName: "グレープパープル", colorHex: "#9333EA", image: "./image/profile/sena.png", bio: MEMBER_BIOS.SENA },
        { id: "meltyfizz-yua", stageName: "YUA", kana: "ユア", role: "", birth: "2001.10.01", origin: "日本", height: "158cm", position: "サブボーカル", colorName: "ピーチブロッサム", colorHex: "#FDA4AF", image: "./image/profile/yua.png", bio: MEMBER_BIOS.YUA },
        { id: "meltyfizz-mahiro", stageName: "MAHIRO", kana: "マヒロ", role: "", birth: "2002.01.26", origin: "日本", height: "165cm", position: "メインラッパー / リードダンサー", colorName: "メロンミント", colorHex: "#4ADE80", image: "./image/profile/mahiro.png", bio: MEMBER_BIOS.MAHIRO },
        { id: "meltyfizz-kanon", stageName: "KANON", kana: "カノン", role: "", birth: "2002.10.08", origin: "日本", height: "157cm", position: "メインボーカル", colorName: "マンダリンオレンジ", colorHex: "#FB923C", image: "./image/profile/kanon.png", bio: MEMBER_BIOS.KANON },
        { id: "meltyfizz-mei", stageName: "MEI", kana: "メイ", role: "", birth: "2004.03.12", origin: "日本", height: "155cm", position: "メインダンサー / サブボーカル", colorName: "レモンイエロー", colorHex: "#FDE047", image: "./image/profile/mei.png", bio: MEMBER_BIOS.MEI }
      ]
    },

    bibbidi: {
      id: "bibbidi",
      isSolo: false,
      name: "BiBBiDi",
      kana: "ビビディ / 비비디",
      period: "2018 - PRESENT",
      colorName: "ミスティックパープル",
      colorHex: "#7B2CBF",
      icon: "./image/logo/bibbidi_icon.png",
      logo: "./image/logo/bibbidi_font_transparent.png",
      concept: "ゴシック・ロックとダークファンタジーを基盤とする7人組ガールズグループ。童話の残酷さや変身をテーマに、ドラマチックな物語を紡ぐ。",
      origin: "魔法の呪文「Bibbidi-Bobbidi-Boo!」の最初の言葉から。メンバー自身が放つ魔法のような魅力を象徴する。",
      greeting: "Bibbidi-Bobbidi-Boo! こんにちは、BiBBiDiです！",
      fandom: "Boo（ブー）",
      fandomOrigin: "魔法の呪文「Bibbidi-Bobbidi-Boo!」の最後の言葉から。メンバーの魔法によって完成される存在、かつ英語で「愛しい人」を意味する。",
      history: [
        { year: "2014", text: "オーディションを開催し、タオが入所。" },
        { year: "2015", text: "オーディションによりガラム、ヒジンが入所。\nモデル部門よりスイが合流。" },
        { year: "2016", text: "グローバルオーディションによりオーストラリアからサイラ、日本からルリが入所。" },
        { year: "2017", text: "スカウトによりウナが入所。" },
        { year: "2018", text: "サバイバル番組の放送を経て7名のラインナップが確定し、「BiBBiDi」として正式デビュー。" }
      ],
      members: [
        { id: "bibbidi-tao", stageName: "TAO", kana: "タオ", role: "LEADER", birth: "2000.01.06", origin: "台湾", height: "161cm", position: "リードボーカル", colorName: "ダスティローズ", colorHex: "#F472B6", image: "./image/profile/tao.png", bio: MEMBER_BIOS.TAO },
        { id: "bibbidi-garam", stageName: "GARAM", kana: "ガラム", role: "", birth: "2001.04.17", origin: "韓国", height: "164cm", position: "メインラッパー", colorName: "スモーキーチャコール", colorHex: "#52525B", image: "./image/profile/garam.png", bio: MEMBER_BIOS.GARAM },
        { id: "bibbidi-heejin", stageName: "HEEJIN", kana: "ヒジン", role: "", birth: "2001.10.08", origin: "韓国", height: "172cm", position: "サブボーカル", colorName: "ミモザイエロー", colorHex: "#F5C43D", image: "./image/profile/heejin.png", bio: MEMBER_BIOS.HEEJIN },
        { id: "bibbidi-sui", stageName: "SUI", kana: "スイ", role: "", birth: "2000.12.29", origin: "中国", height: "163cm", position: "リードボーカル", colorName: "エメラルド", colorHex: "#10B981", image: "./image/profile/sui.png", bio: MEMBER_BIOS.SUI },
        { id: "bibbidi-cyra", stageName: "CYRA", kana: "サイラ", role: "", birth: "2002.10.17", origin: "オーストラリア", height: "165cm", position: "メインボーカル", colorName: "バーミリオン", colorHex: "#EA580C", image: "./image/profile/cyra.png", bio: MEMBER_BIOS.CYRA },
        { id: "bibbidi-ruri", stageName: "RURI", kana: "ルリ", role: "", birth: "2002.09.21", origin: "日本", height: "165cm", position: "サブボーカル / サブラッパー", colorName: "ミッドナイトブルー", colorHex: "#1E3A8A", image: "./image/profile/ruri.png", bio: MEMBER_BIOS.RURI },
        { id: "bibbidi-una", stageName: "UNA", kana: "ウナ", role: "", birth: "2000.04.11", origin: "韓国", height: "168cm", position: "メインダンサー", colorName: "アイスブルー", colorHex: "#BAE6FD", image: "./image/profile/una.png", bio: MEMBER_BIOS.UNA }
      ]
    },

    "z-rhiz": {
      id: "z-rhiz",
      isSolo: false,
      name: "Z-RHIZ",
      kana: "ズィーライズ / 지라이즈",
      period: "2016 - PRESENT",
      colorName: "ブレイズオレンジ",
      colorHex: "#FF5E1A",
      icon: "./image/logo/z_rhiz_icon.png",
      logo: "./image/logo/z_rhiz_font_transparent.png",
      concept: "ハイファッションの洗練された美学とオルタナティブ・サウンドを掲げる5人組ボーイズグループ。洗練された美学と、媚びない攻撃的なパフォーマンスで魅せる。",
      origin: "「ZEST（情熱）」と「RHIZ（根源）」を組み合わせた「すべての情熱の始まり」を意味する造語。",
      greeting: "Core to Passion! こんにちは、Z-RHIZです！",
      fandom: "EN-CORE（アンコール）",
      fandomOrigin: "「情熱の核（CORE）の中に（EN）存在する」という意味と、鳴り止まぬ「アンコール」の二重の意味を持つ。",
      history: [
        { year: "2012", text: "アーティスト（音楽）部門が設立・始動。\n創設期メンバーのジホ、ドヒョンがスカウトされ入所（練習生期間開始）。" },
        { year: "2013", text: "ドヒョンが外部からイアンを引き抜きスカウト。\n俳優部門からテヒが異動して合流。" },
        { year: "2014", text: "グローバルオーディションによりカナダからザックが合格し入所（5名のメンバーが揃う）。" },
        { year: "2015", text: "ジホとドヒョンのデュオ「Deep Jam」が活動を開始し、音楽部門の基盤を築く。" },
        { year: "2016", text: "ジホ、ドヒョン、イアン、ザック、テヒの5名による「Z-RHIZ」が正式デビュー。" }
      ],
      members: [
        { id: "zrhiz-jiho", stageName: "JIHO", kana: "ジホ", role: "", birth: "1997.09.01", origin: "韓国", height: "175cm", position: "メインボーカル", colorName: "ロイヤルブルー", colorHex: "#2563EB", image: "./image/profile/jiho.png", bio: MEMBER_BIOS.JIHO },
        { id: "zrhiz-dohyun", stageName: "DOHYUN", kana: "ドヒョン", role: "LEADER", birth: "1997.10.03", origin: "オーストラリア, 韓国", height: "179cm", position: "リードボーカル / リードラッパー", colorName: "プラチナシルバー", colorHex: "#D1D5DB", image: "./image/profile/dohyun.png", bio: MEMBER_BIOS.DOHYUN },
        { id: "zrhiz-ian", stageName: "IAN", kana: "イアン", role: "", birth: "1999.07.10", origin: "韓国", height: "175cm", position: "メインダンサー / リードボーカル", colorName: "ディープインディゴ", colorHex: "#6D28D9", image: "./image/profile/ian.png", bio: MEMBER_BIOS.IAN },
        { id: "zrhiz-taehee", stageName: "TAEHEE", kana: "テヒ", role: "", birth: "2000.01.17", origin: "韓国", height: "177cm", position: "メインダンサー / サブラッパー", colorName: "アクアターコイズ", colorHex: "#2DD4BF", image: "./image/profile/taehee.png", bio: MEMBER_BIOS.TAEHEE },
        { id: "zrhiz-zak", stageName: "ZAK", kana: "ザック", role: "", birth: "1999.08.02", origin: "カナダ", height: "171cm", position: "メインラッパー / サブボーカル", colorName: "ネオンコーラル", colorHex: "#F43F5E", image: "./image/profile/zak.png", bio: MEMBER_BIOS.ZAK }
      ]
    },

    nari: {
      id: "nari",
      isSolo: true,
      name: "NARI",
      kana: "ナリ / 나리",
      period: "2021 - PRESENT",
      colorName: "バニラベージュ",
      colorHex: "#E6D6BE",
      icon: "./image/profile/nari.png",
      logo: "",
      concept: "",
      origin: "",
      greeting: "",
      fandom: "—",
      fandomOrigin: "",
      history: [
        { year: "2012", text: "スカウトによりEST SQUARE音楽部門の創設期メンバーとして入所（ジホ、ドヒョンと同期）。" },
        { year: "2017", text: "サバイバル番組『DAY-FLY GIRLS』に合格し、期間限定プロジェクトグループ「Ephemera」のメインボーカルとしてデビュー。" },
        { year: "2020", text: "「Ephemera」が活動期間満了に伴い解散。" },
        { year: "2021", text: "ソロアーティスト「NARI」として電撃再デビュー。" },
        { year: "2025", text: "選抜プロジェクト「ASƧEMBLE」にメインボーカルとして参加。" }
      ],
      members: [
        { id: "nari-solo", stageName: "NARI", kana: "ナリ", role: "", birth: "1997.02.11", origin: "韓国", height: "168cm", position: "メインボーカル", colorName: "バニラベージュ", colorHex: "#E6D6BE", image: "./image/profile/nari.png", bio: MEMBER_BIOS.NARI }
      ]
    }
  },

  news: [
    {
      id: "news-01",
      date: "2026.11.20",
      category: "ASƧEMBLE",
      title: "ASƧEMBLE、2026年スペシャルプロジェクト・ステージ開催決定のご案内",
      body: "平素よりEST SQUARE所属アーティストへ温かいご声援を賜り、誠にありがとうございます。\n\nこの度、スペシャルユニット「ASƧEMBLE」（NARI、TAO、UNA、SAE、MIYU、SENA、CHAERYN）による2026年特別ステージの開催が決定いたしました。\n\nそれぞれ異なるキャリアと個性を持つ7名の表現者が再び集結し、サイバーパンク＆ダーク・ヒロイズムの世界観をさらに深化させたパフォーマンスをお届けいたします。公開スケジュール等の詳細は、後日公式チャンネルにてご案内いたします。"
    },
    {
      id: "news-02",
      date: "2026.10.15",
      category: "Z-RHIZ",
      title: "Z-RHIZ、デビュー10周年記念アニバーサリー・プロジェクト始動",
      body: "2016年のデビュー以来、EST SQUAREの音楽的アイデンティティを牽引してきたZ-RHIZ（JIHO、DOHYUN、IAN、TAEHEE、ZAK）が、本年をもちましてデビュー10周年を迎えました。\n\nリーダー兼プロデューサーのDOHYUNが地下スタジオ「THE BASEMENT」にて手掛けた新曲を中心に、「Neo-Chic & Edge」の集大成となる記念プロジェクトを展開予定です。長年にわたり支えてくださったEN-COREの皆様へ、心より御礼申し上げます。"
    },
    {
      id: "news-03",
      date: "2026.09.04",
      category: "GROVVL",
      title: "GROVVL、New Single配信リリースおよびパフォーマンスビデオ公開のお知らせ",
      body: "5人組ガールズグループGROVVL（SAE、LIZZIE、JENNA、CHAERYN、IHYUN）の最新シングルが、本日より主要音楽配信プラットフォームにてリリースされました。\n\n重厚なトラックと精緻なコレオグラフィが融合した本楽曲のパフォーマンスビデオも、EST SQUARE公式YouTubeチャンネルにて同時公開されております。ぜひご覧ください。"
    },
    {
      id: "news-04",
      date: "2026.08.12",
      category: "NOTICE",
      title: "漢南洞本社1F「CAFEST」季節限定メニューおよびご利用案内",
      body: "ソウル特別市漢南洞のEST SQUARE本社1階に併設された「CAFEST」におきまして、季節限定メニューの販売を開始いたしました。\n\n一般のお客様にも広くご利用いただける空間となっております。なお、すべてのお客様に安全かつ快適にお過ごしいただくため、ご来店の際は常駐セキュリティスタッフの案内にご協力くださいますようお願い申し上げます。"
    },
    {
      id: "news-05",
      date: "2026.06.28",
      category: "KNOCKTURN",
      title: "KNOCKTURN、アジア・欧州ショーケースツアー完走のご報告",
      body: "4人組ボーイズグループKNOCKTURN（ELIO、WOOJIN、CHENG、KIRA）が、アジアおよびヨーロッパ主要都市にて開催いたしましたショーケースツアーの全日程を無事終了いたしました。\n\n各都市にて多くのKNOCKISの皆様とお会いできたことに深く感謝申し上げるとともに、今後のさらなるグローバル展開にご期待ください。"
    },
    {
      id: "news-06",
      date: "2026.05.10",
      category: "RELEASE",
      title: "NARI・BiBBiDi・MeltyFizz、大型音楽フェスティバル出演および特別ステージ披露",
      body: "先週末開催された大型音楽フェスティバルにおきまして、ソロアーティストNARI、ならびにBiBBiDi、MeltyFizzが出演いたしました。\n\n各組の代表曲に加え、レーベルメイトならではの特別コラボステージも披露され、会場の観客から大きな反響をいただきました。引き続き変わらぬご声援を賜りますようお願い申し上げます。"
    }
  ]
};
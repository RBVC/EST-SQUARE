/* ==========================================================================
   EST SQUARE - Official Database
   ========================================================================== */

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
      { year: "2012", text: "アーティスト（音楽）部門を新設。\n創設期メンバーとしてJIHO、DOHYUN、NARIが入所。" },
      { year: "2013", text: "スカウトによりIANが入所。俳優部門よりTAEHEEが合流。" },
      { year: "2014", text: "オーディションによりSOHUI、カナダ出身のZAKが入所。" },
      { year: "2015", text: "JIHOとDOHYUNのユニット「Deep Jam」始動。\nGARAM、HEEJINが入所し、モデル部門よりSUIが合流。" },
      { year: "2016", text: "CYRA（オーストラリア）、RURI（日本）が入所。\n5人組ボーイズグループ「Z-RHIZ」が正式デビュー。" },
      { year: "2017", text: "スカウトによりUNA、SAEが入所。\nサバイバル番組『DAY-FLY GIRLS』を経てNARIが「Ephemera」でデビュー。" },
      { year: "2018", text: "モデル部門よりELIO、LIZZIEが合流。WOOJIN、JIWOOが入所。\n7人組ガールズグループ「BiBBiDi」が正式デビュー。" },
      { year: "2019", text: "オーディションによりCHENG（台湾）、KIRA（日本）が入所。" },
      { year: "2020", text: "合同オーディションプロジェクト『FRUIT BASKET』より「MeltyFizz」がデビュー。\n「Ephemera」が活動を終了。" },
      { year: "2021", text: "CHAERYN、IHYUNが入所。NARIがソロアーティストとして再始動。" },
      { year: "2022", text: "4人組ボーイズグループ「KNOCKTURN」が正式デビュー。" },
      { year: "2024", text: "5人組ガールズグループ「GROVVL」が正式デビュー。" },
      { year: "2025", text: "所属アーティストから選抜された7名によるスペシャルユニット「ASƧEMBLE」が始動。" }
    ],
    notice: "所在地：大韓民国 ソウル特別市 漢南洞（ハンナムドン）\nArtistic Platform & Lifestyle ── EST SQUARE"
  },

  groups: {
    assemble: {
      id: "assemble",
      name: "ASƧEMBLE",
      kana: "アッセンブル / 어셈블",
      colorHex: "#800020",
      icon: "./image/logo/assemble_icon.png",
      logo: "./image/logo/assemble_font_transparent.png",
      concept: "サイバーパンクとダーク・ヒロイズムを掲げるスペシャルユニット。異なるルーツを持つ7名の表現者が年に一度集結し、既存の枠組みを更新する先鋭的なステージを提示する。",
      members: [
        {
          id: "assemble-nari",
          stageName: "NARI",
          name: "ペク・ナリ（白 奈里）",
          height: "168cm",
          position: "MAIN VOCAL",
          colorName: "シルクアイボリー",
          colorHex: "#F5EFE6",
          image: "./image/profile/nari.png",
          bio: "繊細なブレスから圧倒的なロングトーンまで自在に操る稀有なボーカリスト。情感豊かな表現力と揺るぎないカリスマ性により、楽曲の世界観に深い余韻と説得力を刻み込む。"
        },
        {
          id: "assemble-miyu",
          stageName: "MIYU",
          name: "藤本 美優",
          height: "163cm",
          position: "LEAD VOCAL",
          colorName: "ストロベリーレッド",
          colorHex: "#E11D48",
          image: "./image/profile/miyu.png",
          bio: "透明感のある澄んだ歌声と、視線を奪う洗練されたビジュアルを併せ持つ表現者。多彩な経験に裏打ちされた表現力により、楽曲の繊細なニュアンスに鮮やかな彩りを添える。"
        },
        {
          id: "assemble-sohui",
          stageName: "SOHUI",
          name: "ハン・ソヒ（韓 素希）",
          height: "161cm",
          position: "LEAD VOCAL",
          colorName: "ダスティローズ",
          colorHex: "#F472B6",
          image: "./image/profile/sohui.png",
          bio: "多言語を操る高い発信力と、澄み渡る端正なボーカルワークが持ち味のアーティスト。落ち着いた佇まいと豊かな包容力により、聴き手の心に寄り添う安定した表現を届ける。"
        },
        {
          id: "assemble-una",
          stageName: "UNA",
          name: "ミン・ウナ（閔 優奈）",
          height: "168cm",
          position: "MAIN DANCER",
          colorName: "アイスブルー",
          colorHex: "#BAE6FD",
          image: "./image/profile/una.png",
          bio: "氷の刃のように研ぎ澄まされた超高速かつ精密なダンススキルを誇るパフォーマー。近未来的なクールさと一糸乱れぬムーブにより、ステージの緊張感と視覚的インパクトを極限まで高める。"
        },
        {
          id: "assemble-sena",
          stageName: "SENA",
          name: "浅田 世奈 / 尹 世奈",
          height: "166cm",
          position: "LEAD RAPPER / SUB VOCAL",
          colorName: "グレープパープル",
          colorHex: "#9333EA",
          image: "./image/profile/sena.png",
          bio: "バイリンガルとしての豊かな言語適性と、知性あふれるラップフロウが光る表現者。柔らかな歌声と冷静なリズム感を自在に操り、楽曲のサウンドに独自の奥行きをもたらす。"
        },
        {
          id: "assemble-sae",
          stageName: "SAE",
          name: "蓮見 冴",
          height: "167cm",
          position: "MAIN RAPPER",
          colorName: "エスプレッソブラウン",
          colorHex: "#78350F",
          image: "./image/profile/sae.png",
          bio: "ストリートで培った圧倒的な身体能力と、重厚かつ攻撃的なラップデリバリーを持つアーティスト。鋭利なリズム感と力強いエネルギーにより、楽曲に強烈な推進力を生み出す。"
        },
        {
          id: "assemble-chaeryn",
          stageName: "CHAERYN",
          name: "キム・チェリン（金 彩琳）",
          height: "161cm",
          position: "MAIN DANCER",
          colorName: "アシッドライム",
          colorHex: "#A3E635",
          image: "./image/profile/chaeryn.png",
          bio: "ボーカル、ダンス、ラップのすべてを高次元で体現するオールラウンダー。精密な表現管理と爆発的なエネルギーを兼ね備え、あらゆるコンセプトを自らの色に染め上げる。"
        }
      ]
    },

    grovvl: {
      id: "grovvl",
      name: "GROVVL",
      kana: "グラウル / 그라울",
      colorHex: "#64748B",
      icon: "./image/logo/grovvl_icon.png",
      logo: "./image/logo/grovvl_font_transparent.png",
      concept: "本格派ヒップホップとハイレベルなパフォーマンスに特化した5人組ガールズグループ。野心と情熱を剥き出しにしたアグレッシブかつ洗練された音楽性を追求する。",
      members: [
        {
          id: "grovvl-sae",
          stageName: "SAE",
          name: "蓮見 冴",
          height: "167cm",
          position: "MAIN RAPPER",
          colorName: "エスプレッソブラウン",
          colorHex: "#78350F",
          image: "./image/profile/sae.png",
          bio: "ストリートで培った圧倒的な身体能力と、重厚かつ攻撃的なラップデリバリーを持つアーティスト。鋭利なリズム感と力強いエネルギーにより、楽曲に強烈な推進力を生み出す。"
        },
        {
          id: "grovvl-jiwoo",
          stageName: "JIWOO",
          name: "チェ・ジウ（崔 智友）",
          height: "154cm",
          position: "MAIN VOCAL",
          colorName: "アイリスバイオレット",
          colorHex: "#818CF8",
          image: "./image/profile/jiwoo.png",
          bio: "正統派R&Bに根ざしたソウルフルな歌声と豊かな声量を持つボーカリスト。品格ある佇まいと芯の通ったハイトーンにより、重厚なサウンドの中で揺るぎない存在感を放つ。"
        },
        {
          id: "grovvl-lizzie",
          stageName: "LIZZIE",
          name: "エリザベス・ローレンス / 沈 愛悧",
          height: "158cm",
          position: "LEAD VOCAL / SUB RAPPER",
          colorName: "エレクトリックマゼンタ",
          colorHex: "#D946EF",
          image: "./image/profile/lizzie.png",
          bio: "洗練されたプロポーションと華やかな歌声が際立つマルチな表現者。フランスと韓国のルーツが生む優雅な存在感により、ステージ全体に気品ある空気感をまとう。"
        },
        {
          id: "grovvl-chaeryn",
          stageName: "CHAERYN",
          name: "キム・チェリン（金 彩琳）",
          height: "161cm",
          position: "MAIN DANCER",
          colorName: "アシッドライム",
          colorHex: "#A3E635",
          image: "./image/profile/chaeryn.png",
          bio: "ボーカル、ダンス、ラップのすべてを高次元で体現するオールラウンダー。精密な表現管理と爆発的なエネルギーを兼ね備え、あらゆるコンセプトを自らの色に染め上げる。"
        },
        {
          id: "grovvl-ihyun",
          stageName: "IHYUN",
          name: "イ・ヒョンジュ（李 賢珠）",
          height: "172cm",
          position: "MAIN RAPPER",
          colorName: "フォレストグリーン",
          colorHex: "#14532D",
          image: "./image/profile/ihyun.png",
          bio: "トレンディでクールなラップフロウと、端正でエッジの効いたビジュアルを併せ持つアーティスト。シックかつ都会的な佇まいが、楽曲のスタイリッシュな魅力を鋭く際立たせる。"
        }
      ]
    },

    knockturn: {
      id: "knockturn",
      name: "KNOCKTURN",
      kana: "ノクターン / 녹턴",
      colorHex: "#0F766E",
      icon: "./image/logo/knockturn_icon.png",
      logo: "./image/logo/knockturn_font_transparent.png",
      concept: "オリエンタルな美学と夜想曲のような神秘性を融合させた4人組ボーイズグループ。流艶で洗練されたビジュアルと叙情的なサウンドを届ける。",
      members: [
        {
          id: "knockturn-woojin",
          stageName: "WOOJIN",
          name: "ペク・ウジン（白 宇鎭）",
          height: "178cm",
          position: "MAIN VOCAL",
          colorName: "アクアターコイズ",
          colorHex: "#2DD4BF",
          image: "./image/profile/woojin.png",
          bio: "澄み渡るハイトーンボイスと圧倒的な歌唱力で楽曲を牽引するボーカリスト。深い音楽的理解に裏打ちされた豊かな表現力により、叙情的なメロディラインを力強く描き出す。"
        },
        {
          id: "knockturn-cheng",
          stageName: "CHENG",
          name: "ファン・チェンユー（黃 橙宇）",
          height: "174cm",
          position: "MAIN DANCER / SUB VOCAL",
          colorName: "テラコッタ",
          colorHex: "#D95D39",
          image: "./image/profile/cheng.png",
          bio: "伝統舞踊をベースにしたしなやかで流麗なダンスが持ち味のパフォーマー。指先まで神経の行き届いた妖艶な表現力により、ステージ上に唯一無二の美的空間を創り出す。"
        },
        {
          id: "knockturn-elio",
          stageName: "ELIO",
          name: "エリオット・ローレンス / 沈 悧旿",
          height: "183cm",
          position: "LEAD VOCAL",
          colorName: "シャンパンゴールド",
          colorHex: "#EAB308",
          image: "./image/profile/elio.png",
          bio: "3カ国語を操る知性と、彫刻のように端正なビジュアルを備えた表現者。モデル経験で培われた豊かな表現力を活かし、気品あふれる佇まいと柔らかな歌声で魅了する。"
        },
        {
          id: "knockturn-kira",
          stageName: "KIRA",
          name: "真神 晶",
          height: "183cm",
          position: "MAIN RAPPER / LEAD DANCER",
          colorName: "ディープバイオレット",
          colorHex: "#4C1D95",
          image: "./image/profile/kira.png",
          bio: "深みのある低音ラップと、シャープでキレのあるダンスを武器とするパフォーマー。ダークで洗練された音色と圧倒的な身体表現により、楽曲の世界観に鋭い輪郭を与える。"
        }
      ]
    },

    meltyfizz: {
      id: "meltyfizz",
      name: "MeltyFizz",
      kana: "メルティフィズ / 멜티피즈",
      colorHex: "#00E5FF",
      icon: "./image/logo/meltyfizz_icon.png",
      logo: "./image/logo/meltyfizz_font_transparent.png",
      concept: "「Y2K」と「ティーンフレッシュ」をテーマに掲げる6人組ガールズグループ。とろけるような甘さと弾ける爽快感が同居する、ポップで躍動的なステージを展開する。",
      members: [
        {
          id: "meltyfizz-miyu",
          stageName: "MIYU",
          name: "藤本 美優",
          height: "163cm",
          position: "LEAD VOCAL",
          colorName: "ストロベリーレッド",
          colorHex: "#E11D48",
          image: "./image/profile/miyu.png",
          bio: "透明感のある澄んだ歌声と、視線を奪う洗練されたビジュアルを併せ持つ表現者。多彩な経験に裏打ちされた表現力により、楽曲の繊細なニュアンスに鮮やかな彩りを添える。"
        },
        {
          id: "meltyfizz-sena",
          stageName: "SENA",
          name: "浅田 世奈 / 尹 世奈",
          height: "166cm",
          position: "LEAD RAPPER / SUB VOCAL",
          colorName: "グレープパープル",
          colorHex: "#9333EA",
          image: "./image/profile/sena.png",
          bio: "バイリンガルとしての豊かな言語適性と、知性あふれるラップフロウが光る表現者。柔らかな歌声と冷静なリズム感を自在に操り、楽曲のサウンドに独自の奥行きをもたらす。"
        },
        {
          id: "meltyfizz-yua",
          stageName: "YUA",
          name: "葉月 結愛",
          height: "158cm",
          position: "SUB VOCAL",
          colorName: "ピーチブロッサム",
          colorHex: "#FDA4AF",
          image: "./image/profile/yua.png",
          bio: "愛らしく可憐な佇まいと、甘く澄んだ歌声が魅力のボーカリスト。軽やかでみずみずしいパフォーマンスにより、聴く者の心を明るく照らすポジティブな空気感を生み出す。"
        },
        {
          id: "meltyfizz-mahiro",
          stageName: "MAHIRO",
          name: "高橋 真尋",
          height: "165cm",
          position: "MAIN RAPPER / LEAD DANCER",
          colorName: "メロンミント",
          colorHex: "#4ADE80",
          image: "./image/profile/mahiro.png",
          bio: "深みのある低音ラップと、切れ味鋭いダンスで魅せる実力派パフォーマー。緻密なリズムアプローチによってサウンドにシャープなエッジを加え、表現の幅を大きく広げている。"
        },
        {
          id: "meltyfizz-kanon",
          stageName: "KANON",
          name: "橘 奏音",
          height: "157cm",
          position: "MAIN VOCAL",
          colorName: "マンダリンオレンジ",
          colorHex: "#FB923C",
          image: "./image/profile/kanon.png",
          bio: "卓越した声量とダイナミックな歌唱表現を誇るパワフルなボーカリスト。伸びやかで芯のある歌声がサビに圧倒的な説得力を与え、楽曲のクライマックスを力強く支える。"
        },
        {
          id: "meltyfizz-mei",
          stageName: "MEI",
          name: "早坂 芽依",
          height: "155cm",
          position: "MAIN DANCER / SUB VOCAL",
          colorName: "レモンイエロー",
          colorHex: "#FDE047",
          image: "./image/profile/mei.png",
          bio: "躍動感あふれるダイナミックなダンスで視線を惹きつけるパフォーマー。小柄な体躯を感じさせないエネルギッシュな表現力により、ステージに弾けるような活力を生み出す。"
        }
      ]
    },

    bibbidi: {
      id: "bibbidi",
      name: "BiBBiDi",
      kana: "ビビディ / 비비디",
      colorHex: "#7B2CBF",
      icon: "./image/logo/bibbidi_icon.png",
      logo: "./image/logo/bibbidi_font_transparent.png",
      concept: "ゴシック・ロックとダークファンタジーを基盤とする7人組ガールズグループ。童話の残酷さや変身をテーマに、ドラマチックで重厚な物語を紡ぎ出す。",
      members: [
        {
          id: "bibbidi-sohui",
          stageName: "SOHUI",
          name: "ハン・ソヒ（韓 素希）",
          height: "161cm",
          position: "LEAD VOCAL",
          colorName: "ダスティローズ",
          colorHex: "#F472B6",
          image: "./image/profile/sohui.png",
          bio: "多言語を操る高い発信力と、澄み渡る端正なボーカルワークが持ち味のアーティスト。落ち着いた佇まいと豊かな包容力により、聴き手の心に寄り添う安定した表現を届ける。"
        },
        {
          id: "bibbidi-una",
          stageName: "UNA",
          name: "ミン・ウナ（閔 優奈）",
          height: "168cm",
          position: "MAIN DANCER",
          colorName: "アイスブルー",
          colorHex: "#BAE6FD",
          image: "./image/profile/una.png",
          bio: "氷の刃のように研ぎ澄まされた超高速かつ精密なダンススキルを誇るパフォーマー。近未来的なクールさと一糸乱れぬムーブにより、ステージの緊張感と視覚的インパクトを極限まで高める。"
        },
        {
          id: "bibbidi-sui",
          stageName: "SUI",
          name: "ワン・スイラン（王 翠蘭）",
          height: "163cm",
          position: "LEAD VOCAL",
          colorName: "エメラルド",
          colorHex: "#10B981",
          image: "./image/profile/sui.png",
          bio: "気品あるドールのような佇まいと圧倒的な透明感を放つ表現者。優雅で端正なボーカルワークにより、幻想的な楽曲の世界観に純粋で凛とした美しさを添える。"
        },
        {
          id: "bibbidi-garam",
          stageName: "GARAM",
          name: "クォン・ガラム（権 佳藍）",
          height: "164cm",
          position: "MAIN RAPPER",
          colorName: "スモーキーチャコール",
          colorHex: "#52525B",
          image: "./image/profile/garam.png",
          bio: "重みと凄みを感じさせるディープな低音ラップを操るラッパー。クールで揺るぎない存在感と重心の低いフロウにより、重厚なトラックをさらに深く印象づける。"
        },
        {
          id: "bibbidi-heejin",
          stageName: "HEEJIN",
          name: "チェ・ヒジン（崔 熙珍）",
          height: "172cm",
          position: "SUB VOCAL",
          colorName: "アンバーゴールド",
          colorHex: "#D97706",
          image: "./image/profile/heejin.png",
          bio: "ソウルフルで深みのある音色と豊かな表現力を持つボーカリスト。繊細な感情の機微を捉えた歌唱により、ドラマチックなメロディラインに圧倒的な奥行きを与える。"
        },
        {
          id: "bibbidi-ruri",
          stageName: "RURI",
          name: "汐月 瑠璃",
          height: "165cm",
          position: "SUB VOCAL / SUB RAPPER",
          colorName: "ミッドナイトブルー",
          colorHex: "#1E3A8A",
          image: "./image/profile/ruri.png",
          bio: "緻密な表情演技と緩急あるパフォーマンスに定評があるオールラウンダー。無垢な愛らしさから冷徹な眼差しまで自在に操り、ステージに鮮烈なコントラストを描く。"
        },
        {
          id: "bibbidi-cyra",
          stageName: "CYRA",
          name: "サイラ・ヴァンス / 姜 多仁",
          height: "165cm",
          position: "MAIN VOCAL",
          colorName: "バーミリオン",
          colorHex: "#EA580C",
          image: "./image/profile/cyra.png",
          bio: "屈指の広い音域と圧倒的な声量を誇るダイナミックなボーカリスト。楽曲のクライマックスを貫く力強いハイトーンシャウトにより、圧倒的な音楽的スケールを体現する。"
        }
      ]
    },

    "z-rhiz": {
      id: "z-rhiz",
      name: "Z-RHIZ",
      kana: "ズィーライズ / 지라이즈",
      colorHex: "#FF5E1A",
      icon: "./image/logo/z_rhiz_icon.png",
      logo: "./image/logo/z_rhiz_font_transparent.png",
      concept: "「Neo-Chic & Edge」を掲げる5人組ボーイズグループ。ハイファッションの洗練された美学と、妥協なき攻撃的パフォーマンスの融合によりEST SQUAREの音楽的基盤を築いた。",
      members: [
        {
          id: "zrhiz-jiho",
          stageName: "JIHO",
          name: "カン・ジホ（姜 志昊）",
          height: "175cm",
          position: "MAIN VOCAL",
          colorName: "ロイヤルブルー",
          colorHex: "#2563EB",
          image: "./image/profile/jiho.png",
          bio: "圧倒的な声量と誠実で包容力のある歌声を持つボーカリスト。長年の研鑽によって培われた揺るぎない実力により、どのような楽曲にも絶対的な安定感をもたらす。"
        },
        {
          id: "zrhiz-dohyun",
          stageName: "DOHYUN",
          name: "イ・ドヒョン（李 道賢）",
          height: "179cm",
          position: "LEAD VOCAL / LEAD RAPPER",
          colorName: "プラチナシルバー",
          colorHex: "#D1D5DB",
          image: "./image/profile/dohyun.png",
          bio: "メロウなボーカルから鋭いラップまで自在に操り、楽曲制作も手掛けるマルチアーティスト。地下スタジオを拠点に音作りを追求するクリエイティブな感性で、独自の音楽性を切り拓く。"
        },
        {
          id: "zrhiz-ian",
          stageName: "IAN",
          name: "チョ・イアン（趙 以安）",
          height: "175cm",
          position: "MAIN DANCER / LEAD VOCAL",
          colorName: "ディープインディゴ",
          colorHex: "#6D28D9",
          image: "./image/profile/ian.png",
          bio: "強靭な体幹から繰り出されるしなやかかつ力強いダンスを武器とするパフォーマー。ステージに立った瞬間に空気を一変させる憑依的な表現力で、観る者を圧倒する。"
        },
        {
          id: "zrhiz-zak",
          stageName: "ZAK",
          name: "ザカリー・エバンス / 韓 敏碩",
          height: "171cm",
          position: "MAIN RAPPER / SUB VOCAL",
          colorName: "ネオンコーラル",
          colorHex: "#F43F5E",
          image: "./image/profile/zak.png",
          bio: "超高速のトラップラップと重低音フロウを操る実力派ラッパー。独自のグルーヴ感と緻密なライミングにより、ハイセンスなトラックへ鋭利なアクセントを刻み込む。"
        },
        {
          id: "zrhiz-taehee",
          stageName: "TAEHEE",
          name: "イム・テヒ（林 泰希）",
          height: "177cm",
          position: "MAIN DANCER / SUB RAPPER",
          colorName: "クリアスカイ",
          colorHex: "#38BDF8",
          image: "./image/profile/taehee.png",
          bio: "俳優経験ならではの豊かな表情演技と、気品ある低音ラップが光る表現者。高身長を活かしたダイナミックなダンスにより、ステージの視覚的完成度を一段と高める。"
        }
      ]
    },

    nari: {
      id: "nari",
      name: "NARI",
      kana: "ナリ / 백나리",
      colorHex: "#F5EFE6",
      icon: "./image/profile/nari.png",
      logo: "",
      concept: "繊細な叙情性と孤高のカリスマを併せ持つソロアーティスト。圧倒的な歌唱表現により、EST SQUAREの音楽的象徴として独自の領域を築いている。",
      members: [
        {
          id: "nari-solo",
          stageName: "NARI",
          name: "ペク・ナリ（白 奈里）",
          height: "168cm",
          position: "SOLO ARTIST / MAIN VOCAL",
          colorName: "シルクアイボリー",
          colorHex: "#F5EFE6",
          image: "./image/profile/nari.png",
          bio: "繊細なブレスから圧倒的なロングトーンまで自在に操るEST SQUAREの代表ボーカリスト。創設期からのキャリアとグループ活動を経てソロとして覚醒し、韓国音楽シーンに確かな足跡を刻み続けている。"
        }
      ]
    }
  },

  news: [
    {
      id: "news-01",
      date: "2026.11.20",
      category: "ASƧEMBLE",
      title: "ASƧEMBLE、2026年スペシャルプロジェクト・ステージ開催決定のご案内",
      body: "平素よりEST SQUARE所属アーティストへ温かいご声援を賜り、誠にありがとうございます。\n\nこの度、スペシャルユニット「ASƧEMBLE」（NARI、MIYU、SOHUI、UNA、SENA、SAE、CHAERYN）による2026年特別ステージの開催が決定いたしました。\n\nそれぞれ異なるキャリアと個性を持つ7名の表現者が再び集結し、サイバーパンク＆ダーク・ヒロイズムの世界観をさらに深化させたパフォーマンスをお届けいたします。公開スケジュール等の詳細は、後日公式チャンネルにてご案内いたします。"
    },
    {
      id: "news-02",
      date: "2026.10.15",
      category: "Z-RHIZ",
      title: "Z-RHIZ、デビュー10周年記念アニバーサリー・プロジェクト始動",
      body: "2016年のデビュー以来、EST SQUAREの音楽的アイデンティティを牽引してきたZ-RHIZ（JIHO、DOHYUN、IAN、ZAK、TAEHEE）が、本年をもちましてデビュー10周年を迎えました。\n\nリーダー兼プロデューサーのDOHYUNが地下スタジオ「THE BASEMENT」にて手掛けた新曲を中心に、「Neo-Chic & Edge」の集大成となる記念プロジェクトを展開予定です。長年にわたり支えてくださったEN-COREの皆様へ、心より御礼申し上げます。"
    },
    {
      id: "news-03",
      date: "2026.09.04",
      category: "GROVVL",
      title: "GROVVL、New Single配信リリースおよびパフォーマンスビデオ公開のお知らせ",
      body: "5人組ガールズグループGROVVL（SAE、JIWOO、LIZZIE、CHAERYN、IHYUN）の最新シングルが、本日より主要音楽配信プラットフォームにてリリースされました。\n\n重厚なトラックと精緻なコレオグラフィが融合した本楽曲のパフォーマンスビデオも、EST SQUARE公式YouTubeチャンネルにて同時公開されております。ぜひご覧ください。"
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
      body: "4人組ボーイズグループKNOCKTURN（WOOJIN、CHENG、ELIO、KIRA）が、アジアおよびヨーロッパ主要都市にて開催いたしましたショーケースツアーの全日程を無事終了いたしました。\n\n各都市にて多くのKNOCKISの皆様とお会いできたことに深く感謝申し上げるとともに、今後のさらなるグローバル展開にご期待ください。"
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
/*
 * 発表作品データ（このファイルだけを直せば、カード・タイムテーブル・詳細・当日モードに反映されます）
 * - no / time / half : 発表順・時刻・前半後半【※仮：エントリーシートの番号順。確定後に修正】
 * - 文章はエントリーシートから要約したもの。氏名は載せない。
 * - slides : 発表資料PDF（氏名なし版）のパス。未提出の間は null
 */
window.EVENT = {
  date: "2027-01-21",
  // 当日モードの区切り（時:分）
  schedule: [
    { start: "12:45", end: "13:00", label: "受付中", sub: "13:00 開会" },
    { start: "13:00", end: "13:10", label: "開会", sub: "事業概要説明ムービー／学校長挨拶" },
    { start: "13:50", end: "14:00", label: "休憩・換気", sub: "14:00 から後半の発表" },
    { start: "14:40", end: "15:00", label: "講評・閉会", sub: "アンケートにご協力ください" }
  ],
  surveyOpen: "14:40",
  surveyUrl: "" // GoogleフォームのURLを入れる（空のままだと「準備中」表示）
};

window.PROJECTS = [
  {
    no: 1, time: "13:10", half: "前半", id: "project-01",
    title: "日南ロスタイム・クエスト", en: "Local Quest",
    team: "電車まだ来んの会", theme: "town", color: "#1E3A8A",
    icon: "img/icons/01-losstime.webp",
    catch: "電車の待ち時間を冒険に変える！地域を巡ってポイントを貯め、クーポンと交換できるアプリ。",
    problem: "JR日南線は本数が少なく、次の列車まで1〜2時間待つことも。観光客は駅周辺で時間を持て余し、近くのお店やスポットが素通りされています。",
    target: "日南市を訪れる観光客（列車待ちや旅のスキマ時間がある人）",
    features: [
      "待ち時間（5〜240分）に合わせて、ちょうどよい長さのクエストを自動で提案",
      "クエスト達成でポイント獲得、地域の店舗や自販機で使えるクーポンに交換",
      "「発車5分前にはホームへ」の安全リマインドで乗り遅れを防止"
    ],
    tech: ["HTML/CSS/JavaScript", "位置情報（GPS）", "LLM（Gemini API）", "AWS"],
    tags: ["#AWS", "#位置情報", "#LLM", "#観光DX"],
    next: "AWSへの本番デプロイと、地元商店街・自治体と連携した限定クエストの拡充。",
    slides: null
  },
  {
    no: 2, time: "13:20", half: "前半", id: "project-02",
    title: "ときめぐり日南", en: "Smart Tourism",
    team: "ニチナンジャーズ", theme: "town", color: "#D97706",
    icon: "img/icons/02-tokimeguri.webp",
    catch: "「昼の絶景」から「夜の灯り」まで。時間帯で表情を変える日南の旅をつなぐスマートパスポート。",
    problem: "日南には昼の海・夕景・夜の町並みと時間帯ごとの魅力がありますが、情報が分かれていて、旅行者が「今」楽しめる場所を見つけにくい状況です。",
    target: "日南を訪れる旅行者と、観光施設のスタッフ",
    features: [
      "現在時刻で「昼・夕・夜」に画面テーマが自動で切り替わる",
      "スポット検索から3ステップで事前予約、QRチケットを即時発行",
      "施設スタッフが混雑状況を1タップで更新できる受付コンソール"
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "QRコード生成"],
    tags: ["#React", "#予約システム", "#QRチケット", "#観光DX"],
    next: "旅行者や施設スタッフに実際に使ってもらい、予約やQR受付の使いやすさを検証。",
    slides: null
  },
  {
    no: 3, time: "13:30", half: "前半", id: "project-03",
    title: "日南エモ旅", en: "Tourism PR",
    team: "観光客まだ来んの会", theme: "town", color: "#DB2777",
    icon: "img/icons/03-emotabi.webp",
    catch: "日南・串間の映えスポットを巡ってSNSでシェア。お店で使える1,000円分商品券をGET！",
    problem: "観光客が鵜戸神宮などの主要観光地だけを訪れ、周辺の商店街や飲食店まで足を運ばない「素通り」が起きています。",
    target: "日南市を訪れる観光客",
    features: [
      "GPSチェックインで、その場所に行かないとスタンプが取れない仕組み",
      "指定ハッシュタグ付きのSNS投稿でデジタルスタンプを獲得",
      "スタンプ5個で地元加盟店の1,000円分商品券と交換"
    ],
    tech: ["Google AI Studio", "GPS（位置情報）", "SNS連携"],
    tags: ["#GPS", "#SNS連携", "#デジタルスタンプ", "#観光DX"],
    next: "位置判定の精度向上、スタンプの保存、地域店舗で使える特典の実装。",
    slides: null
  },
  {
    no: 4, time: "13:40", half: "前半", id: "project-04",
    title: "駅まち広場", en: "Community App",
    team: "MIIS", theme: "town", color: "#2563EB",
    icon: "img/icons/04-ekimachi.webp",
    catch: "次の列車が来るまで、もう一つの宮崎旅へ。駅のベンチから広がる、新しい街の居場所。",
    problem: "地方路線の駅を使う学生や利用者は、長い待ち時間をただ過ごすしかなく、その時間が地域とのつながりに生かされていません。",
    target: "宮崎県内の駅（特に地方路線）を利用する学生・利用者",
    features: [
      "駅チェックインと発車までのカウントダウン",
      "ご当地クイズ＆デジタルカードガチャで宮崎の絶景・グルメ図鑑を収集",
      "貯めたポイントを駅周辺店舗の割引クーポンと交換"
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "AWS"],
    tags: ["#AWS", "#コミュニティ", "#ゲーミフィケーション", "#地域交通"],
    next: "油津駅以外の沿線駅（日南駅・飫肥駅など）での実証実験と、クーポン・カードの拡充。",
    slides: null
  },
  {
    no: 5, time: "14:00", half: "後半", id: "project-05",
    title: "紙対応", en: "Local AI",
    team: "ザ☆フジもんズ", theme: "school", color: "#0891B2",
    icon: "img/icons/05-kamitaiou.webp",
    catch: "セキュリティと効率化を両立する、ローカルAI基盤の学校書類管理・検索システム。",
    problem: "学校には個人情報を含む紙書類が大量にあり、必要な情報を探す手間が大きい一方、外部クラウドに預けることもできません。",
    target: "学校の教職員",
    features: [
      "外部クラウドを使わない、校内完結のAI-OCRで紙書類をテキスト化",
      "「〜について教えて」と聞くだけで、権限の範囲内から検索・要約",
      "すべてのデータを校内のストレージで暗号化して保存"
    ],
    tech: ["ローカルLLM（Ollama / Gemma）", "AI-OCR", "RAG", "React / TypeScript", "Node.js"],
    tags: ["#ローカルLLM", "#RAG", "#AI-OCR", "#セキュリティ"],
    next: "複数の教職員に検索テストをしてもらい、検索時間・成功率を測って改善。",
    slides: null
  },
  {
    no: 6, time: "14:10", half: "後半", id: "project-06",
    title: "Smart願書", en: "School DX",
    team: "北の小さな李園IT", theme: "school", color: "#059669",
    icon: "img/icons/06-smartgansho.webp",
    catch: "入試書類の読み取りと確認を、もっとスムーズに。",
    problem: "入試書類は記載項目が多く、教員が1件ずつ確認・転記するのに時間がかかり、入力ミスや確認漏れも起こり得ます。",
    target: "入試業務を担当する教員",
    features: [
      "調査書・願書の画像やPDFをAI-OCRで読み取り、氏名・評定・出欠などを項目別に整理",
      "原本と読み取り結果を並べて表示し、信頼度の低い項目を黄色で強調",
      "人が確認・修正したデータだけをExcel/CSVや暗号化ファイルで出力"
    ],
    tech: ["AI-OCR", "Web Crypto API（暗号化）", "Excel / CSV / JSON出力", "ローカル処理"],
    tags: ["#AI-OCR", "#校務DX", "#暗号化", "#ローカル処理"],
    next: "さまざまな書式で読み取り精度を検証し、企業の書類でも使えるよう改良。",
    slides: null
  },
  {
    no: 7, time: "14:20", half: "後半", id: "project-07",
    title: "にちなん・まもりネット", en: "Safety & Care",
    team: "日南ガーディアンズ", theme: "life", color: "#DC2626",
    icon: "img/icons/07-mamori.webp",
    catch: "毎朝LINEで「げんき」を1タップ。押されない日は家族へ通知。救急・地震の“もしも”にも備える見守り。",
    problem: "日南市では人口が減る一方で救急出動が増えており、一人暮らしの高齢者の異変に家族がすぐ気づけない状況があります。",
    target: "一人暮らしの高齢者とその家族",
    features: [
      "毎朝の「げんきボタン」。押されないときだけ家族に通知",
      "気象庁の情報と連動し、震度5弱以上で自動の安否確認",
      "持病・連絡先などを端末内で入力して印刷できる「もしもカード」"
    ],
    tech: ["Python（FastAPI）", "LINE Messaging API", "気象庁 防災情報XML", "AWS（EC2・S3）"],
    tags: ["#AWS", "#LINE連携", "#防災", "#見守り"],
    next: "民生委員など地域の協力者との連携、熱中症警戒アラートとの連動。",
    slides: null
  },
  {
    no: 8, time: "14:30", half: "後半", id: "project-08",
    title: "スキマ日南ファーム＆シー", en: "Agri & Marine",
    team: "Marine Harvest", theme: "life", color: "#EA580C",
    icon: "img/icons/08-sukima.webp",
    catch: "写真と声だけで求人ができる。日南の農家・漁師と高校生を“3時間のスキマ”で安全につなぐAIアプリ。",
    problem: "日南市では農業・漁業の担い手が5年で2割以上減少。収穫や水揚げの数時間だけ人手が欲しくても、求人を出す手段がありません。",
    target: "高齢の農家・漁業者と、地元の高校生",
    features: [
      "写真と声（日南弁OK）からAIが求人の下書きを作成",
      "時給・時間帯・作業条件はプログラムで確実にチェック（陸上作業のみ等）",
      "教員の承認と保護者の同意を経て、高校生にLINEで案内"
    ],
    tech: ["Gemini API", "Python（FastAPI）", "PostgreSQL", "AWS（EC2・S3）", "LINE Messaging API"],
    tags: ["#AWS", "#生成AI", "#音声入力", "#LINE連携"],
    next: "市・JA・漁協と協力した冬の収穫期の実証実験。",
    slides: null
  }
];

window.THEMES = {
  town: { label: "まちを巡る", sub: "交通・観光", emoji: "🚃" },
  school: { label: "学校を変える", sub: "校務DX", emoji: "🏫" },
  life: { label: "くらしを支える", sub: "福祉・防災・一次産業", emoji: "🤝" }
};

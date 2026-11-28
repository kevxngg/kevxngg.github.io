export default {
  lang: "ja", locale: "ja_JP", dir: "ltr", native: "日本語",
  meta: {
    title: "Kevin Hernández · ソフトウェア開発者・AI 自動化",
    description: "Kevin Hernández（kevxngg）、ボゴタ在住のソフトウェア開発者。AI で業務プロセスを自動化し、Web アプリ、API 連携、デスクトップ・Android アプリを開発しています。IT サポートとサイバーセキュリティも担当。",
  },
  ui: { skip: "本文へスキップ", language: "言語", menu: "セクション", backTop: "トップへ戻る", palette: "検索、または移動…", noResults: "見つかりません", close: "閉じる", copyLink: "このページのリンクをコピー", copied: "リンクをコピーしました", goTo: "移動", languages: "言語", links: "リンク", actions: "クイック操作", localTime: "ボゴタの現地時間", details: "詳しく見る" },
  bento: {available: "新しいプロジェクト受付中", now: "現在", stack: "普段使う技術", statProjects: "オープンソースプロジェクト", statLangs: "対応言語（このサイト）", featured: "注目のプロジェクト"},
  nav: { work: "できること", experience: "経歴", projects: "プロジェクト", stack: "技術", contact: "連絡先" },
  hero: {
    role: "ソフトウェア開発者 · AI 自動化",
    lead: "手作業の繰り返しを、ひとりでに動くツールに変えます。AI エージェント、API 連携、オーダーメイドの Web アプリ。さらに、IT サポートでチームの業務を支えています。",
    status: "現在 Motorflash Solutions に在籍",
    location: "コロンビア・ボゴタ",
    primary: "プロジェクトを見る",
    secondary: "連絡する",
    flowTitle: "よくある自動化の流れ",
    flow: [
      ["トリガー", "チケット、フォーム、またはスケジュール"],
      ["AI エージェント", "読み取り、分類し、判断する"],
      ["連携", "REST API で各システムとやり取り"],
      ["完了", "記録・文書化・通知まで"],
    ],
  },
  work: {
    kicker: "01", title: "できること",
    intro: "課題の理解から、デプロイ、テスト、ドキュメント作成まで一貫して担当します。",
    items: [
      ["AI による自動化", "繰り返し作業をチームから引き受けるエージェントとワークフロー。生成 AI を毎日使い、より速く、より良く開発しています。"],
      ["Web 開発と連携", "PHP と JavaScript、MySQL による社内ツールと、REST API を使ったプラットフォーム間の連携。"],
      ["デスクトップ・Android アプリ", ".NET のデスクトップアプリと Kotlin の Android アプリ。ビルドとリリースは自動化（CI/CD）。"],
      ["IT サポートとセキュリティ", "ハードウェア・ソフトウェア・ネットワークのトラブル対応、チケット管理、セキュリティ強化。"],
    ],
  },
  experience: {
    kicker: "02", title: "経歴",
    items: [
      {
        role: "PHP 開発・IT テクニカルサポート", org: "Motorflash Solutions", period: "2026年7月 — 現在", place: "コロンビア・ボゴタ",
        points: [
          "業務・管理プロセスを自動化し、手作業を減らす社内ツールを開発。",
          "開発・サポート・ドキュメント作成のワークフローに AI と AI エージェントを導入。",
          "REST API でエンドポイントセキュリティ基盤を IT 管理・資産管理システムと連携。",
          "GitHub Actions の CI/CD パイプラインでビルドとデプロイを自動化。",
          "ユーザーサポート：ハードウェア・ソフトウェア・ネットワークの診断と、チケットによるインシデント管理。",
        ],
      },
      {
        role: "ソフトウェア分析・開発 技術者課程", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — 現在", place: "コロンビア",
        points: [
          "ソフトウェアの分析・設計・開発を学習：PHP、JavaScript、MySQL、Web アプリ。",
          "データベース、開発手法、バージョン管理の実践。",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "主なプロジェクト",
    intro: "自分で設計・開発・保守しているオープンソースのプロダクトです。",
    code: "ソースコード", site: "Web サイト", download: "ダウンロード", all: "GitHub ですべてのプロジェクトを見る",
    latest: "最新ビルド {b}",
    items: {
      monitor: ["Monitor", "root 化 Android 向けタスクマネージャー", "プロセス、CPU、GPU、RAM、ネットワーク、バッテリー、温度をリアルタイム表示。FPS のフローティング表示、ゲームモード、自動更新に対応。11 言語で利用できます。"],
      dolby: ["Dolby Atmos", "root 化 Android のシステムオーディオ", "内蔵の Dolby Atmos エンジンを解放：ライブイコライザー、低音、サラウンド、AutoEQ プロファイル。"],
      domaininfo: ["DomainInfo", "ドメインのセキュリティ監査", "ターミナルからドメインと IP を調査・診断：DNS、WHOIS、証明書、メールセキュリティ。Linux、macOS、Windows、Termux で動作。"],
      spatial: ["Spatial Audio Pro", "Windows 向けオーディオ", "Equalizer APO をベースにしたパラメトリックイコライザー、実測スペクトル、バイノーラル空間オーディオ。ネイティブ WPF アプリ。"],
      netscope: ["Netscope", "ネットワーク診断", "ターミナルからリアルタイムにネットワークを診断・可視化：遅延、帯域幅、ボトルネック。"],
    },
  },
  stack: {
    kicker: "04", title: "技術",
    groups: [
      ["AI と自動化", ["生成 AI", "AI エージェント", "プロンプトエンジニアリング", "業務プロセス自動化"]],
      ["開発", ["PHP", "JavaScript", "MySQL / SQL", "HTML / CSS", "C# / .NET", "Kotlin", "REST API"]],
      ["DevOps とツール", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["システムとサポート", ["テクニカルサポート", "Windows", "ネットワーク", "IT サービス管理", "サイバーセキュリティ"]],
    ],
  },
  contact: {
    kicker: "05", title: "自動で回せそうな業務はありませんか？",
    lead: "ぜひ教えてください。たいてい 1 日以内に返信します。",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "HTML・CSS・JavaScript で手づくり。" },
};

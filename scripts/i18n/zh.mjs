export default {
  lang: "zh", locale: "zh_CN", dir: "ltr", native: "中文",
  meta: {
    title: "Kevin Hernández · 软件开发者 · AI 自动化",
    description: "Kevin Hernández（kevxngg），波哥大的软件开发者。我用 AI 自动化业务流程，开发 Web 应用、API 集成、桌面和 Android 应用，并提供 IT 支持与网络安全服务。",
  },
  ui: { skip: "跳到正文", language: "语言", menu: "栏目", backTop: "返回顶部", palette: "搜索或跳转到…", noResults: "没有结果", close: "关闭", copyLink: "复制本页链接", copied: "链接已复制", goTo: "前往", languages: "语言", links: "链接", actions: "快捷操作", localTime: "波哥大当地时间", details: "查看详情" },
  bento: {available: "可承接新项目", now: "现在", stack: "日常技术栈", statProjects: "个开源项目", statLangs: "种网站语言", featured: "重点项目"},
  nav: { work: "我的工作", experience: "经历", projects: "项目", stack: "技术栈", contact: "联系" },
  hero: {
    role: "软件开发者 · AI 自动化",
    lead: "我把重复的手工工作变成能自动运行的工具：AI 智能体、API 集成和定制 Web 应用。同时，我也通过一线技术支持保障团队顺畅运转。",
    status: "目前就职于 Motorflash Solutions",
    location: "哥伦比亚 波哥大",
    primary: "查看项目",
    secondary: "联系我",
    flowTitle: "一个典型的自动化流程",
    flow: [
      ["触发", "一张工单、一份表单或一个定时任务"],
      ["AI 智能体", "读取、分类并做出决策"],
      ["集成", "通过 REST API 与你的系统对接"],
      ["完成", "记录、归档并发送通知"],
    ],
  },
  work: {
    kicker: "01", title: "我的工作",
    intro: "端到端负责：从理解问题，到部署、测试和编写文档。",
    items: [
      ["AI 自动化", "用智能体和工作流替团队承担重复任务。我每天使用生成式 AI，开发得更快、更好。"],
      ["Web 开发与集成", "基于 PHP、JavaScript 和 MySQL 的内部工具，以及通过 REST API 实现的平台间集成。"],
      ["桌面与 Android 应用", ".NET 桌面应用和 Kotlin Android 应用，构建与发布全部自动化（CI/CD）。"],
      ["IT 支持与安全", "硬件、软件和网络故障排查，工单管理与安全加固。"],
    ],
  },
  experience: {
    kicker: "02", title: "经历",
    items: [
      {
        role: "PHP 开发与 IT 技术支持", org: "Motorflash Solutions", period: "2026年7月 — 至今", place: "哥伦比亚 波哥大",
        points: [
          "开发定制内部工具，自动化运营与行政流程，减少手工工作。",
          "将 AI 与 AI 智能体引入开发、支持和文档流程。",
          "通过 REST API 将终端安全平台与 IT 管理及资产系统集成。",
          "使用 GitHub Actions 的 CI/CD 流水线实现构建与部署自动化。",
          "为用户提供支持：硬件、软件和网络故障排查，以及基于工单的事件管理。",
        ],
      },
      {
        role: "软件分析与开发技术专业", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — 至今", place: "哥伦比亚",
        points: [
          "学习软件分析、设计与开发：PHP、JavaScript、MySQL 和 Web 应用。",
          "实践数据库、开发方法论和版本控制。",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "精选项目",
    intro: "由我独立设计、开发和维护的开源产品。",
    code: "源代码", site: "网站", download: "下载", all: "在 GitHub 查看全部项目",
    latest: "最新版本 {b}",
    items: {
      monitor: ["Monitor", "面向已 root Android 的任务管理器", "实时显示进程、CPU、GPU、内存、网络、电池和温度，提供悬浮 FPS 显示、游戏模式和自动更新。支持 11 种语言。"],
      dolby: ["Dolby Atmos", "已 root Android 的系统音效", "解锁系统内置的杜比全景声引擎：实时均衡器、低音、环绕声和 AutoEQ 配置。"],
      domaininfo: ["DomainInfo", "域名安全审计", "在终端中侦察和诊断域名与 IP：DNS、WHOIS、证书和邮件安全。支持 Linux、macOS、Windows 和 Termux。"],
      spatial: ["Spatial Audio Pro", "Windows 音频", "基于 Equalizer APO 的参数均衡器、实测频谱和双耳空间音效，原生 WPF 应用。"],
      netscope: ["Netscope", "网络诊断", "在终端中实时诊断和可视化网络：延迟、带宽和瓶颈。"],
    },
  },
  stack: {
    kicker: "04", title: "技术栈",
    groups: [
      ["AI 与自动化", ["生成式 AI", "AI 智能体", "提示工程", "流程自动化"]],
      ["开发", ["PHP", "JavaScript", "MySQL / SQL", "HTML 与 CSS", "C# / .NET", "Kotlin", "REST API"]],
      ["DevOps 与工具", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["系统与支持", ["技术支持", "Windows", "网络", "IT 服务管理", "网络安全"]],
    ],
  },
  contact: {
    kicker: "05", title: "有一个可以自动运行的流程吗？",
    lead: "和我聊聊。我通常一天内回复。",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "用 HTML、CSS 和 JavaScript 手工打造。" },
};

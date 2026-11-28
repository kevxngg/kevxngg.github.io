export default {
  lang: "ko", locale: "ko_KR", dir: "ltr", native: "한국어",
  meta: {
    title: "Kevin Hernández · 소프트웨어 개발자 · AI 자동화",
    description: "Kevin Hernández(kevxngg), 보고타의 소프트웨어 개발자. AI로 업무 프로세스를 자동화하고 웹 앱, API 연동, 데스크톱 및 Android 앱을 만듭니다. IT 지원과 사이버 보안도 담당합니다.",
  },
  ui: { skip: "본문으로 건너뛰기", language: "언어", menu: "섹션", backTop: "맨 위로", palette: "검색하거나 이동…", noResults: "결과 없음", close: "닫기", copyLink: "이 페이지 링크 복사", copied: "링크를 복사했습니다", goTo: "이동", languages: "언어", links: "링크", actions: "빠른 작업", localTime: "보고타 현지 시간", details: "자세히 보기" },
  bento: {available: "새 프로젝트 문의 가능", now: "지금", stack: "매일 쓰는 기술", statProjects: "개의 오픈소스 프로젝트", statLangs: "개 언어 지원(이 사이트)", featured: "대표 프로젝트"},
  nav: { work: "하는 일", experience: "경력", projects: "프로젝트", stack: "기술", contact: "연락처" },
  hero: {
    role: "소프트웨어 개발자 · AI 자동화",
    lead: "반복되는 수작업을 스스로 돌아가는 도구로 바꿉니다. AI 에이전트, API 연동, 맞춤형 웹 앱. 그리고 현장 IT 지원으로 팀이 막힘없이 일하도록 돕습니다.",
    status: "현재 Motorflash Solutions 재직 중",
    location: "콜롬비아 보고타",
    primary: "프로젝트 보기",
    secondary: "연락하기",
    flowTitle: "전형적인 자동화 흐름",
    flow: [
      ["트리거", "티켓, 양식 또는 예약된 일정"],
      ["AI 에이전트", "읽고, 분류하고, 판단합니다"],
      ["연동", "REST API로 시스템과 통신합니다"],
      ["완료", "기록, 문서화, 알림까지"],
    ],
  },
  work: {
    kicker: "01", title: "하는 일",
    intro: "문제 이해부터 배포, 테스트, 문서화까지 처음부터 끝까지 맡습니다.",
    items: [
      ["AI 자동화", "팀의 반복 업무를 대신하는 에이전트와 워크플로. 매일 생성형 AI를 활용해 더 빠르고 더 좋게 개발합니다."],
      ["웹 개발 및 연동", "PHP, JavaScript, MySQL 기반의 사내 도구와 REST API를 통한 플랫폼 간 연동."],
      ["데스크톱 및 Android 앱", ".NET 데스크톱 앱과 Kotlin Android 앱, 빌드와 배포는 자동화(CI/CD)."],
      ["IT 지원 및 보안", "하드웨어, 소프트웨어, 네트워크 문제 해결, 티켓 관리, 보안 강화."],
    ],
  },
  experience: {
    kicker: "02", title: "경력",
    items: [
      {
        role: "PHP 개발자 및 IT 기술 지원", org: "Motorflash Solutions", period: "2026년 7월 — 현재", place: "콜롬비아 보고타",
        points: [
          "운영 및 관리 업무를 자동화하고 수작업을 줄이는 맞춤형 사내 도구를 개발합니다.",
          "개발, 지원, 문서화 워크플로에 AI와 AI 에이전트를 도입했습니다.",
          "REST API로 엔드포인트 보안 플랫폼을 IT 관리 및 자산 관리 시스템과 연동했습니다.",
          "GitHub Actions의 CI/CD 파이프라인으로 빌드와 배포를 자동화했습니다.",
          "사용자 지원: 하드웨어, 소프트웨어, 네트워크 진단과 티켓 기반 장애 관리.",
        ],
      },
      {
        role: "소프트웨어 분석 및 개발 기술자 과정", org: "SENA · Servicio Nacional de Aprendizaje", period: "2024 — 현재", place: "콜롬비아",
        points: [
          "소프트웨어 분석, 설계, 개발 교육: PHP, JavaScript, MySQL, 웹 애플리케이션.",
          "데이터베이스, 개발 방법론, 버전 관리 실습.",
        ],
      },
    ],
  },
  projects: {
    kicker: "03", title: "주요 프로젝트",
    intro: "직접 설계하고 개발하며 유지보수하는 오픈소스 제품입니다.",
    code: "소스 코드", site: "웹사이트", download: "다운로드", all: "GitHub에서 모든 프로젝트 보기",
    latest: "최신 빌드 {b}",
    items: {
      monitor: ["Monitor", "루팅된 Android용 작업 관리자", "프로세스, CPU, GPU, RAM, 네트워크, 배터리, 온도를 실시간으로 보여 주고, 플로팅 FPS 표시, 게임 모드, 자동 업데이트를 지원합니다. 11개 언어로 제공됩니다."],
      dolby: ["Dolby Atmos", "루팅된 Android의 시스템 오디오", "내장된 Dolby Atmos 엔진을 활성화합니다: 실시간 이퀄라이저, 저음, 서라운드, AutoEQ 프로필."],
      domaininfo: ["DomainInfo", "도메인 보안 감사", "터미널에서 도메인과 IP를 정찰하고 진단합니다: DNS, WHOIS, 인증서, 이메일 보안. Linux, macOS, Windows, Termux에서 동작합니다."],
      spatial: ["Spatial Audio Pro", "Windows용 오디오", "Equalizer APO 기반의 파라메트릭 이퀄라이저, 측정 스펙트럼, 바이노럴 공간 음향을 담은 네이티브 WPF 앱."],
      netscope: ["Netscope", "네트워크 진단", "터미널에서 네트워크를 실시간으로 진단하고 시각화합니다: 지연 시간, 대역폭, 병목."],
    },
  },
  stack: {
    kicker: "04", title: "기술",
    groups: [
      ["AI 및 자동화", ["생성형 AI", "AI 에이전트", "프롬프트 엔지니어링", "프로세스 자동화"]],
      ["개발", ["PHP", "JavaScript", "MySQL / SQL", "HTML 및 CSS", "C# / .NET", "Kotlin", "REST API"]],
      ["DevOps 및 도구", ["Git", "GitHub Actions", "CI/CD", "PowerShell", "Bash", "Linux"]],
      ["시스템 및 지원", ["기술 지원", "Windows", "네트워크", "IT 서비스 관리", "사이버 보안"]],
    ],
  },
  contact: {
    kicker: "05", title: "스스로 돌아갈 수 있는 업무가 있나요?",
    lead: "알려 주세요. 보통 하루 안에 답장합니다.",
    linkedin: "LinkedIn", github: "GitHub", telegram: "Telegram",
  },
  footer: { built: "HTML, CSS, JavaScript로 직접 만들었습니다." },
};

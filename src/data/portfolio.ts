export type LinkItem = {
  label: string;
  href: string;
  scrollOffset?: number;
};

export type CreditItem = {
  name: string;
  role: string;
  badge?: string;
};

export type HighlightCard = {
  title: string;
  category: string;
  typeLabel: string;
  description: string;
  image: string;
  previewImage?: string;
  cardVideo?: { src: string; poster: string };
  detailImages?: string[];
  caseStudyPdf?: {
    href: string;
    downloadName: string;
  };
  href: string;
  detail: {
    role: string;
    stack: string[];
    period?: string;
    overview: string;
    problem: string;
    solution: string;
    highlights: string[];
    awards?: string[];
    links?: LinkItem[];
  };
};

export type CaseStudyMetric = {
  label: string;
  value: string;
  note: string;
  detail?: string;
  tone?: "primary" | "best-case" | "verified";
};

export type CaseStudySection = {
  title: string;
  body: string;
  points?: string[];
  table?: {
    columns: [string, string];
    rows: [string, string][];
  };
};

export type CaseStudyFlowStep = {
  label: string;
  detail: string;
};

export type ProjectCaseStudyFinale = {
  flow: {
    eyebrow: string;
    title: string;
    steps: CaseStudyFlowStep[];
  };
  decisions: {
    eyebrow: string;
    title: string;
    points: string[];
  };
};

export type CaseStudyUxFlowItem = {
  tag: string;
  title: string;
  body: string;
  points?: string[];
};

export type ArchDiagramNode = {
  label: string;
  note?: string;
};

export type ArchitectureSystemDiagram = {
  extension: {
    title: string;
    subtitle: string;
    entry: ArchDiagramNode;
    hub: ArchDiagramNode;
    services: ArchDiagramNode[];
    editorApi: ArchDiagramNode;
  };
  webview: {
    title: string;
    subtitle: string;
    panels: ArchDiagramNode[];
  };
  protocol: {
    label: string;
    forward: string;
    backward: string;
  };
};

export type SystemFlowDiagram = {
  user: ArchDiagramNode;
  client: {
    title: string;
    panels: ArchDiagramNode[];
  };
  spine: ArchDiagramNode[];
  aiBranch: {
    context: string;
    nodes: ArchDiagramNode[];
  };
};

export type ProcessFlow = {
  title: string;
  caption: string;
  steps: string[];
};

export type ProcessTable = {
  title: string;
  columns: [string, string];
  rows: [string, string][];
};

export type ClientBackendDiagram = {
  client: {
    title: string;
    groups: { label: string; chips: string[] }[];
    note?: string;
  };
  backend: {
    title: string;
    chips: string[];
  };
  storage: {
    title: string;
    note: string;
    chips?: string[];
  };
  protocol: {
    forward: string;
    backward: string;
  };
};

export type PipelineArchitectureDiagram = {
  input: { title: string; note: string; meta?: string };
  model: { title: string; subtitle: string; chips: string[] };
  backend: { title: string; subtitle: string; note?: string };
  frontend: { title: string; chips: string[] };
  protocol: { forward: string; backward: string };
};

export type GridArchitectureNode = {
  title: string;
  subtitle: string;
  note?: string;
};

export type GridArchitectureDiagram = {
  topRow: GridArchitectureNode[];
  bottomRow: GridArchitectureNode[];
};

export type CaseStudyRenewal = {
  problemDescription: string;
  role: string;
  keyResults: { value: string; label: string }[];
  resultsNote: string;
  solutionPoints?: { title: string; body: string }[];
  nav?: { problem?: string; engineering?: boolean; features?: string };
  compactTitle?: boolean;
  resources?: LinkItem[];
};

export type ProjectCaseStudy = {
  renewal?: CaseStudyRenewal;
  metrics: CaseStudyMetric[];
  outcome: string[];
  approach: CaseStudySection[];
  learnings: string[];
  nextSteps: string[];
  finale: ProjectCaseStudyFinale;
  architecture?: {
    eyebrow: string;
    title: string;
    diagram?: ArchitectureSystemDiagram;
    flowDiagram?: SystemFlowDiagram;
    clientBackendDiagram?: ClientBackendDiagram;
    pipelineDiagram?: PipelineArchitectureDiagram;
    gridDiagram?: GridArchitectureDiagram;
    items: CaseStudySection[];
  };
  performance?: {
    eyebrow: string;
    title: string;
    stats: CaseStudyMetric[];
    flowInput?: { label: string; note: string };
    flowOutput?: { label: string; note: string };
    layers?: { badge: string; title: string; detail: string; tags?: string[] }[];
    notes: string[];
  };
  process?: {
    eyebrow: string;
    title: string;
    flows: ProcessFlow[];
    tables?: ProcessTable[];
  };
  uxFlow?: {
    eyebrow: string;
    title: string;
    items: CaseStudyUxFlowItem[];
  };
};

export type ProfileTableRow = {
  name: string;
  role: string;
  source: string;
  focus: string;
  stack: string;
  level: string;
  note: string;
};

export type ProfileTableTab = {
  label: string;
  rows: ProfileTableRow[];
};

export type RecordEntry = {
  period: string;
  title: string;
  meta?: string;
  description: string;
  keywords: string[];
};

export type AwardRecord = {
  title: string;
  event: string;
  category: string;
  date: string;
  project?: string;
};

export type CertificationRecord = {
  name: string;
  type: string;
  date: string;
  scope: string[];
};

export type PublicationRecord = {
  title: string;
  venue: string;
  type: string;
  year: string;
  keywords: string[];
  href?: string;
};

export const siteMeta = {
  brand: "PPsssJ",
  title: "박성진 · Software Engineer",
  description:
    "사용자 경험부터 API·데이터와 실행 환경까지 연결하며, 실제 문제를 해결하는 웹 애플리케이션과 개발자 도구를 만듭니다.",
  visitHref: "https://github.com/ppsssj",
  visitLabel: "GitHub",
  secondaryCtaHref: "mailto:ppssjj020222@gmail.com",
  secondaryCtaLabel: "Mail",
};

export const marqueeItems = [
  "PPsssJ Portfolio Welcome",
  "Developer Portfolio",
  "Software Engineering",
  "Web Applications",
  "Selected Projects",
  "Developer Tools",
];

export const navigationItems: LinkItem[] = [
  { label: "About", href: "#creator" },
  { label: "Projects", href: "#highlights" },
  { label: "Marketplace", href: "#market" },
  { label: "Stack", href: "#score", scrollOffset: 96 },
  { label: "Records", href: "#records" },
  { label: "Belief", href: "#typography" },
];

export const projectNavigationItems: LinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Overview", href: "#overview", scrollOffset: 96 },
  { label: "Result", href: "#result", scrollOffset: 96 },
  { label: "Approach", href: "#approach", scrollOffset: 96 },
  { label: "Screens", href: "#screens", scrollOffset: 96 },
  { label: "Works", href: "#structure", scrollOffset: 96 },
];

export const socialItems: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/ppsssj" },
  { label: "Gmail", href: "mailto:ppssjj020222@gmail.com" },
  { label: "Naver Mail", href: "mailto:ppssjj020222@naver.com" },
];

export const creatorCredits: CreditItem[] = [
  { name: "Software Engineering", role: "Architecture & Reliability", badge: "SE" },
  { name: "Applications", role: "Web, Desktop & Extensions", badge: "AP" },
  { name: "Product", role: "Visualization & Usable Flow", badge: "PX" },
];

export const heroGallery = ["/assets/Hero/img.webp"];

export const peepholeProjectCard: HighlightCard = {
  title: "Peephole",
  category: "DEVELOPER TOOL / Browser Extension",
  typeLabel: "Developer Tool / Chrome",
  description:
    "GitHub 저장소를 내려받기 전에 구조와 실행 조건을 확인하는 Chrome 확장입니다. 원격 미리보기는 잠정 중단했습니다.",
  image: "/assets/Peephole/peephole-demo.gif",
  cardVideo: { src: "/assets/Peephole/peephole-card.mp4", poster: "/assets/Peephole/peephole-card-poster.jpg" },
  previewImage: "/assets/Peephole/peephole_demo_img.webp",
  detailImages: [
    "/assets/Peephole/peephole-demo.gif",
    "/assets/Peephole/peephole_demo_img.webp",
  ],
  caseStudyPdf: {
    href: "/data/docs/Peephole/peephole-case-study.pdf",
    downloadName: "peephole-case-study.pdf",
  },
  href: "#highlights",
  detail: {
    role: "Chrome 확장 UI · 저장소 분석기 · Preview API · PostgreSQL 작업 큐 · gVisor 샌드박스 · AWS 운영",
    stack: [
      "TypeScript",
      "React",
      "WXT",
      "Chrome Extension MV3",
      "Node.js",
      "PostgreSQL",
      "gVisor",
      "Caddy",
      "systemd",
      "AWS EC2",
    ],
    period: "2026.08 - 현재 (원격 미리보기 잠정 중단)",
    overview:
      "Peephole은 공개 GitHub 저장소를 clone하지 않고 분석하는 Chrome 확장입니다. 정적 프런트엔드 프리뷰와, Vite + React와 Express 조합에 한정한 풀스택 프리뷰도 구현해 운영했습니다. 서버 비용을 고려해 원격 미리보기는 잠정 중단했고, 지금은 저장소 분석 기능을 제공합니다.",
    problem:
      "연구실 홈페이지를 팀으로 만들 때, 팀원의 작업 화면을 보려면 매번 브랜치를 내려받아 실행해야 했습니다. 다른 GitHub 저장소도 clone하고 의존성을 설치한 뒤 실행 방법을 찾아야 합니다. 이 과정에서 신뢰할 수 없는 dependency script가 로컬에서 실행될 수 있고, backend나 secret이 필요한 프로젝트는 시간을 들인 뒤에야 실행할 수 없다는 사실을 알게 됩니다.",
    solution:
      "먼저 제한된 파일만 읽어 framework와 build plan, 지원 여부를 근거와 함께 판정합니다. 원격 미리보기를 운영할 때는 지원되는 대상만 정확한 commit으로 고정해 non-root gVisor 샌드박스에서 빌드하고, 결과를 격리된 HTTPS origin에서 Chrome Side Panel에 표시했습니다. 풀스택은 지원 조합에 한해 백엔드를 별도 샌드박스에서 실행했습니다.",
    highlights: [
      "GitHub 저장소 화면에서 바로 열리는 Chrome Side Panel (현재 저장소 분석 제공)",
      "framework·package manager·build command·blocker를 판정하는 evidence 기반 분석기",
      "정확한 commit SHA를 빌드하는 비동기 PostgreSQL job queue",
      "non-root gVisor와 자원·디스크·네트워크 제한을 적용한 untrusted build 격리",
      "제한된 Vite + React / Express 풀스택 프리뷰와 프리뷰별 임시 PostgreSQL",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/The-peephole/peephole" },
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/peephole/fieofkhijgngfoflgpkbghbkaidhdgel?hl=ko&utm_source=ext_sidebar",
      },
      { label: "GitHub Release v0.3.0", href: "https://github.com/The-peephole/peephole/releases/tag/v0.3.0" },
    ],
  },
};

export const infiniteDeskProjectCard: HighlightCard = {
  title: "InfiniteDesk",
  category: "DESKTOP APPLICATION / Window Management",
  typeLabel: "Desktop / Windows",
  description:
    "실제 Windows 작업 공간을 하나의 가상 캔버스에서 관리하는 데스크톱 애플리케이션입니다.",
  image: "/assets/InfiniteDesk/infinitedesk_demo.gif",
  cardVideo: { src: "/assets/InfiniteDesk/infinitedesk-card.mp4", poster: "/assets/InfiniteDesk/infinitedesk-card-poster.jpg" },
  detailImages: [
    "/assets/InfiniteDesk/workspace-screenshot1.webp",
    "/assets/InfiniteDesk/workspace-screenshot2.webp",
    "/assets/InfiniteDesk/workspace-screenshot-dark.webp",
  ],
  caseStudyPdf: {
    href: "/data/docs/Infinitedesk/infinitedesk-case-study.pdf",
    downloadName: "infinitedesk-case-study.pdf",
  },
  href: "#highlights",
  detail: {
    role: "Electron 앱 구조 · React/TypeScript 캔버스 UI · Win32/DWM 네이티브 호스트 연동 · 설치 파일 배포",
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "Vite",
      "Win32 API",
      "DWM Thumbnail",
      "PowerShell Host",
      "Vitest",
      "electron-builder",
    ],
    period: "2026.06 - 2026.08",
    overview:
      "InfiniteDesk는 실행 중인 Windows 앱 창을 하나의 캔버스에서 확인하고 배치한 뒤, 그 배치를 실제 데스크톱 창에 다시 적용하는 데스크톱 레이아웃 컨트롤러입니다.",
    problem:
      "여러 앱을 동시에 열어 두고 작업하면 창의 위치와 크기를 매번 다시 맞춰야 합니다. 현재 열린 창을 한눈에 보고 원하는 배치를 저장해 다시 불러오려면 다른 프로그램의 창을 읽고, 보여 주고, 움직일 수 있어야 하는데 웹 앱은 이를 할 수 없습니다.",
    solution:
      "열린 창을 스캔해 DWM 미리보기로 캔버스에 올리고, 캔버스에서 만든 배치를 Workspace로 저장하거나 실제 창의 위치와 크기에 적용합니다. 그래서 웹이 아닌 Windows 데스크톱 앱으로 만들어 창 조회, 이동, 실시간 미리보기, 입력 전달을 OS API로 직접 처리합니다.",
    highlights: [
      "실행 중인 창(최소화 포함)을 스캔해 DWM 실시간 미리보기로 표시",
      "캔버스에서 배치한 레이아웃을 Workspace로 저장하고 실제 창에 적용",
      "미리보기 영역의 클릭·드래그·스크롤을 원본 창에 전달하는 Mirror Control",
      "Windows 설치 파일을 GitHub Release로 배포(v0.1.0 ~ v0.3.0)",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ppsssj/InfiniteDesk" },
      { label: "Release v0.3.0", href: "https://github.com/ppsssj/InfiniteDesk/releases/tag/v0.3.0" },
    ],
  },
};

const highlightCardsSource: HighlightCard[] = [
  peepholeProjectCard,
  infiniteDeskProjectCard,
  {
    title: "Git Reflow",
    category: "WEB APPLICATION / Browser Extension",
    typeLabel: "Web App / Chrome",
    description:
      "GitHub의 Home, 저장소 README, 프로필 화면을 원하는 색과 구조로 꾸미는 템플릿을 웹에서 만들고, Chrome 확장으로 실제 GitHub 화면에 적용하는 도구입니다.",
    image: "/assets/git-reflow/github_home.jpg",
    detailImages: [
      "/assets/git-reflow/github_home.jpg",
      "/assets/git-reflow/gitreflow_templates_edit.webp",
      "/assets/git-reflow/gitreflow_network_list.webp",
    ],
    caseStudyPdf: {
      href: "/data/docs/git-reflow/git-reflow-case-study.pdf",
      downloadName: "git-reflow-case-study.pdf",
    },
    href: "#contact",
    detail: {
      role: "템플릿 에디터 · 공유 템플릿 스키마 · Node.js API · Chrome 확장 적용 로직 (개인 프로젝트)",
      stack: ["React 18", "TypeScript", "Vite", "Node.js", "SQLite", "Chrome Extension MV3", "Google Identity Services"],
      period: "2026.04 - 2026.06",
      overview:
        "Git Reflow는 GitHub의 Home, 저장소 README, 프로필 화면을 템플릿으로 꾸미고, 저장한 템플릿을 Chrome 확장이 실제 GitHub 화면에 적용하는 UI 커스터마이징 도구입니다.",
      problem:
        "GitHub의 화면은 모든 사용자에게 같은 구조로 보이지만, 개발자마다 먼저 보고 싶은 정보와 선호하는 색은 다릅니다. 화면을 내 취향대로 바꾸려면 화면을 안전하게 편집하는 도구와 그 결과를 실제 GitHub에 적용하는 방법이 함께 필요했습니다.",
      solution:
        "웹 앱에서 화면별로 블록을 숨기거나 옮기고 색과 간격을 조정해 템플릿을 만듭니다. 저장한 템플릿은 Chrome 확장이 불러와 GitHub 화면의 DOM에 적용하며, 공개한 템플릿은 다른 사용자가 둘러보고 가져올 수 있습니다.",
      highlights: [
        "Home, 저장소 README, 프로필 세 화면을 지원하는 템플릿 에디터",
        "저장한 템플릿을 실제 GitHub 화면에 적용하는 Chrome 확장(Manifest V3)",
        "템플릿을 공개하고 좋아요·가져오기를 할 수 있는 Template Network",
      ],
      links: [{ label: "GitHub", href: "https://github.com/ppsssj/git-reflow" }],
    },
  },
  {
    title: "Cogic",
    category: "DEVELOPER TOOL / Code Visualization",
    typeLabel: "Developer Tool / VS Code",
    description:
      "복잡한 코드 구조와 관계를 시각적으로 탐색하는 개발자 도구입니다.",
    image: "/assets/Cogic/cogic-card-poster.jpg",
    cardVideo: { src: "/assets/Cogic/cogic-card.mp4", poster: "/assets/Cogic/cogic-card-poster.jpg" },
    previewImage: "/assets/Cogic/graph-explorer-p25.webp",
    detailImages: [
      "/assets/Cogic/graph-explorer-p25.webp",
      "/assets/Cogic/architecture-health-p25.webp",
      "/assets/Cogic/export-inspector-p25.webp",
    ],
    caseStudyPdf: {
      href: "/data/docs/cogic/cogic-case-study.pdf",
      downloadName: "cogic-case-study.pdf",
    },
    href: "#creator",
    detail: {
      role: "정적 분석 · 그래프 시각화 · 확장 프로그램 설계 및 개발",
      stack: [
        "TypeScript",
        "VS Code Extension API",
        "React",
        "PixiJS (WebGL)",
        "React Flow",
        "Vite",
        "AST Analysis",
        "Webview",
      ],
      period: "2026.02 - 현재",
      overview:
        "TypeScript/JavaScript 코드베이스의 구조, 호출 관계, 데이터 흐름, 프레임워크 의미 정보를 VS Code 안에서 인터랙티브 그래프로 탐색할 수 있도록 만든 코드 시각화 확장입니다.",
      problem:
        "호출과 참조 관계가 여러 파일에 흩어져 있어 텍스트 검색만으로 코드의 구조와 영향 범위를 파악하기 어려웠습니다.",
      solution:
        "활성 파일과 선택한 Depth 범위를 분석해 호출·참조·데이터 흐름을 그래프로 구성했습니다. Inspector와 원본 코드 이동을 연결하고 정적 경로와 디버거 실행 샘플을 함께 살펴볼 수 있도록 했습니다.",
      highlights: [
        "AST 기반 코드 엔티티·관계 그래프 생성",
        "노드 선택, 코드 이동, Inspector 기반 탐색 UX",
        "Semantic Zoom의 Folder·File·Symbol·Detail 단계와 WebGL 기반 탐색",
        "Graph Debugger / Architecture Health / Export와 2026.12 안정화 릴리스 v0.3.0",
      ],
      links: [
        { label: "Marketplace", href: "https://marketplace.visualstudio.com/items?itemName=ppsssj.cogic" },
        { label: "GitHub", href: "https://github.com/ppsssj/Cogic" },
        { label: "Live Site", href: "https://cogic-web.vercel.app/" },
      ],
    },
  },
  {
    title: "Git Effects",
    category: "DEVELOPER TOOL / VS Code Extension",
    typeLabel: "Developer Tool / VS Code",
    description:
      "git push·pull·commit을 할 때마다 작은 3D 캐릭터가 나타나 인사하는, 개발 일상에 소소한 재미를 더하는 VS Code 확장입니다.",
    image: "/assets/GitEffects/git_effect.gif",
    cardVideo: { src: "/assets/GitEffects/git-effects-card.mp4", poster: "/assets/GitEffects/git-effects-card-poster.jpg" },
    previewImage: "/assets/GitEffects/git_effects-poster.png",
    detailImages: [
      "/assets/GitEffects/git_effect.gif",
      "/assets/GitEffects/git_effect2.gif",
    ],
    href: "#creator",
    detail: {
      role: "기획 · VS Code 확장 개발 · 3D 캐릭터 연출 (개인 프로젝트)",
      stack: ["TypeScript", "VS Code Extension API", "Webview", "3D OBJ 모델", "Git CLI"],
      period: "2026.02 - 2026.06",
      overview:
        "Git을 쓰는 반복되는 하루에 작고 귀여운 시각 효과를 더하는 VS Code 확장입니다. push, pull, commit을 하면 캐릭터가 나타나 잠깐 웃게 해 줍니다.",
      problem:
        "반복되는 개발 일상 속에서 Git 작업은 대부분 터미널 글자로만 끝납니다.",
      solution:
        "그 순간에 작은 캐릭터를 불러와 가볍게 즐길 수 있는 경험을 더했습니다.",
      highlights: [
        "push·pull·commit마다 나타나는 작은 3D 캐릭터",
        "캐릭터와 행동 애니메이션을 직접 고르는 Character Picker",
        "VS Code Marketplace에 공개",
      ],
      links: [
        { label: "Marketplace", href: "https://marketplace.visualstudio.com/items?itemName=ppsssj.git-effects" },
        { label: "GitHub", href: "https://github.com/ppsssj/Git-Effects" },
      ],
    },
  },
  {
    title: "CarScope",
    category: "VEHICLE APP / 3D & Mobile Web",
    typeLabel: "Vehicle App / Mobile Web",
    description:
      "차량 화면의 3D 모델에서 부품을 찾고 휴대폰으로 직접 점검하는 서비스, 차보담입니다.",
    image: "/assets/CarScope/vehicle-home.webp",
    detailImages: [
      "/assets/CarScope/vehicle-home.webp",
      "/assets/CarScope/hood-parts.webp",
      "/assets/CarScope/tire-inspection.webp",
      "/assets/CarScope/mobile-flow.webp",
      "/assets/CarScope/summary.webp",
    ],
    href: "#highlights",
    detail: {
      role: "기획 · 차량 앱 · 3D 모델 · 모바일 웹 · 서버 (개인 프로젝트)",
      stack: ["Kotlin", "Three.js", "React", "TypeScript", "Vite", "Node.js", "Playwright"],
      period: "2026.10 - 2026.12",
      overview:
        "처음 차를 가진 운전자가 부품을 찾고 직접 점검하도록 돕는 서비스입니다. 현대자동차그룹 AppDev Challenge에 출품했습니다.",
      problem:
        "사회 초년생은 중고차를 사거나 부모님 차를 물려받는 일이 많지만, 점검 방법을 제대로 듣지 못할 때가 많습니다.",
      solution:
        "차량 화면에서는 부품의 위치를 찾고, 실제 상태는 휴대폰을 들고 직접 확인하도록 나눴습니다. AI 분석은 휴대폰에만 참고로 보여 주고 차량에는 사용자가 고른 답만 보냅니다.",
      highlights: [
        "3D 차량 모델에서 부위 선택, 보닛 열기, 부품 강조",
        "점검 규칙과 전송 모듈을 유지하며 모바일 화면을 React와 TypeScript로 전환",
        "서버 접수와 차량 앱 수신을 구분하는 전송 상태 표시",
        "320px 화면과 글자 200%에서 잘림과 넘침을 브라우저 테스트로 확인",
        "차량 앱은 에뮬레이터로 확인했으며 실제 차량에서는 검증하지 않음",
      ],
      links: [{ label: "GitHub", href: "https://github.com/ppsssj/CarScope" }],
    },
  },
  {
    title: "GraphMind",
    category: "WEB APPLICATION / Interactive Visualization",
    typeLabel: "Web App / 2D·3D",
    description:
      "수식과 그래프를 서로 연결해 다루는 2D·3D 수학 워크스페이스 프로토타입입니다.",
    image: "/assets/GraphMind/GraphMind.webp",
    detailImages: [
      "/assets/GraphMind/GraphMind.webp",
      "/assets/GraphMind/GraphMind_graph.png",
      "/assets/GraphMind/GraphMind_vault.webp",
    ],
    caseStudyPdf: {
      href: "/data/docs/graphmind/graphmind-case-study.pdf",
      downloadName: "graphmind-case-study.pdf",
    },
    href: "#typography",
    detail: {
      role: "프런트엔드 아키텍처 · 그래프 인터랙션 · AI 명령 연동 · Spring Boot API 설계 및 구현",
      stack: [
        "React",
        "Three.js",
        "React Three Fiber",
        "Math.js",
        "KaTeX",
        "Node.js",
        "Java 17",
        "Spring Boot",
      ],
      period: "2025.08 - 2026.03",
      overview:
        "GraphMind는 수식과 그래프를 서로 연결해 다루는 2D·3D 수학 워크스페이스입니다. 수식으로 그래프를 만들고, 점과 노드를 직접 움직여 수식에 반영하며, 자연어 요청으로 그래프를 분석하고 결과를 Vault에 저장해 이어서 작업합니다.",
      problem:
        "그래프를 관찰하다 발견한 변화나 극값·근 같은 특징을 수식에 반영하려면, 수식을 직접 고쳐 다시 그려 보는 과정을 반복해야 합니다. 수식과 그래프, 저장한 결과가 따로 놓이면 탐색을 이어가기도 번거롭습니다. GraphMind는 수학적 표현과 시각적 조작을 하나로 연결하려는 기획에서 출발했습니다.",
      solution:
        "수식과 그래프를 서로 갱신하는 하나의 상태로 묶었습니다. 수식을 바꾸면 그래프가 다시 그려지고, 그래프의 점이나 노드를 끌면 그 위치에 맞춰 근사한 수식으로 갱신됩니다. AI Panel은 현재 그래프를 문맥으로 요청을 받아 허용된 분석 동작만 실행하고, 결과는 Vault에 저장해 다시 열 수 있습니다.",
      highlights: [
        "수식 입력으로 2D 함수, 3D 곡선·곡면, 3차원 배열을 시각화하고 편집",
        "점·노드를 직접 조작하고 수식에 반영하며 Undo/Redo 지원",
        "자연어 요청을 허용 목록의 분석 동작으로 변환하는 AI Panel",
        "Java·Spring Boot 기반 인증, Vault, Studio, History API (메모리 기반 저장)",
      ],
      links: [
        { label: "GitHub", href: "https://github.com/ppsssj/GraphMind-monorepo" },
        { label: "Release v0.1.0", href: "https://github.com/ppsssj/GraphMind-monorepo/releases/tag/v0.1.0" },
      ],
    },
  },
  {
    title: "PrismDesign",
    category: "WEB APPLICATION / Visual Programming",
    typeLabel: "Web App / Creative Tool",
    description:
      "TOP, CHOP, SOP 오퍼레이터 노드를 연결해 실시간 미디어 파이프라인과 비주얼 결과를 구성할 수 있는 브라우저 기반 노드 비주얼 프로그래밍 스튜디오입니다.",
    image: "/assets/PrismDesign/PrismDesign.gif",
    cardVideo: { src: "/assets/PrismDesign/prismdesign-card.mp4", poster: "/assets/PrismDesign/prismdesign-card-poster.jpg" },
    previewImage: "/assets/PrismDesign/PrismDesign-poster.webp",
    detailImages: [
      "/assets/PrismDesign/PrismDesign_assets1.webp",
      "/assets/PrismDesign/PrisimDesign_main.webp",
      "/assets/PrismDesign/PrismDesign_list.webp",
    ],
    caseStudyPdf: {
      href: "/data/docs/PrismDesign/prismdesign-case-study.pdf",
      downloadName: "prismdesign-case-study.pdf",
    },
    href: "#details",
    detail: {
      role: "기획 · UI/UX 설계 · 프런트엔드(노드 에디터, 프리뷰 화면, 인터랙션) · 2인 팀",
      stack: ["React", "TypeScript", "Vite", "ReactFlow", "Canvas 2D", "MediaPipe Hands", "Express", "Supabase PostgreSQL"],
      period: "2026.03 - 2026.08",
      overview:
        "PrismDesign은 TouchDesigner에서 영감을 받아 TOP(2D 텍스처), CHOP(채널 데이터), SOP(3D 지오메트리) 오퍼레이터를 노드 그래프로 연결하고 실시간 비주얼을 만드는 브라우저 기반 스튜디오입니다.",
      problem:
        "오디오, 웹캠, 마우스, 시간 같은 입력으로 시각 효과를 만들 때 값이 어디서 어디로 흐르는지 보이지 않으면 실험이 느려집니다. 데이터의 흐름을 그래프로 드러내고, 설치 없이 브라우저에서 바로 실행해 볼 수 있는 도구를 만들고자 했습니다.",
      solution:
        "ReactFlow 기반 에디터에서 오퍼레이터를 연결하면 노드마다 미니 프리뷰와 최종 출력이 실시간으로 갱신됩니다. CHOP 채널이 TOP·SOP 노드의 파라미터를 움직이고, 웹캠 손 추적(Hands CHOP)을 입력으로 쓸 수 있습니다.",
      highlights: [
        "TOP·CHOP·SOP 오퍼레이터 모델과 노드 그래프 에디터",
        "노드별 미니 프리뷰와 최종 출력을 보여 주는 Canvas 2D 실시간 렌더링",
        "MediaPipe Hands CHOP을 활용한 손 제스처 입력",
      ],
      links: [
        { label: "GitHub", href: "https://github.com/ppsssj/PrismDesign" },
        { label: "Live Site", href: "https://prismdesign-web.vercel.app/" },
      ],
    },
  },
  {
    title: "Traffic Noise Prediction System",
    category: "WEB APPLICATION / Data Visualization",
    typeLabel: "Web App / Data",
    description:
      "도시 교통 소음 메타데이터로 자동차, 이륜자동차, 열차별 소음 수준을 예측하고, 지도에서 24시간 소음 프로파일과 주요 영향 요인을 보여 주는 예측 시스템입니다.",
    image:
      "/assets/TrafficNoisePredictionSystem/Traffic Noise Prediction System.webp",
    detailImages: [
      "/assets/TrafficNoisePredictionSystem/Traffic Noise Prediction System.webp",
      "/assets/TrafficNoisePredictionSystem/Traffic-Noise-Prediction-System2.png",
      "/assets/TrafficNoisePredictionSystem/Traffic-Noise-Prediction-System4.png",
    ],
    caseStudyPdf: {
      href: "/data/docs/Trafficnoisepredictionsystem/traffic-noise-prediction-system-case-study.pdf",
      downloadName: "traffic-noise-prediction-system-case-study.pdf",
    },
    href: "#score",
    detail: {
      role: "모델 학습 · Flask 예측 API · React 지도 UI 구현 (저장소 기여자 1명) · 논문 제1저자",
      stack: ["Python", "CatBoost", "Flask", "React", "Leaflet", "Recharts"],
      period: "2025.11 - 2026.02",
      overview:
        "실제 도시 환경에서 수집된 교통 소음 JSON 메타데이터로 교통수단별 CatBoost 회귀 모델을 학습하고, 지도 UI에서 위치와 환경값을 입력하면 24시간 예측과 영향 요인을 보여 주는 시스템입니다.",
      problem:
        "교통 소음은 시간, 위치, 도시 환경, 날씨, 교통수단이 함께 작용합니다. 예측 결과가 숫자 하나로만 나오면 언제 소음이 커지고 무엇이 영향을 주는지 이해하기 어렵습니다.",
      solution:
        "자동차, 이륜자동차, 열차마다 CatBoost 모델을 따로 학습해 교통수단별 차이를 반영하고, 특성 중요도로 영향 요인을 함께 보여 줍니다. Flask API로 서빙하고 React 지도에서 0~23시 예측 곡선을 즉시 갱신합니다.",
      highlights: [
        "교통수단별 CatBoost 회귀 모델 3개",
        "지도 위치에서 24시간 소음 프로파일 생성",
        "교통수단별 Top-15 특성 중요도로 영향 요인 해석",
      ],
      awards: [
        "2025 한국 데이터 사이언스 학회 - 최우수 논문상",
        "2025 BLEP 데이터 활용 경진대회 - 장려상",
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ppsssj/Traffic-Noise-Prediction-System",
        },
        {
          label: "Academic Paper",
          href: "/data/docs/thesis/2025박성진데이터사이언스학회동계.pdf",
        },
      ],
    },
  },
];

const highlightCardOrder = [
  "Peephole",
  "Cogic",
  "GraphMind",
  "InfiniteDesk",
  "CarScope",
  "PrismDesign",
  "Traffic Noise Prediction System",
  "Git Reflow",
  "Git Effects",
];

export const highlightCards: HighlightCard[] = highlightCardOrder
  .map((title) => highlightCardsSource.find((card) => card.title === title))
  .filter((card): card is HighlightCard => Boolean(card));

export const allProjectCards: HighlightCard[] = highlightCards;

export function getProjectSlug(card: Pick<HighlightCard, "title">) {
  return card.title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  peephole: {
    renewal: {
      problemDescription: "저장소를 clone하기 전에 실행 가능성과 실제 화면을 확인하고, 신뢰할 수 없는 코드는 격리된 환경에서만 실행하도록 설계했습니다.",
      role: "Chrome 확장 UI · 저장소 분석기 · Preview API · PostgreSQL 작업 큐 · gVisor 샌드박스 · AWS 운영",
      keyResults: [
        { value: "v0.3.0", label: "GitHub Release · 2026.10.18" },
        { value: "Full-stack", label: "Vite + React와 Express 백엔드를 하나의 HTTPS origin에서 미리보기 · 프리뷰별 임시 PostgreSQL (지원 범위 한정, 원격 실행은 잠정 중단)" },
        { value: "12 / 12", label: "실제 Linux·gVisor 호스트 수명주기 검증 사례 · 호스트 점검 306건 (2026.10.13)" },
      ],
      resultsNote: "각 항목은 서로 다른 기록입니다. 12 / 12는 M12 수명주기 검증입니다. 현재 Chrome Web Store의 확장은 저장소 분석을 제공하며 원격 미리보기는 쓸 수 없습니다. 상태별 구분은 Engineering에서 설명합니다.",
      resources: [
        { label: "아키텍처 문서", href: "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/ARCHITECTURE.md" },
        { label: "샌드박스 디스크 보안", href: "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/SANDBOX_DISK_SECURITY.md" },
        { label: "실제 gVisor 검증", href: "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/M12_REAL_GVISOR_VERIFICATION.md" },
        { label: "운영 Canary 기록", href: "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/M12_PRODUCTION_CANARY_20261016.md" },
        { label: "v0.3.0 릴리스 기록", href: "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/RELEASE_V0.3.0.md" },
      ],
    },
    metrics: [
      { label: "Release", value: "v0.3.0", note: "GitHub Release 2026.10.18" },
      { label: "Portable tests", value: "3,165", note: "릴리스 후보 d6bd6c3의 환경 독립 테스트 통과 수 (150개 건너뜀)" },
      { label: "Real gVisor", value: "12/12", note: "M12 수명주기 사례, 전용 Linux 호스트 2026.10.13" },
    ],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: {
        eyebrow: "Application Flow",
        title: "저장소 분석부터 Side Panel 프리뷰까지",
        steps: [
          { label: "Inspect", detail: "제한된 파일 근거로 stack과 build 조건을 분석합니다." },
          { label: "Decide", detail: "지원 대상과 blocker를 판정합니다." },
          { label: "Isolate", detail: "정확한 commit을 gVisor 샌드박스에서 빌드합니다." },
          { label: "Preview", detail: "격리된 HTTPS origin의 결과를 Side Panel에 표시합니다." },
        ],
      },
      decisions: {
        eyebrow: "Build Decisions",
        title: "지원 범위를 계약으로 제한했습니다.",
        points: ["정적 HTML과 검증된 Vite + React(npm)", "Express(npm) 백엔드 1개", "범위 밖은 blocker로 설명"],
      },
    },
  },
  infinitedesk: {
    renewal: {
      problemDescription: "여러 창을 오가며 작업할 때 반복되는 배치 작업을, 실제 데스크톱 창을 직접 다루는 도구로 풀고자 했습니다.",
      role: "Electron 앱 구조 · 캔버스 UI · Win32/DWM 네이티브 호스트 연동 · 설치 파일 배포 (개인 프로젝트)",
      keyResults: [
        { value: "v0.3.0", label: "Windows 설치 파일 GitHub Release · v0.1.0 ~ v0.3.0 (v0.3.0은 2026.08.24)" },
        { value: "Win32 · DWM", label: "실행 중인 창의 실시간 미리보기와 실제 창 이동·입력 전달" },
        { value: "81 tests", label: "순수 로직 Vitest 8개 파일 · typecheck와 함께 Windows에서 재실행해 통과 확인" },
      ],
      resultsNote: "테스트는 캔버스·레이아웃·저장 로직 같은 순수 함수가 대상이며 Win32/DWM 동작과 설치 파일은 포함하지 않습니다. 설치 파일에는 코드 서명이 없습니다.",
      solutionPoints: [
        { title: "실행 중인 창을 한 캔버스에서", body: "열려 있는 창(최소화 포함)을 스캔해 실시간 미리보기 카드로 보여 줍니다." },
        { title: "배치를 실제 데스크톱에 적용", body: "카드를 옮겨 만든 배치를 Workspace로 저장하고, Apply Layout으로 실제 창의 위치와 크기에 반영합니다." },
        { title: "미리보기에서 바로 조작", body: "Mirror Control로 미리보기 영역의 클릭·드래그·스크롤을 원본 창에 전달하고, Dock과 Quick Launch로 앱을 실행하고 고정합니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/README.md" },
        { label: "v0.3.0 릴리스 노트", href: "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/RELEASE_NOTES_0.3.0.md" },
        { label: "보안 정책", href: "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/SECURITY.md" },
        { label: "개인정보 처리", href: "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/PRIVACY.md" },
      ],
    },
    metrics: [
      { label: "Release", value: "0.3.0", note: "GitHub Releases Windows 설치 파일" },
      { label: "Tests", value: "81", note: "순수 로직 Vitest" },
      { label: "Platform", value: "Windows", note: "Electron과 Win32, DWM 호스트" },
    ],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: {
        eyebrow: "Workflow",
        title: "스캔에서 적용까지",
        steps: [
          { label: "Scan", detail: "실행 중인 창을 스캔합니다." },
          { label: "Preview", detail: "DWM 미리보기로 표시합니다." },
          { label: "Arrange", detail: "캔버스에서 배치합니다." },
          { label: "Apply", detail: "실제 창에 적용합니다." },
        ],
      },
      decisions: {
        eyebrow: "Build Decisions",
        title: "OS 제어는 네이티브 호스트에 맡겼습니다.",
        points: ["렌더러와 OS 제어 분리", "상주 호스트와 JSON 프로토콜", "공개·테스트 드라이버 패키지 분리"],
      },
    },
  },
  "git-reflow": {
    renewal: {
      problemDescription: "내 취향대로 GitHub 화면을 꾸미는 일을, 만들고 적용하고 공유하는 하나의 흐름으로 풀고자 했습니다.",
      role: "템플릿 에디터 · 공유 템플릿 스키마 · Node.js API · Chrome 확장 적용 로직 (개인 프로젝트)",
      keyResults: [
        { value: "3 screens", label: "GitHub Home, 저장소 README, 프로필 화면에 템플릿 적용" },
        { value: "Template Network", label: "템플릿 공개, 탐색, 좋아요, 가져오기" },
        { value: "MV3", label: "Chrome 확장 Manifest V3 · 로컬에서 불러와 사용 (스토어 게시 여부는 확인되지 않음)" },
      ],
      resultsNote: "개인 프로젝트이며 저장소 기여자는 1명입니다. 사용자 수나 성능 수치는 측정하지 않았습니다.",
      solutionPoints: [
        { title: "만들기", body: "화면별로 블록을 숨기거나 옮기고, 블록의 색·배경·간격을 조정해 템플릿을 만듭니다." },
        { title: "적용하기", body: "저장한 최신 템플릿을 Chrome 확장이 불러와 실제 GitHub 화면에 적용합니다." },
        { title: "공유하기", body: "템플릿을 공개하면 다른 사용자가 둘러보고 미리 본 뒤 가져올 수 있습니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/git-reflow/blob/d0f0a5cac7ac34571daae881d956b744cc94c031/README.md" },
        { label: "백엔드 README", href: "https://github.com/ppsssj/git-reflow/blob/d0f0a5cac7ac34571daae881d956b744cc94c031/web/BE/README.md" },
        { label: "공유 템플릿 스키마", href: "https://github.com/ppsssj/git-reflow/blob/d0f0a5cac7ac34571daae881d956b744cc94c031/packages/shared/src/templateSchema.js" },
      ],
    },
    metrics: [{ label: "Screens", value: "3", note: "Home, Repository README, Profile" }],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: { eyebrow: "Flow", title: "", steps: [] },
      decisions: { eyebrow: "Decisions", title: "", points: [] },
    },
  },
  cogic: {
    renewal: {
      problemDescription: "흩어진 코드 관계를 편집기 안에서 이해하고 다시 원본으로 이동하는 흐름을 설계했습니다.",
      role: "정적 분석 · 그래프 시각화 · 확장 프로그램 설계 및 개발",
      keyResults: [
        { value: "v0.3.0", label: "VS Code Marketplace 안정화 릴리스 · 2026.12.14" },
        { value: "−71.1%", label: "활성 편집 조건의 analyzer 중앙값 · 캐시 재측정" },
        { value: "우수상", label: "2026 SCHU AI·SW Festival 연계 학과 우수작품 시상" },
      ],
      resultsNote: "성능 수치는 특정 실험 환경의 분석 시간입니다. 측정 조건은 아래에서 설명합니다.",
      resources: [
        { label: "연구 및 실험 자료", href: "https://github.com/ppsssj/Cogic/tree/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments" },
        { label: "캐시 성능 실험", href: "https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/exp02-results.md" },
        { label: "정확도 감사", href: "https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/p14-accuracy/README.md" },
        { label: "도구 비교 결과", href: "https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/p13-tool-comparison/results-real-world.md" },
      ],
    },
    metrics: [
      { label: "Published", value: "Marketplace", note: "Distributed as a VS Code extension" },
      { label: "Modes", value: "4+", note: "Inspector, Trace, Runtime Debug, Scaffold Lab" },
      { label: "Core Tech", value: "AST", note: "TypeScript/JavaScript code entity analysis" },
    ],
    outcome: [
      "Expanded code visualization from static graph browsing into inspection, tracing, and debugging workflows.",
      "Connected node selection, code navigation, and runtime-oriented views in one editor experience.",
      "Shaped the project as a stronger case for complex frontend tooling rather than a standard web page.",
    ],
    approach: [
      {
        title: "Analysis Pipeline",
        body: "Cogic starts from TypeScript/JavaScript source analysis and turns files, functions, classes, and references into graph entities that can be explored visually.",
        points: ["AST-based entity extraction", "Calls and references modeling", "Workspace-aware indexing"],
      },
      {
        title: "Interactive Graph UX",
        body: "The graph is designed as a working surface: selecting nodes reveals details, double-clicking supports navigation, and separate modes expose deeper behavior.",
        points: ["Node inspector", "Trace mode", "Runtime debug mode", "Scaffold Lab"],
      },
    ],
    finale: {
      flow: {
        eyebrow: "Analysis process",
        title: "소스 코드가 탐색 가능한 그래프가 되기까지",
        steps: [
          { label: "코드 읽기", detail: "현재 열려 있는 파일과 주변 TypeScript·JavaScript 파일을 불러옵니다." },
          { label: "코드 구조 분석", detail: "AST를 이용해 코드가 어떤 요소로 구성되어 있는지 파악합니다." },
          { label: "요소 분류", detail: "파일, 함수, 클래스, 타입을 각각 하나의 그래프 노드로 정리합니다." },
          { label: "관계 연결", detail: "어떤 함수가 호출되고 참조되는지 선으로 연결합니다." },
          { label: "원본 코드로 이동", detail: "그래프에서 노드를 선택하면 해당 소스 코드 위치로 바로 이동합니다." },
        ],
      },
      decisions: {
        eyebrow: "Exploration Design",
        title: "목적에 맞는 방식으로 코드를 살펴볼 수 있게 했습니다",
        points: [
          "Inspector에서는 선택한 함수나 클래스의 정보와 주변 연결 관계를 확인할 수 있습니다.",
          "Graph Debugger의 Static에서는 선택한 심볼의 도달 관계와 대표 경로를 살펴볼 수 있습니다.",
          "Runtime에서는 VS Code 디버거 중단 지점의 스택과 변수를 표본으로 확인합니다. 전체 실행 추적은 아닙니다.",
          "기능을 목적별 모드로 나눠 한 화면에 너무 많은 정보가 나타나지 않도록 했습니다.",
        ],
      },
    },
    learnings: [
      "Code visualization needs a strong bridge back to the source file.",
      "A VS Code Webview behaves like a small product inside another product, so layout and state must stay compact.",
      "Complex tools need named modes so users understand what kind of question each screen answers.",
    ],
    nextSteps: [
      "Track extension install/download numbers.",
      "Add sample repositories and benchmark screenshots.",
      "Collect user feedback from Marketplace or GitHub issues.",
    ],
    architecture: {
      eyebrow: "System Design",
      title: "분석 엔진과 UI를 메시지 계약으로 분리했습니다",
      diagram: {
        extension: {
          title: "VS Code Extension Host",
          subtitle: "메시지 라우팅 · 정적 분석 · VS Code API",
          entry: { label: "Extension Entry", note: "activate()" },
          hub: { label: "CodeGraphPanel", note: "Orchestrator" },
          services: [
            { label: "Workspace Service", note: "파일 탐색 · tsconfig" },
            { label: "Analysis Core", note: "AST · Symbol · Type" },
            { label: "RuntimeDebug Bridge", note: "Stack Frame · Variables" },
          ],
          editorApi: { label: "VS Code Editor API", note: "openLocation · Source Range 이동" },
        },
        webview: {
          title: "React Webview",
          subtitle: "Visualization & Interaction",
          panels: [
            { label: "Topbar · FiltersBar", note: "Depth · View · 필터" },
            { label: "CanvasPane", note: "WebGL 그래프 · React Flow 대체 렌더러" },
            { label: "Inspector", note: "상세 정보 탐색" },
            { label: "Graph Debugger", note: "Static · Runtime · Compare" },
          ],
        },
        protocol: {
          label: "Typed Message Protocol",
          forward: "selectWorkspaceFile · openLocation · analyzeActiveFile",
          backward: "workspaceFiles · analysisResult · runtimeDebug",
        },
      },
      items: [
        {
          title: "Extension Host",
          body: "VS Code API와 정적 분석을 전담하는 영역입니다. CodeGraphPanel이 Orchestrator로서 메시지 라우팅, 상태 관리, 요청 제어를 맡고, Analysis Core가 TypeScript Program·TypeChecker로 AST를 분석합니다.",
          table: {
            columns: ["Component", "Role"],
            rows: [
              ["Workspace Service", "파일 탐색 · tsconfig · 목록 캐시"],
              ["Analysis Core", "AST · Symbol · Type · Framework Adapter"],
              ["RuntimeDebug Bridge", "Stack Frame · Variables 연결"],
            ],
          },
        },
        {
          title: "React Webview",
          body: "Webview가 시각화와 상호작용을 담당합니다. 기본 WebGL 렌더러와 React Flow 대체 렌더러를 제공하며 그래프 탐색과 상세 정보를 연결합니다.",
          table: {
            columns: ["Component", "Role"],
            rows: [
              ["Topbar · FiltersBar", "Depth · View · 필터 제어"],
              ["CanvasPane", "WebGL / React Flow, 선택 · 탐색 · Export"],
              ["Inspector · Graph Debugger", "관계 정보와 정적·실행 샘플 탐색"],
            ],
          },
        },
        {
          title: "Typed Message Protocol",
          body: "두 영역은 직접 결합되지 않고, 타입이 정의된 요청/응답 메시지로만 통신합니다. Webview가 selectWorkspaceFile·openLocation 같은 요청을 보내면, Extension이 analysisResult·workspaceFiles로 응답하는 구조입니다.",
          table: {
            columns: ["Webview → Extension", "Extension → Webview"],
            rows: [
              ["selectWorkspaceFile", "workspaceFiles"],
              ["openLocation", "analysisResult"],
              ["analyzeActiveFile", "runtimeDebug"],
            ],
          },
        },
      ],
    },
    performance: {
      eyebrow: "Performance",
      title: "편집 중 분석 캐시를 측정했습니다",
      stats: [
        {
          label: "Active Edit Analysis",
          value: "-71.1%",
          note: "중앙값 772.11ms → 223.02ms",
          detail:
            "2026-10-30 Group B 활성 편집 조건에서 SourceFile 캐시 유무를 비교한 analyzer 실행 시간입니다. UI 응답 시간은 아닙니다.",
          tone: "primary",
        },
        {
          label: "Repeated Cache Hit",
          value: "-99.5%",
          note: "동일 요청 반복의 최적 조건",
          detail:
            "동일 요청 반복으로 Full Result Cache가 hit된 Best-case cache hit 결과이며, 일반 편집 성능과 분리해 표시합니다.",
          tone: "best-case",
        },
        {
          label: "Cache Consistency",
          value: "일치",
          note: "Normalized graph hash unchanged",
          detail: "재측정 결과 해시 비교에서 불일치 0건. 독립적인 정답 정확도 검증과는 별도입니다.",
          tone: "verified",
        },
      ],
      flowInput: { label: "분석 요청", note: "Active Editor + Graph Options" },
      flowOutput: { label: "분석 결과", note: "graph · diagnostics · trace · meta" },
      layers: [
        {
          badge: "Layer 1",
          title: "Full Analysis Result Cache",
          detail:
            "동일한 활성 파일 경로, 코드 해시, graph depth, trace 설정, workspace root, workspace file paths hash 조합의 graph·diagnostics·trace 결과를 최대 40개까지 재사용합니다.",
          tags: ["activeFilePath", "activeCodeHash", "graphDepth", "traceSettings", "workspaceFilesHash"],
        },
        {
          badge: "Layer 2",
          title: "TypeScript SourceFile Cache",
          detail:
            "활성 파일이 변경되어 full-result cache를 사용할 수 없더라도, 변경되지 않은 dependency file의 parsed SourceFile을 재사용합니다. 실험에 사용한 분석기 버전의 기본 용량은 800개였습니다.",
          tags: ["mtimeMs", "size", "ScriptKind", "languageVersion"],
        },
        {
          badge: "Layer 3",
          title: "Workspace File List Cache",
          detail:
            "VS Code findFiles 결과를 약 10초 동안 재사용해 workspace file discovery 비용을 낮춥니다. 이번 analyzer benchmark 수치에는 포함하지 않았습니다.",
          tags: ["findFiles", "10s TTL", "workspace state"],
        },
      ],
      notes: [
        "대표 수치는 active file이 매번 바뀌는 실제 편집 상황에 가깝습니다. 이때 full-result cache는 miss되지만, 변경되지 않은 dependency SourceFile은 재사용됩니다.",
        "99.5% 감소 수치는 동일 분석 요청이 반복되어 Full Result Cache가 hit된 Best-case cache hit입니다. 일반적인 편집 성능처럼 표현하지 않습니다.",
        "저장되지 않은 활성 편집기 내용은 디스크 SourceFile cache를 사용하지 않고 항상 메모리의 최신 텍스트로 분석합니다.",
        "캐시 적용 전후 normalized graph hash가 동일해 성능 개선과 분석 결과 정합성을 함께 확인했습니다.",
      ],
    },
    uxFlow: {
      eyebrow: "User Experience",
      title: "탐색·이동·이해·재사용으로 이어지는 흐름",
      items: [
        {
          tag: "EXPLORE",
          title: "그래프 생성 및 범위 탐색",
          body: "파일과 연결된 호출·참조·데이터 흐름을 시각화하고, Depth와 Root Scope를 조절해 필요한 범위만 확장합니다.",
          points: ["노드 선택·다중 선택", "검색·관계 필터", "외부 파일 확장"],
        },
        {
          tag: "NAVIGATE",
          title: "그래프와 원본 코드 양방향 연결",
          body: "노드를 선택하면 Inspector가 갱신되고, 더블클릭하면 Extension이 파일을 열어 해당 Source Range로 이동합니다.",
          points: ["Graph → Inspector → Editor가 하나의 탐색 흐름으로 동작"],
        },
        {
          tag: "UNDERSTAND",
          title: "Graph Debugger로 실행 문맥 확인",
          body: "Static은 그래프의 가능한 호출 경로를 제시하고 Runtime은 디버거 중단 지점의 스택 프레임을 그래프와 연결합니다.",
          points: ["Runtime은 실행 중단 지점의 표본이며 전체 실행 추적이 아닙니다."],
        },
        {
          tag: "REUSE",
          title: "분석 결과 공유",
          body: "그래프 데이터를 JSON으로 저장하고 JPG·SVG 이미지 또는 독립 실행형 HTML 보고서로 공유합니다.",
          points: ["JSON — graph data", "JPG·SVG — 시각 결과", "HTML — 분석 보고서"],
        },
      ],
    },
  },
  carscope: {
    renewal: {
      problemDescription: "차에서 위치를 찾고, 휴대폰으로 직접 확인한 뒤, 결과를 차량 앱으로 돌려주는 흐름을 설계했습니다.",
      role: "기획 · 차량 앱 · 3D 모델 · 모바일 웹 · 서버 (개인 프로젝트)",
      keyResults: [
        { value: "17 tasks", label: "보닛, 타이어, 시야·조명, 충전 부품의 점검 안내" },
        { value: "24 / 24", label: "모바일 웹 브라우저 시나리오 통과 · 로컬 서버와 모의 카메라·AI 기준 (2027.01.02, main 7c86372)" },
        { value: "44 meshes", label: "공개 차량 모델을 부품 단위로 변환해 선택과 보닛 열기에 사용" },
      ],
      resultsNote: "차량 앱은 에뮬레이터로 확인했습니다. 실제 차량과 iOS Safari에서는 검증하지 않았고, 휴대폰 연동은 시연용 빌드에만 있습니다.",
      solutionPoints: [
        { title: "3D 차량에서 찾기", body: "보닛을 열고 타이어, 와이퍼, 전조등, 충전구를 골라 부품의 위치와 주의 사항을 확인합니다." },
        { title: "휴대폰으로 직접 확인", body: "QR로 이어진 모바일 웹이 점검 순서를 안내합니다. AI 분석은 참고로만 보여 주고 차량에는 사용자가 고른 답만 보냅니다." },
        { title: "결과를 차량으로", body: "서버 접수와 차량 앱 수신을 나눠 표시하고, 받은 결과를 3D 부품과 전체 요약에 반영합니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/CarScope/blob/c02860f30a7298d21a3bd5e2a53b9d01499ff6f9/README.md" },
        { label: "3D 모델과 이미지 출처", href: "https://github.com/ppsssj/CarScope/blob/c02860f30a7298d21a3bd5e2a53b9d01499ff6f9/docs/visuals/readme/README.md" },
        { label: "모바일 화면 기록", href: "https://github.com/ppsssj/CarScope/blob/c02860f30a7298d21a3bd5e2a53b9d01499ff6f9/docs/p20-chabodam-mobile-ui.md" },
      ],
    },
    metrics: [{ label: "Tasks", value: "17", note: "모바일 점검 항목" }],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: { eyebrow: "Flow", title: "", steps: [] },
      decisions: { eyebrow: "Decisions", title: "", points: [] },
    },
  },
  "git-effects": {
    renewal: {
      problemDescription: "",
      role: "기획 · VS Code 확장 개발 · 3D 캐릭터 연출 (개인 프로젝트)",
      keyResults: [
        { value: "Marketplace", label: "VS Code Marketplace에 공개 · v0.0.1(2026.02.23) → v0.0.9(2026.06.16)" },
        { value: "10 characters", label: "원하는 캐릭터를 골라 쓰는 Character Picker" },
        { value: "4 actions", label: "Push · Pull · Commit · Error마다 다른 애니메이션 지정" },
      ],
      resultsNote: "가볍게 즐기려고 만든 사이드 프로젝트입니다. 사용자 수나 성능 수치는 이 페이지에서 다루지 않습니다.",
      nav: { problem: "Idea", engineering: false, features: "Demo" },
      resources: [
        { label: "Marketplace에서 설치", href: "https://marketplace.visualstudio.com/items?itemName=ppsssj.git-effects" },
        { label: "프로젝트 README", href: "https://github.com/ppsssj/Git-Effects/blob/45cad92689bd503b264a72a11a2abbeb011a709d/README.md" },
        { label: "릴리스 기록", href: "https://github.com/ppsssj/Git-Effects/blob/45cad92689bd503b264a72a11a2abbeb011a709d/CHANGELOG.md" },
      ],
    },
    metrics: [{ label: "Marketplace", value: "v0.0.9", note: "VS Code Marketplace 공개" }],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: { eyebrow: "Flow", title: "", steps: [] },
      decisions: { eyebrow: "Decisions", title: "", points: [] },
    },
  },
  graphmind: {
    renewal: {
      problemDescription: "수학적 표현과 시각적 조작이 서로를 갱신하는 작업 공간을 만들고자 했습니다.",
      role: "프런트엔드 아키텍처 · 그래프 인터랙션 · AI 명령 연동 · Spring Boot API 설계 및 구현",
      keyResults: [
        { value: "v0.1.0", label: "GitHub Release와 데모 영상 · 2026.01.14" },
        { value: "2D · 3D", label: "함수 그래프, 3D 곡선·곡면, 3차원 배열을 하나의 Studio에서 편집" },
        { value: "Spring Boot", label: "Java 17 기반 인증, Vault, Studio, History REST API" },
      ],
      resultsNote: "MVP 단계의 프로토타입입니다. 백엔드 저장은 메모리 기반이며 성능과 사용자 효과는 측정하지 않았습니다.",
      solutionPoints: [
        { title: "수식과 그래프의 연동", body: "수식을 입력하면 2D 함수, 3D 곡선·곡면이 그려지고, 수식이나 범위를 바꾸면 그래프가 다시 계산됩니다." },
        { title: "그래프 직접 조작", body: "점과 노드를 끌어 모양을 바꾸면 그 위치에 맞춰 근사한 수식으로 갱신됩니다. 한 번의 조작은 하나의 Undo 단위입니다." },
        { title: "AI 그래프 조작", body: "'최대값 표시해줘'처럼 말하면 현재 그래프에 마커·단면·등고선으로 표시합니다. AI는 허용된 동작을 고르고 계산은 앱이 수행합니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/README.md" },
        { label: "AI 명령 처리 소스", href: "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/frontend/src/components/ai/AIPanel.jsx" },
        { label: "Vault API 통합 테스트", href: "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/backend/src/test/java/com/graphmind/backend/api/VaultFlowIntegrationTest.java" },
        { label: "백엔드 README", href: "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/backend/README.md" },
      ],
    },
    metrics: [
      { label: "Release", value: "v0.1.0", note: "GitHub Release 2026.01.14" },
      { label: "Views", value: "2D/3D", note: "Function, curve, surface, array" },
      { label: "Backend", value: "Spring Boot", note: "Auth, Vault, Studio, History APIs" },
    ],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: {
        eyebrow: "Workflow",
        title: "수식에서 저장까지",
        steps: [
          { label: "Input", detail: "수식 또는 데이터를 입력합니다." },
          { label: "Visualize", detail: "2D·3D 그래프로 그립니다." },
          { label: "Edit", detail: "점과 노드를 직접 조작합니다." },
          { label: "Save", detail: "Vault에 저장하고 다시 엽니다." },
        ],
      },
      decisions: {
        eyebrow: "Product Design",
        title: "수식과 그래프를 하나의 상태로 묶었습니다.",
        points: ["수식 ↔ 그래프 연동", "직접 조작과 Undo/Redo", "허용 목록 기반 AI 조작"],
      },
    },
  },
  prismdesign: {
    renewal: {
      compactTitle: true,
      problemDescription: "데이터가 흐르는 모습을 그래프로 드러내고, 브라우저에서 바로 실험할 수 있는 시각 프로그래밍 도구를 만들고자 했습니다.",
      role: "기획 · UI/UX 설계 · 프런트엔드(노드 에디터, 프리뷰 화면, 인터랙션) · 2인 팀",
      keyResults: [
        { value: "Live Demo", label: "Vercel에 배포한 데모 사이트 공개" },
        { value: "28 operators", label: "TOP 10 · Composite 5 · CHOP 8 · SOP 5 (README 구현 목록 기준, 미구현 2종 제외)" },
        { value: "13 channels", label: "MediaPipe Hands CHOP의 손 추적 출력 채널(핀치, 손가락 수 등)" },
      ],
      resultsNote: "백엔드(Express·인증·저장)는 팀원이 담당했고 이 페이지는 프런트엔드 중심입니다. FPS 등 성능 수치는 측정하지 않았습니다.",
      solutionPoints: [
        { title: "오퍼레이터 그래프", body: "TOP·CHOP·SOP 오퍼레이터를 노드로 연결하고 Inspector에서 파라미터를 조정합니다." },
        { title: "실시간 미리보기", body: "노드마다 미니 프리뷰가 그려지고 최종 출력이 바로 갱신됩니다." },
        { title: "입력으로 움직이는 비주얼", body: "오디오, 마우스, 손 추적 값이 CHOP 채널로 들어와 노드의 파라미터를 움직입니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/README.md" },
        { label: "배포 가이드", href: "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/DEPLOYMENT.md" },
        { label: "프리뷰 런타임 소스", href: "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/frontend/src/studio/runtime/usePreviewRuntime.ts" },
        { label: "Hands CHOP 소스", href: "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/frontend/src/studio/runtime/opsChop/handsChop.ts" },
      ],
    },
    metrics: [{ label: "Operators", value: "28", note: "TOP, Composite, CHOP, SOP" }],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: { eyebrow: "Flow", title: "", steps: [] },
      decisions: { eyebrow: "Decisions", title: "", points: [] },
    },
  },
  "traffic-noise-prediction-system": {
    renewal: {
      compactTitle: true,
      nav: { engineering: false, features: "Implementation" },
      problemDescription: "예측 숫자 하나가 아니라, 언제 얼마나 시끄럽고 무엇이 영향을 주는지 보여 주는 시스템을 만들고자 했습니다.",
      role: "모델 학습 · Flask 예측 API · React 지도 UI 구현 (저장소 기여자 1명) · 논문 제1저자",
      keyResults: [
        { value: "최우수 논문상", label: "2025 한국데이터사이언스학회 동계 종합학술대회 · 2025.12" },
        { value: "장려상", label: "2025 BLEP 데이터 활용 경진대회 · 2025.11" },
        { value: "3 models", label: "자동차·이륜자동차·열차별 CatBoost 회귀 모델과 Top-15 요인 분석" },
      ],
      resultsNote: "논문은 공동 저자 1명(송유정, 순천향대 컴퓨터소프트웨어공학과)과 함께 썼습니다. 예측 성능 수치는 싣지 않았습니다.",
      solutionPoints: [
        { title: "교통수단별 모델", body: "자동차, 이륜자동차, 열차를 나누어 CatBoost 모델을 학습해 교통수단마다 다른 소음 특성을 반영합니다." },
        { title: "24시간 예측", body: "지도에서 고른 지점의 0~23시 예측값을 한 번에 계산해 곡선으로 보여 줍니다." },
        { title: "영향 요인 해석", body: "특성 중요도로 거리, 시간, 위치, 도시 환경 가운데 무엇이 예측에 크게 작용했는지 보여 줍니다." },
      ],
      resources: [
        { label: "프로젝트 README", href: "https://github.com/ppsssj/Traffic-Noise-Prediction-System/blob/e7930812a89fadf2a1c6e3f64055f472d289522c/readme.md" },
        { label: "학회 논문집 공지", href: "https://www.manuscriptlink.com/society/kds/conference/kads2025_winter/notice/article/1290" },
        { label: "예측 API 소스", href: "https://github.com/ppsssj/Traffic-Noise-Prediction-System/blob/e7930812a89fadf2a1c6e3f64055f472d289522c/AI-Backend/app.py" },
      ],
    },
    metrics: [{ label: "Models", value: "3", note: "Car, Motorcycle, Train" }],
    outcome: [],
    approach: [],
    learnings: [],
    nextSteps: [],
    finale: {
      flow: { eyebrow: "Flow", title: "", steps: [] },
      decisions: { eyebrow: "Decisions", title: "", points: [] },
    },
  },
};

export const stack = [
  "React",
  "TypeScript",
  "Node.js / Express",
  "Java / Spring Boot",
  "PostgreSQL",
  "Linux / AWS EC2",
];

export const detailDescription =
  "웹 애플리케이션과 개발자 도구를 중심으로 사용자 경험, 시스템 설계, API 연동, 성능 개선과 실제 실행 환경까지 고려하며 소프트웨어를 구현한 경험을 담았습니다.";

export const githubUsername = "ppsssj";

export const stackTabs: ProfileTableTab[] = [
  {
    label: "Tech Stack",
    rows: [
      {
        name: "React",
        role: "Component-based application interfaces",
        source: "Frontend",
        focus: "Interface",
        stack: "React",
        level: "Core",
        note: "Cogic Webview와 Peephole 확장의 상태 기반 인터페이스 구현",
      },
      {
        name: "TypeScript",
        role: "Typed code shared across clients and services",
        source: "Language",
        focus: "Type Safety",
        stack: "TypeScript",
        level: "Core",
        note: "Cogic 정적 분석과 Webview 메시지 계약, Peephole 서비스 구현",
      },
      {
        name: "Node.js / Express",
        role: "Server-side APIs for web apps and extensions",
        source: "Backend",
        focus: "API",
        stack: "Node.js, Express",
        level: "Applied",
        note: "Peephole Preview API(Node.js), Git Reflow API, GraphMind AI 프록시 구현",
      },
      {
        name: "Java / Spring Boot",
        role: "GraphMind backend APIs",
        source: "Backend",
        focus: "API",
        stack: "Java, Spring Boot",
        level: "Applied",
        note: "GraphMind의 인증, Vault, Studio 및 기록 API 구현",
      },
      {
        name: "PostgreSQL",
        role: "Relational storage for asynchronous job state",
        source: "Database",
        focus: "Data",
        stack: "PostgreSQL, SQL",
        level: "Applied",
        note: "Peephole의 프리뷰 작업 상태와 비동기 큐 관리",
      },
      {
        name: "Linux / AWS EC2",
        role: "Deploying and verifying a preview service on a Linux host",
        source: "Infrastructure",
        focus: "Operations",
        stack: "Linux, AWS EC2, systemd",
        level: "Applied",
        note: "Peephole 프리뷰 서비스 배포, systemd 관리와 복구 검증 (현재 원격 실행 중단)",
      },
    ],
  },
  {
    label: "Application Engineering",
    rows: [
      {
        name: "Electron / Win32",
        role: "Desktop application architecture and native Windows integration",
        source: "Desktop",
        focus: "Application",
        stack: "Electron, Win32, DWM",
        level: "Applied",
        note: "Renderer, preload, IPC boundary, native host, and Windows packaging",
      },
      {
        name: "VS Code Extension API",
        role: "Editor-integrated developer tools with React Webviews",
        source: "Developer Tool",
        focus: "Extension",
        stack: "VS Code API, Webview",
        level: "Published",
        note: "Static analysis, typed messaging, Git feedback, and Marketplace distribution",
      },
      {
        name: "Chrome Extension MV3",
        role: "Browser-page integration through validated content scripts",
        source: "Browser",
        focus: "Extension",
        stack: "Manifest V3, DOM",
        level: "Applied",
        note: "Shared TypeScript contracts, storage, selector registry, and DOM personalization",
      },
      {
        name: "Three.js / R3F",
        role: "Interactive 2D and 3D visualization for mathematical objects",
        source: "Visualization",
        focus: "Rendering",
        stack: "Three.js, R3F",
        level: "Applied",
        note: "Math parsing, coordinate sampling, BufferGeometry, and direct manipulation",
      },
      {
        name: "ReactFlow / Canvas",
        role: "Node-based editors and real-time visual execution surfaces",
        source: "Interactive UI",
        focus: "Runtime",
        stack: "ReactFlow, Canvas 2D",
        level: "Applied",
        note: "Graph editing, evaluator pipelines, live previews, and gesture-driven inputs",
      },
      {
        name: "REST / IPC Contracts",
        role: "Typed boundaries across clients, servers, extensions, and native hosts",
        source: "Integration",
        focus: "Architecture",
        stack: "Node.js, Express, REST, IPC",
        level: "Applied",
        note: "Validated payloads, shared schemas, authentication, and process boundaries",
      },
    ],
  },
];

export const records: {
  experience: RecordEntry[];
  activities: RecordEntry[];
  awards: AwardRecord[];
  certifications: CertificationRecord[];
  publications: PublicationRecord[];
} = {
  experience: [
    {
      period: "2026.04 – 2026.08",
      title: "이노베이스(주)",
      meta: "인턴 · Frontend Development · Product Planning · Project Management",
      description:
        "의료 장비 관리 웹 서비스의 요구사항 정리, 화면 설계, React 프론트엔드 개발을 맡았습니다. 한 파일에 몰려 있던 화면 코드를 페이지와 기능별로 나누고, 연구자의 의견에 따라 그래프의 시간 범위를 바꿨습니다.",
      keywords: ["React", "MUI"],
    },
  ],
  activities: [
    {
      period: "2025.09 – 2026.12",
      title: "AICS Undergraduate Researcher",
      meta: "AICS",
      description:
        "연구실 외부 홈페이지의 화면 구현과 모바일 대응, API 연동, 배포를 맡았고, 내부 시스템에는 로그인·일정·알림 API를 연동했습니다. 교통 시뮬레이션 연구의 데이터 처리와 모델 학습, 세미나 발표에도 참여했습니다.",
      keywords: ["Research", "Data", "Frontend"],
    },
    {
      period: "2025.03 – 2025.12",
      title: "Startup Club Lead",
      meta: "Startup Club",
      description:
        "5인 팀의 리더로 AI 면접 연습 서비스를 기획하고 개발했습니다. 각자 만든 기능을 하나의 서비스로 합치지는 못했고, 이후에는 핵심 기능부터 작게 연결합니다.",
      keywords: ["PM", "Frontend", "Ideation", "Product Planning"],
    },
    {
      period: "2025.01 – 2025.12",
      title: "Leadership Staff, LikeLion Club",
      meta: "멋쟁이사자처럼",
      description:
        "프론트엔드 운영진으로 약 15명에게 프론트엔드를 가르치고 프로젝트를 멘토링했습니다.",
      keywords: ["PM", "Frontend", "Mentoring", "Collaboration"],
    },
  ],
  awards: [
    {
      title: "우수상",
      event: "2026 SCHU AI·SW Festival 연계 학과 우수작품 시상",
      category: "Project",
      date: "2026.11",
    },
    {
      title: "최우수 논문상",
      event: "2025 한국데이터사이언스학회",
      category: "Academic",
      date: "2025.12.19",
    },
    {
      title: "장려상",
      event: "2025 BLEP 데이터 활용 경진대회",
      category: "Competition",
      date: "2025.11.20",
    },
  ],
  certifications: [
    {
      name: "정보처리기사",
      type: "국가기술자격",
      date: "2026.09",
      scope: ["Software Engineering", "Database", "System Design"],
    },
  ],
  publications: [
    {
      title: "시계열 데이터 분석 기반 서울시 교통·소음 예측 및 원인 분석 플랫폼 개발",
      venue: "한국데이터사이언스학회 동계",
      type: "학술 발표 논문",
      year: "2025",
      keywords: ["교통소음", "CatBoost", "도시환경"],
      href: "/data/docs/thesis/2025박성진데이터사이언스학회동계.pdf",
    },
    {
      title: "SUMO 기반 도시 교통 시뮬레이션을 활용한 신규 도로 개설 효과 분석 시스템 설계",
      venue: "한국멀티미디어학회 추계",
      type: "학술 발표 논문",
      year: "2025",
      keywords: ["SUMO", "교통 시뮬레이션", "도로 효과"],
      href: "/data/docs/thesis/2025박성진추계한국멀티미디어학회.pdf",
    },
  ],
};

export const footerGroups = [
  ["About", "Projects", "Marketplace"],
  ["Stack", "Records", "Belief", "Contact"],
];

export const connectLinks: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/ppsssj" },
  { label: "Gmail", href: "mailto:ppssjj020222@gmail.com" },
  { label: "Naver Mail", href: "mailto:ppssjj020222@naver.com" },
];

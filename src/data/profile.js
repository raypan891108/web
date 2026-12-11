// ╔══════════════════════════════════════════════════════════════╗
// ║  個人網站資料中心 — 只要改這個檔，全站就會自動更新           ║
// ║  Edit this file to update all sections of the website.       ║
// ╚══════════════════════════════════════════════════════════════╝

export const profile = {
  name: '潘柏睿 Ray Pan',
  initials: 'RP',
  title: 'AI / Backend Engineer',
  tagline:
    '橫跨後端工程與 AI 開發的跨域整合者 — 既能用 Java 把系統穩穩交付上線，也能用 PyTorch 把模型從零訓練到部署。',
  location: '台北 · Taipei, Taiwan',
  email: 'raypan891108@gmail.com',
  github: 'https://github.com/raypan891108',
  resumeUrl: '#',                            // ← 若有 PDF 履歷，放這裡
}

// ───────── 經歷 (Experience) ─────────
export const experiences = [
  {
    role: '後端工程實習生',
    company: '精誠隨想行動科技股份有限公司',
    period: '2023/07 – 2024/06 · 1 年',
    description:
      '以 Java Spring Framework 為核心，負責 RESTful API 設計、商業邏輯實作與資料存取層開發；主動審視 SQL 查詢效能瓶頸並進行索引優化；建立 Postman API 回歸測試流程；參與 Code Review 與 PR 審查。從「需要被 review」進步到能「review 同儕 PR」的角色。',
    tags: ['Java', 'Spring', 'MySQL', 'MS SQL', 'Git', 'Postman', 'ReactJS'],
  },
  {
    role: '數學 / 生物科助教',
    company: '台中市私立才華美語短期補習班',
    period: '2019/11 – 2021/08 · 1 年 10 個月',
    description:
      '負責國高中數學與生物課後輔導，規劃個別化學習進度。培養「將複雜概念轉譯為易懂語言」的能力，後續應用於技術職場跨部門溝通情境。',
    tags: ['Teaching', 'Communication'],
  },
]

// ───────── 學歷 (Education) ─────────
export const educations = [
  {
    school: '國立臺灣師範大學 (NTNU)',
    degree: 'AI 跨域應用研究所 · 碩士在學',
    period: '2024/09 – 2026/08 (預計畢業)',
    description:
      '碩士論文方向：多環境光感測器之亮度不均勻下的電子紙顯示器影像補償 — 結合 ALS (Ambient Light Sensor) 與深度學習，解決電子紙在不均勻環境光下的顯示品質問題。延續元太產學合作之硬體背景，補強 PyTorch / TensorFlow / OpenCV 實作能力。',
  },
  {
    school: '淡江大學 (TKU)',
    degree: '資訊工程學系 · 學士',
    period: '2021/09 – 2024/07',
    description:
      '奠定軟體工程基礎；2021 淡江創新創意競賽第四名。',
  },
  {
    school: '亞洲大學 (Asia University)',
    degree: '資訊工程學系',
    period: '2019/09 – 2021/06',
    description:
      '以「瘋防治 Phone 防智」長輩記憶訓練 App 獲 2020 聯發科技數位社會創新競賽潛力獎；撰寫並申請國科會大專生研究計畫「結合區塊鏈與智能合約之影像物件版權研究」。',
  },
]

// ───────── 專案 (Projects) ─────────
// category: 'side' 是興趣作品，其餘是主要作品；image 放 public/ 底下的路徑
export const projects = [
  {
    name: 'TSIA — 台股智能分析平台',
    period: '2026/02 – 進行中 · 個人專案',
    description:
      '個人獨立開發的多服務量化分析系統。後端 FastAPI + PostgreSQL + JWT 驗證，搭配 LightGBM / scikit-learn 預測模型與 OpenAI GPT 進行新聞情緒分析；包含資料爬蟲、技術指標 (pandas-ta)、選股 screener、模型訓練/再訓練/漂移監控 (drift detection)、定時排程，以及前端視覺化介面。全站以 Docker Compose 編排 (api / db / nginx / n8n 工作流)，已迭代 7 個版本的訓練 pipeline。完整實踐「資料 → 模型 → API → 前端 → 部署」的端對端 MLOps 流程。',
    tags: [
      'FastAPI',
      'LightGBM',
      'scikit-learn',
      'PostgreSQL',
      'OpenAI GPT',
      'Docker Compose',
      'pandas-ta',
      'MLOps',
      'n8n',
      'Nginx',
    ],
    link: 'https://github.com/raypan891108/TSIA',
  },
  {
    name: 'E6 Halftone UNet — 六色電子紙 AI 半色調模型',
    period: '2026/05 – 進行中 · 研究專案',
    description:
      '把任意 RGB 影像轉成 E Ink Spectra 6 六色電子紙可顯示的半色調影像。以 U-Net + Gumbel-Softmax 讓量化步驟可微分，直接以 CIELab ΔE 為訓練目標；解碼器改用 PixelShuffle，同時解決 ConvTranspose 的棋盤偽影與 Bilinear 的過度平滑。輕量版以知識蒸餾把 95M 參數的教師模型壓成 0.43M 參數的學生模型，再做 INT8 量化（ONNX 僅 487 KB），在 Raspberry Pi 4 CPU 上 4.59 秒處理一張 1600×1200 影像，ΔE 只比教師模型高 0.31。',
    tags: [
      'PyTorch',
      'U-Net',
      'Gumbel-Softmax',
      'Knowledge Distillation',
      'ONNX Runtime',
      'INT8 Quantization',
      'Raspberry Pi',
      'E-Ink',
    ],
    link: '#',
  },
  {
    name: '智慧型彩色電子紙晶片系統開發',
    period: '產學合作 · 元太科技',
    description:
      '參與三項子議題：(1) Different FL luminance with same color tone — combine FL control with ALS sensor；(2) Improve the Dithering Quality and Color temperature uniformity；(3) Blooming Improvement and Multiple Voltage Level Driving。此產學經驗成為碩士論文研究方向（ALS + 電子紙影像補償）之延伸基礎。',
    tags: ['Embedded', 'E-Ink', 'ALS Sensor', 'Industry Collaboration'],
    link: '#',
  },
  {
    name: 'Pokemon TCG 助手',
    period: '2026/11 · 個人專案',
    description:
      '自動追蹤台灣、日本、美國三地 Pokemon TCG 的新商品、活動與比賽，台灣賽事標在互動地圖上，並可訂閱成 iPhone 行事曆。另有日本單卡價格查詢與價格提醒、卡拍拍／網拍倉庫（成本、手續費、淨利計算與 CSV 匯出）、Limitless 主流牌組推薦，新資料與報名截止會透過 Discord 推播。',
    tags: ['Node.js', 'Express', 'Web Scraping', 'node-cron', 'Vite', 'Leaflet', 'Discord Webhook'],
    link: 'https://github.com/raypan891108/pokemon-tcg-assistant',
    category: 'side',
  },
  {
    name: '3D ASCII 聖誕樹',
    period: '2026/11 · 個人作品',
    description:
      '只用一個 HTML 檔、不靠任何框架：約 20,000 個點在 Canvas 2D 上做 3D 旋轉、投影與深度測試，畫成會轉動的 ASCII 聖誕樹；Jingle Bells 由 Web Audio API 即時合成，燈光跟著節拍閃爍。在網址加上名字和祝福就能變成個人化的聖誕卡片，也能產生 QR 卡片分享。',
    tags: ['JavaScript', 'Canvas 2D', 'Web Audio API', '3D Projection', 'Creative Coding'],
    link: 'https://github.com/raypan891108/ChristmasTree',
    demo: 'https://raypan891108.github.io/ChristmasTree/',
    image: 'projects/christmas-tree.jpg',
    imageAlt: '用 ASCII 字元畫成的 3D 聖誕樹，掛著彩色燈泡，背景下著雪',
    category: 'side',
  },
  {
    name: 'TCG 戰績本 — PTCG 比賽戰績 iOS App',
    period: '2026/12 · 個人專案',
    description:
      '記錄 Pokemon TCG 比賽每一輪的對手牌組、先後攻與勝負，自動計算對各牌組的勝率，支援 BO3 規則、CSV 匯出與資料備份還原。勝率計算與 BO3 規則獨立成純 Swift 套件並撰寫單元測試，App 本身也有 UI 自動化測試。',
    tags: ['Swift', 'SwiftUI', 'SwiftData', 'iOS', 'XCTest'],
    link: '#',
    category: 'side',
  },
  {
    name: 'ClaudePulse — Claude 用量監控 macOS App',
    period: '2026/07 · 個人專案',
    description:
      '常駐在 macOS 選單列的小工具，即時顯示 Claude 訂閱方案的 5 小時 Session 與每週用量、重置倒數。深色霓虹風格介面，內建五種主題，token 存放在 macOS 鑰匙圈。',
    tags: ['Swift', 'SwiftUI', 'macOS', 'Menu Bar App', 'Keychain'],
    link: '#',
    category: 'side',
  },
  {
    name: '結合區塊鏈與智能合約之影像物件版權研究',
    period: '2021/01 – 2021/03 · 國科會大專生研究計畫申請',
    description:
      '撰寫研究計畫，獨立完成從文獻回顧、系統設計到原型實作。跨領域整合電腦視覺（影像物件辨識）+ 區塊鏈（版權不可篡改登記）+ 智能合約（自動化授權邏輯）。三個月內從零閱讀論文、設計架構、完成 prototype。',
    tags: ['Blockchain', 'Smart Contract', 'Computer Vision', 'Research'],
    link: '#',
  },
  {
    name: '瘋防治 Phone 防智 — 長輩記憶訓練 App',
    period: '2020/06 – 2020/12 · 競賽專案',
    description:
      '基於工作記憶理論設計可適性化難度調整機制；支援長輩與家人、朋友、AI 機器人多模式共玩；即時記錄遊戲軌跡，以大數據分析記憶力進步軌跡。榮獲 2020 聯發科技數位社會創新競賽「潛力獎」(< 20 / 400)。',
    tags: ['Mobile App', 'Cognitive Science', 'Big Data'],
    link: '#',
  },
]

// ───────── 技能 (Skills) ─────────
// core：實際專案或工作中主要使用、可以被深入追問的技能
// familiar：用過、做過練習或小型專案的技能
export const skillGroups = [
  {
    category: 'Backend Engineering',
    core: [
      'Java',
      'Spring Framework',
      'RESTful API Design',
      'Python',
      'FastAPI',
      'MySQL',
      'PostgreSQL',
      'SQL Query Optimization',
    ],
    familiar: ['MS SQL', 'Node.js / Express', 'Postman / API Testing'],
  },
  {
    category: 'AI / Machine Learning',
    core: [
      'PyTorch',
      'scikit-learn',
      'LightGBM',
      'OpenAI GPT API',
      'MLOps Pipeline',
      'Knowledge Distillation',
      'ONNX Runtime / INT8 Quantization',
    ],
    familiar: [
      'TensorFlow',
      'CNN / Object Detection',
      'OpenCV',
      'NLP',
      'Model Drift Monitoring',
      'Edge AI (Raspberry Pi)',
    ],
  },
  {
    category: 'Frontend & Tools',
    core: ['JavaScript', 'React', 'Git / GitHub', 'Docker Compose', 'Linux / Bash'],
    familiar: [
      'Vite',
      'Swift / SwiftUI',
      'Canvas / Web Audio API',
      'Nginx',
      'n8n Workflow',
    ],
  },
]

// ───────── 榮譽獎項 (Awards) ─────────
export const awards = [
  {
    title: '聯發科技數位社會創新競賽 — 潛力獎',
    venue: 'MediaTek',
    year: '2020',
    description:
      '以「瘋防治 Phone 防智」長輩記憶訓練 App 入圍前 20 名 / 400 隊。非單純技術獎項，評審認可其社會影響力。',
    link: '#',
  },
  {
    title: '國科會大專生研究計畫投稿',
    venue: 'NSTC Taiwan',
    year: '2021',
    description:
      '「結合區塊鏈與智能合約之影像物件版權研究」— 獨立撰寫並提出國科會大專生研究計畫申請。',
    link: '#',
  },
  {
    title: '淡江大學創新創意競賽 — 第四名',
    venue: 'Tamkang University',
    year: '2021',
    description: '校內創新創意實作競賽。',
    link: '#',
  },
]

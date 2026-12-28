import type {
  ArchitectureNode,
  ExperienceEntry,
  FeaturedProject,
  FileEntry,
  ProjectMetric,
  ProjectTradeoff,
  SectionId,
  SectionInfo,
  SkillGroup,
} from './portfolio.types';

export const portfolioLinks = {
  emailAddress: 'palpalatocangelo@gmail.com',
  email: 'mailto:palpalatocangelo@gmail.com',
  gmailCompose: 'https://mail.google.com/mail/?view=cm&fs=1&to=palpalatocangelo%40gmail.com',
  github: 'https://github.com/Angelo-Palpalatoc',
  linkedin: 'https://www.linkedin.com/in/angelo-palpalatoc/',
  cv: '/Angelo-Palpalatoc-CV.pdf',
  portfolioRepo: 'https://github.com/Angelo-Palpalatoc/Portfolio',
  secRenamerRepo:
    'https://github.com/Angelo-Palpalatoc/Automated-File-Renaming-System-Using-Optical-Character-Recognition-OCR-',
  findMeWorkerLive: 'https://findmeworker.com',
  digiLogLive: 'https://digi-log-ph.vercel.app',
  docRenameLive: 'https://doc-rename-ai.vercel.app',
  docRenameRepo: 'https://github.com/Angelo-Palpalatoc/doc-rename-ai',
} as const;

export function getEmailLinkProps(): {
  href: string;
  target?: '_blank';
  rel?: 'noreferrer';
} {
  const isTouchDevice =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: coarse), (max-width: 700px)').matches;
  if (isTouchDevice) return { href: portfolioLinks.email };
  return { href: portfolioLinks.gmailCompose, target: '_blank', rel: 'noreferrer' };
}

export const fileEntries: FileEntry[] = [
  { id: 'main', name: 'main.ino', path: 'main.ino' },
  { id: 'about', name: 'about.ino', path: 'about.ino' },
  { id: 'skills', name: 'skills.ino', path: 'skills.ino' },
  { id: 'experience', name: 'experience.ino', path: 'experience.ino' },
  { id: 'contact', name: 'contact.ino', path: 'contact.ino' },
  {
    id: 'findmeworker',
    name: 'findmeworker.ino',
    path: 'projects/findmeworker.ino',
    project: true,
  },
  { id: 'digilog', name: 'digilog.ino', path: 'projects/digilog.ino', project: true },
  { id: 'docrename', name: 'doc_rename_ai.ino', path: 'projects/doc_rename_ai.ino', project: true },
  { id: 'lighthouse', name: 'lighthouse.ino', path: 'projects/lighthouse.ino', project: true },
  { id: 'autorename', name: 'sec_renamer.ino', path: 'projects/sec_renamer.ino', project: true },
  { id: 'portfolio', name: 'portfolio.ino', path: 'projects/portfolio.ino', project: true },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'docrename',
    file: 'doc_rename_ai.ino',
    name: 'DocRename AI',
    tag: 'PYTHON · FASTAPI · AI',
    summary:
      'Review suggested filenames for scanned documents, catch duplicates and export a batch. Built with Next.js, FastAPI, OCR and optional AI assistance.',
  },
  {
    id: 'findmeworker',
    file: 'findmeworker.ino',
    name: 'FindMeWorker',
    tag: 'LIVE PRODUCTION · MAP',
    summary:
      'Compare nearby tradespeople by work samples, rates and distance. PostGIS powers search while the map keeps home addresses private.',
  },
  {
    id: 'digilog',
    file: 'digilog.ino',
    name: 'DigiLog',
    tag: 'OFFLINE-FIRST PWA',
    summary:
      'Warehouse gate digital logbook PWA with on-device PH ID OCR (Tesseract.js), EXIF-stripped rider photo proof, IndexedDB, and safe .xlsx export.',
  },
  {
    id: 'lighthouse',
    file: 'lighthouse.ino',
    name: 'Lighthouse',
    tag: 'WORK PROJECT',
    work: true,
    summary:
      'Generative AI claims workspace using LLM streaming chat and RAG grounded in uploaded documents for accurate, source-backed guidance.',
  },
  {
    id: 'autorename',
    file: 'sec_renamer.ino',
    name: 'Sec Renamer',
    tag: 'ANDROID · OFFLINE OCR',
    summary:
      'Offline-first Kotlin & Compose Multiplatform app for on-device ML Kit OCR and safe batch document renaming.',
  },
  {
    id: 'portfolio',
    file: 'portfolio.ino',
    name: 'Room Portfolio',
    tag: 'INTERACTIVE WEB',
    summary:
      'Cursor-driven room-to-monitor portfolio built with React, TypeScript, Tailwind CSS, and CSS projective homography.',
  },
];

export const sectionInfo: Record<SectionId, SectionInfo> = {
  main: {
    section: 'main.ino',
    tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'GenAI / RAG'],
    meta: [
      ['role', 'Full-Stack & AI Engineer'],
      ['location', 'Santa Maria, PH'],
      ['status', 'Available'],
    ],
  },
  about: {
    section: 'about.ino',
    tech: ['React', 'TypeScript', 'Tailwind', 'Python', 'FastAPI'],
    meta: [
      ['degree', 'B.S. Cpt. Eng.'],
      ['school', 'PUP Santa Maria'],
      ['years', '2021–2025'],
    ],
  },
  skills: {
    section: 'skills.ino',
    tech: ['TypeScript', 'React', 'FastAPI', 'PostgreSQL', 'Kotlin', 'ML Kit OCR'],
    meta: [
      ['areas', '7 groups'],
      ['AI', 'workflow integration'],
      ['mobile', 'offline-first OCR'],
    ],
  },
  experience: {
    section: 'experience.ino',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Git', 'Jira'],
    meta: [
      ['roles', '4'],
      ['latest', 'Aug 2026–Present'],
      ['mode', 'Full-Stack'],
    ],
  },
  contact: {
    section: 'contact.ino',
    tech: ['Email', 'CV (PDF)', 'LinkedIn', 'GitHub'],
    meta: [
      ['email', 'palpalatocangelo@gmail.com'],
      ['timezone', 'GMT+8'],
      ['status', 'Available'],
    ],
  },
  findmeworker: {
    section: 'projects/findmeworker.ino',
    tech: ['Next.js 15', 'TypeScript', 'Supabase', 'PostGIS', 'Leaflet', 'Sharp'],
    meta: [
      ['status', 'Live production'],
      ['url', 'findmeworker.com'],
      ['source', 'Private repo'],
    ],
  },
  digilog: {
    section: 'projects/digilog.ino',
    tech: ['Next.js 15', 'TypeScript', 'IndexedDB', 'Tesseract.js', 'PWA', 'XLSX'],
    meta: [
      ['status', 'Live PWA'],
      ['mode', '100% offline-first'],
      ['source', 'Private repo'],
    ],
  },
  docrename: {
    section: 'projects/doc_rename_ai.ino',
    tech: ['Next.js', 'FastAPI', 'Python', 'RapidOCR', 'PyMuPDF', 'LLM Fallback'],
    meta: [
      ['status', 'Live + Open Source'],
      ['pipeline', 'Rules + LLM'],
      ['stack', 'TS + Python'],
    ],
  },
  lighthouse: {
    section: 'projects/lighthouse.ino',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'LLM / GenAI', 'RAG'],
    meta: [
      ['status', 'Work project'],
      ['role', 'Full-stack / AI integration'],
      ['links', 'Private (NDA)'],
    ],
  },
  autorename: {
    section: 'projects/sec_renamer.ino',
    tech: ['Kotlin', 'Compose', 'ML Kit OCR', 'Offline processing'],
    meta: [
      ['status', 'Personal project'],
      ['role', 'Android app'],
      ['mode', 'Interactive demo'],
    ],
  },
  portfolio: {
    section: 'projects/portfolio.ino',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vitest', 'Projective transforms'],
    meta: [
      ['status', 'Personal project'],
      ['role', 'Design and development'],
      ['inspiration', 'Henry Heffernan'],
    ],
  },
};

export const sourceLineNumber: Record<SectionId, number> = {
  main: 17,
  about: 38,
  skills: 96,
  experience: 74,
  contact: 5,
  findmeworker: 102,
  digilog: 118,
  docrename: 134,
  lighthouse: 148,
  autorename: 162,
  portfolio: 176,
};

export const heroStack = [
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'FastAPI',
  'Node.js',
  'PostgreSQL / PostGIS',
  'GenAI / RAG',
  'Docker',
];

export const findMeWorkerStack = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL + PostGIS',
  'Row-Level Security (RLS)',
  'Leaflet',
  'Sharp (WebP)',
  'Zod',
  'Vitest',
];

export const findMeWorkerMetrics: ProjectMetric[] = [
  { value: 'Live', label: 'Production deployment at findmeworker.com' },
  { value: 'PostGIS', label: 'Spatial nearby-worker RPC & coverage presets' },
  { value: 'RLS', label: 'Least-privilege Postgres policies & server writes' },
  { value: '320px', label: 'Sharp EXIF-stripped WebP thumbnail pipeline' },
];

export const findMeWorkerTradeoffs: ProjectTradeoff[] = [
  {
    title: 'Server-mediated writes & least-privilege RLS over direct client mutations',
    text: 'Locking down direct Storage, report, and photo writes behind validated server routes and PostgreSQL RPCs (with atomic 20-photo caps and CHECK constraints) prevents abuse and protects worker privacy without sacrificing UX speed.',
  },
  {
    title: 'Single-RTT spatial RPC with embedded thumbnails over N+1 photo queries',
    text: 'Embedding top-3 320px WebP preview thumbnails directly in the PostGIS search_workers_nearby RPC keeps map and directory browsing fast on mobile data in the Philippines.',
  },
];

export const findMeWorkerArchitecture: ArchitectureNode[] = [
  {
    label: 'Next.js 15 + React 19 + Leaflet UI',
    detail: 'Trade filter, map view, and visual work-photo directory',
    relation: 'calls validated route handlers',
  },
  {
    label: 'Next.js Route Handlers + Zod + Sharp',
    detail: 'Input validation, EXIF stripping, and 320px WebP thumbnails',
    relation: 'writes via scoped RPCs',
  },
  {
    label: 'Supabase Auth + PostgreSQL + PostGIS',
    detail: 'RLS-enforced tables, privacy location offsets, and spatial RPCs',
    relation: 'serves optimized media',
  },
  {
    label: 'Supabase Storage (work-photos)',
    detail: 'Public CDN image delivery with bucket listing disabled',
  },
];

export const digiLogStack = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'Offline PWA',
  'IndexedDB',
  'Tesseract.js (On-Device OCR)',
  'Canvas API',
  'Zero-Dependency .xlsx Export',
  'Vitest',
];

export const digiLogMetrics: ProjectMetric[] = [
  { value: '100%', label: 'Offline-first browser & IndexedDB runtime' },
  { value: '0 KB', label: 'ID photos persisted (RAM-only OCR)' },
  { value: 'PH IDs', label: 'LTO License, PhilSys, UMID & Passport MRZ' },
  { value: '.xlsx', label: 'Sanitized daily Excel export & roster import' },
];

export const digiLogTradeoffs: ProjectTradeoff[] = [
  {
    title: 'RAM-only ID OCR & auto-expiring rider photos for PH DPA (RA 10173)',
    text: 'Processing rear-camera ID scans strictly in memory and stripping EXIF/GPS metadata from auto-expiring rider verification photos (3–30 day retention) keeps warehouse gates compliant and fast without cloud dependencies.',
  },
  {
    title: 'Zero-dependency .xlsx exporter with formula-injection sanitization',
    text: 'Generating daily gate spreadsheets locally with cell sanitization avoids heavy third-party spreadsheet bundles and blocks CSV/Excel formula-injection payloads on supervisor exports.',
  },
];

export const digiLogArchitecture: ArchitectureNode[] = [
  {
    label: 'Guard Gate UI (Next.js PWA)',
    detail: 'Rear-camera ID scan, returning-rider autofill, and repeat-entry guard',
    relation: 'runs local OCR in browser',
  },
  {
    label: 'Tesseract.js + Optical Diagnostics',
    detail: 'On-device PH ID text extraction with blur/glare feedback',
    relation: 'captures resized rider proof',
  },
  {
    label: 'Canvas Pipeline + IndexedDB Store',
    detail: 'EXIF-stripped photos, auto-purge retention, and QuotaExceeded fallback',
    relation: 'exports supervisor reports',
  },
  {
    label: 'Supervisor Mode + Safe .xlsx Engine',
    detail: 'PIN-protected log preview, sorting, roster import, and Excel download',
  },
];

export const docRenameStack = [
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Python 3.12',
  'FastAPI',
  'Pydantic v2',
  'PyMuPDF',
  'RapidOCR (ONNX)',
  'Structured LLM Fallback',
  'PyTest',
];

export const docRenameMetrics: ProjectMetric[] = [
  { value: 'SHA-256', label: 'Content hashing for instant duplicate detection' },
  { value: 'Hybrid', label: 'Deterministic rules first, LLM fallback on ambiguity' },
  { value: 'ONNX', label: 'Local RapidOCR + PyMuPDF with zero OS binaries' },
  { value: 'ZIP', label: 'Source-preserving batch export with collision numbering' },
];

export const docRenameTradeoffs: ProjectTradeoff[] = [
  {
    title: 'Deterministic rules & bounded OSA matching before LLM calls',
    text: 'Resolving high-confidence corporate documents with local PyMuPDF/RapidOCR and deterministic clause rules keeps latency and token cost near zero, invoking Gemini/OpenAI/Ollama only on low-confidence edge cases.',
  },
  {
    title: 'Typed httpx + Pydantic v2 validation over heavy agent frameworks',
    text: 'Validating optional LLM structured outputs directly with Pydantic v2 keeps the FastAPI backend predictable, easy to benchmark, and fully functional in 100% local offline mode without an API key.',
  },
];

export const docRenameArchitecture: ArchitectureNode[] = [
  {
    label: 'Next.js + TypeScript Workspace',
    detail: 'Multipart batch upload, confidence review, and rename controls',
    relation: 'sends documents via REST',
  },
  {
    label: 'FastAPI (Python 3.12) + SHA-256',
    detail: 'Deduplication, PyMuPDF text extraction, and RapidOCR ONNX',
    relation: 'matches rules & registry',
  },
  {
    label: 'Deterministic Parser + Optional LLM Fallback',
    detail: 'Bounded OSA company matching + Pydantic-validated Gemini/OpenAI/Ollama',
    relation: 'packages verified bytes',
  },
  {
    label: 'Source-Preserving ZIP Exporter',
    detail: 'Cross-platform filename sanitization and deterministic collision numbering',
  },
];

export const lighthouseStack = [
  'React',
  'TypeScript',
  'Jotai',
  'Tailwind CSS',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'REST APIs',
  'Generative AI',
  'Streaming chat',
  'LLM assistant',
  'Retrieval-Augmented Generation (RAG)',
  'AI document extraction',
];

export const lighthouseMetrics: ProjectMetric[] = [
  { value: '156', label: 'Commits shipped across UI & API' },
  { value: '10+', label: 'Workspace views & feature modules' },
  { value: '19', label: 'Custom React data & workflow hooks' },
  { value: '26', label: 'Backend & PostgreSQL model files' },
];

export const lighthouseTradeoffs: ProjectTradeoff[] = [
  {
    title: 'ZIP-in-chat vs. unpacked Documents view',
    text: 'Showing an uploaded ZIP as a single archive inside the chat thread kept conversations clean, while unpacking individual files inside the Documents tab let adjusters preview, recategorize, or soft-delete specific records without losing context.',
  },
  {
    title: 'Explicit processing states & provenance separation',
    text: 'Color-coded processing, completion, and failure indicators prevented duplicate uploads on slow extractions. Across the 8-service architecture, separating machine-extracted suggestions from verified claim facts kept AI assistance helpful without silently overwriting authoritative records.',
  },
];

export const secRenameStack = [
  'Kotlin Multiplatform',
  'Compose Multiplatform',
  'ML Kit OCR',
  'Offline-first processing',
  'Single and batch workflow',
];

export const secRenamerMetrics: ProjectMetric[] = [
  { value: '23', label: 'Kotlin multiplatform & Android files' },
  { value: '17', label: 'Automated unit & workflow test suites' },
  { value: '30', label: 'Synthetic OCR & edge-case fixtures' },
  { value: '100%', label: 'On-device processing, zero cloud upload' },
];

export const secRenamerTradeoffs: ProjectTradeoff[] = [
  {
    title: 'On-device ML Kit OCR over cloud OCR',
    text: 'Financial certificates contain sensitive corporate data and often run on restricted networks. Running OCR and company matching locally eliminates network latency and privacy risk at the cost of extra rule-based normalization for noisy scans.',
  },
  {
    title: 'Non-destructive verified copies over in-place rename',
    text: 'Writing a verified copy to the chosen export folder with duplicate checks keeps original scans intact for audit trails, preventing accidental data loss if OCR misreads a damaged page.',
  },
];

export const roomPortfolioStack = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'CSS',
  'Vite',
  'Vitest',
  'Web Audio API',
  'Projective transforms',
  'Responsive interaction',
];

export const roomPortfolioTradeoffs: ProjectTradeoff[] = [
  {
    title: 'Dual-monitor CSS 3D homography over Three.js / WebGL',
    text: 'Projecting a 1280px desktop and a live interactive portrait CV onto calibrated physical monitor corners with CSS 3D matrices keeps real DOM text razor-sharp, scrolling native, and keyboard accessibility intact without a heavy WebGL runtime.',
  },
  {
    title: 'Staged WebP assets, code splitting & synthesized Web Audio',
    text: 'Converting the room and desktop wallpaper to WebP, lazy-loading the Arduino IDE, and synthesizing tactile UI clicks with the Web Audio API (zero external audio files) keep initial load light while preserving a responsive, tactile desk experience.',
  },
];

export const lighthouseArchitecture: ArchitectureNode[] = [
  {
    label: 'React + TypeScript — Web app UI',
    detail: 'Responsive claim workspace',
    relation: 'calls Portal API',
  },
  {
    label: 'Python + FastAPI — Portal API',
    detail: 'Document and chat endpoints',
    relation: 'reads and writes data',
  },
  {
    label: 'PostgreSQL + Object Storage',
    detail: 'Claims, metadata, and document files',
    relation: 'provides evidence context',
  },
  {
    label: 'AI extraction + Retrieval-Augmented Generation (RAG)',
    detail: 'Grounded document evidence',
    relation: 'streams assistant responses',
  },
  { label: 'LLM assistant + streaming chat', detail: 'Guided explanations and questions' },
];

export const secRenameArchitecture: ArchitectureNode[] = [
  {
    label: 'Compose Multiplatform / Kotlin',
    detail: 'Single and batch document UI',
    relation: 'updates workflow state',
  },
  {
    label: 'Kotlin ViewModel + StateFlow',
    detail: 'Source, review, and save state',
    relation: 'reads selected documents',
  },
  {
    label: 'Android ContentResolver + on-device OCR',
    detail: 'Local text extraction',
    relation: 'matches names and rules',
  },
  {
    label: 'Company matching + SEC filename rules',
    detail: 'Suggested document names',
    relation: 'queues work and progress',
  },
  {
    label: 'Kotlin coroutines + batch queue',
    detail: 'Single and batch coordination',
    relation: 'writes a verified copy',
  },
  { label: 'ExportStore + CopyIntegrity', detail: 'Duplicate checks and safe device export' },
];

export const roomPortfolioArchitecture: ArchitectureNode[] = [
  {
    label: 'React + TypeScript + Vite',
    detail: 'Application shell and state',
    relation: 'updates camera pose',
  },
  {
    label: 'Camera pose + projection math',
    detail: 'Monitor alignment and zoom',
    relation: 'drives room and desk views',
  },
  {
    label: 'CSS transforms + responsive interaction',
    detail: 'Cursor, touch, and keyboard behavior',
    relation: 'loads the portfolio runtime',
  },
  {
    label: 'React + typed portfolio state',
    detail: 'Arduino IDE components and content',
    relation: 'opens embedded projects',
  },
  { label: 'Embedded React project demos', detail: 'Sec Renamer and interactive showcases' },
];

export const productionSkills: SkillGroup[] = [
  {
    label: 'LANGUAGES',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3', 'Kotlin'],
  },
  {
    label: 'FRONTEND',
    items: ['React', 'Next.js', 'Redux Toolkit', 'Jotai', 'Tailwind CSS', 'PWA / IndexedDB'],
  },
  {
    label: 'BACKEND & APIS',
    items: ['FastAPI', 'Node.js', 'REST APIs', 'Server-Sent Events (SSE)', 'Pydantic v2', 'Zod'],
  },
  {
    label: 'DATA & SECURITY',
    items: ['PostgreSQL', 'PostGIS', 'Supabase (RLS)', 'Relational data modeling'],
  },
  {
    label: 'AI / OCR',
    items: [
      'LLM / RAG workflows',
      'RapidOCR (ONNX)',
      'Tesseract.js',
      'ML Kit OCR',
      'Streaming chat',
    ],
  },
  {
    label: 'QA & DEVOPS',
    items: ['Playwright', 'Vitest', 'PyTest', 'Docker', 'Git / GitHub Actions', 'Vercel'],
  },
  {
    label: 'PERFORMANCE',
    items: ['Code splitting', 'Lazy loading', 'WebP / Sharp pipelines', 'Offline-first caching'],
  },
];

export const workingKnowledge = [
  'Django',
  'Flask',
  'Express',
  'Kubernetes',
  'Embeddings',
  'Compose Multiplatform',
];

export const experienceEntries: ExperienceEntry[] = [
  {
    role: 'Independent Software Engineer',
    company: 'Personal & Production Projects',
    dates: 'August 2026 – Present',
    bullets: [
      'Shipped FindMeWorker (findmeworker.com), a live hyper-local skilled trades map directory built with Next.js 15, TypeScript, Supabase/PostGIS, strict RLS security policies, Leaflet, and a Sharp WebP thumbnail pipeline',
      'Built DigiLog (digi-log-ph.vercel.app), a 100% offline-first warehouse gate logbook PWA with on-device Tesseract.js PH ID OCR, EXIF-stripped auto-expiring rider photos, IndexedDB, and sanitized .xlsx export',
      'Engineered DocRename AI (doc-rename-ai.vercel.app), a hybrid Next.js + FastAPI (Python) OCR and auto-renaming workspace using SHA-256 deduplication, PyMuPDF + RapidOCR, deterministic rules, and optional structured LLM fallback',
      'Built Sec Renamer (Kotlin & Compose Multiplatform offline Android OCR app) and this interactive 3D Room Portfolio with calibrated CSS projective monitor mapping',
    ],
  },
  {
    role: 'Software Engineer (Freelance)',
    company: 'Ally Public Adjusting (US-Based)',
    dates: 'October 2025 – October 2026',
    bullets: [
      'Owned frontend implementation across 10+ workspace views, 19 custom data hooks, and Jotai global state for a real-time chat and insurance claims document platform (156 commits)',
      'Delivered multi-claim switching, multi-channel file and ZIP archive uploads, 30-day soft-delete recovery, per-claim Action Plans, and an editable Letter Builder auto-filled from extracted claim data',
      'Contributed across 26 FastAPI Portal API, SQLAlchemy PostgreSQL model, and async helper files to connect frontend workflows to persistent claim state',
      'Used AI-assisted engineering workflows with disciplined self-review and testing to accelerate delivery while maintaining clean, modular code',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Hooli Software (US-Based)',
    dates: 'August – October 2024',
    bullets: [
      'Built a responsive web application in React and TypeScript',
      'Translated Figma designs into consistent, functional interfaces across devices',
      'Worked in an agile team using Git, sprint planning, and code review',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Hooli Software (US-Based)',
    dates: 'August – September 2023',
    bullets: [
      'Completed an intensive 1-month training program in the company stack (React, TypeScript, HTML, CSS)',
      'Resolved minor to moderate design implementation issues of increasing complexity',
      'Worked directly with senior developers on code quality and project workflow',
    ],
  },
];

export const honorsAndCertifications = [
  {
    kicker: 'ACADEMIC HONOR',
    title: 'Cum Laude — B.S. Computer Engineering',
    detail: 'Polytechnic University of the Philippines (2021–2025)',
  },
  {
    kicker: 'ROBOTICS AWARDS',
    title: '2× Arduino Crafting Winner',
    detail: 'Champion (2025) & 1st Place (2024)',
  },
  {
    kicker: 'CERTIFICATIONS',
    title: 'Passed ISC2 Cybersecurity',
    detail: 'Civil Service Eligible (Professional)',
  },
] as const;

export const aboutProjects = [
  {
    title: 'FINDMEWORKER',
    text: 'A live hyper-local skilled trades visual directory and map (findmeworker.com) built with Next.js 15, TypeScript, Supabase/PostGIS, strict RLS security policies, and a Sharp WebP thumbnail pipeline.',
  },
  {
    title: 'DIGILOG',
    text: 'An offline-first warehouse gate digital logbook PWA (digi-log-ph.vercel.app) featuring RAM-only PH ID OCR via Tesseract.js, EXIF-stripped rider photo proof, IndexedDB storage, and safe .xlsx export.',
  },
  {
    title: 'DOCRENAME AI',
    text: 'A hybrid Next.js + FastAPI document OCR and intelligent auto-renaming workspace combining SHA-256 deduplication, PyMuPDF + RapidOCR, deterministic rules, and optional structured LLM fallback.',
  },
  {
    title: 'LIGHTHOUSE',
    text: 'I owned frontend delivery across 10+ views, contributed to FastAPI and PostgreSQL layers, and built workflows for a Generative AI LLM assistant using RAG grounded in uploaded claim documents to prevent hallucinations.',
  },
];

export const practiceItems = [
  {
    title: 'User-first thinking',
    text: 'I understand the user journey and business rules before building, then design the simplest path through the product.',
  },
  {
    title: 'End-to-end delivery',
    text: 'I connect the interface, API, database, and processing logic into one clear user flow.',
  },
  {
    title: 'Visible system feedback',
    text: 'I show loading, progress, streaming, success, and error states so users can understand what the system is doing.',
  },
  {
    title: 'Privacy by design',
    text: 'I keep sensitive document workflows local when possible and preserve original files throughout the process.',
  },
  {
    title: 'Responsive component design',
    text: 'I build reusable interfaces for desktop, touch, keyboard, and mobile experiences.',
  },
  {
    title: 'Performance-focused implementation',
    text: 'I use lightweight components, lazy loading, code splitting, and optimized assets to keep the experience responsive.',
  },
  {
    title: 'Practical validation',
    text: 'I test realistic samples, edge cases, responsive behavior, and file integrity before delivery.',
  },
  {
    title: 'Architecture communication',
    text: 'I document responsibilities, data flow, and technology choices so systems are easier to understand and maintain.',
  },
];

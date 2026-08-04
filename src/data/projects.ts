import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: "employee-sentiment-analysis",
    slug: "employee-sentiment-analysis",
    title: "Employee Sentiment Analysis",
    tagline: "AI-driven NLP system extracting real-time workforce sentiment insights.",
    category: "AI/ML",
    description: "Natural language processing machine learning model designed to analyze workplace communications, identify emotional trends, and generate operational morale metrics.",
    longDescription: "Employee Sentiment Analysis addresses HR decision-making bottlenecks by processing internal feedback surveys, chat logs, and review channels using customized VADER and Transformer-based NLP pipelines. It converts unstructured textual sentiment into quantitative, actionable dashboard intelligence.",
    problemStatement: "Organizations frequently rely on periodic manual surveys that suffer from low participation rates and latency. HR teams lack real-time visibility into emerging burnout, team friction, or leadership feedback.",
    architecture: [
      "Text Preprocessing: Tokenization, Stopword Removal, Lemmatization via NLTK",
      "Feature Engineering: TF-IDF vectorization & VADER sentiment scoring",
      "Model Training: Scikit-Learn Logistic Regression & Random Forest classifiers",
      "Analytics Pipeline: Pandas data aggregation & Matplotlib visual rendering"
    ],
    features: [
      "Real-time feedback sentiment scoring (Positive, Neutral, Negative)",
      "Automated key phrase extraction & topic clustering",
      "Interactive visual analytics reports and trend charts",
      "Customizable thresholds for HR intervention alerts"
    ],
    techStack: ["Python", "NLTK", "Pandas", "Scikit-Learn", "Matplotlib", "FastAPI"],
    githubUrl: "https://github.com/shubhammadaye/employee-sentiment-analysis",
    liveUrl: "https://employee-sentiment.vercel.app",
    image: "/images/projects/sentiment-analysis.webp",
    featured: true,
    metrics: [
      { label: "Accuracy", value: "94.2%" },
      { label: "Processing Speed", value: "< 120ms/text" },
      { label: "Dataset Size", value: "50k+ entries" }
    ],
    challenges: [
      "Handling ambiguous workplace sarcasm and industry-specific terminology in feedback data.",
      "Optimizing NLP pipeline execution to maintain sub-second analysis latency."
    ],
    lessonsLearned: [
      "Ensemble modeling combining lexicon-based VADER scores with supervised classifiers yields superior sentiment granularity.",
      "Data preprocessing cleanliness directly dictates downstream classification precision."
    ]
  },
  {
    id: "certificate-verification-system",
    slug: "certificate-verification-system",
    title: "Certificate Verification System",
    tagline: "Blockchain-backed decentralized credentials & document verification network.",
    category: "Blockchain",
    description: "Tamper-proof academic and professional certificate issuance and verification protocol built on Ethereum smart contracts.",
    longDescription: "The Certificate Verification System eliminates credential fraud by enabling institutions to issue cryptographic certificate hashes directly to the Ethereum blockchain. Verification relies on immutable smart contracts, allowing employers to validate document authenticity in seconds without central authorities.",
    problemStatement: "Forged credentials and fraudulent diplomas cause significant financial and reputational risk to employers and educational institutions. Verification processes traditionally require manual background checks taking weeks.",
    architecture: [
      "Smart Contracts: Solidity contracts compiled & deployed using Hardhat",
      "Decentralized Storage: IPFS for immutable document storage and metadata hashing",
      "Frontend UI: Next.js App Router with Ethers.js / Web3.js provider integration",
      "Backend Cache: Node.js & Express server with MongoDB for rapid off-chain indexing"
    ],
    features: [
      "Instant 1-click QR code and hash verification for employers",
      "Batch certificate minting dashboard for university administrators",
      "Cryptographic tamper prevention guaranteeing zero record alteration",
      "Web3 wallet authentication & permissioned issuer access"
    ],
    techStack: ["Ethereum", "Solidity", "Hardhat", "Next.js", "Node.js", "MongoDB", "Ethers.js"],
    githubUrl: "https://github.com/shubhammadaye/certificate-verification-system",
    liveUrl: "https://cert-verify.vercel.app",
    image: "/images/projects/cert-verify.webp",
    featured: true,
    metrics: [
      { label: "Verification Time", value: "Instant (< 2s)" },
      { label: "Fraud Prevention", value: "100% Immutable" },
      { label: "Gas Cost Optimized", value: "~40% saving" }
    ],
    challenges: [
      "Optimizing Solidity smart contract gas fees for high-volume institutional batch issuance.",
      "Creating an accessible Web2-like user experience for non-crypto native verifiers."
    ],
    lessonsLearned: [
      "Storing document hashes rather than full files on-chain dramatically reduces gas overhead while preserving mathematical proof of integrity."
    ]
  },
  {
    id: "rail-connect",
    slug: "rail-connect",
    title: "Rail Connect",
    tagline: "Scalable railway reservation engine & passenger portal.",
    category: "Full Stack",
    description: "Comprehensive train ticket reservation platform featuring live train tracking, seat matrix management, and administrative logistics tools.",
    longDescription: "Rail Connect is a full-stack web application designed for high-concurrency railway bookings. It features transactional seat allocation, automated ticket PDF generation, and an administrative control panel for schedule updates and train inventory management.",
    problemStatement: "Legacy booking platforms suffer from seat double-booking risks, clunky interfaces, and poor mobile responsiveness during peak reservation windows.",
    architecture: [
      "Frontend: Next.js 15 Server Components & Tailwind CSS",
      "ORM & Database: Prisma ORM with SQLite (development) and PostgreSQL (production)",
      "Authentication: NextAuth.js JWT authentication with role-based access control",
      "State & Engine: Concurrency locks preventing simultaneous seat double-booking"
    ],
    features: [
      "Interactive coach seat selection matrix",
      "Real-time ticket availability and schedule filter",
      "Automated e-ticket generation with scannable QR code",
      "Comprehensive Admin portal for route and train management"
    ],
    techStack: ["Next.js", "Node.js", "Prisma", "SQLite", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com/shubhammadaye/rail-connect",
    liveUrl: "https://rail-connect.vercel.app",
    image: "/images/projects/rail-connect.webp",
    featured: true,
    metrics: [
      { label: "Booking Speed", value: "< 1.5s" },
      { label: "Seat Accuracy", value: "100% Concurrency Safe" },
      { label: "UI Response", value: "60 FPS smooth" }
    ],
    challenges: [
      "Handling concurrent database transactions during peak seat selection without race conditions.",
      "Designing a clean, intuitive seat layout map responsive across mobile screens."
    ],
    lessonsLearned: [
      "Prisma transaction API provides robust isolation levels critical for ticketing platforms."
    ]
  },
  {
    id: "datalens",
    slug: "datalens",
    title: "DataLens",
    tagline: "Interactive business analytics & instant data visualization dashboard.",
    category: "Data Science",
    description: "Web application empowering non-technical users to drag-and-drop Excel files and instantly receive dynamic charts, statistical summaries, and AI insights.",
    longDescription: "DataLens simplifies data exploration by transforming raw XLSX and CSV files into interactive charts and key performance indicators. Built for business analysts and researchers, it offers customizable visualization widgets, data cleaning filters, and summary statistics.",
    problemStatement: "Non-technical business teams waste hours creating manual charts in spreadsheet software, lacking rapid exploratory data analysis tools.",
    architecture: [
      "Parsing Engine: SheetJS (XLSX) in-browser Web Worker parsing",
      "Visualization: Chart.js & Recharts dynamic canvas engines",
      "Statistics Core: Custom JS data aggregation (Mean, Median, Standard Dev, Variance)",
      "UI Layer: React 19 glassmorphic dashboard with dark mode visualization presets"
    ],
    features: [
      "Drag-and-drop Excel/CSV upload with auto header detection",
      "Dynamic chart generator (Bar, Line, Pie, Scatter, Heatmap)",
      "Automated statistical anomaly and summary generation",
      "One-click dashboard export to high-resolution PNG & PDF"
    ],
    techStack: ["React", "Next.js", "TypeScript", "Chart.js", "Tailwind CSS", "SheetJS"],
    githubUrl: "https://github.com/shubhammadaye/datalens",
    liveUrl: "https://datalens-analytics.vercel.app",
    image: "/images/projects/datalens.webp",
    featured: true,
    metrics: [
      { label: "File Parse Time", value: "< 300ms for 100k rows" },
      { label: "Charts Supported", value: "8+ Types" },
      { label: "Zero Server Storage", value: "100% Privacy Preserved" }
    ],
    challenges: [
      "Parsing massive multi-megabyte Excel files directly in the browser without freezing the UI thread.",
      "Automatically detecting column data types (numeric, dates, categories) accurately."
    ],
    lessonsLearned: [
      "Offloading file parsing to Browser Web Workers ensures smooth 60fps animations regardless of dataset scale."
    ]
  },
  {
    id: "airbnb-clone",
    slug: "airbnb-clone",
    title: "Airbnb Clone",
    tagline: "Full-featured property rental marketplace with interactive maps & booking.",
    category: "Full Stack",
    description: "Modern travel accommodation application with map-based property search, reservation system, host listing creation, and user reviews.",
    longDescription: "An end-to-end accommodation booking platform inspired by Airbnb. Users can search properties using interactive location maps, filter by price range and amenities, make date-range reservations, and publish their own property listings.",
    problemStatement: "Demonstrating high-complexity web architecture combining geolocation APIs, complex state management, date range picker logic, and dynamic image upload pipelines.",
    architecture: [
      "Frontend: Next.js App Router with Server Components for SEO & fast initial load",
      "Map Integration: Leaflet / Mapbox GL interactive map tiles",
      "Database & Auth: Prisma ORM with PostgreSQL & NextAuth OAuth integrations",
      "Media Pipeline: Cloudinary media upload API"
    ],
    features: [
      "Interactive map search with dynamic location markers",
      "Date range availability picker & instant reservation engine",
      "Host listing creation modal with image dropzone",
      "Favorite property wishlist and review rating system"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "MongoDB", "Leaflet", "NextAuth"],
    githubUrl: "https://github.com/shubhammadaye/airbnb-clone",
    liveUrl: "https://airbnb-clone-shubham.vercel.app",
    image: "/images/projects/airbnb-clone.webp",
    featured: true,
    metrics: [
      { label: "Page Load Speed", value: "< 0.8s" },
      { label: "Map Render Speed", value: "Smooth 60 FPS" },
      { label: "Lighthouse Score", value: "98/100" }
    ],
    challenges: [
      "Synchronizing property list filters with live interactive map bounds efficiently.",
      "Managing complex date range overlap validation during bookings."
    ],
    lessonsLearned: [
      "Utilizing URL query parameters as the single source of truth for map filters enables effortless sharing and bookmarking."
    ]
  }
];

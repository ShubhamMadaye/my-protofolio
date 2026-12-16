import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: "self-healing-ai-execution-engine",
    slug: "self-healing-ai-execution-engine",
    title: "Self-Healing AI Execution Engine",
    tagline: "Autonomous workflow execution, failure classification, recovery strategies, and safe aborts.",
    category: "AI/ML",
    description: "AI Engineering & Agentic Systems backend featuring autonomous workflow execution, failure classification, recovery strategies, and safe aborts.",
    longDescription: "Self-Healing AI Execution Engine is an agentic backend system designed to handle autonomous workflow execution with structured failure classification, automated recovery strategies, and safe abort mechanisms.",
    problemStatement: "Autonomous AI workflows often fail silently or loop indefinitely when encountering tool errors, API timeouts, or malformed outputs.",
    architecture: [
      "Execution Engine: Autonomous workflow runner with state tracking",
      "Failure Classifier: Structured error categorization and recovery routing",
      "Safety Layer: Deterministic safe-abort and fallback mechanisms"
    ],
    features: [
      "Autonomous workflow execution",
      "Failure classification and recovery strategies",
      "Safe abort guardrails",
      "Comparative benchmarks documented across 40 scenarios and 20 iterations"
    ],
    techStack: ["Python", "AI Agents", "Backend", "Workflow Orchestration"],
    githubUrl: "https://github.com/ShubhamMadaye/Self-Healing-AI-Execution-Engine",
    image: "/images/projects/self-healing-engine.webp",
    featured: true,
    challenges: [
      "Classifying transient vs. terminal failures without masking root-cause errors.",
      "Designing safe abort thresholds to prevent runaway execution loops."
    ],
    lessonsLearned: [
      "Explicit failure taxonomies and bounded retry policies are essential for reliable agentic systems."
    ]
  },
  {
    id: "cognicompanion",
    slug: "cognicompanion",
    title: "CogniCompanion",
    tagline: "Integrated elderly medication adherence and medication safety support platform.",
    category: "AI/ML",
    description: "Status: Implemented. An integrated elderly medication adherence and medication safety support platform combining a Kotlin & Jetpack Compose Android app, FastAPI backend, PostgreSQL + pgvector, and a React + TypeScript caregiver portal.",
    longDescription: "CogniCompanion is a full-stack healthcare support platform designed to improve medication adherence and safety for elderly patients. It pairs an accessible Kotlin and Jetpack Compose Android application with a FastAPI backend, PostgreSQL with pgvector for semantic retrieval, and a React + TypeScript caregiver portal with doctor connectivity and WhatsApp integration.",
    problemStatement: "Elderly patients managing multiple prescriptions face high risks of missed doses, scheduling confusion, and unsafe drug interactions, while caregivers and doctors lack real-time visibility.",
    architecture: [
      "Mobile Client: Kotlin & Jetpack Compose Android application",
      "Backend API: FastAPI service with medication safety rules engine",
      "Database & Vector Store: PostgreSQL with pgvector",
      "Caregiver Portal: React & TypeScript web dashboard with doctor connectivity & WhatsApp integration"
    ],
    features: [
      "Medication safety rules and adherence tracking",
      "Kotlin & Jetpack Compose Android patient app",
      "React & TypeScript caregiver portal",
      "Doctor connectivity and WhatsApp integration"
    ],
    techStack: ["Kotlin", "Jetpack Compose", "FastAPI", "PostgreSQL", "pgvector", "React", "TypeScript"],
    githubUrl: "https://github.com/ShubhamMadaye/cognicompanion-",
    image: "/images/projects/cognicompanion.webp",
    featured: true,
    challenges: [
      "Coordinating real-time adherence state across mobile, caregiver portal, and notification channels.",
      "Designing deterministic medication safety rules alongside semantic retrieval in pgvector."
    ],
    lessonsLearned: [
      "Clear separation between safety-critical rule checks and assistive retrieval improves reliability.",
      "Caregiver-facing workflows require low-friction status visibility and timely alerts."
    ]
  },
  {
    id: "customer-intelligence-causal-decision-engine",
    slug: "customer-intelligence-causal-decision-engine",
    title: "Customer Intelligence & Causal Decision Engine",
    tagline: "End-to-end customer analytics, causal inference, experimentation, and SHAP explainability.",
    category: "Data Science",
    description: "Status: Completed. A customer intelligence pipeline combining data engineering, machine learning, causal analysis, experimentation, and SHAP explainability with empirical model comparisons.",
    longDescription: "The Customer Intelligence & Causal Decision Engine moves beyond correlational predictions by integrating structured data engineering and preprocessing with supervised machine learning, causal analysis, experimentation frameworks, and SHAP explainability to support evidence-based decisions.",
    problemStatement: "Standard predictive models identify who might churn or convert, but fail to isolate the causal impact of interventions or explain feature contributions transparently.",
    architecture: [
      "Data Engineering: Structured preprocessing and feature pipelines",
      "Modeling & Comparison: Empirical benchmarking across ML models",
      "Causal & Experimentation Layer: Causal analysis and experimentation workflows",
      "Explainability: SHAP value attribution for model transparency"
    ],
    features: [
      "Customer analytics and data preprocessing pipeline",
      "Machine learning model comparisons with empirical findings",
      "Causal analysis and experimentation",
      "SHAP explainability for feature-level decision insights"
    ],
    techStack: ["Python", "Scikit-Learn", "SHAP", "Pandas", "Causal Inference", "Machine Learning"],
    githubUrl: "https://github.com/ShubhamMadaye/Customer-Intelligence-Causal-Decision-Engine",
    image: "/images/projects/causal-engine.webp",
    featured: true,
    challenges: [
      "Separating confounding variables from true treatment effects in observational customer data.",
      "Ensuring consistent evaluation and explainability across compared model families."
    ],
    lessonsLearned: [
      "Combining causal analysis with SHAP explainability yields more actionable decisions than accuracy metrics alone."
    ]
  },
  {
    id: "aegis",
    slug: "aegis",
    title: "AEGIS",
    tagline: "AI agent system for structured reasoning and automated workflows.",
    category: "AI/ML",
    description: "Status: Partially implemented. An AI agent system focused on structured task execution, tool orchestration, and modular agent workflows.",
    longDescription: "AEGIS is an in-progress AI agent system designed to coordinate multi-step reasoning and tool-use workflows. Core agent orchestration and foundational modules are implemented, while extended integrations and autonomous evaluation pipelines remain planned.",
    problemStatement: "Single-turn LLM prompts struggle with multi-step engineering tasks that require state tracking, tool execution, and verifiable intermediate outputs.",
    architecture: [
      "Implemented: Core agent loop and modular task orchestration",
      "Implemented: Structured prompt and tool-calling interfaces",
      "Planned: Extended tool connectors and automated evaluation harness"
    ],
    features: [
      "Completed: Modular agent orchestration and structured task execution",
      "Completed: Foundational tool-use workflow",
      "Planned: Expanded external integrations and automated evaluation suite"
    ],
    techStack: ["Python", "LLMs", "AI Agents", "FastAPI"],
    githubUrl: "https://github.com/ShubhamMadaye/AEGIS",
    image: "/images/projects/aegis.webp",
    featured: true,
    challenges: [
      "Designing reliable state transitions and guardrails for multi-step agent execution.",
      "Clearly scoping implemented core capabilities separately from planned extensions."
    ],
    lessonsLearned: [
      "Explicit state boundaries and deterministic tool interfaces are essential before scaling agent autonomy."
    ]
  },
  {
    id: "financial-market-intelligence-platform",
    slug: "financial-market-intelligence-platform",
    title: "Financial Market Intelligence Platform",
    tagline: "Financial news sentiment, stock-price integration, return/volatility modelling, and SHAP.",
    category: "Data Science",
    description: "Data Science, NLP & Machine Learning platform combining financial news sentiment, stock-price integration, return and volatility modelling, SHAP explainability, and robustness checks.",
    longDescription: "Financial Market Intelligence Platform integrates financial news sentiment with historical stock-price data to model returns and volatility, using SHAP for feature attribution and reporting empirical findings—including where baseline models outperformed news-enhanced models.",
    problemStatement: "Financial market prediction pipelines often overfit to noisy news sentiment without rigorous baseline comparisons or robustness checks.",
    architecture: [
      "NLP Pipeline: Financial news sentiment extraction",
      "Market Data Integration: Stock-price return and volatility series",
      "Modeling & Explainability: ML benchmarking with SHAP and robustness checks"
    ],
    features: [
      "Financial news sentiment and stock-price integration",
      "Return and volatility modelling",
      "SHAP explainability and robustness checks",
      "Transparent reporting of baseline vs. news-enhanced model results"
    ],
    techStack: ["Python", "NLP", "Machine Learning", "SHAP", "Pandas"],
    githubUrl: "https://github.com/ShubhamMadaye/Financial-Market-Intelligence-Platform",
    image: "/images/projects/financial-intelligence.webp",
    featured: true,
    challenges: [
      "Evaluating whether news sentiment adds genuine predictive signal over price-only baselines."
    ],
    lessonsLearned: [
      "Honest baseline comparisons are essential when evaluating noisy financial NLP signals."
    ]
  },
  {
    id: "bhoomidrishti",
    slug: "bhoomidrishti",
    title: "BhoomiDrishti",
    tagline: "Land-acquisition risk decision-support prototype with web GIS, Flutter, FastAPI, and ML.",
    category: "AI/ML",
    description: "Demonstration prototype (using synthetic data) for land-acquisition risk decision support, combining web GIS, a Flutter field application, FastAPI backend, and ML.",
    longDescription: "BhoomiDrishti is a demonstration prototype built with synthetic data to explore land-acquisition risk decision support through a web GIS interface, a Flutter mobile field app, a FastAPI backend, and predictive analytics.",
    problemStatement: "Field and spatial land-acquisition risk assessments require coordinated data collection between mobile field teams and GIS/ML analysis.",
    architecture: [
      "Field App: Flutter mobile application",
      "Web GIS: Spatial risk visualization interface",
      "Backend & ML: FastAPI service with predictive analytics on synthetic data"
    ],
    features: [
      "Web GIS risk visualization",
      "Flutter field data collection app",
      "FastAPI backend and ML risk scoring (synthetic demonstration data)"
    ],
    techStack: ["Python", "FastAPI", "Flutter", "GIS", "Machine Learning"],
    githubUrl: "https://github.com/ShubhamMadaye/BhoomiDrishti",
    image: "/images/projects/bhoomidrishti.webp",
    featured: true,
    challenges: [
      "Coordinating spatial GIS layers with mobile field inputs in a unified prototype."
    ],
    lessonsLearned: [
      "Clearly scoping synthetic demonstration data separates architectural validation from production deployment."
    ]
  },
  {
    id: "rosy-ai-mock-interviewer",
    slug: "rosy-ai-mock-interviewer",
    title: "Rosy AI Mock Interviewer",
    tagline: "Full-stack mock interview platform with React/Vite, FastAPI, MySQL, and Gemini integration.",
    category: "Full Stack",
    description: "Full-stack web application built with React/Vite, FastAPI, and MySQL featuring Gemini integration for resume analysis, interview assessments, and reporting.",
    longDescription: "Rosy AI Mock Interviewer is a full-stack application combining a React/Vite frontend, FastAPI backend, and MySQL database with Gemini API integration to support resume analysis, structured mock interviews, and assessment reporting.",
    problemStatement: "Candidates preparing for technical interviews benefit from structured, repeatable practice tied to their actual resume.",
    architecture: [
      "Frontend: React & Vite application",
      "Backend: FastAPI REST API",
      "Database & AI: MySQL persistence with Gemini API integration"
    ],
    features: [
      "Resume analysis and interview question generation",
      "Interactive mock interview assessments",
      "Structured assessment reporting"
    ],
    techStack: ["React", "Vite", "FastAPI", "MySQL", "Gemini API"],
    githubUrl: "https://github.com/ShubhamMadaye/Ai-mock-interviwer",
    image: "/images/projects/rosy-ai.webp",
    featured: true,
    challenges: [
      "Managing structured interview state and assessment persistence across FastAPI and MySQL."
    ],
    lessonsLearned: [
      "Treating LLM calls as bounded backend services keeps the full-stack architecture predictable."
    ]
  },
  {
    id: "customer-churn-analysis",
    slug: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    tagline: "SQL/SQLite extraction, feature engineering, customer segmentation, and churn KPIs.",
    category: "Data Science",
    description: "Data analytics project featuring SQL/SQLite extraction, data cleaning, feature engineering, customer segmentation, churn KPIs, and business visualizations.",
    longDescription: "Customer Churn Analysis focuses on extracting customer records via SQL/SQLite, cleaning and engineering behavioral features, segmenting customers, and surfacing churn KPIs through business visualizations.",
    problemStatement: "Understanding why customers churn requires clean SQL data extraction and clear segmentation KPIs.",
    architecture: [
      "Data Extraction: SQL / SQLite queries and joins",
      "Processing: Python data cleaning and feature engineering",
      "Analytics: Customer segmentation and churn KPI visualizations"
    ],
    features: [
      "SQL/SQLite data extraction",
      "Data cleaning and feature engineering",
      "Customer segmentation and churn KPIs"
    ],
    techStack: ["Python", "SQL", "SQLite", "Pandas", "Data Visualization"],
    githubUrl: "https://github.com/ShubhamMadaye/churn-predictions",
    image: "/images/projects/churn-analysis.webp",
    featured: false,
    challenges: [
      "Translating raw transactional tables into clean churn-oriented features."
    ],
    lessonsLearned: [
      "Well-structured SQL feature extraction simplifies downstream segmentation and reporting."
    ]
  },
  {
    id: "rosy-assistant",
    slug: "rosy-assistant",
    title: "Rosy Assistant",
    tagline: "Android system-level voice assistant using VoiceInteractionService and foreground services.",
    category: "Full Stack",
    description: "Android/Kotlin mobile engineering project implementing system-level voice assistant integration with VoiceInteractionService, foreground services, text-to-speech, and optional wake-word detection.",
    longDescription: "Rosy Assistant explores Android system-level voice assistant integration in Kotlin, utilizing VoiceInteractionService, foreground services, text-to-speech, and optional wake-word detection.",
    problemStatement: "Building a responsive system-level Android assistant requires careful handling of background lifecycle and audio services.",
    architecture: [
      "Android System Integration: VoiceInteractionService",
      "Background Execution: Foreground services",
      "Audio Pipeline: Text-to-speech and optional wake-word detection"
    ],
    features: [
      "VoiceInteractionService integration",
      "Foreground service lifecycle management",
      "Text-to-speech and optional wake-word detection"
    ],
    techStack: ["Kotlin", "Android", "VoiceInteractionService", "Text-to-Speech"],
    githubUrl: "https://github.com/ShubhamMadaye/Rosy-Assistant-",
    image: "/images/projects/rosy-assistant.webp",
    featured: false,
    challenges: [
      "Managing Android foreground service constraints for continuous voice interaction."
    ],
    lessonsLearned: [
      "System-level Android services require strict lifecycle and permission handling."
    ]
  },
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

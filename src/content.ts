const base = import.meta.env.BASE_URL;

export const person = {
  name: 'Hira',
  fullName: 'Hira Irshad',
  handle: '@HIRA04IRSHAD',
  location: 'India',
  email: 'irshad04hira@gmail.com',
  resumeUrl: `${base}resume.pdf`,
};

export const nav = [
  {label: 'About', href: '#about'},
  {label: 'Projects', href: '#projects'},
  {label: 'Tech Stack', short: 'Stack', href: '#tech'},
  {label: 'Contact', href: '#contact'},
];

export const socials = [
  {label: 'GitHub', href: 'https://github.com/HIRA04IRSHAD', icon: 'github'},
  {label: 'LinkedIn', href: 'https://linkedin.com/in/hira04irshad', icon: 'linkedin'},
  {label: 'Email', href: 'mailto:irshad04hira@gmail.com', icon: 'email'},
];

export const heroTagline = 'I build AI-powered products.';

export const flipBio = [
  'Full-stack developer who ships with React, Next.js, Flask and LLM APIs. Built AI pipelines at IIT Roorkee and real-time study tools for GATE and DSA prep.',
  'GATE CS 2026 qualified. Selected for the University of Tokyo data science programme.',
  'Wrapping up a dual degree in B.Tech CSE and IIT Madras BS Data Science, building tools that bring AI closer to real people.',
];

export const aboutDescription = [
  'Hi, I\'m Hira Irshad. A dual degree student in Computer Science and Engineering at MJPRU Bareilly (2023 to 2027) and Data Science at IIT Madras.',
  'I build full-stack products with React, Next.js, Flask and LLM APIs. From AI pipelines at IIT Roorkee to real-time study trackers, I turn ideas into tools people actually use.',
  'Qualified GATE CS 2026 and selected for the University of Tokyo data science programme. Always open to internships, freelance gigs, and exciting collaborations.',
];

export const aboutMe = {
  education: [
    {degree: 'B.Tech Computer Science & Engineering', school: 'MJPRU, Bareilly', year: '2023 - 2027'},
    {degree: 'BS in Data Science & Applications', school: 'IIT Madras', year: '2023 - Present'},
  ],
  achievements: [
    'GATE CS 2026 Qualified (in third year of B.Tech)',
    'Selected for GCI World 2026, University of Tokyo, Matsuo-Iwasawa Lab',
    'WiDS Mentor — Upskill Workshop: Building Intelligent Agents with Agentic A.I., MJPRU (Dec 2026)',
    'Certificate of Excellence — Sundarbans House, IITM BS, for the Ubuntu Mastery Quiz',
    'Certificate of Appreciation — IIT Madras BS, for WebOps contributions to Saranda House',
    'Women Who Master Hackathon — Logitech x Aspire For Her',
    'Bytequest 1.0 Coding Contest — BuildOn IND',
    'TATA Crucible Campus Quiz',
    'Ideathon 2.0 — Rohilkhand Incubation Foundation (RIF)',
    'QuizOff 2026: India\'s Biggest AI Quiz — CampusCrew / Unstop',
    'Inter School Programming Contest — Bareilly Sahodaya Schools Complex',
    'India-AI Impact Workshop — NIELIT, MeitY, Govt. of India',
    'Tracing the Invisible: OSINT & Digital Footprint — Saranda House, IIT Madras BS × InnovXus',
    'Smart Science AI-Powered Innovation Workshop — MJPRU',
    'AI & Innovation Sprints — RIMT / Institution of Engineers (India) / IIC',
    'Kaggle: Python Coder, Community Competitor',
  ],
  certifications: [
    'Google Gemini Certified Student — University Level (Google for Education)',
    'Develop Computer Vision Solutions in Azure (Microsoft Learn)',
    'Explore AI Basics and Generative AI (Microsoft Learn)',
    'Learn More on AI Concepts (Microsoft Learn)',
    'Write Effective Prompts — Applied Skill (Microsoft Learn)',
    'Work Smarter with Microsoft 365 Copilot Chat (Microsoft Learn)',
    'Data Science & Analytics (HP LIFE)',
    'TCS iON Career Edge: Certified Young Professional',
    'Java Bootcamp (LetsUpgrade + NSDC + GDG MAD)',
    'Google Cloud Skills Boost — Arcade Program (Silver League)',
  ],
};

export const photos = {
  headshot: `${base}photos/headshot-cropped.webp`,
  outdoor: `${base}photos/outdoor-cropped.webp`,
};

export const projects = [
  {
    name: 'SmartSearch PDF',
    tagline: 'AI-Grounded PDF Topic Search',
    desc: 'Find every page where a word appears in any PDF, with its chapter and context, then ask Gemini to explain it.',
    detail: 'Full-stack app that detects chapters from the PDF\'s table of contents with a font-size heading fallback. Calls the LLM only for rows the user shortlists, keeping search instant and API usage low. Built with a React 18 frontend and Flask backend powered by PyMuPDF for PDF parsing.',
    stack: ['Python', 'Flask', 'PyMuPDF', 'React 18', 'Vite', 'Gemini API'],
    github: 'https://github.com/HIRA04IRSHAD/smartsearch-pdf',
    color: '#f59e0b',
  },
  {
    name: 'Learner Success Prediction',
    tagline: 'XAI-Powered MOOC Outcomes',
    desc: 'End-to-end ML pipeline predicting learner certification outcomes on HarvardX-MITx data with Explainable AI.',
    detail: 'Built an end-to-end ML pipeline on the HarvardX-MITx MOOC dataset to predict learner certification outcomes, achieving high classification accuracy with an XGBoost classifier. Integrated SHAP-based Explainable AI to surface feature-level attributions (video engagement, forum participation) behind each prediction. Deployed via Flask REST API with a React.js dashboard for real-time prediction and risk assessment.',
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'SHAP', 'Flask', 'React.js'],
    github: 'https://github.com/HIRA04IRSHAD/Student-behaviour-xai-model',
    live: 'https://student-behaviour-xai-model.vercel.app',
    color: '#3b82f6',
  },
  {
    name: 'ShopAI',
    tagline: 'Smart Shopping Assistant',
    desc: 'Natural-language product search that understands "best gaming laptop under 80k" and ranks results with a deal-score engine.',
    detail: 'Parses category, budget, brand and feature requirements from natural language queries. Ranks results with a custom deal-score engine that factors in discount percentage, user ratings and sentiment analysis. Flask backend with keyword-based NLP for intent parsing and Brave Search API for live product data.',
    stack: ['Python', 'Flask', 'JavaScript', 'HTML/CSS', 'Brave Search API', 'NLP'],
    github: 'https://github.com/HIRA04IRSHAD/ShoppingPro',
    color: '#10b981',
  },
  {
    name: 'StudyDuel',
    tagline: 'Competitive Study Tracker',
    desc: 'Two-player study tracker for GATE and DSA prep: daily tasks, streaks, head-to-head battles, live Firebase sync.',
    detail: 'Built for two partners preparing for GATE and DSA together: daily task checklists with streaks, subject-wise progress, weekly schedules, an exam countdown and a shared resource library. Uses a 6-character invite code for team pairing, Firebase Realtime Database listeners for live sync, and a Battle view comparing both users\' daily tasks and LeetCode counts.',
    stack: ['React', 'Vite', 'Firebase Auth', 'Firebase Realtime DB', 'React Router'],
    github: 'https://github.com/HIRA04IRSHAD/studyduel',
    live: 'https://studyduel-f6702.web.app',
    color: '#e8412c',
  },
  {
    name: 'Student Performance',
    tagline: 'Dropout & Marks Prediction',
    desc: 'Three ML models on MOOC data: dropout prediction, marks-range classification, and a study-effort recommendation engine.',
    detail: 'Developed three ML models on survey-based MOOC learner data: dropout prediction (XGBoost, tuned for recall), marks-range classification (Random Forest, five performance tiers), and a study-effort recommendation engine (multi-output regression). Compared Logistic Regression, Random Forest, and XGBoost for at-risk-student identification.',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Matplotlib'],
    github: 'https://github.com/HIRA04IRSHAD/student-dropout-marks-prediction-model',
    color: '#a855f7',
  },
  {
    name: 'Vehicle Parking App',
    tagline: 'Full-Stack Parking Management',
    desc: 'Real-time parking system with RBAC, admin oversight, user bookings and live slot availability.',
    detail: 'Full-stack, real-time parking management system with a three-tier architecture for user bookings, admin oversight and live slot availability. Implemented Role-Based Access Control (RBAC) for secure admin and user dashboards, with session-based authentication and password hashing. SQLAlchemy ORM for scalable database management.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'MySQL', 'Bootstrap', 'Matplotlib'],
    github: 'https://github.com/HIRA04IRSHAD/vehicle-parking-app',
    live: 'https://vehicle-parking-app.onrender.com',
    color: '#14b8a6',
  },
  {
    name: 'Solar Forecasting India',
    tagline: 'ML Solar Irradiance Forecast',
    desc: 'ML-powered solar irradiance forecasting for 5 Indian cities, comparing 7 models with 20+ engineered features.',
    detail: 'Built an ML-powered solar irradiance forecasting system for 5 Indian cities (Delhi, Mumbai, Chennai, Jaipur, Ahmedabad), training and comparing 7 models: LightGBM, XGBoost, Random Forest, SVR, MLP, LSTM and Linear Regression. Engineered 20+ time-based and meteorological features. Deployed a FastAPI backend with an interactive Chart.js dashboard.',
    stack: ['Python', 'FastAPI', 'LightGBM', 'XGBoost', 'PyTorch', 'Chart.js'],
    github: 'https://github.com/HIRA04IRSHAD/solar-forecasting-india',
    live: 'https://solar-forecast-738e.onrender.com',
    color: '#CC7722',
  },
  {
    name: 'Campus City',
    tagline: '3D College Visualization',
    desc: '3D city of 2,471 Indian engineering colleges — building height represents NIRF rank, lit windows show open institutions.',
    detail: 'Built a 3D city visualization of 2,471 Indian engineering colleges where building height represents NIRF rank and lit windows indicate currently open institutions. Scraped and processed real open data from Wikipedia and Wikidata, supporting 16 NIRF ranking categories plus QS, THE and ARWU rankings.',
    stack: ['JavaScript', 'Three.js', 'Python'],
    github: 'https://github.com/HIRA04IRSHAD/campus-city',
    live: 'https://hira04irshad.github.io/campus-city/',
    color: '#ec4899',
  },
  {
    name: 'Build an Agent',
    tagline: 'No-Code Agentic AI Game',
    desc: 'Browser game where participants assemble an AI agent from components and test it across 10 real-world missions.',
    detail: 'Created a no-code browser game where participants assemble an AI agent from components and test it across 10 real-world missions. Designed as an interactive teaching tool for the WiDS Upskill Workshop on Agentic A.I. at MJPRU. Workshop Kaggle notebook received 100+ copies and 30+ upvotes.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/HIRA04IRSHAD/build-an-agent',
    live: 'https://hira04irshad.github.io/build-an-agent/',
    color: '#f97316',
  },
  {
    name: 'Stale Context',
    tagline: 'Claude Code Skill',
    desc: 'Skill for Claude Code that detects stale file reads, tracks approaches via a plan tree, and prevents repeated failures.',
    detail: 'Built a skill for Claude Code that detects when files change after the agent reads them, prevents edits based on stale content, and shows the agent exactly what changed. Implemented a plan tree that tracks every approach tried during a session. Includes a browser-based plan viewer, HANDOVER.md generation for cross-agent continuity, and token savings metrics.',
    stack: ['Node.js'],
    github: 'https://github.com/HIRA04IRSHAD/stale-context',
    color: '#8B6F5E',
  },
  {
    name: 'StudyMate AI',
    tagline: 'RAG Document Q&A',
    desc: 'RAG pipeline that answers questions from uploaded study material using semantic retrieval and Groq LLM.',
    detail: 'Designing a retrieval-augmented generation (RAG) pipeline to answer questions from uploaded study material, using sentence-transformer embeddings and a ChromaDB vector store for semantic retrieval. Building the document-ingestion and chunking workflow with pypdf, integrated with the Groq API for low-latency LLM response generation.',
    stack: ['Python', 'Sentence-Transformers', 'ChromaDB', 'Groq API', 'pypdf'],
    github: '',
    color: '#6366f1',
  },
  {
    name: 'Drawing Canvas',
    tagline: 'Interactive Browser Drawing App',
    desc: 'Brush, eraser, shapes with fill toggle, color picker, and image export on HTML5 Canvas.',
    detail: 'Developed a browser-based drawing application using the HTML5 Canvas API with brush, eraser, shapes, colour picker and image export functionality. Built an intuitive drawing interface with real-time rendering, multiple tools and seamless export to PNG/JPEG.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS'],
    github: 'https://github.com/HIRA04IRSHAD/interactive-canvas-app',
    live: 'https://hira04irshad.github.io/interactive-canvas-app/',
    color: '#f43f5e',
  },
];

export const experience = [
  {
    role: 'AI/ML & Full-Stack Intern',
    org: 'IIT Roorkee · Google Centre for Climate Technology',
    period: 'Sep - Oct 2026',
    detail: 'Worked on GMAP, a Material Passport platform for the Indian construction industry. Rebuilt the frontend in Next.js 15, React 19 and Tailwind CSS v4 with a design-token system. Designed and built a separate module end-to-end (database, APIs, admin tools and UI pages) and integrated it into the main website.',
  },
  {
    role: 'Web Developer, WebOps Team',
    org: 'Saranda House, IIT Madras BS · saranda.iitmbs.org',
    period: 'Nov 2025 - Present',
    detail: 'Develop and maintain the official house website used by students across the IIT Madras BS program. Build new pages, reusable UI components, and fix layout issues. Collaborate through GitHub pull requests and code reviews. Received Certificate of Appreciation from IIT Madras BS for WebOps contributions.',
  },
  {
    role: 'Python Developer Intern',
    org: 'TechSolid Development',
    period: 'Sep - Oct 2025',
    detail: 'Built an Expense Tracker application in Python to add, edit, delete and categorize daily expenses. Added monthly and category-wise summaries with data stored in a local database. Wrote clean, modular code with input validation and error handling.',
  },
  {
    role: 'Intern',
    org: 'Zhagaram Consulting Insights Pvt Ltd',
    period: 'Aug - Sep 2024',
    detail: 'Contributed to consulting and analytics tasks involving problem solving and communication.',
  },
];

export const techStack: Record<string, string[]> = {
  'Languages': ['Python', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'SQL', 'R', 'HTML', 'CSS'],
  'Frontend': ['React.js', 'Next.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Recharts', 'React Router'],
  'Backend': ['Flask', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Jinja2', 'JWT', 'SQLAlchemy', 'Mongoose'],
  'AI / ML': ['Gemini API', 'Vertex AI', 'Groq API', 'RAG', 'XGBoost', 'Scikit-learn', 'SHAP', 'LightGBM', 'PyTorch', 'Sentence-Transformers', 'ChromaDB', 'NLP', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'PyMuPDF', 'pdfplumber'],
  'Databases': ['MongoDB', 'MySQL', 'SQLite', 'Firebase Realtime DB', 'Sanity CMS', 'ChromaDB'],
  'Cloud & DevOps': ['Google Cloud Platform', 'GitHub Actions', 'Docker', 'CI/CD', 'Cloud Run', 'Cloud Build'],
  'Tools': ['Git', 'GitHub', 'Claude Code', 'VS Code', 'Jupyter Notebook', 'Postman', 'Ubuntu', 'Chrome DevTools', 'Figma'],
};

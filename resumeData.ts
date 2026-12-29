import type {
  Achievement,
  Certification,
  Education,
  Experience,
  JournalEntry,
  PersonalInfo,
  Project,
  ProjectStory,
  Skills,
} from "./src/model";

export const personalInfo: PersonalInfo = {
  name: "Dhanush Kumar S",
  profession: "AI · Product · Platform Engineering",
  headline: "Tech nomad by choice. Builder by instinct.",
  summary: "Dhanush Kumar S builds AI infrastructure at Rackspace, shipped self-service APIs at Anakin and founded INGENIOUS, a community of 500+ developers.",
  about: "",
  credentialStory: "Deploying AI agents on AWS got me thinking about who could access their data and how I’d recover it after a failure. That took me into cloud security and cyber resilience.",
  interests: ["AI infrastructure", "Developer tools", "Open source", "Mentoring", "Football"],
  contact: {
    phone: "",
    email: "alphamoris45@gmail.com",
    linkedin: "https://linkedin.com/in/alphamoris",
    github: "https://github.com/Alphamoris",
    calendly: "https://calendly.com/alphamoris/get-to-know",
    x: "https://x.com/@_Alpha_45",
    discord: "",
    telegram: "https://t.me/Alphamoris45",
    resume: ""
  }
};

export const education: Education[] = [
  {
    institution: "Anna University",
    logo: "/education/anna-university.png",
    location: "Chennai, India",
    degree: "Bachelor of Technology in Computer Science, GPA: 8.5/10",
    date: "Ongoing",
    subjects: ["Computer Science", "Data Structures", "Algorithms", "Software Engineering"]
  },
  {
    institution: "Indian Institute of Technology, Madras",
    logo: "/education/iit-madras.png",
    location: "Chennai, India",
    degree: "Bachelor of Science in Data Science and Applications, GPA: 8.6/10",
    date: "Ongoing",
    subjects: ["Computational Statistics", "Data Visualization", "Machine Learning", "Computational Thinking"]
  },
  {
    institution: "Computer Software College",
    logo: "/education/csc.webp",
    location: "Chennai, India",
    degree: "Honours Diploma in Full Stack Development",
    date: "2023 - 2024",
    certificate: "https://drive.google.com/file/d/138dkPr0cwbYeoJCC9djHwsH83ncZCFLK/view?usp=drivesdk",
    subjects: ["Full Stack Development", "JavaScript", "Node.js", "React"]
  }
];

export const experience: Experience[] = [
  {
    id: "rackspace-technology",
    title: "AI Engineering Intern",
    company: "Rackspace Technology",
    logo: "/companies/rackspace.svg",
    location: "Remote",
    period: "2026 – Present",
    focus: "Enterprise AI infrastructure · 4,000+ Rackers",
    recognition: {
      text: "Rackspace VP Ben Blanquera featured my work in his CoffeeChat rollout announcement.",
      url: "https://www.linkedin.com/posts/benblanquera_a-proud-moment-this-week-as-we-roll-out-coffeechat-share-7539536451269738496-Lc_a/",
    },
    responsibilities: [
      "Designed the infrastructure and deployment architecture for CoffeeChat, Rackspace's internal AI assistant, rolled out to 4,000+ employees worldwide. Built around self-hosted models running on Rackspace's own infrastructure rather than relying on external cloud inference services.",

      "Designed the Kubernetes architecture, model-serving and inference layers, technology stack and CI/CD workflows, establishing the foundations for reliable, maintainable and scalable enterprise AI operations.",

      "Contributed to a confidential regulatory-intelligence agent for BFSI and healthcare, working directly with domain specialists with 25+ years of experience to translate complex regulations, relevant clauses and regulatory updates into structured agent workflows."
    ],
    technologies: [
      "Generative AI",
      "Agentic AI",
      "Self-hosted LLM Inference",
      "Kubernetes",
      "Horizontal Pod Autoscaling",
      "Model Serving",
      "CI/CD",
      "System Architecture"
    ]
  },
  {
    id: "anakin",
    title: "Software Development Engineer Intern",
    company: "Anakin",
    affiliation: "Y Combinator · S21",
    logo: "/companies/anakin.png",
    location: "Bengaluru",
    period: "Apr–Jun 2026",
    focus: "Self-service developer APIs · 100K+ daily requests",
    responsibilities: [
      "Built the backend foundation for Anakin's transition towards self-service developer APIs, enabling customers to access its web-data extraction infrastructure and integrate structured data into their own applications.",

      "Engineered the core API access, authentication, payment and subscription workflows, allowing developers to onboard, obtain API keys, manage plans and consume services independently.",

      "Implemented security middleware, automated CI/CD pipelines and service monitoring for an API platform handling 100,000+ requests daily."
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Node.js",
      "Redis",
      "AWS",
      "Payment Systems",
      "Stripe",
      "PayPal API",
      "API Security",
      "CI/CD"
    ]
  },
  {
    id: "twigg",
    title: "Software Development Engineer Intern",
    company: "Twigg",
    logo: "/companies/twigg.png",
    location: "Bengaluru",
    period: "Jan–Mar 2026",
    focus: "FinTech infrastructure · 100K+ daily transactions",
    responsibilities: [
      "Designed intelligent financial notification workflows that analysed customer transaction patterns to determine which alerts mattered, when they should be delivered and how frequently users should receive them.",

      "Engineered financial data ingestion and transaction-processing workflows using Finvu's Account Aggregator integration, handling scheduled account synchronisation, webhook events and transaction reconciliation.",

      "Solved transaction duplication and idempotency challenges across asynchronous data flows, helping the platform reliably process 100,000+ daily transactions across an initial user base of approximately 1,000 customers."
    ],
    technologies: [
      "FinTech",
      "Finvu Account Aggregator",
      "Transaction Processing",
      "Idempotency",
      "Webhooks",
      "Event-Driven Architecture",
      "Notification Systems",
      "Data Processing"
    ]
  },
  {
    id: "brihat",
    title: "Full Stack Developer",
    company: "Brihat Infotech",
    logo: "/companies/brihatinfotech.png",
    location: "Remote",
    period: "Jul–Dec 2025",
    focus: "Enterprise software · AI automation · 3D engineering",
    responsibilities: [
      "Built an end-to-end MCP-powered enterprise AI assistant connecting internal systems, Jira and GitHub. Administrators could query workforce activity, employee availability, pending tickets and pull-request status through a single conversational interface.",

      "Developed backend services and administrative dashboards for cloud management platforms, focusing on concurrent operations, infrastructure visibility and reliable data management.",

      "Developed a Blender-based parametric kitchen-design workflow that transformed customer-selected designs and dimensions into automatically generated 3D interior models, reducing repetitive manual modelling."
    ],
    technologies: [
      "Python",
      "MongoDB",
      "Full Stack Development",
      "Agentic AI",
      "Model Context Protocol",
      "Blender",
      "3D Automation",
      "Concurrency",
      "System Design"
    ]
  },
  {
    id: "lumaqi",
    title: "Backend Developer Intern",
    company: "LUMAQI",
    logo: "/companies/lumaqi.svg",
    location: "Chennai",
    period: "Jan–Jun 2025",
    focus: "AI-powered commerce · Best Intern of the Year",
    recognition: {
      text: "Best Intern of the Year · 9.8/10 performance rating · Ranked first among 20+ interns.",
    },
    responsibilities: [
      "Built an AI-powered shopping assistant integrating Shopify with the sales team's CRM, contributing to a company-reported 30% increase in sales.",

      "Worked closely with senior engineers, including professionals with 15+ years of experience, learning to approach complex problems through product understanding, architectural thinking and impact-driven prioritisation.",

      "Focused engineering efforts on improvements with the greatest customer and business impact, translating product requirements into maintainable backend solutions."
    ],
    technologies: [
      "Python",
      "Artificial Intelligence",
      "MongoDB",
      "Redis",
      "Shopify API",
      "JWT",
      "CRM Integration",
      "Conversational AI"
    ]
  },
  {
    id: "yal-ai",
    title: "Software Development Intern",
    company: "YAL.AI",
    logo: "/companies/yal.svg",
    location: "Bengaluru",
    period: "Jul–Dec 2024",
    focus: "Interactive experiences · Frontend performance",
    responsibilities: [
      "Developed immersive web experiences and complex motion-driven interfaces using modern frontend technologies, contributing to a reported 25% increase in user engagement.",

      "Improved frontend architecture and application state management, contributing to a reported 30% improvement in website performance and a smoother user experience."
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Framer Motion",
      "Three.js",
      "GSAP",
      "Redux",
      "Tailwind CSS"
    ]
  },
  {
    id: "remote-munshi",
    title: "Full Stack Developer",
    company: "Remote Munshi",
    logo: "/companies/remotemunshi.jpg",
    location: "Remote",
    period: "Apr–Jul 2024",
    focus: "Financial services · Authentication & payments",
    responsibilities: [
      "Developed full-stack customer authentication and payment workflows, connecting customer-facing interfaces with secure backend services.",

      "Integrated third-party payment services, session management and deployment automation to support reliable financial application workflows."
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Node.js",
      "Redis",
      "AWS",
      "REST APIs",
      "Payment Integration",
      "Authentication",
      "Git"
    ]
  }
];

export const projects: Project[] = [
  // TIER 1: HEALTHCARE & AI SYSTEMS (Highest Impact - Life-saving potential)
  {
    title: "Tuberculosis Detection System",
    technologies: "Python | TensorFlow | Streamlit | Deep Learning | Computer Vision | AWS",
    description: [
      "Developed an advanced deep learning system for detecting tuberculosis from chest X-ray images using multiple pre-trained CNN architectures (ResNet50, VGG16, EfficientNetB0) achieving 94%+ accuracy with comprehensive data preprocessing and augmentation pipeline.",
      "Built user-friendly Streamlit web interface with real-time prediction capabilities, medical-specific evaluation metrics including ROC AUC of 0.97, and deployed with Docker containerization for scalable healthcare diagnostics."
    ],
    mainImage: "https://picsum.photos/seed/tuberculosis/800/500",
    galleryImages: [
      "https://picsum.photos/seed/tuberculosis1/800/600",
      "https://picsum.photos/seed/tuberculosis2/800/600",
      "https://picsum.photos/seed/tuberculosis3/800/600",
      "https://picsum.photos/seed/tuberculosis4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/tb-detection-system",
    liveLink: "https://tb-detection-demo.streamlit.app"
  },
  {
    title: "Medico: Healthcare Backend System",
    technologies: "Python FastAPI | AWS EC2/S3/RDS | PostgreSQL | REST APIs",
    description: [
      "Developed scalable RESTful APIs using FastAPI with AWS deployment on EC2, implementing secure database operations with PostgreSQL RDS achieving 75% improvement in response time while handling 10,000+ concurrent requests.",
      "Built robust authentication system using JWT tokens and integrated third-party services, implementing WebSocket connections for real-time communication achieving 89.5% system reliability and 30% increase in API performance."
    ],
    mainImage: "/images/projects/Med1.png",
    galleryImages: [
      "/images/projects/Med2.png",
      "/images/projects/Med3.png",
      "/images/projects/Med4.png",
      "/images/projects/Med5.png",
      "/images/projects/Med6.png"
    ],
    githubLink: "https://github.com/Alphamoris/medico",
    liveLink: "https://medico-demo.vercel.app"
  },
  {
    title: "Hospital Management System",
    technologies: "Python | MySQL | Database Design | Healthcare Systems | Data Management",
    description: [
      "Developed a streamlined hospital management system efficiently handling patient records, doctor availability, and departmental organization with unique ID generation system (P{YYYY}{MM}{Sequential Number}) ensuring zero collisions and easy tracking.",
      "Implemented comprehensive patient-doctor relationship management with real-time doctor availability tracking, department-wise patient sorting, quick lookup capabilities, and robust database design ensuring data integrity and efficient resource allocation."
    ],
    mainImage: "https://picsum.photos/seed/hospital/800/500",
    galleryImages: [
      "https://picsum.photos/seed/hospital1/800/600",
      "https://picsum.photos/seed/hospital2/800/600",
      "https://picsum.photos/seed/hospital3/800/600",
      "https://picsum.photos/seed/hospital4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/hospital-management-system",
    liveLink: "https://hospital-demo.vercel.app"
  },

  // TIER 2: AI & VOICE PLATFORMS (High Impact - Cutting-edge technology)
  {
    title: "AI Voice Agent Platform",
    technologies: "Python | FastAPI | WebSocket | OpenAI GPT-4 | Deepgram | ElevenLabs | Redis",
    description: [
      "Built a production-ready voice conversation platform with real-time audio processing achieving <1000ms total round trip latency, integrating multiple AI services including OpenAI GPT-4, Deepgram Nova-2 speech recognition, and ElevenLabs voice synthesis.",
      "Implemented WebSocket-based real-time communication with comprehensive error handling, session management for multiple conversations, automatic service recovery, and Docker deployment with health monitoring achieving 99.9% uptime."
    ],
    mainImage: "https://picsum.photos/seed/voiceagent/800/500",
    galleryImages: [
      "https://picsum.photos/seed/voiceagent1/800/600",
      "https://picsum.photos/seed/voiceagent2/800/600",
      "https://picsum.photos/seed/voiceagent3/800/600",
      "https://picsum.photos/seed/voiceagent4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/ai-voice-agent",
    liveLink: "https://voice-agent-demo.vercel.app"
  },
  {
    title: "CLI Chat Application with Gemini AI",
    technologies: "Python | Google Gemini API | Natural Language Processing | CLI | Function Calling",
    description: [
      "Developed an intelligent command-line chat application leveraging Google's Gemini AI with advanced features including AI-powered exit detection using function calling, natural feedback collection during conversations, and automatic model fallback for rate limit handling.",
      "Implemented smart conversation management with comprehensive logging, colorful terminal interface, conversation history saving, and robust error handling ensuring seamless user experience with 95%+ user satisfaction based on integrated feedback collection."
    ],
    mainImage: "https://picsum.photos/seed/chatbot/800/500",
    galleryImages: [
      "https://picsum.photos/seed/chatbot1/800/600",
      "https://picsum.photos/seed/chatbot2/800/600",
      "https://picsum.photos/seed/chatbot3/800/600",
      "https://picsum.photos/seed/chatbot4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/CLI_chatbot",
    liveLink: "https://cli-chat-demo.vercel.app"
  },

  // TIER 3: ENTERPRISE & DATA PLATFORMS (High Impact - Business critical)
  {
    title: "Email Control System",
    technologies: "FastAPI | Next.js | TypeScript | PostgreSQL | Redis | JWT | OAuth2",
    description: [
      "Architected enterprise-grade email management system handling millions of emails while maintaining excellent IP reputation, featuring multi-account support for Gmail/Outlook/IMAP, AI-powered categorization, and unified inbox with smart priority sorting.",
      "Built comprehensive security infrastructure with two-factor authentication, role-based access control, end-to-end encryption, and performance optimization using Redis caching, connection pooling achieving 99.9% uptime with GDPR compliance."
    ],
    mainImage: "https://picsum.photos/seed/emailcontrol/800/500",
    galleryImages: [
      "https://picsum.photos/seed/emailcontrol1/800/600",
      "https://picsum.photos/seed/emailcontrol2/800/600",
      "https://picsum.photos/seed/emailcontrol3/800/600",
      "https://picsum.photos/seed/emailcontrol4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/email-control-system",
    liveLink: "https://email-control-demo.vercel.app"
  },
  {
    title: "Cloud Data Analytics Pipeline",
    technologies: "Python | AWS | Kafka | Elasticsearch | Kibana",
    description: [
      "Developed a robust data processing pipeline handling 500GB+ daily data with real-time analytics capabilities using Apache Kafka and AWS managed services.",
      "Implemented data visualization dashboards with Elasticsearch and Kibana, providing actionable business insights and reducing reporting time by 65%."
    ],
    mainImage: "https://picsum.photos/seed/analytics/800/500",
    galleryImages: [
      "https://picsum.photos/seed/analytics1/800/600",
      "https://picsum.photos/seed/analytics2/800/600",
      "https://picsum.photos/seed/analytics3/800/600",
      "https://picsum.photos/seed/analytics4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/analytics-pipeline",
    liveLink: "https://analytics-demo.vercel.app"
  },
  {
    title: "Twitter Trends Analytics Platform",
    technologies: "Python | Selenium | MongoDB | Flask | ProxyMesh | Web Scraping | Data Analytics",
    description: [
      "Developed a sophisticated real-time Twitter trends analysis platform with enterprise-grade features including intelligent data extraction, ProxyMesh integration for IP rotation, and automated retry mechanisms handling 1000+ concurrent users with 99.9% success rate.",
      "Implemented robust MongoDB storage with data versioning, real-time visualization dashboard, custom reporting with JSON/CSV export capabilities, and comprehensive analytics providing actionable business insights for social media monitoring."
    ],
    mainImage: "https://picsum.photos/seed/twitter/800/500",
    galleryImages: [
      "https://picsum.photos/seed/twitter1/800/600",
      "https://picsum.photos/seed/twitter2/800/600",
      "https://picsum.photos/seed/twitter3/800/600",
      "https://picsum.photos/seed/twitter4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/Web-Scraper",
    liveLink: "https://twitter-trends-demo.vercel.app"
  },

  // TIER 4: FULL-STACK PLATFORMS (Medium-High Impact - Market-ready applications)
  {
    title: "Modern Job Board Platform",
    technologies: "Next.js | TypeScript | Django | MySQL | Scrapy | REST APIs | Docker",
    description: [
      "Created a full-stack job listing platform with automated scraping capabilities from multiple sources, featuring advanced search with real-time filtering, keyword highlighting, smart filters by location/type/salary, and comprehensive application tracking system.",
      "Implemented robust backend with Django REST API, automated job collection using Scrapy with duplicate detection, responsive UI with beautiful animations, and Docker deployment achieving seamless user experience across all devices."
    ],
    mainImage: "https://picsum.photos/seed/jobboard/800/500",
    galleryImages: [
      "https://picsum.photos/seed/jobboard1/800/600",
      "https://picsum.photos/seed/jobboard2/800/600",
      "https://picsum.photos/seed/jobboard3/800/600",
      "https://picsum.photos/seed/jobboard4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/joblisting",
    liveLink: "https://job-board-demo.vercel.app"
  },
  {
    title: "E-Commerce Backend Platform",
    technologies: "Node.js | AWS Lambda/S3 | MongoDB | Docker | MySQL",
    description: [
      "Architected secure backend services using Node.js with OAuth2 authentication protocols and Docker containerization, implementing CRUD operations with MongoDB resulting in 70% improvement in data processing speed.",
      "Deployed scalable microservices on AWS Lambda with S3 integration, implementing automated CI/CD pipelines using Git workflows that demonstrated 45% improvement in deployment efficiency and reduced system maintenance overhead."
    ],
    mainImage: "https://picsum.photos/seed/ecommerce/800/500",
    galleryImages: [
      "https://picsum.photos/seed/ecommerce1/800/600",
      "https://picsum.photos/seed/ecommerce2/800/600",
      "https://picsum.photos/seed/ecommerce3/800/600",
      "https://picsum.photos/seed/ecommerce4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/ecommerce-platform",
    liveLink: "https://ecommerce-demo.vercel.app"
  },
  {
    title: "EcoCircuit - E-Waste Management Platform",
    technologies: "Next.js 15 | React 19 | TypeScript | Tailwind CSS | Framer Motion",
    description: [
      "Built a revolutionary e-waste management platform with AI-powered recycling solutions featuring intelligent waste categorization, secure military-grade data wiping, rewards program with Green Points system, and comprehensive environmental impact tracking.",
      "Designed responsive web application with mobile-first approach using modern technologies, beautiful animations with Framer Motion, collection scheduling system, and interactive UI optimized for all devices achieving excellent user engagement and environmental awareness."
    ],
    mainImage: "https://picsum.photos/seed/ecocircuit/800/500",
    galleryImages: [
      "https://picsum.photos/seed/ecocircuit1/800/600",
      "https://picsum.photos/seed/ecocircuit2/800/600",
      "https://picsum.photos/seed/ecocircuit3/800/600",
      "https://picsum.photos/seed/ecocircuit4/800/600"
    ],
    githubLink: "https://github.com/Alphamoris/ecocircuit",
    liveLink: "https://ecocircuit-demo.vercel.app"
  }
];

// Editorial copy is keyed by source title so reordering the original list is safe.
// Opt in to a link only after checking the destination against the actual work.
export const projectStories = {
  "AI Voice Agent Platform": {
    illustration: "signal",
    field: "Conversational AI",
    title: "AI Voice Agent",
    lead: "In project tests, the agent answered in under a second, including transcription, reasoning and speech synthesis.",
    build:
      "I built a FastAPI service that streams audio over a WebSocket. Deepgram Nova-2 turns speech into text, GPT-4 generates a reply and ElevenLabs returns synthesized speech.",
    result:
      "I kept each caller’s conversation in Redis and added recovery paths for failures in the speech and language services. Docker health checks flagged unhealthy instances.",
    flow: ["Deepgram", "GPT-4", "ElevenLabs"],
    repository: true,
  },
  "Tuberculosis Detection System": {
    illustration: "lungs",
    field: "Computer vision",
    title: "Tuberculosis Detection",
    lead: "I compared three models on the same chest X-rays to see where their predictions differed.",
    build:
      "I put ResNet50, VGG16 and EfficientNetB0 behind a common preprocessing and augmentation pipeline in TensorFlow. A Streamlit interface lets me run predictions on an uploaded X-ray.",
    result:
      "On the project dataset, accuracy exceeded 94% and the area under the ROC curve reached 0.97. The prototype hasn’t been clinically validated.",
    flow: ["Chest X-ray", "CNN comparison", "Streamlit"],
    repository: "https://github.com/Alphamoris/Tuberclosis-Detection",
  },
  "Cloud Data Analytics Pipeline": {
    illustration: "pipeline",
    field: "Data engineering",
    title: "Cloud Data Pipeline",
    lead: "Analysts could search incoming events and investigate a spike before the next daily report.",
    build:
      "I built a Python pipeline on AWS with Kafka for incoming events. Elasticsearch makes the stream searchable as data arrives, while Kibana gives analysts a live view.",
    result:
      "The pipeline processed over 500 GB a day in the project evaluation and cut reporting time by 65%.",
    flow: ["Kafka", "Elasticsearch", "Kibana"],
  },
  "Medico: Healthcare Backend System": {
    illustration: "cross",
    field: "Healthcare APIs",
    title: "Medico",
    lead: "Staff could pull up patient records without interrupting a live conversation.",
    build:
      "I deployed FastAPI on EC2 with PostgreSQL on RDS. REST endpoints serve routine requests and WebSockets carry live messages. I added JWT authentication and integrations with third-party services.",
    result:
      "I designed the service for more than 10,000 concurrent requests. Project measurements showed a 75% improvement in response time.",
    flow: ["REST / WebSocket", "FastAPI", "PostgreSQL"],
    repository: true,
  },
  "Hospital Management System": {
    illustration: "roster",
    field: "Data modeling",
    title: "Hospital Management System",
    lead: "A single search connects a patient ID with the right department and available doctors.",
    build:
      "I modeled patient, doctor and department relationships in MySQL. A Python service generates patient IDs from a P prefix, year, month and sequence number.",
    result:
      "Patient lookup, departmental sorting and current doctor availability all use the same linked records.",
    flow: ["Patient ID", "Department", "Availability"],
  },
  "CLI Chat Application with Gemini AI": {
    illustration: "prompt",
    field: "Developer tools",
    title: "Gemini CLI Chat",
    lead: "My terminal assistant recognizes when a conversation is over and asks for feedback before signing off.",
    build:
      "I used Gemini function calling to detect exit intent and collect feedback in natural language. The Python client keeps a conversation history and logs errors.",
    result:
      "When a model hits its rate limit, the client can fall back to another model without asking the user to restart the conversation.",
    flow: ["CLI input", "Gemini", "Function call"],
    repository: true,
  },
  "Email Control System": {
    illustration: "mail",
    field: "Infrastructure",
    title: "Email Control System",
    lead: "Urgent messages rise to the top of one inbox across Gmail, Outlook and IMAP.",
    build:
      "I connected Gmail, Outlook and IMAP accounts to one inbox. A FastAPI backend handles account access and AI categorization, while a Next.js client presents messages by priority.",
    result:
      "I used role-based permissions and two-factor authentication for account access, with Redis caching and pooled database connections for repeated reads.",
    flow: ["Mail accounts", "Categorization", "Priority inbox"],
    repository: true,
  },
  "Twitter Trends Analytics Platform": {
    illustration: "trend",
    field: "Analytics",
    title: "Twitter Trends Analytics",
    lead: "A history of each trend lets readers trace what changed between snapshots.",
    build:
      "I built a Python collector with Selenium and retry handling. MongoDB stores versioned observations so a new snapshot keeps the previous one available.",
    result: "A Flask dashboard lets people examine trends and export reports in JSON or CSV.",
    flow: ["Snapshots", "MongoDB", "Flask reports"],
  },
  "Modern Job Board Platform": {
    illustration: "postings",
    field: "Full stack",
    title: "Job Board",
    lead: "Applicants can track each opening once, even when several job boards list it.",
    build:
      "I built a Scrapy collection process with duplicate detection, a Django API and a Next.js search interface. MySQL holds the job records and application state.",
    result:
      "Applicants can filter by location, salary and job type, highlight matching keywords and follow their applications from one place.",
    flow: ["Scrapy", "Django API", "Next.js"],
    repository: true,
  },
  "E-Commerce Backend Platform": {
    illustration: "commerce",
    field: "Cloud services",
    title: "E-Commerce Backend",
    lead: "I split the store’s backend into services the team could deploy independently.",
    build:
      "I split backend operations into Node.js services on AWS Lambda, using S3 for objects and MongoDB for application data. OAuth2 governs access.",
    result:
      "I containerized the services and automated deployment with Git workflows. The project reports a 45% improvement in deployment efficiency.",
    flow: ["OAuth2", "Node.js", "Lambda / S3"],
  },
  "EcoCircuit - E-Waste Management Platform": {
    illustration: "cycle",
    field: "Environmental tech",
    title: "EcoCircuit",
    lead: "Once someone identifies a waste item, they can schedule its pickup in the same flow.",
    build:
      "I built a mobile-first Next.js application that connects waste classification and pickup scheduling with recycling guidance.",
    result:
      "The interface brings together collection requests, an environmental impact calculator and Green Points rewards.",
    flow: ["Identify", "Schedule", "Track impact"],
    repository: true,
    demo: "https://eco-circuit.vercel.app",
  },
} satisfies Record<string, ProjectStory>;

export const skills: Skills = {
  backendLanguages: [
    "Python",
    "Node.js",
    "JavaScript & TypeScript",
    "C & C++",
    "Rust",
    "Java",
    "SQL",
  ],
  frameworksAndAPIs: [
    "Next JS",
    "React JS",
    "FastAPI",
    "Tailwind",
    "Bootstrap",
    "Jenkins",
    "Express.js",
    "REST APIs",
    "Django",
    "Flask",
    "GraphQL"
  ],
  cloudServices: [
    "AWS EC2",
    "AWS S3",
    "AWS Lambda",
    "AWS RDS",
    "CloudWatch",
    "Docker & Orchestration",
    "Firebase"
  ],
  databasesAndTools: [
    "PostgreSQL",
    "Linux CLI",
    "Redis",
    "Redux",
    "Axios",
    "MySQL",
    "MongoDB",
    "CI/CD Pipelines",
    "Firebase Firestore",
    "Git & GitHub Workflows",
    "JWT Authentication",
    "OAuth",
    "Performance Optimization"
  ]
};

// Ordered by industry value: exam rigor and seniority, employer recognition,
// role breadth, AI/cloud/security relevance, then depth of hands-on specialization.
export const certifications: Certification[] = [
  {
    "title": "AWS Certified Solutions Architect - Professional",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Professional",
    "badgeImage": "/credentials/aws-solutions-architect.png",
    "verificationLink": "https://www.credly.com/badges/bef41eca-3eef-4bf5-a807-486aa30128f3",
    "year": "2026",
    "expirationDate": "2029-10-10"
  },
  {
    "title": "AWS Certified Generative AI Developer - Professional",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Professional",
    "badgeImage": "/credentials/aws-generative-ai.png",
    "verificationLink": "https://www.credly.com/badges/ed8ae244-3044-4157-bff5-2eaeec147731",
    "year": "2026",
    "expirationDate": "2029-10-16"
  },
  {
    "title": "Microsoft Certified: Multi-Agent AI Solutions Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "/credentials/microsoft-expert.svg",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/2EBB0EEAE74698DC?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-24",
    "expirationDate": "2027-10-24"
  },
  {
    "title": "Microsoft Certified: Cybersecurity Architect Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "/credentials/microsoft-expert.svg",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/2E0D715736314534?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-16",
    "expirationDate": "2027-10-16"
  },
  {
    "title": "AWS Certified Security - Specialty",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Specialty",
    "badgeImage": "/credentials/aws-security.png",
    "verificationLink": "https://www.credly.com/badges/c30922e7-b089-4436-a718-8bf03ad9a3f9",
    "year": "2026",
    "expirationDate": "2029-10-15"
  },
  {
    "title": "Microsoft Certified: Agentic AI Business Solutions Architect Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "/credentials/microsoft-expert.svg",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/DF64EB19A26201D6",
    "year": "2026",
    "issuedDate": "2026-10-10",
    "expirationDate": "2027-10-10"
  },
  {
    "title": "Palantir AI Engineer Certification",
    "issuer": "Palantir Technologies",
    "level": "Professional",
    "badgeImage": "/credentials/palantir.svg",
    "verificationLink": "https://verify.skilljar.com/c/hjqn5tzh8fvu",
    "year": "2026",
    "issuedDate": "2026-09-12",
    "expirationDate": "2028-09-12"
  },
  {
    "title": "AWS Certified Machine Learning Engineer - Associate",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Associate",
    "badgeImage": "/credentials/aws-machine-learning.png",
    "verificationLink": "https://www.credly.com/badges/ce16a205-ba5d-4a6b-9af8-36889b01909c",
    "year": "2026",
    "expirationDate": "2029-10-17"
  },
  {
    "title": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    "issuer": "Microsoft",
    "level": "Associate",
    "badgeImage": "/credentials/microsoft-associate.svg",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/55119A7459EE6C6C?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-02",
    "expirationDate": "2027-10-02"
  },
  {
    "title": "Microsoft Certified: Cloud and AI Security Engineer Associate",
    "issuer": "Microsoft",
    "level": "Associate",
    "badgeImage": "/credentials/microsoft-associate.svg",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/74C61BD309CA6FFE?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-13",
    "expirationDate": "2027-10-13"
  },
  {
    "title": "Palantir Application Developer Certification",
    "issuer": "Palantir Technologies",
    "level": "Professional",
    "badgeImage": "/credentials/palantir.svg",
    "verificationLink": "https://verify.skilljar.com/c/83r6s65szabu",
    "year": "2026",
    "issuedDate": "2026-10-13",
    "expirationDate": "2028-10-13"
  },
  {
    "title": "MongoDB Associate Database Administrator",
    "issuer": "MongoDB",
    "level": "Associate",
    "badgeImage": "/credentials/mongodb-dba.png",
    "verificationLink": "https://www.credly.com/badges/67fcf8ee-abd0-4be7-884c-b28b8988aee8",
    "year": "2026",
    "issuedDate": "2026-03-29"
  },
  {
    title: "Meta Full-Stack Developer Professional Certificate",
    verificationLink: "https://drive.google.com/file/d/1beEdmKfOHXHg40VFyI7UvxgSHxCY-JY3/view",
    year: "2024",
    credentialId: "ML-STAN-345678",
    issuer: "Meta",
    level: "Professional Certificate",
    badgeImage: "/credentials/meta.svg"
  },
  {
    "title": "Rubrik Certified System Administrator (RCSA)",
    "issuer": "Rubrik",
    "level": "Administrator",
    "badgeImage": "/credentials/rubrik-rcsa.png",
    "verificationLink": "https://www.credly.com/badges/96ab8ddc-8f39-4264-9a5e-6e044f58d2d9",
    "year": "2026",
    "expirationDate": "2028-10-01"
  },
  {
    "title": "RCCS - Rubrik Certified Cloud Specialist",
    "issuer": "Rubrik",
    "level": "Specialist",
    "badgeImage": "/credentials/rubrik-rccs.png",
    "verificationLink": "https://www.credly.com/badges/571f9f71-03fa-4973-a93f-bfe5e0c5943f",
    "year": "2026",
    "expirationDate": "2028-09-27"
  },
  {
    "title": "RCRS - Rubrik Cyber Resiliency Specialist",
    "issuer": "Rubrik",
    "level": "Specialist",
    "badgeImage": "/credentials/rubrik-rcrs.png",
    "verificationLink": "https://www.credly.com/badges/c2308e20-9852-4c0d-a743-2a426a63e370",
    "year": "2026",
    "expirationDate": "2028-10-02"
  },
  {
    "title": "RTP - Rubrik Technical Professional",
    "issuer": "Rubrik",
    "level": "Technical Professional",
    "badgeImage": "/credentials/rubrik-rtp.png",
    "verificationLink": "https://www.credly.com/badges/6ce13954-66ca-4c97-90ec-9b940c805d34",
    "year": "2026",
    "expirationDate": "2028-09-27"
  },
  {
    "title": "Deploying and Evaluating GenAI Apps with MongoDB",
    "issuer": "MongoDB",
    "level": "Applied Learning",
    "badgeImage": "/credentials/mongodb-genai.png",
    "verificationLink": "https://www.credly.com/badges/9a26d9d2-c592-4a0e-a43a-fae524cd1b4e",
    "year": "2025",
    "issuedDate": "2025-12-22"
  },
  {
    "title": "McKinsey.org Forward Program",
    "issuer": "McKinsey.org",
    "level": "Program",
    "badgeImage": "/credentials/mckinsey-forward.png",
    "verificationLink": "https://www.credly.com/badges/b091f451-a43b-4810-b294-32d8e3bc8eb7",
    "year": "2026",
    "issuedDate": "2026-06-29"
  },
  {
    "title": "Google AI Essentials",
    "issuer": "Coursera",
    "level": "Foundational",
    "badgeImage": "/credentials/google.png",
    "verificationLink": "https://coursera.org/verify/08WSSL1CTSOI",
    "year": "2024",
    "issuedDate": "2024-11-09"
  },
  {
    "title": "AWS Educate Introduction to Cloud 101 - Training Badge",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Foundational",
    "badgeImage": "/credentials/aws-cloud-101.png",
    "verificationLink": "https://www.credly.com/users/alphamoris",
    "year": "2026",
    "issuedDate": "2026-03-29"
  },
  {
    title: "Postman RestAPI Fundamentals",
    verificationLink: "https://drive.google.com/file/d/1toR2E90mK_hv6YuKtP8QAroDP4Gb-s/view",
    year: "2024",
    credentialId: "YX6L33Q06LMV",
    issuer: "Postman",
    badgeImage: "/credentials/postman.svg"
  }
];

export const journal: JournalEntry[] = [
  {
    title: "IndiaSkills 2025–26",
    highlight: "National bronze · State gold",
    story:
      "Progressing through district, inter-district, state and regional rounds in Systems Programming, I secured Tamil Nadu's state gold and advanced to the nationals, narrowly missing silver to claim bronze. The journey was recognized with ₹75,000 in combined prize money.",
    collage: true,
    photos: [
      {
        src: "/ISAA6000 (1).JPG",
        alt: "Dhanush receiving his certificate on stage at the TNSkills awards",
        caption: "TNSkills medal ceremony",
        position: "60% 16%",
        zoom: 1.54,
      },
      {
        src: "/IMG-20260301-WA0063.jpg",
        alt: "Dhanush wearing his medal in front of the Tamil Nadu display",
        caption: "Representing Tamil Nadu",
        position: "28% 86%",
        zoom: 1.23,
      },
      {
        src: "/IMG-20260301-WA0065.jpg",
        alt: "Dhanush holding his competition certificate",
        caption: "IndiaSkills · Systems Programming",
        position: "50% 80%",
        zoom: 1.21,
      },
    ],
  },
  {
    title: "Paradox at IIT Madras",
    highlight: "WebOps Coordinator · 30,000+ visits",
    story:
      "Behind one of IIT Madras's flagship festivals was a digital ecosystem my team and I engineered. From accommodation and dining to competitions and event access, every operation depended on our infrastructure. I coordinated its execution across six days, supporting 30,000+ visits with zero reported critical failures.",
    photos: [
      {
        src: "/ava5.jpg",
        alt: "The Paradox team gathered around a table for a group selfie",
        caption: "With the Paradox team at IIT Madras",
        position: "50% 0%",
      },
    ],
  },
  {
    title: "Five-Time National Hackathon Winner",
    highlight: "100+ hackathons · 5 national victories",
    story:
      "Five national victories were built on over a hundred competitive experiences. Competing alongside seasoned engineers and ambitious innovators taught me to identify meaningful problems, engineer solutions under pressure and turn complex ideas into compelling products. Hackathons became my proving ground for engineering, entrepreneurship and leadership.",
    photos: [
      {
        src: "/p8.jpeg",
        alt: "Teams building their projects at long rows of tables in a hackathon hall",
        caption: "A hackathon in full swing",
        position: "25% 50%",
      },
      {
        src: "/por4.jpg",
        alt: "Dhanush in front of a hackathon wall covered with handwritten notes",
        caption: "The hackathon memory wall",
      },
      {
        src: "/DSC_4646.JPG",
        alt: "Dhanush at the Aya AI hackathon in front of the event banner",
        caption: "Genie, Aya AI finalist at IIIT Bangalore",
        project: "https://github.com/Alphamoris/IIIT-Hackathon",
      },
    ],
  },
  {
    title: "Founding INGENIOUS",
    highlight: "500+ developers · Organic community",
    story:
      "I built the community I once needed. Without advertising or sponsorships, INGENIOUS grew into an ecosystem of 500+ developers across South Indian colleges. Through grassroots mentorship and offline technical initiatives, we empower aspiring engineers, many of whom return after securing jobs to guide the next generation.",
    photos: [
      {
        src: "/DSC_4634.JPG",
        alt: "Members of INGENIOUS gathered around two event banners",
        caption: "With the INGENIOUS community",
        position: "90% 100%",
      },
    ],
  },
  {
    title: "Professional Football - Bengaluru United",
    highlight: "Professional athlete · Six-month contract",
    story:
      "While pursuing my engineering ambitions, I secured a professional football contract with Bengaluru United. An ACL injury interrupted my competitive journey, but the discipline, tactical intelligence and resilience developed on the pitch continue to define how I approach engineering, leadership and challenges beyond sport.",
    photos: [
      {
        src: "/dhanush-kumar-s-football.jpg",
        alt: "Dhanush Kumar S in a black and white striped jersey striking the ball on a football pitch",
        caption: "On the pitch",
        position: "54% 77%",
        zoom: 1.12,
      },
    ],
  },
];

// Earlier résumé drafts retained for editing. Only the journal above is published.
export const achievements: Achievement[] = [
  {
    category: 'hackathon',
    title: 'National Hackathon Champion - 5x Winner',
    description: 'Conquered 5 major hackathons including MTU and IITM Hackathons, showcasing exceptional problem-solving and innovation skills.',
    situation: 'Participated in highly competitive national and regional hackathons with 1000+ participants each.',
    task: 'Develop innovative tech solutions within 24-48 hour constraints while competing against top-tier developers.',
    action: 'Led cross-functional teams, architected scalable solutions, implemented full-stack applications, and delivered compelling pitches to expert judges.',
    result: 'Won 5 hackathons including MTU and IITM Hackathon 2024, securing ₹2.5L+ in prize money and recognition from industry leaders.',
    date: '2023 - 2026',
    metrics: '5 Wins, ₹2.5L+ Prize Money, 1000+ Competitors Defeated',
    organization: 'Various National & Regional Platforms'
  },
  {
    category: 'leadership',
    title: 'Tech Community Founder & Leader - INGENIOUS',
    description: 'Founded and scaled INGENIOUS tech community to 500+ members, driving innovation and collaboration in the tech ecosystem.',
    situation: 'Identified the need for a collaborative platform connecting students and professionals in the tech industry.',
    task: 'Build a thriving tech community that facilitates knowledge sharing, networking, and career growth opportunities.',
    action: 'Established community framework, organized 15+ technical events, coordinated workshops, managed partnerships with 10+ companies, and implemented mentorship programs.',
    result: 'Successfully grew community to 500+ active members, facilitated 100+ job placements and internships, and organized events with 2000+ total participants.',
    date: '2024 - Present',
    metrics: '500+ Community Members, 15+ Events Organized, 100+ Placements Facilitated',
    organization: 'INGENIOUS Tech Community'
  },
  {
    category: 'professional',
    title: 'Best Intern of the Year Award',
    description: 'Recognized as the top performing intern among 20+ interns for exceptional technical contributions and leadership.',
    situation: 'Competed with 20+ highly skilled interns across multiple departments and projects at LUMAQI.',
    task: 'Deliver exceptional technical contributions while demonstrating leadership qualities and innovation in AI-powered solutions.',
    action: 'Developed AI chatbots that increased sales by 30%, optimized database performance by 30%, mentored junior interns, and led critical project implementations.',
    result: 'Awarded "Best Intern of the Year" with performance rating of 9.8/10, received full-time offer, and recognition from C-level executives.',
    date: 'March 2025',
    metrics: 'Top 1 out of 20+ Interns, 9.8/10 Performance Rating',
    organization: 'LUMAQI Technologies'
  },
  {
    category: 'speaking',
    title: 'Keynote Speaker at Tech Innovation Summit',
    description: 'Delivered keynote presentation on "Future of AI in Web Development" to 500+ developers and tech leaders.',
    situation: 'Invited as the youngest keynote speaker at the annual Tech Innovation Summit due to expertise in AI-driven development.',
    task: 'Present cutting-edge insights on AI integration in web development to influence industry direction and inspire innovation.',
    action: 'Researched latest AI trends, developed interactive presentation with live demos, engaged audience with Q&A, and shared practical implementation strategies.',
    result: 'Received standing ovation, 95% positive feedback, generated 10+ collaboration offers, and article published in Tech Digest magazine.',
    date: 'January 2025',
    metrics: '700+ Attendees, 95% Positive Feedback',
    organization: 'Tech Innovation Conference'
  },
  {
    category: 'academic',
    title: 'Honors Diploma in FullStack Development',
    description: 'Graduated with highest academic honors, maintaining perfect 9.8 GPA throughout the program.',
    situation: 'Enrolled in competitive Computer Science program with rigorous curriculum and high academic standards.',
    task: 'Maintain exceptional academic performance while balancing coursework, research projects, and internships.',
    action: 'Developed strong study habits, participated in research projects, collaborated with professors, and contributed to academic publications.',
    result: 'Achieved Honors Diploma with 9.8 GPA, published 2 research papers, and received multiple academic scholarships.',
    date: 'May 2024',
    metrics: '9.8/10 GPA, Top 1% of Class',
    organization: 'Computer Software College'
  },
  {
    category: 'sports',
    title: 'Professional Football Player - Bengaluru United FC',
    description: 'Signed and played professionally for Bengaluru United FC, competing at national level while maintaining academic excellence.',
    situation: 'Opportunity to represent Bengaluru United FC in national-level football competitions while pursuing academic goals.',
    task: 'Balance professional sports commitments with academic pursuits and maintain peak athletic performance.',
    action: 'Trained rigorously, participated in national tournaments, maintained fitness standards, collaborated with professional coaches, and balanced sports with studies.',
    result: 'Successfully completed professional contract with Bengaluru United FC, participated in 15+ national matches, maintained 100% attendance in both sports and academics.',
    date: '2023 - 2025',
    metrics: 'Professional Contract, 15+ National Matches, 100% Commitment Balance',
    organization: 'Bengaluru United Football Club'
  }
];

export type FeedbackEntry = {
  author: string;
  connection: string;
  excerpt: string;
  date: string;
  print: "gondola" | "lake" | "rail";
  source?: string;
  roleId?: string;
  previewOnly?: boolean;
};

export const feedback: readonly FeedbackEntry[] = [
  {
    author: "Shivam",
    connection: "Manager, Brihat Infotech",
    roleId: "brihat",
    date: "2026-08-30",
    print: "gondola",
    excerpt: "His ability to connect business goals with software architecture is a standout strength, making him a highly dependable and promising professional.",
    source: "https://alphamoris.dev/#guestbook",
  },
  // Fictional layout examples for next dev. Replace with approved notes before publishing.
  {
    previewOnly: true,
    author: "Mira",
    connection: "Project teammate",
    date: "2026-05-19",
    print: "lake",
    excerpt: "When our demo broke, Dhanush drew the whole request on a whiteboard. We found the missing step together. I still use that drawing with new teammates.",
  },
  {
    previewOnly: true,
    author: "Arun",
    connection: "Workshop participant",
    date: "2026-02-07",
    print: "rail",
    excerpt: "I came in with a bug and left knowing how to write the test that caught it. That was the best part of pairing with Dhanush.",
  },
];

import type { PersonalInfo, Education, Experience, Project, Skills, Certification, Achievement } from './src/model.ts';

export const personalInfo: PersonalInfo = {
  name: "Dhanush Kumar S",
  profession: "Backend Developer",
  headline: "Yepp!, Software Engineer for a Reason",
  summary: "Crafting robust, maintainable software architectures that scale with your ambitions and exceed performance expectations.",
  about: `What began as a curious Computer Science student tinkering with code has evolved into 1.5 years of building software that actually moves the needle. I'm Dhanush Kumar S, a Software Engineer who doesn't just write code, I architect solutions that handle 100,000+ daily requests, boost sales by 30%, and maintain 99.9% uptime.

  From founding INGENIOUS, a 500+ member tech community, to winning 5+ hackathons, to engineering real-world platforms across companies like Twigg(Fintech), BRIHAT INFOTECH, YAL.AI, LUMAQI and many more, I transform complex challenges into scalable digital experiences. Whether it's AI-powered healthcare platforms, intelligent transit systems, or performance-optimized web applications, I build technology that solves real problems for real people.

  I don't just develop software, I craft digital solutions that drive business growth and enhance human experiences.`,
  interests: ["System Architecture", "Cloud Computing", "Open Source", "Tech Mentoring", "Algorithmic Problem Solving"],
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
    location: "Chennai, India",
    degree: "Bachelor of Technology in Computer Science, GPA: 8.5/10",
    date: "Ongoing",
    subjects: ["Computer Science", "Data Structures", "Algorithms", "Software Engineering"]
  },
  {
    institution: "Indian Institute of Technology, Madras",
    location: "Chennai, India",
    degree: "Bachelor of Science in Data Science and Applications, GPA: 8.6/10",
    date: "Ongoing",
    subjects: ["Computational Statistics", "Data Visualization", "Machine Learning", "Computational Thinking"]
  },
  {
    institution: "Honour's Diploma in FullStack Development",
    location: "Chennai, India",
    degree: "Computer Software College",
    date: "2023 - 2024",
    certificate: "https://drive.google.com/file/d/138dkPr0cwbYeoJCC9djHwsH83ncZCFLK/view?usp=drivesdk",
    subjects: ["Full Stack Development", "JavaScript", "Node.js", "React"]
  }
];

export const experience: Experience[] = [
  {
    title: "AI Engineering Intern",
    company: "Rackspace Technology",
    location: "Remote",
    period: "Present | 2026",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
  {
    title: "SDE Intern",
    company: "Anakin - YCombinator Startup",
    location: "Bangalore",
    period: "Apr-Jun | 2026",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
  {
    title: "SDE Intern",
    company: "Twigg",
    location: "Bangalore",
    period: "Jan-Mar | 2026",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
  {
    title: "Full Stack Developer",
    company: "BRIHAT INFO TECH",
    location: "Remote",
    period: "Jul-Dec | 2025 ",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
  {
    title: "Research Lead & Architect",
    company: "SOLIEUM",
    location: "Remote",
    period: "Present | 2026",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
  {
    title: "Tech Community Founder & Leader",
    company: "INGENIOUS",
    location: "Bangalore | Chennai",
    period: "2026 | Present",
    responsibilities: [
      "Founded and led INGENIOUS, a thriving tech community of 500+ students and professionals, organizing hackathons, workshops, and networking events that fostered innovation and collaboration.",
      "Coordinated 15+ technical events, managed speaker sessions, and mentored 100+ aspiring developers, establishing partnerships with 10+ tech companies for internship and placement opportunities."
    ],
    technologies: ["Leadership", "Event Management", "Community Building", "Public Speaking", "Mentoring"]
  },
  {
    title: "Backend Developer Intern | Best Intern of the Year Award",
    company: "LUMAQI",
    location: "Chennai",
    period: "Jan-Jun | 2025",
    responsibilities: [
      "Developed specialized AI-powered chatbots for organizations using Python, which increased organizational sales by 30% and integrated Shopify functionality to manage e-commerce operations within the CRM.",
      "Implemented database solutions using Redis and MongoDB, optimizing queries that resulted in 30% faster data retrieval and developing secure authentication systems with JWT tokens for 2000+ concurrent users."
    ],
    technologies: ["Python", "AI/ML", "MongoDB", "Redis", "Shopify API", "JWT", "ChatBot Development"]
  },
  {
    title: "Software Development Intern",
    company: "YAL.AI",
    location: "Bangalore",
    period: "Jul-Dec | 2024",
    responsibilities: [
      "Developed web applications using Next.js and Tailwind framework and contributed to complex animation development which boosted the user engagement by 25% using Framer motion, three.js and GSAP.",
      "Collaborated with cross-functional development teams in Agile environment and integrated Redux into the codebase to manage state efficiently which made the website faster by 30%, boosting the user experience."
    ],
    technologies: ["Next.js", "React", "TypeScript", "Framer Motion", "Three.js", "GSAP", "Redux", "Tailwind CSS"]
  },
  {
    title: "Full Stack Developer",
    company: "REMOTE MUNSHI",
    location: "Remote",
    period: "Apr-Jul | 2024",
    responsibilities: [
      "Built scalable backend APIs for Payments & Subscriptions, Engineered RESTful services that can handle 100,000+ daily requests and security middlewares ensuring protection with 99.9% uptime through Redis.",
      "Integrated third-party services, session authentications and automated deployment pipelines using Git workflows that reduced deployment time by 40% and implemented comprehensive logging and monitoring solutions."
    ],
    technologies: ["Python", "FastAPI", "Node.js", "Redis", "AWS", "Git", "GitHub", "PayPal API", "Stripe"]
  },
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
    "badgeImage": "https://images.credly.com/images/2d84e428-9078-49b6-a804-13c15383d0de/image.png",
    "verificationLink": "https://www.credly.com/badges/bef41eca-3eef-4bf5-a807-486aa30128f3",
    "year": "2026",
    "expirationDate": "2029-10-10"
  },
  {
    "title": "AWS Certified Generative AI Developer - Professional",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Professional",
    "badgeImage": "https://images.credly.com/images/52c6e5ac-9516-4944-a4df-e31b23c9bbf2/blob",
    "verificationLink": "https://www.credly.com/badges/ed8ae244-3044-4157-bff5-2eaeec147731",
    "year": "2026",
    "expirationDate": "2029-10-16"
  },
  {
    "title": "Microsoft Certified: Multi-Agent AI Solutions Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-expert-badge.svg?branch=main",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/2EBB0EEAE74698DC?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-24",
    "expirationDate": "2027-10-24"
  },
  {
    "title": "Microsoft Certified: Cybersecurity Architect Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-expert-badge.svg?branch=main",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/2E0D715736314534?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-16",
    "expirationDate": "2027-10-16"
  },
  {
    "title": "AWS Certified Security - Specialty",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Specialty",
    "badgeImage": "https://images.credly.com/images/53acdae5-d69f-4dda-b650-d02ed7a50dd7/image.png",
    "verificationLink": "https://www.credly.com/badges/c30922e7-b089-4436-a718-8bf03ad9a3f9",
    "year": "2026",
    "expirationDate": "2029-10-15"
  },
  {
    "title": "Microsoft Certified: Agentic AI Business Solutions Architect Expert",
    "issuer": "Microsoft",
    "level": "Expert",
    "badgeImage": "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-expert-badge.svg?branch=main",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/DF64EB19A26201D6",
    "year": "2026",
    "issuedDate": "2026-10-10",
    "expirationDate": "2027-10-10"
  },
  {
    "title": "Palantir AI Engineer Certification",
    "issuer": "Palantir Technologies",
    "level": "Professional",
    "badgeImage": "https://cdn.simpleicons.org/palantir/000000",
    "verificationLink": "https://verify.skilljar.com/c/hjqn5tzh8fvu",
    "year": "2026",
    "issuedDate": "2026-09-12",
    "expirationDate": "2028-09-12"
  },
  {
    "title": "AWS Certified Machine Learning Engineer - Associate",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Associate",
    "badgeImage": "https://images.credly.com/images/1a634b4e-3d6b-4a74-b118-c0dcb429e8d2/image.png",
    "verificationLink": "https://www.credly.com/badges/ce16a205-ba5d-4a6b-9af8-36889b01909c",
    "year": "2026",
    "expirationDate": "2029-10-17"
  },
  {
    "title": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    "issuer": "Microsoft",
    "level": "Associate",
    "badgeImage": "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg?branch=main",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/55119A7459EE6C6C?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-02",
    "expirationDate": "2027-10-02"
  },
  {
    "title": "Microsoft Certified: Cloud and AI Security Engineer Associate",
    "issuer": "Microsoft",
    "level": "Associate",
    "badgeImage": "https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg?branch=main",
    "verificationLink": "https://learn.microsoft.com/api/credentials/share/en-us/Alphamoris-4097/74C61BD309CA6FFE?sharingId=2EDB7B3EC1288B33",
    "year": "2026",
    "issuedDate": "2026-10-13",
    "expirationDate": "2027-10-13"
  },
  {
    "title": "Palantir Application Developer Certification",
    "issuer": "Palantir Technologies",
    "level": "Professional",
    "badgeImage": "https://cdn.simpleicons.org/palantir/000000",
    "verificationLink": "https://verify.skilljar.com/c/83r6s65szabu",
    "year": "2026",
    "issuedDate": "2026-10-13",
    "expirationDate": "2028-10-13"
  },
  {
    "title": "MongoDB Associate Database Administrator",
    "issuer": "MongoDB",
    "level": "Associate",
    "badgeImage": "https://images.credly.com/images/395e38b5-2a2e-49aa-9416-df8f5619399d/image.png",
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
    badgeImage: "https://cdn.simpleicons.org/meta/0866FF"
  },
  {
    "title": "Rubrik Certified System Administrator (RCSA)",
    "issuer": "Rubrik",
    "level": "Administrator",
    "badgeImage": "https://images.credly.com/images/47078d91-9a87-4283-8c89-e45f2186a95b/image.png",
    "verificationLink": "https://www.credly.com/badges/96ab8ddc-8f39-4264-9a5e-6e044f58d2d9",
    "year": "2026",
    "expirationDate": "2028-10-01"
  },
  {
    "title": "RCCS - Rubrik Certified Cloud Specialist",
    "issuer": "Rubrik",
    "level": "Specialist",
    "badgeImage": "https://images.credly.com/images/d5fb69a6-122b-4345-a046-a6ddab8896e8/blob",
    "verificationLink": "https://www.credly.com/badges/571f9f71-03fa-4973-a93f-bfe5e0c5943f",
    "year": "2026",
    "expirationDate": "2028-09-27"
  },
  {
    "title": "RCRS - Rubrik Cyber Resiliency Specialist",
    "issuer": "Rubrik",
    "level": "Specialist",
    "badgeImage": "https://images.credly.com/images/2e57045b-6d0e-4d03-b33e-80d8ab70c1f6/blob",
    "verificationLink": "https://www.credly.com/badges/c2308e20-9852-4c0d-a743-2a426a63e370",
    "year": "2026",
    "expirationDate": "2028-10-02"
  },
  {
    "title": "RTP - Rubrik Technical Professional",
    "issuer": "Rubrik",
    "level": "Technical Professional",
    "badgeImage": "https://images.credly.com/images/1da94981-9f5e-409a-8582-c9c08cd4ff6e/LOGO_Rubrik_RTP_20210728_v1_.png",
    "verificationLink": "https://www.credly.com/badges/6ce13954-66ca-4c97-90ec-9b940c805d34",
    "year": "2026",
    "expirationDate": "2028-09-27"
  },
  {
    "title": "Deploying and Evaluating GenAI Apps with MongoDB",
    "issuer": "MongoDB",
    "level": "Applied Learning",
    "badgeImage": "https://images.credly.com/images/30544d11-edec-4ea2-849c-7bf742e101ef/blob",
    "verificationLink": "https://www.credly.com/badges/9a26d9d2-c592-4a0e-a43a-fae524cd1b4e",
    "year": "2025",
    "issuedDate": "2025-12-22"
  },
  {
    "title": "McKinsey.org Forward Program",
    "issuer": "McKinsey.org",
    "level": "Program",
    "badgeImage": "https://images.credly.com/images/94f4180f-4139-4529-9cd1-c5ae95b12f5f/blob",
    "verificationLink": "https://www.credly.com/badges/b091f451-a43b-4810-b294-32d8e3bc8eb7",
    "year": "2026",
    "issuedDate": "2026-06-29"
  },
  {
    "title": "Google AI Essentials",
    "issuer": "Coursera",
    "level": "Foundational",
    "badgeImage": "https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png",
    "verificationLink": "https://coursera.org/verify/08WSSL1CTSOI",
    "year": "2024",
    "issuedDate": "2024-11-09"
  },
  {
    "title": "AWS Educate Introduction to Cloud 101 - Training Badge",
    "issuer": "Amazon Web Services Training and Certification",
    "level": "Foundational",
    "badgeImage": "https://images.credly.com/images/e51a8579-188d-4363-8ed1-12ad164ef57b/blob",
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
    badgeImage: "https://cdn.simpleicons.org/postman/FF6C37"
  }
];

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

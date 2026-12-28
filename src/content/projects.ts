import { projects } from "../../resumeData";

export type Illustration =
  | "signal"
  | "lungs"
  | "pipeline"
  | "cross"
  | "roster"
  | "prompt"
  | "mail"
  | "trend"
  | "postings"
  | "commerce"
  | "cycle";

type Story = {
  illustration: Illustration;
  field: string;
  title: string;
  lead: string;
  build: string;
  result: string;
  flow: [string, string, string];
  repository?: true | string;
  demo?: string;
};

// Editorial copy is keyed by source title so reordering the original list is safe.
// Opt in to a link only after checking the destination against the actual work.
const stories = {
  "AI Voice Agent Platform": {
    illustration: "signal",
    field: "Conversational AI",
    title: "AI Voice Agent",
    lead: "The agent turned speech into a spoken reply in under a second in project tests.",
    build:
      "I built a FastAPI service that streams audio over a WebSocket. Deepgram Nova-2 turns speech into text, GPT-4 generates a reply and ElevenLabs returns synthesized speech.",
    result:
      "I used Redis to separate conversation state, with recovery paths for service failures and health checks in Docker. The reported round trip through all three services was under a second.",
    flow: ["Deepgram", "GPT-4", "ElevenLabs"],
    repository: true,
  },
  "Tuberculosis Detection System": {
    illustration: "lungs",
    field: "Computer vision",
    title: "Tuberculosis Detection",
    lead: "A shared test pipeline let me compare three vision models on the same chest X-rays.",
    build:
      "I put ResNet50, VGG16 and EfficientNetB0 behind a common preprocessing and augmentation pipeline in TensorFlow. A Streamlit interface lets me run predictions on an uploaded X-ray.",
    result:
      "The project evaluation reported over 94% accuracy and a ROC AUC of 0.97. These are experimental results on the project dataset. The prototype has no demonstrated clinical validation.",
    flow: ["Chest X-ray", "CNN comparison", "Streamlit"],
    repository: "https://github.com/Alphamoris/Tuberclosis-Detection",
  },
  "Cloud Data Analytics Pipeline": {
    illustration: "pipeline",
    field: "Data engineering",
    title: "Cloud Data Pipeline",
    lead: "Analysts could search new events as they arrived, before the daily report ran.",
    build:
      "I built a Python pipeline on AWS with Kafka for incoming events. Elasticsearch makes the stream searchable as data arrives, while Kibana gives analysts a live view.",
    result:
      "The project reports processing over 500 GB per day and a 65% reduction in reporting time.",
    flow: ["Kafka", "Elasticsearch", "Kibana"],
  },
  "Medico: Healthcare Backend System": {
    illustration: "cross",
    field: "Healthcare APIs",
    title: "Medico",
    lead: "How can one service handle both record lookups and live updates?",
    build:
      "I deployed FastAPI on EC2 with PostgreSQL on RDS. REST endpoints serve routine requests and WebSockets carry live messages. I added JWT authentication and integrations with third-party services.",
    result:
      "The project reported a 75% improvement in response time. The service was built to support more than 10,000 concurrent requests.",
    flow: ["REST / WebSocket", "FastAPI", "PostgreSQL"],
    repository: true,
  },
  "Hospital Management System": {
    illustration: "roster",
    field: "Data modeling",
    title: "Hospital Management System",
    lead: "How do staff find the right patient and an available doctor in one place?",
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
    lead: "Can a terminal chatbot recognize when the conversation is over?",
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
    lead: "A shared inbox put urgent mail first across Gmail, Outlook and IMAP accounts.",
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
    lead: "How can you compare a changing trend with what appeared an hour earlier?",
    build:
      "I built a Python collector with Selenium and retry handling. MongoDB stores versioned observations so a new snapshot keeps the previous one available.",
    result: "A Flask dashboard lets people examine trends and export reports in JSON or CSV.",
    flow: ["Snapshots", "MongoDB", "Flask reports"],
  },
  "Modern Job Board Platform": {
    illustration: "postings",
    field: "Full stack",
    title: "Job Board",
    lead: "What happens when the same vacancy appears on multiple job boards?",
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
    lead: "How can commerce services ship independently?",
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
    lead: "How can people move from identifying e-waste to arranging a collection?",
    build:
      "I built a mobile-first Next.js application that connects waste classification and pickup scheduling with recycling guidance.",
    result:
      "The interface brings together collection requests, an environmental impact calculator and Green Points rewards.",
    flow: ["Identify", "Schedule", "Track impact"],
    repository: true,
    demo: "https://eco-circuit.vercel.app",
  },
} satisfies Record<string, Story>;

export const cases = Object.entries<Story>(stories).map(([name, story], index) => {
  const original = projects.find((project) => project.title === name);
  if (!original) throw new Error("Missing project record for " + name);
  return {
    ...story,
    name,
    index,
    stack: original.technologies.replaceAll(" | ", "  /  "),
    repository: story.repository === true ? original.githubLink : story.repository,
  };
});

export type Case = (typeof cases)[number];

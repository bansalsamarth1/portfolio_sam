export type ProjectCategory =
  | "distributed-systems"
  | "backend"
  | "ai"
  | "data"
  | "client-engineering";

export type ProjectLink = {
  label: "Source" | "Demo" | "Case Study";
  href: string | null;
  external: boolean;
};

export type ProjectMetric = {
  label: string;
  value: string;
  verified: boolean;
};

export type Project = {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  problem: string;
  engineeringChallenge: string;
  architecture: string[];
  decisions: Array<{
    title: string;
    rationale: string;
  }>;
  failureModes: Array<{
    risk: string;
    mitigation: string;
  }>;
  technologies: string[];
  categories: ProjectCategory[];
  links: ProjectLink[];
  metrics: ProjectMetric[];
  featured: boolean;
  interaction:
    | "fraud-graph"
    | "code-runner"
    | "ledger"
    | "agent-loop"
    | "ocr"
    | "pipeline";
};

export const projects: Project[] = [
  {
    slug: "mulegraph",
    order: 1,
    title: "MuleGraph",
    shortTitle: "MuleGraph",
    eyebrow: "Real-Time Fraud Detection",
    summary: "Real-Time Fraud Detection and Transaction Monitoring",
    problem: "Real-time detection of complex fraud rings.",
    engineeringChallenge: "High-throughput graph traversal.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: [],
    categories: ["backend", "distributed-systems"],
    links: [],
    metrics: [],
    featured: true,
    interaction: "fraud-graph"
  },
  {
    slug: "algojudge",
    order: 2,
    title: "AlgoJudge",
    shortTitle: "AlgoJudge",
    eyebrow: "Online Coding Judge",
    summary: "Multi-Language Online Coding Judge",
    problem: "Secure, isolated code execution.",
    engineeringChallenge: "Container security and scaling.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: [],
    categories: ["backend"],
    links: [],
    metrics: [],
    featured: true,
    interaction: "code-runner"
  },
  {
    slug: "nexuspay",
    order: 3,
    title: "NexusPay",
    shortTitle: "NexusPay",
    eyebrow: "Digital Payments",
    summary: "Digital Payments and Ledger Platform",
    problem: "Idempotent financial transactions.",
    engineeringChallenge: "Distributed consistency.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: [],
    categories: ["backend"],
    links: [],
    metrics: [],
    featured: true,
    interaction: "ledger"
  },
  {
    slug: "graphico",
    order: 4,
    title: "Graphico",
    shortTitle: "Graphico",
    eyebrow: "AI Data Analysis",
    summary: "Multi-Agent AI Data Analysis and Visualization",
    problem: "Complex data querying via AI.",
    engineeringChallenge: "Multi-agent orchestration.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: [],
    categories: ["ai"],
    links: [],
    metrics: [],
    featured: true,
    interaction: "agent-loop"
  },
  {
    slug: "ai-policy-ocr",
    order: 5,
    title: "AI Policy OCR",
    shortTitle: "Policy OCR",
    eyebrow: "Client Engineering",
    summary: "Client Document Processing and Report Automation",
    problem: "Manual policy processing is slow.",
    engineeringChallenge: "Reliable OCR field extraction.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: [],
    categories: ["client-engineering"],
    links: [],
    metrics: [],
    featured: true,
    interaction: "ocr"
  },
  {
    slug: "customer-behavior-analytics-pipeline",
    order: 6,
    title: "Customer Behavior Analytics Pipeline",
    shortTitle: "Analytics Pipeline",
    eyebrow: "Data Engineering Lab",
    summary: "Customer Behavior Analytics Pipeline",
    problem: "Disparate customer data.",
    engineeringChallenge: "Pipeline orchestration.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: ["Pandas", "PostgreSQL", "Power BI"],
    categories: ["data"],
    links: [],
    metrics: [],
    featured: false,
    interaction: "pipeline"
  },
  {
    slug: "sql-data-warehouse",
    order: 7,
    title: "SQL Data Warehouse",
    shortTitle: "Data Warehouse",
    eyebrow: "Data Engineering Lab",
    summary: "SQL Data Warehouse — Medallion Architecture",
    problem: "Unstructured CRM and ERP data.",
    engineeringChallenge: "Medallion architecture ETL.",
    architecture: [],
    decisions: [],
    failureModes: [],
    technologies: ["SQL Server"],
    categories: ["data"],
    links: [],
    metrics: [],
    featured: false,
    interaction: "pipeline"
  }
];

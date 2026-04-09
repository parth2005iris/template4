export const projects = [
  {
    id: 1,
    title: "CloudFlow — DevOps Automation Platform",
    description:
      "A GitOps-driven deployment platform that reduced release cycles by 60%. Supports multi-cloud orchestration across AWS, GCP, and Azure with real-time pipeline visualization.",
    tags: ["Python", "FastAPI", "Kubernetes", "React", "PostgreSQL", "Terraform"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    accent: "from-brand-500 to-violet-500",
  },
  {
    id: 2,
    title: "NeuralSearch — Semantic Code Explorer",
    description:
      "VSCode extension that uses vector embeddings to enable natural-language code search across large monorepos. Indexes 100k+ files in under 30 seconds.",
    tags: ["TypeScript", "OpenAI", "Weaviate", "Node.js", "VSCode API"],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    title: "Ledger — Personal Finance Dashboard",
    description:
      "Open-source budgeting app with bank sync via Plaid, AI-driven spending categorisation, and interactive charts. 3k+ GitHub stars.",
    tags: ["Next.js", "Prisma", "Plaid API", "D3.js", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    accent: "from-orange-500 to-rose-500",
  },
  {
    id: 4,
    title: "Relay — Real-Time Chat Infrastructure",
    description:
      "WebSocket-first messaging backend capable of 50k concurrent connections per node. Includes end-to-end encryption, message threading, and presence indicators.",
    tags: ["Go", "Redis", "WebSockets", "React", "Docker"],
    github: "https://github.com",
    live: null,
    featured: false,
    accent: "from-cyan-500 to-blue-500",
  },
  {
    id: 5,
    title: "Mosaic — Headless CMS Framework",
    description:
      "Composable content API built on GraphQL with a visual schema builder, multi-locale support, and pluggable storage adapters (S3, GCS, local).",
    tags: ["TypeScript", "GraphQL", "NestJS", "MongoDB", "React"],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    accent: "from-pink-500 to-purple-500",
  },
  {
    id: 6,
    title: "Sentinel — API Security Gateway",
    description:
      "Lightweight reverse proxy with rate-limiting, JWT validation, IP allowlisting, and anomaly-detection powered by a lightweight ML model.",
    tags: ["Rust", "Axum", "Redis", "Python", "PyTorch"],
    github: "https://github.com",
    live: null,
    featured: false,
    accent: "from-amber-500 to-yellow-500",
  },
];

export const skills = {
  "Languages": ["TypeScript", "Python", "Go", "Rust", "SQL"],
  "Frontend": ["React", "Next.js", "Tailwind CSS", "Framer Motion", "D3.js"],
  "Backend": ["FastAPI", "Node.js", "NestJS", "GraphQL", "REST APIs"],
  "Databases": ["PostgreSQL", "MongoDB", "Redis", "Weaviate"],
  "Infrastructure": ["Docker", "Kubernetes", "Terraform", "AWS", "GCP"],
  "Tooling": ["Git", "GitHub Actions", "Datadog", "Sentry", "Linear"],
};

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "Stripe",
    period: "2022 — Present",
    description:
      "Lead engineer on the Billing Automation team. Architected a rules-engine processing 8M+ events/day, reduced invoice generation latency by 40%, and mentored 4 junior engineers.",
  },
  {
    role: "Software Engineer II",
    company: "Vercel",
    period: "2020 — 2022",
    description:
      "Built core features for the Vercel Dashboard — analytics pipelines, team permission systems, and the deployment diff viewer. Owned the Edge Config launch end-to-end.",
  },
  {
    role: "Software Engineer",
    company: "Brex",
    period: "2019 — 2020",
    description:
      "Contributed to the financial data platform, migrating legacy batch jobs to a real-time streaming architecture using Kafka and Flink.",
  },
];

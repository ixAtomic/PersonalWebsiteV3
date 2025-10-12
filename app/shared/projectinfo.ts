export type Project = {
    id: string;
    title: string;
    date: string;
    desc: string;
    tech: string[];
    paragraphs: string[];
    url: string;
    github: string;
};

export const projectInfo: Project[]  = [
  {
    id: "jaredsauve.com",
    title: "jaredsauve.com",
    date: "Mar 2024 - Jun 2024",
    desc: "Personal website and blog platform using React, Directus, and automated content workflows.",
    tech: ["React", "Docker", "Azure"],
    paragraphs: [
      "Every developer needs a digital home, and <b>jaredsauve.com</b> became mine — a place to showcase technical work, automate content, and explore modern deployment stacks. I built the site from the ground up using <b>React</b>, focusing on clean component design and responsive layout patterns. The frontend was deliberately lightweight and modular, giving me room to evolve it alongside new personal projects.",
      "Behind the scenes, I containerized a <b>Directus CMS</b> instance to manage posts and portfolio entries, deploying it through <b>Docker</b> and <b>Azure Container Instances</b> for reliable hosting. To automate content flows, I integrated <b>n8n</b>, which allowed posts, updates, and media to sync seamlessly without manual intervention. Finally, I used <b>Cloudflare</b> for DNS and security, ensuring fast, global delivery and a professional HTTPS setup. The result is a fully automated, secure website that doubles as both a personal brand hub and a technical playground for continuous experimentation."
    ],
    url: "https://jaredsauve.com",
    github: ""
  },
  {
    id: "selfhost",
    title: "Self Hosted Environment",
    date: "Sep 2025 - Present",
    desc: "Self-hosted automation stack (n8n, PostgreSQL) deployed on Raspberry Pi with Cloudflare.",
    tech: ["Docker", "n8n", "PostgreSQL"],
    paragraphs: [
      "After experimenting with cloud-first setups, I wanted to gain more control and autonomy over my personal infrastructure — so I turned a <b>Raspberry Pi</b> into a self-contained automation server. This project combines efficiency, privacy, and resilience through a collection of containerized applications running locally but securely accessible via <b>Cloudflare Tunnels</b>.",
      "The Pi hosts key services like <b>n8n</b> (for workflow automation), <b>PostgreSQL</b> (as a robust relational datastore), and <b>Firefly III</b> (for personal finance management). Each application runs inside a <b>Docker</b> container with persistent data volumes, which keeps updates and rebuilds frictionless. Using n8n, I also built scheduled backup workflows that replicate data to encrypted cloud storage, ensuring recovery from hardware failures without manual effort. The end product is a miniature, self-healing server environment that mirrors many of the patterns used in professional <b>DevOps</b> — only scaled to fit on a few watts of power."
    ],
    url: "",
    github: ""
  },
  {
    id: "league",
    title: "League of Battles",
    date: "Nov 2023 - Feb 2024",
    desc: "Rust backend with gRPC and AWS Lambda for real-time multiplayer coordination.",
    tech: ["Rust", "gRPC", "AWS"],
    paragraphs: [
      "<b>League of Battles</b> began as an exploration into real-time, low-latency multiplayer systems — and quickly became a deep dive into <b>Rust</b>, <b>gRPC</b>, and <b>serverless architecture design</b>. I built the backend around <b>AWS Lambda</b>, using Rust’s <b>Tokio</b> runtime and <b>async/await</b> to handle thousands of concurrent player events without sacrificing responsiveness. Each match instance operated as an independent microservice, enabling scalability and fault isolation during heavy traffic.",
      "The system leveraged gRPC for high-performance bidirectional communication between clients and backend services, minimizing overhead and ensuring millisecond-level response times. Game state, profiles, and leaderboards were persisted using <b>DynamoDB</b>, chosen for its horizontal scalability and flexible schema design. The outcome was a cloud-native game infrastructure that balanced the speed of native execution with the elasticity of serverless scaling — and served as a strong proof-of-concept for how Rust can redefine backend performance for interactive applications."
    ],
    url: "",
    github: ""
  },
  {
    id: ".NET",
    title: "Scalable .NET Core Template Project",
    date: "May 2025 – August 2025",
    desc: "A .NET Core template project demonstrating best practices for building scalable web APIs.",
    tech: [".NET", "Docker", "Azure"],
    paragraphs: [
      "This project emerged from my interest in building highly structured, production-ready .NET applications that scale gracefully across both WebAssembly and server-side contexts. The result was a <b>Clean Architecture Blazor</b> platform that combines <b>.NET 9</b>, <b>MudBlazor</b>, and <b>ASP.NET Aspire</b> into a reusable, modular template for enterprise-grade projects.",
      "The system’s architecture emphasizes separation of concerns: a centralized <b>API layer</b> serves both WASM and server clients, while modular infrastructure layers handle persistence and cross-cutting concerns like logging and health checks. Using <b>Docker</b>, I orchestrated multi-service hosting, including automated <b>SQL Server</b> provisioning and migrations via <b>DbUp</b>, to guarantee consistent environments from local development through deployment. I also added <b>OpenTelemetry</b> tracing to visualize performance bottlenecks in real time. Altogether, the project demonstrates how modern .NET tooling can rival Java or Node ecosystems in speed, observability, and developer experience — all within a unified template that others can fork and extend."
    ],
    url: "",
    github: ""
  }
];
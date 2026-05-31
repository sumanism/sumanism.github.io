window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.experience = [
  {
    id: "onextel",
    company: "Onextel",
    location: "Pune, India",
    role: "Backend Engineer",
    period: "2024 — Present",
    current: true,
    highlights: [
      "Design and build scalable backend systems for a real-time messaging platform serving production traffic.",
      "Develop Spring Boot microservices with clean REST APIs and event-driven integration patterns.",
      "Optimize SQL queries and service boundaries for low-latency message delivery pipelines.",
      "Deploy and operate Docker-based services with CI/CD automation in production environments.",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker", "Jenkins"],
  },
  {
    id: "side-projects",
    company: "Independent Engineering",
    location: "Remote",
    role: "Full-Stack & AI Systems",
    period: "2025 — Present",
    current: false,
    highlights: [
      "Shipped InterviewFlow AI — async voice interview platform with FastAPI, Celery, and Next.js.",
      "Built ECA2 CDP with AI campaign generation, segment evaluation, and documented system architecture.",
      "Developed InsightPulse RAG pipeline with FAISS, LangChain, and Streamlit UI ingestion.",
    ],
    stack: ["Python", "FastAPI", "React", "LLM/RAG", "Docker"],
  },
];

window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.projects = [
  {
    id: "interviewflowai",
    title: "InterviewFlow AI",
    tagline: "Voice-first mock interview platform",
    description:
      "Monorepo platform that evaluates technical communication under interview pressure using voice capture, async workers, and LLM-powered feedback.",
    image: "assets/projects/interviewflowai.svg",
    imageAlt: "InterviewFlow AI project preview",
    github: "https://github.com/sumanism/InterviewFlowAI",
    demo: null,
    stack: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Celery", "Docker"],
    problem:
      "Engineering students often practice coding in isolation but rarely rehearse verbal system-design and communication — the skills that break real interviews.",
    solution:
      "Built a voice-first mock interview flow with speech-to-text workers, structured evaluation pipelines, and a Next.js client for session management and feedback review.",
    architecture: `flowchart TB
    subgraph Client
      FE[Next.js Frontend]
    end
    subgraph API
      API[FastAPI Gateway]
      W[Celery Workers]
    end
    subgraph Data
      PG[(PostgreSQL)]
      R[(Redis Queue)]
      S3[Object Storage]
    end
    subgraph AI
      LLM[LiteLLM Router]
      STT[faster-whisper]
    end
    FE --> API
    API --> PG
    API --> R
    R --> W
    W --> STT
    W --> LLM
    W --> S3
    W --> PG`,
    impact:
      "End-to-end async pipeline with Docker Compose for local parity — designed for horizontal worker scaling and provider-agnostic LLM routing.",
  },
  {
    id: "eca2",
    title: "ECA2 CDP",
    tagline: "AI-powered customer data platform",
    description:
      "Full-stack CDP for e-commerce segmentation, multi-step campaign flows, and natural-language campaign generation via an AI assistant.",
    image: "assets/projects/eca2.svg",
    imageAlt: "ECA2 CDP project preview",
    github: "https://github.com/sumanism/ECA2",
    demo: null,
    stack: ["FastAPI", "React", "TypeScript", "SQLModel", "SQLite", "OpenAI"],
    problem:
      "Marketing teams need to act on customer data quickly, but segment creation and campaign design are slow, manual, and disconnected from analytics.",
    solution:
      "Delivered a CDP with dynamic segments, campaign execution engine, flow builder, and an AI assistant that turns prompts into segment criteria and campaign strategies.",
    architecture: `flowchart LR
    subgraph UI
      RE[React + Vite]
    end
    subgraph Backend
      FA[FastAPI]
      SEG[Segment Engine]
      CEX[Campaign Executor]
      AI[AI Assistant Service]
    end
    DB[(SQLite / SQLModel)]
    RE --> FA
    FA --> SEG
    FA --> CEX
    FA --> AI
    SEG --> DB
    CEX --> DB
    AI --> DB`,
    impact:
      "SOLID service layer with documented ADRs, Swagger API contracts, and AI-assisted workflows that cut campaign setup from manual SQL-style rules to conversational prompts.",
  },
  {
    id: "insightpulse",
    title: "InsightPulse",
    tagline: "UI-driven RAG knowledge base",
    description:
      "Streamlit RAG application for uploading documents, building FAISS vector indexes, and querying knowledge through a conversational chat interface.",
    image: "assets/projects/insightpulse.svg",
    imageAlt: "InsightPulse RAG project preview",
    github: "https://github.com/sumanism/PDT_Analyzer",
    demo: null,
    stack: ["Python", "Streamlit", "LangChain", "FAISS", "OpenAI"],
    problem:
      "Teams need to query internal documents without standing up complex ingestion pipelines or manually managing embedding workflows.",
    solution:
      "Created a zero-CLI ingestion flow — upload PDFs/DOCX in the UI, chunk and embed automatically, and answer questions with retrieved context and source citations.",
    architecture: `flowchart TB
    UI[Streamlit UI]
    ING[Ingestion Pipeline]
    CH[Text Chunker]
    EM[OpenAI Embeddings]
    VS[(FAISS Index)]
    RT[Retriever]
    LLM[Chat Model]
    UI --> ING
    ING --> CH --> EM --> VS
    UI --> RT
    RT --> VS
    RT --> LLM
    LLM --> UI`,
    impact:
      "Fully UI-driven ingestion with incremental or full rebuild modes — reduced document Q&A setup to a single-button workflow for non-technical users.",
  },
];

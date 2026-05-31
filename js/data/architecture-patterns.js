window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};

window.PORTFOLIO_DATA.architecturePatterns = [
  {
    id: "event-driven",
    title: "Event-Driven Messaging",
    summary:
      "Decouple producers and consumers with Kafka topics for scalable, fault-tolerant message processing.",
    diagram: `flowchart LR
    P[Producer Service] --> T{{Kafka Topic}}
    T --> C1[Consumer A]
    T --> C2[Consumer B]
    C1 --> DB1[(PostgreSQL)]
    C2 --> DB2[(Analytics)]`,
    details: [
      {
        heading: "When to use",
        body: "High-throughput async workflows where services must scale independently and tolerate downstream latency.",
      },
      {
        heading: "Key decisions",
        body: "Topic partitioning by entity ID, idempotent consumers, and dead-letter queues for poison messages.",
      },
    ],
  },
  {
    id: "microservices",
    title: "Microservices Layer",
    summary:
      "Domain-bounded services behind API gateways with shared observability and independent deploy cycles.",
    diagram: `flowchart TB
    GW[API Gateway]
    GW --> AUTH[Auth Service]
    GW --> MSG[Messaging Service]
    GW --> BILL[Billing Service]
    MSG --> K{{Kafka}}
    AUTH --> DB1[(Auth DB)]
    MSG --> DB2[(Messages DB)]`,
    details: [
      {
        heading: "When to use",
        body: "Teams need independent release cadences and clear ownership boundaries across business domains.",
      },
      {
        heading: "Key decisions",
        body: "Synchronous REST at the edge, async events internally, and database-per-service to avoid coupling.",
      },
    ],
  },
  {
    id: "rag-pipeline",
    title: "RAG Knowledge Pipeline",
    summary:
      "Ingest documents, embed chunks into a vector store, and ground LLM responses in retrieved context.",
    diagram: `flowchart LR
    DOC[Documents] --> CH[Chunker]
    CH --> EMB[Embeddings]
    EMB --> VS[(Vector Store)]
    Q[User Query] --> RET[Retriever]
    RET --> VS
    RET --> LLM[LLM + Context]
    LLM --> A[Answer]`,
    details: [
      {
        heading: "When to use",
        body: "Private document Q&A where models must cite sources and avoid hallucinating beyond indexed content.",
      },
      {
        heading: "Key decisions",
        body: "Chunk size tuning, hybrid retrieval, and UI-driven ingestion to eliminate manual pipeline steps.",
      },
    ],
  },
];

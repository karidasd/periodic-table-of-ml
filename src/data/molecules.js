export const MOLECULES = [
  {
    id: "tabular-churn",
    formula: "Py·Db·Sk·Lg·Sh·Fa·Dc",
    name: "Production Tabular ML Stack",
    tagline: "The battle-tested blueprint for Churn, Fraud & Forecasting",
    description: "Combines zero-copy DuckDB analytics, Scikit-Learn pipelines, LightGBM boosting, SHAP explainability, and containerized FastAPI serving.",
    elements: ["Py", "Db", "Sk", "Lg", "Sh", "Fa", "Dc"],
    color: "#10b981",
    useCase: "B2B/B2C SaaS Churn, Credit Scoring, Demand Forecasting"
  },
  {
    id: "enterprise-rag",
    formula: "Py·Gm·Lx·Qd·Fa·Dc·K8",
    name: "Enterprise Multimodal RAG",
    tagline: "High-scale Retrieval-Augmented Generation with Gemini & Qdrant",
    description: "Ingests enterprise knowledge with LlamaIndex, indexes vectors in Rust-powered Qdrant, reasons with Gemini, and scales via FastAPI on Kubernetes.",
    elements: ["Py", "Gm", "Lx", "Qd", "Fa", "Dc", "K8"],
    color: "#f59e0b",
    useCase: "Internal Knowledge Copilots, Legal/Medical Document Intelligence"
  },
  {
    id: "local-private-ai",
    formula: "Py·Ol·L3·Ch·Lc·St",
    name: "Air-Gapped Local AI Lab",
    tagline: "100% private, zero-API-cost local LLM stack",
    description: "Runs quantized Llama 3 via Ollama with embedded ChromaDB vectors, LangChain orchestration, and an interactive Streamlit UI.",
    elements: ["Py", "Ol", "L3", "Ch", "Lc", "St"],
    color: "#38bdf8",
    useCase: "Privacy-sensitive workflows, Offline Research, Student Prototypes"
  },
  {
    id: "dl-scale",
    formula: "Py·Pt·Hf·Wb·Ry·Vl·K8",
    name: "Distributed Deep Learning & LLM Serving",
    tagline: "Frontier GPU training and high-throughput PagedAttention serving",
    description: "Trains custom models in PyTorch & HuggingFace, tracks experiments in W&B, scales compute with Ray, and serves at peak throughput via vLLM.",
    elements: ["Py", "Pt", "Hf", "Wb", "Ry", "Vl", "K8"],
    color: "#a855f7",
    useCase: "Fine-tuning LLMs, Computer Vision, Multi-GPU Cluster Inference"
  },
  {
    id: "mlops-governance",
    formula: "Py·Pl·Xg·Ev·Gx·Fl·Mf",
    name: "Auditable & Drift-Proof MLOps",
    tagline: "Regulated enterprise ML with strict data contracts & fairness",
    description: "Validates raw telemetry with Great Expectations, processes fast in Polars, models with XGBoost, tracks in MLflow, and monitors drift/bias via Evidently & Fairlearn.",
    elements: ["Py", "Pl", "Xg", "Ev", "Gx", "Fl", "Mf"],
    color: "#6366f1",
    useCase: "FinTech, Healthcare, Insurance, EU AI Act Compliance"
  }
];

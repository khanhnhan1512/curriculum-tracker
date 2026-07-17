// Curriculum data for the DE + AIE learning tracker.
// Each module: id, code, title, desc, phase, track, type, days, optional.
// track drives the color encoding: fnd (foundation), de, aie, ops, career.
// type drives the badge: foundation | theory | core | ops | mini | capstone | career.

export const PHASES = [
  { id: "kickoff", title: "Khởi động" },
  { id: "de_batch", title: "DE · Batch & Lakehouse" },
  { id: "de_stream", title: "DE · Streaming" },
  { id: "de_platform", title: "DE · Nền tảng vận hành" },
  { id: "de_capstone", title: "Capstone DE" },
  { id: "aie_rag", title: "AIE · RAG" },
  { id: "aie_agent", title: "AIE · Agents & MCP" },
  { id: "aie_ops", title: "AIE · Serving & LLMOps" },
  { id: "cloud", title: "Cloud & Deploy" },
  { id: "aie_capstone", title: "Capstone AIE" },
  { id: "career", title: "Nghề nghiệp" },
];

export const MODULES = [
  // --- Khởi động ---
  { id: "F1", code: "F1", phase: "kickoff", track: "fnd", type: "foundation", days: 2,
    title: "Môi trường & công cụ", desc: "WSL2, Docker, Git, uv, Ollama, OpenAI — dựng môi trường tái lập được." },
  { id: "F2", code: "F2", phase: "kickoff", track: "fnd", type: "foundation", days: 5,
    title: "Python & SQL cho dữ liệu", desc: "Type hints, logging, pydantic; JOIN, CTE, window functions, EXPLAIN/index." },
  { id: "A0", code: "A0", phase: "kickoff", track: "de", type: "theory", days: 3,
    title: "Lý thuyết nền tảng DE", desc: "OLTP vs OLAP, ETL vs ELT, batch vs streaming, DW/Lake/Lakehouse — bản đồ tư duy." },

  // --- DE · Batch & Lakehouse ---
  { id: "C1", code: "C1", phase: "de_batch", track: "ops", type: "ops", days: 2,
    title: "Docker deep-dive", desc: "Multi-stage build, layer/cache, compose healthcheck, volume." },
  { id: "A1", code: "A1", phase: "de_batch", track: "de", type: "core", days: 3,
    title: "Object storage & Parquet", desc: "MinIO (S3 API), columnar vs row, column pruning." },
  { id: "A2", code: "A2", phase: "de_batch", track: "de", type: "core", days: 4,
    title: "Lakehouse & Iceberg", desc: "Snapshot, time travel, schema evolution; Iceberg vs Delta." },
  { id: "A3", code: "A3", phase: "de_batch", track: "de", type: "core", days: 5,
    title: "Spark fundamentals", desc: "Driver/executor, lazy eval, shuffle, broadcast join, data skew." },
  { id: "A4", code: "A4", phase: "de_batch", track: "de", type: "core", days: 5,
    title: "dbt & Kimball / SCD", desc: "Staging→marts, fact/dim, star schema, SCD1/2/3, dbt tests." },
  { id: "MP1", code: "MP1", phase: "de_batch", track: "de", type: "mini", days: 4,
    title: "Mini-project: Batch Lakehouse", desc: "Postgres → MinIO → Spark → Iceberg → dbt star schema, chạy 1 lệnh." },
  { id: "C2", code: "C2", phase: "de_batch", track: "ops", type: "ops", days: 2,
    title: "CI/CD — GitHub Actions", desc: "Lint+test gate, pre-commit, build image, conventional commits." },

  // --- DE · Streaming ---
  { id: "A5", code: "A5", phase: "de_stream", track: "de", type: "core", days: 4,
    title: "Kafka", desc: "Topic, partition, offset, consumer group, replication, delivery semantics." },
  { id: "A6", code: "A6", phase: "de_stream", track: "de", type: "core", days: 3,
    title: "CDC với Debezium", desc: "Log-based CDC, WAL, Kafka Connect, xử lý duplicate." },
  { id: "A7", code: "A7", phase: "de_stream", track: "de", type: "core", days: 4,
    title: "Spark Structured Streaming", desc: "Micro-batch, checkpoint, watermark, windowing, late data." },
  { id: "A8", code: "A8", phase: "de_stream", track: "de", type: "core", days: 4, optional: true,
    title: "Apache Flink", desc: "True streaming, event time, stateful processing, Flink SQL." },
  { id: "MP2", code: "MP2", phase: "de_stream", track: "de", type: "mini", days: 4,
    title: "Mini-project: Real-time Ingestion", desc: "Postgres → Debezium → Kafka → Spark Streaming → Iceberg." },

  // --- DE · Nền tảng vận hành ---
  { id: "A9", code: "A9", phase: "de_platform", track: "de", type: "core", days: 4,
    title: "NoSQL — Cassandra & Redis", desc: "Wide-column, query-first modeling, CAP, Redis online store." },
  { id: "A10", code: "A10", phase: "de_platform", track: "de", type: "core", days: 4,
    title: "Airflow 3", desc: "DAG, idempotency, retries, assets/event-driven, DAG versioning." },
  { id: "A11", code: "A11", phase: "de_platform", track: "de", type: "core", days: 3,
    title: "Data quality & governance", desc: "GX Core 1.0, data contracts, OpenLineage, Soda." },
  { id: "C3", code: "C3", phase: "de_platform", track: "ops", type: "ops", days: 3,
    title: "Observability", desc: "Metrics/logs/traces, Prometheus, Grafana, P50/P95/P99." },

  // --- Capstone DE ---
  { id: "CAP-DE", code: "★DE", phase: "de_capstone", track: "de", type: "capstone", days: 12,
    title: "Capstone: Real-time Lakehouse", desc: "Tích hợp toàn bộ khối A + Ops. Đưa vào CV." },

  // --- AIE · RAG ---
  { id: "B0", code: "B0", phase: "aie_rag", track: "aie", type: "theory", days: 3,
    title: "Lý thuyết nền tảng AIE", desc: "Phổ prompt→RAG→agent→fine-tune, RAG vs fine-tune, closed vs open." },
  { id: "B1", code: "B1", phase: "aie_rag", track: "aie", type: "core", days: 3,
    title: "LLM & API fundamentals", desc: "Token, context window, temperature, structured output, cost." },
  { id: "B2", code: "B2", phase: "aie_rag", track: "aie", type: "core", days: 4,
    title: "Embeddings & Vector DB", desc: "Cosine similarity, HNSW, Qdrant, pgvector, filtered search." },
  { id: "B3", code: "B3", phase: "aie_rag", track: "aie", type: "core", days: 4,
    title: "RAG fundamentals", desc: "Chunking, retrieval, citation, giảm hallucination." },
  { id: "B4", code: "B4", phase: "aie_rag", track: "aie", type: "core", days: 4,
    title: "Retrieval nâng cao", desc: "Hybrid dense+BM25, reranking, query rewriting, HyDE." },
  { id: "B5", code: "B5", phase: "aie_rag", track: "aie", type: "core", days: 3,
    title: "Đánh giá RAG — RAGAS", desc: "Faithfulness, answer relevancy, context precision/recall, golden set." },
  { id: "MP3", code: "MP3", phase: "aie_rag", track: "aie", type: "mini", days: 4,
    title: "Mini-project: RAG + Eval", desc: "RAG hybrid + rerank + citation + báo cáo RAGAS." },

  // --- AIE · Agents & MCP ---
  { id: "B6", code: "B6", phase: "aie_agent", track: "aie", type: "core", days: 5,
    title: "Agents với LangGraph", desc: "State/nodes/edges, tool calling, ReAct, memory, guardrails." },
  { id: "B7", code: "B7", phase: "aie_agent", track: "aie", type: "core", days: 4,
    title: "MCP — Model Context Protocol", desc: "JSON-RPC, host/client/server, tools/resources/prompts." },
  { id: "MP4", code: "MP4", phase: "aie_agent", track: "aie", type: "mini", days: 4,
    title: "Mini-project: Agentic + MCP", desc: "Agent LangGraph gọi tool qua MCP server tự viết." },

  // --- AIE · Serving & LLMOps ---
  { id: "B8", code: "B8", phase: "aie_ops", track: "aie", type: "core", days: 4,
    title: "LLM serving & prompt defense", desc: "FastAPI async/streaming, Docker, vLLM, OWASP prompt injection." },
  { id: "B9", code: "B9", phase: "aie_ops", track: "aie", type: "core", days: 3,
    title: "LLMOps & observability", desc: "Langfuse tracing, cost/latency, prompt versioning, MLflow." },
  { id: "B10", code: "B10", phase: "aie_ops", track: "aie", type: "core", days: 5, optional: true,
    title: "Fine-tuning LoRA/QLoRA", desc: "RAG vs fine-tune, PEFT, quantization, Unsloth/HF." },

  // --- Cloud & Deploy ---
  { id: "C4", code: "C4", phase: "cloud", track: "ops", type: "ops", days: 4,
    title: "AWS + Terraform", desc: "S3, Athena, EC2/ECS, IaC, state, kiểm soát chi phí. (Chờ có AWS access.)" },
  { id: "C5", code: "C5", phase: "cloud", track: "ops", type: "ops", days: 3, optional: true,
    title: "Kubernetes basics", desc: "kind/minikube, pod/deployment/service." },

  // --- Capstone AIE ---
  { id: "CAP-AIE", code: "★AI", phase: "aie_capstone", track: "aie", type: "capstone", days: 12,
    title: "Capstone: Agentic RAG + MCP", desc: "Tích hợp toàn bộ khối B + Ops. Đưa vào CV." },

  // --- Nghề nghiệp ---
  { id: "D1", code: "D1", phase: "career", track: "career", type: "career", days: 2,
    title: "Đánh bóng portfolio", desc: "README, sơ đồ, demo GIF, pin 2 capstone." },
  { id: "D2", code: "D2", phase: "career", track: "career", type: "career", days: 2,
    title: "CV / LinkedIn / Blog", desc: "CV theo skill JD VN, 2 blog kỹ thuật." },
  { id: "D3", code: "D3", phase: "career", track: "career", type: "career", days: 3,
    title: "Mock interview", desc: "Luyện câu hỏi khái niệm DE + AIE, kể chuyện dự án." },
];

// Optional modules excluded in the "balanced" and "compact" pacing configs.
export const PACING = {
  full: { label: "Đầy đủ", note: "Tất cả module, gồm cả tùy chọn ⭐ (~6 tháng)." },
  balanced: { label: "Cân bằng", note: "Bỏ Flink, Fine-tuning, K8s (~4.5 tháng)." },
  compact: { label: "Rút gọn", note: "Bỏ tùy chọn, ưu tiên 1 hướng trước (~3.5 tháng)." },
};

export function isIncluded(module, pacing) {
  if (pacing === "full") return true;
  return !module.optional; // balanced & compact hide optional modules
}

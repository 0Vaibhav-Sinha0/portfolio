# Enterprise Agentic RAG

*Source: [production-grade-rag](https://github.com/0Vaibhav-Sinha0/production-grade-rag) — verified against the repo's README and 24 internal docs.*

## What This Is

A RAG (retrieval-augmented generation) system built with LangGraph, deployed as four independent microservices on Google Cloud Run, managed entirely with Terraform. The repo documents two versions: a monolithic v1 (single process, in-memory state, manual document ingestion) and a scalable v2 — the current architecture — with event-driven ingestion, persistent memory, and semantic caching.

The system exists to answer questions grounded in a document set, with guardrails against jailbreaks/off-topic queries and a real evaluation suite rather than "looks good to me" testing.

## Architecture

```
Interface Layer
├── Streamlit Chat UI (Cloud Run, public)
└── Streamlit Eval App (Cloud Run, public)

Backend API — Cloud Run (public)
├── FastAPI /query
├── Gate 1: NeMo Guardrails (blocks jailbreak/off-topic)
├── Gate 2: Redis Semantic Cache (~50ms on hit)
├── LangGraph Agent
│   ├── Planner (routes: conversational vs technical)
│   ├── Retriever (Qdrant search + FlashRank rerank)
│   └── Responder (generates answer via Portkey → Groq)
└── PostgresSaver (Cloud SQL Postgres 15) — conversation memory
    survives container restarts and scale-to-zero

Ingestion — Cloud Run (internal)
├── Eventarc trigger on GCS object.finalized
├── Ingestion service (POST /ingest)
├── Google Document AI (PDF OCR/parsing)
└── Vertex AI text-embedding-004 → Qdrant Cloud

Evals — Cloud Run (public)
├── RAGAS (5 metrics)
├── Jaccard Tool Correctness
└── History persisted to GCS

LLM Gateway
└── Portkey routes calls: Groq Llama 3.3 70B (primary) →
    Groq Llama 3.1 8B (fallback), full dashboard visibility

Observability: Pydantic Logfire + LangSmith traces on every agent node and eval run
```

## Why These Choices

**LangGraph over a simple chain.** The agent is a cyclic graph (Planner → Retriever → Responder) rather than a linear pipeline, so it can route conversational messages away from retrieval entirely and loop back through the planner when needed.

**Two-gate design (Guardrails, then cache).** NeMo Guardrails runs first and blocks jailbreak/off-topic input before any retrieval work happens. The semantic cache sits after guardrails — a blocked request never touches the cache or the LLM, and a cache hit skips the entire retrieval graph.

**Semantic cache instead of exact-match cache.** Exact string caching is close to useless for natural language — "What is HPA?" and "What is Horizontal Pod Autoscaling?" are the same question but different strings. The cache embeds the incoming query (Vertex AI `text-embedding-004`) and checks cosine distance against stored entries; a distance under 0.15 is a hit, served in ~50ms, with a 1-hour TTL. It's implemented with plain `redis-py` and numpy cosine similarity rather than `redisvl`, because at the project's cache size (under ~1,000 entries), a `scan_iter` + numpy check avoids an extra dependency and a vector index requirement in Redis.

**Portkey as an LLM gateway.** Rather than calling Groq directly, calls go through Portkey, which gives automatic fallback (70B → 8B model) and a dashboard for visibility, without that logic being hand-rolled in the app.

**PostgresSaver over in-memory state.** The v1 monolith kept LangGraph memory in-process RAM, which meant conversation history was lost on every restart or scale-to-zero event. v2 moves this to Cloud SQL via LangGraph's `PostgresSaver`, so memory persists across restarts.

**Event-driven ingestion over manual scripts.** Uploading a file to the GCS bucket fires an Eventarc trigger that invokes the ingestion service automatically — no manual "run this script" step for new documents.

**FlashRank for reranking.** A local reranker (no external API call, no added latency from a network hop) applied after the initial Qdrant vector search.

## Real Engineering Gotchas (from the repo's own documentation)

The repo includes a `12_KNOWN_GOTCHAS.md` doc — these are documented, not invented:

**Document AI region mismatch.** Cloud Run and GCS can be deployed to specific regions like `us-central1`, but Document AI requires broad multi-regions like `us`. The fix was splitting location config into two variables — `LOCATION` for compute/storage, `GCP_DOC_AI_LOCATION` for the OCR parser — rather than assuming one region setting works everywhere.

**Logfire "poisoning" on import order.** If any module calls `logfire.info()` or `logfire.span()` before `logfire.configure()` runs, Logfire silently stops creating traces for the rest of that process — even after configuring it later. The fix: load env vars with `os.getenv()` and call `logfire.configure()` at the very top of `main.py`, before importing anything else in the app that might trigger a module-level Logfire call.

**Eventarc service agent race condition.** On first `terraform apply`, the Eventarc trigger can fail because GCP creates its service agent service account asynchronously after the API is enabled — Terraform tries to bind an IAM role to an SA that doesn't exist yet. Fixed with the `hashicorp/time` provider inserting a 30-second pause between enabling the API and running the IAM binding.

**`gsutil` permission errors on Windows.** Legacy `gsutil` tries to write a `VERSION` file in its global install directory, which Windows UAC blocks outside an Administrator shell. Resolved by standardizing on the modern `gcloud storage` CLI instead.

## Deployment

Terraform manages VPC, Cloud SQL, Redis (Memorystore, private IP), Eventarc triggers, and all four Cloud Run services. Cloud Build (`cloudbuild.yaml`) builds all four Docker images in parallel; a separate `cloudbuild-evals.yaml` allows rebuilding just the evals service. Networking uses direct VPC egress rather than a connector, and Cloud SQL is reached over a Unix socket.

## Evaluation

The evals service is a first-class deployed component, not an offline notebook: a Streamlit app with RAGAS scoring (5 metrics) and a Jaccard-based tool-correctness check, running against a golden dataset of 15 RAG samples plus 6 guardrail test cases, with results persisted to GCS so history survives restarts.

## What I'd Flag Honestly

- Performance numbers (latency, cache hit rate, throughput) are not published in the repo's README as measured production statistics — the ~50ms figure is the cache's *design target* on a hit, not a reported measurement, and I'm not going to invent a p50/p99 or a request-volume figure that isn't documented.
- This is a personal/portfolio-scale deployment, not a system serving external production traffic — worth being upfront about scale when discussing it.

## Tech Stack

LangGraph · NeMo Guardrails · Portkey · Groq (Llama 3.3 70B / 3.1 8B) · Qdrant Cloud · FlashRank · Vertex AI (text-embedding-004) · Google Document AI · Cloud SQL (Postgres 15) · Redis Memorystore · GCS · Eventarc · Cloud Run · Terraform · Cloud Build · RAGAS · Pydantic Logfire · LangSmith

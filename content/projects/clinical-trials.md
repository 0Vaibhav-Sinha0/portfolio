# Clinexus — Multi-Agent Clinical Trial Intelligence

*Source: [clinexus](https://github.com/0Vaibhav-Sinha0/clinexus) — verified against the repo's README, including its live demo endpoint and published cost breakdown.*

## What This Is

Clinexus (internally named "Mosaic" in the codebase) is a multi-agent system that reads clinical trial data from ClinicalTrials.gov and PubMed and detects **research integrity signals** — not a patient-to-trial matching tool. The README states the problem directly: about 30% of completed clinical trials never publish their results, and outcome switching, timeline delays, and safety discrepancies are scattered across 400,000+ government records that no one reads simultaneously. Clinexus runs six specialist agents in parallel to surface these signals automatically.

It exposes a FastAPI REST API (9 endpoints) and is deployed on Google Cloud Run.

## The Six Agents

| Agent | What it detects |
|---|---|
| Missing Results | Completed trials with no results posted (a legal violation after 12 months) |
| Broken Promises | Outcome switching — the trial's stated goals changed mid-study |
| Track Record | Sponsor credibility, built up as a score over time |
| Pattern Finder | Cross-study patterns a single-study read would miss |
| Side Effect Checker | Gaps between safety data in official filings vs. published papers |
| Timeline Analyst | Silent delays past the stated completion date with no explanation |

All six run in parallel per analysis, not sequentially.

## Architecture

```
Data Sources
├── ClinicalTrials.gov API v2 (400k+ studies, free, no auth)
└── PubMed eUtils API (research papers, free, no auth)

Ingestion
├── clinical_trials_client.py (async, rate-limited, retry via tenacity)
├── pubmed_client.py (esearch → efetch, XML parsing)
├── document_parser.py (raw JSON → Pydantic models)
└── gcs_store.py (raw + processed saved to GCS)

Processing
├── chunker.py (500-word chunks, 50-word overlap)
├── embedder.py (OpenAI text-embedding-3-small, 1536 dims, batches of 50)
└── vector_store.py (asyncpg + pgvector cosine search)

Memory Layer (LangMem) — three types
├── episodic_store.py — past analysis sessions, semantically searchable
├── procedural_store.py — reasoning rules, updated by human corrections
└── semantic_store.py — sponsor credibility profiles, grows with each run

Agent Graph (LangGraph + GPT-4o, parallel execution)
├── Supervisor — routes work, compiles the final brief
└── 6 specialist agents (table above), each with its own confidence threshold

Human-in-the-Loop Gate
├── High-confidence signals → saved directly to the signals table
└── Low-confidence signals → review queue → human decision →
    written back into procedural memory, changing agent behavior permanently

FastAPI (9 endpoints) → Google Cloud Run
```

## Why These Choices

**Parallel agents, not sequential.** Six independent specialists run at once per analysis rather than one after another — each is scoped to a narrow detection task with its own confidence threshold (0.55–0.70 depending on the agent), which is a more tractable problem than one generalist agent trying to catch every signal type.

**Three-layer memory, not just a vector store.** Episodic memory lets the system recall what it found in past sessions; procedural memory is where human feedback actually changes future behavior — a rejected signal is written back as a reasoning rule, so one correction affects every future run, not just that one case; semantic memory accumulates sponsor credibility profiles over time rather than recomputing them from scratch each run.

**Human-in-the-loop as a real gate, not an afterthought.** Low-confidence signals don't get silently discarded or silently trusted — they go to a review queue, and the reviewer's decision is persisted into procedural memory, so the system is designed to get better at judgment calls over time rather than repeating the same mistakes.

**pgvector on Cloud SQL over a dedicated vector DB.** For this scale (hundreds of studies, not millions), Postgres with the pgvector extension and an HNSW index is enough, and avoids standing up a separate vector database service.

**Serverless-first cost design.** Cloud Run scales to zero when idle, and the README documents stopping Cloud SQL manually when not in use — the system is explicitly designed to cost close to nothing when not actively being used, which matters for a personal/portfolio-scale project rather than a funded production service.

## Real, Documented Numbers

The repo's README publishes an actual cost breakdown and a live demo — these are the kind of specifics worth trusting because they're checkable, not estimates:

| Service | Running | Idle (SQL stopped) |
|---|---|---|
| Cloud Run | ~$3–8/month | $0 (scales to zero) |
| Cloud SQL | ~$15–18/month | ~$0.50/month |
| Cloud Storage | ~$0.03/month | ~$0.03/month |
| OpenAI API | ~$15–25/month | $0 |
| **Total** | **~$35–55/month** | **~$0.53/month** |

A sample request/response is also documented in the README against a live endpoint:

```json
{
  "run_id": "a5712262-...",
  "task": "Find completed clinical trials where results were never posted",
  "total_signals": 3,
  "signals_requiring_review": 0,
  "agents_activated": ["missing_results_agent", "track_record_agent"],
  "duration_seconds": 15.24
}
```

That's a single documented example run, not a benchmark across many runs — worth being precise about the difference.

## What's Explicitly Not Built Yet

The README has its own Roadmap section, and taking it at face value matters for an honest case study:

- No evaluation layer (LangSmith evals) yet
- No Streamlit dashboard for reviewing signals — review currently happens via the API
- FDA adverse event data isn't integrated as a third source yet (only ClinicalTrials.gov + PubMed)
- No scheduled/automated runs yet (Cloud Scheduler) — analysis is triggered on demand
- No email alerting on high-confidence signals
- No cross-sponsor comparison feature
- No international trial registries (EudraCT, ISRCTN) — US-focused via ClinicalTrials.gov only
- No fine-tuned embedding model for the clinical domain — using general-purpose OpenAI embeddings

## Tech Stack

Python 3.12 (async) · LangGraph 0.2.6 · GPT-4o · OpenAI text-embedding-3-small · FastAPI + Uvicorn · PostgreSQL 15 + pgvector (Cloud SQL) · Google Cloud Storage · Google Cloud Run · GCP Secret Manager · tenacity (retry logic) · Pydantic v2 · LangMem

## What I'd Flag Honestly

- This detects *signals* worth human review — missing results, timeline gaps, sponsor patterns — it does not make legal or clinical determinations, and the human-in-the-loop gate exists specifically because agent output at low confidence needs a person to judge it.
- The single documented demo run (3 signals, 2 agents activated, ~15 seconds) is one example, not a statistically representative benchmark — I don't have accuracy/precision numbers to quote because the repo doesn't publish an eval layer yet (it's literally item one on the roadmap).
- Cost figures above are from the README directly and are personal-project-scale (a single Cloud SQL `db-f1-micro` instance), not enterprise infrastructure.

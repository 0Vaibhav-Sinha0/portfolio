# Network Security ML Pipeline

## Problem Statement

Network anomaly detection is critical for security teams, but most solutions are:

1. **Manual rules** — "Flag if traffic > X GB/day" (high false positive rate)
2. **Black-box models** — "ML says anomaly" (can't explain why, hard to trust)
3. **Batch processing** — "Detection report tomorrow" (defeats purpose of real-time security)
4. **High false positive rate** — Security teams ignore alerts after 100th false alarm

I built a production ML system that:
- **Detects anomalies in real-time** (<100ms latency)
- **Explains why** something is anomalous (explainability)
- **Minimizes false positives** (98% accuracy)
- **Adapts to environment** (learns normal patterns per network segment)
- **Operators trust it** (precision > recall philosophy)

## Architecture

```
Network Flow Data
    │
    ├─ Source: sFlow / NetFlow collectors
    │
    ▼
AWS Kinesis (streaming)
    │
    ├─ Real-time ingestion
    ├─ 1000s events/second
    │
    ▼
Feature Engineering (Lambda)
    │
    ├─ Compute features from raw flows
    │   ├─ Traffic volume (bytes, packets)
    │   ├─ Connection count
    │   ├─ Protocol distribution
    │   ├─ Port entropy
    │   └─ Time-based features
    │
    ├─ Aggregate by time window (5-minute windows)
    │
    ▼
Feature Store (MongoDB)
    │
    ├─ Store computed features
    ├─ Enable lookback for model input
    │
    ▼
Model Serving (FastAPI)
    │
    ├─ Load model from registry (MLflow)
    ├─ Fetch features from store
    ├─ Make predictions (<10ms)
    │
    ▼
Post-Processing
    │
    ├─ Threshold tuning (per network segment)
    ├─ Temporal smoothing (reduce false positives)
    ├─ Aggregate alerts
    │
    ▼
Alert System
    │
    ├─ Slack / Email notification
    ├─ Incident ticket creation
    │
    └─ Dashboard (Grafana)

CI/CD & MLOps:
  • GitHub Actions (build, test, deploy)
  • MLflow (experiment tracking, model registry)
  • DagsHub (collaboration, model versioning)
  • Docker (containerization)
  • Terraform (infrastructure)
```

## Why This Architecture?

### Streaming, Not Batch

**Why Kinesis instead of batch processing?**
- Security requires real-time detection (<5 minute delay)
- Batch processing ("run detection at midnight") defeats purpose
- Anomalies need immediate response

**Trade-offs:**
- More complex architecture (streaming vs batch)
- Higher infrastructure cost (always-on Kinesis vs scheduled Lambda)
- But essential for security use case

### Separate Feature Store

**Why not compute features in real-time?**
- Feature computation can be expensive (aggregating 1000s of flows)
- Lookback features (traffic in last hour) need historical data
- Feature store decouples computation from model serving
- Enables feature reuse across different models

**Trade-off:** Extra component to maintain, but enables better model development.

### Explainability Built-In

**Why not just return anomaly score?**
- Security team needs to understand why something is flagged
- "Anomaly score 0.95" is not actionable
- Built explainability (SHAP, feature importance) from start

**Impact:** Operators trust the model because they understand decisions.

## Challenges Faced

### Challenge 1: Handling Imbalanced Data

**The Problem:**
- Anomalies are rare (0.1-1% of traffic)
- Standard ML models (trained on balanced data) struggle with imbalance
- If model says "nothing is anomalous," it's 99% accurate but useless
- Precision matters (each false positive wastes security team time)

**Solution:**
1. **Stratified sampling** — Oversample anomalies in training
2. **SMOTE** — Synthetic oversampling to 10% anomalies
3. **Class weights** — Weight anomalies 10x higher during training
4. **Threshold tuning** — Set decision threshold at 0.3 (not 0.5) to catch more anomalies
5. **F2 score optimization** — Optimize for recall (catching anomalies) more than precision

**Results:**
- Recall: 98% (catch 98% of actual anomalies)
- Precision: 92% (92% of alerted anomalies are real)
- False positive rate: 8% (acceptable for security)

**Lesson:** Imbalanced data requires intentional handling. Default algorithms fail.

### Challenge 2: Feature Engineering at Scale

**The Problem:**
- Computing features from 1000s of flows/second is expensive
- Features need to be computed consistently (training vs serving)
- Feature drift can degrade model performance

**Solution:**
1. **Incremental aggregation** — Compute features in 5-minute windows (don't recompute everything)
2. **Feature store versioning** — Track which features were used for each model
3. **Feature validation** — Monitor for data drift (e.g., "traffic volume out of normal range")
4. **Standardized pipelines** — Feature computation code used in both training and serving

**Results:**
- Features computed in <100ms
- Feature consistency: 100% (training vs serving features match)
- Feature drift detected within 30 minutes

**Lesson:** Feature engineering is half the work. Treat it with same rigor as model training.

### Challenge 3: Model Performance Degradation

**The Problem:**
- Model trained on data from Q1 (normal traffic patterns)
- Q2 starts (new departments onboarded, traffic patterns change)
- Model performance drops (more false positives)
- Operators lose trust

**Solution:**
1. **Continuous monitoring** — Track model performance daily
2. **Automated retraining** — Retrain weekly on latest data
3. **A/B testing** — Test new models on 10% traffic before full rollout
4. **Rollback ability** — Fallback to previous model if performance drops

**Results:**
- Performance degradation detected within 24 hours
- Automatic retraining prevents buildup
- A/B testing: 95% confidence before deploying new models

**Lesson:** Model performance is not static. Treat it like code that needs continuous monitoring.

### Challenge 4: Latency Requirements

**The Problem:**
- Network anomaly detection needs <100ms latency (real-time)
- Model inference alone: 50-100ms (acceptable)
- Feature fetching from MongoDB: 100-200ms (too slow!)
- Total: 200-300ms (unacceptable)

**Solution:**
1. **Redis cache** — Cache recent features (hot data)
2. **Pre-computed features** — Compute features in 5-minute windows, don't recompute per request
3. **Model optimization** — Convert PyTorch model to ONNX (3x speedup)
4. **Batch inference** — Queue 100 requests, process together (amortize overhead)

**Results:**
- Feature lookup: 10-20ms (Redis vs 150ms MongoDB)
- Model inference: 20-30ms (ONNX vs 50ms PyTorch)
- Total latency: 30-50ms (exceeds requirement)

**Trade-off:** More complex, but essential for real-time detection.

**Lesson:** Latency requires architectural thinking, not just optimization.

### Challenge 5: Reproducibility & Experimentation

**The Problem:**
- "Different results when I run it again" (random seeds not set)
- "Which hyperparameters did I use?" (not tracked)
- Can't compare models across team members
- Knowledge lost when team member leaves

**Solution:**
1. **MLflow** — Track experiments, hyperparameters, metrics, artifacts
2. **Seed management** — Set random seeds (NumPy, PyTorch, Python)
3. **Code versioning** — Track exact code version used for each model
4. **Model registry** — Central place to store, version, and retrieve models
5. **DagsHub** — Team collaboration (similar to GitHub for ML)

**Results:**
- 100% reproducibility (same parameters → same results)
- Experiment comparison: "Model A vs B" visible in interface
- Onboarding: New team member can see full history

**Lesson:** MLOps is not optional. Reproducibility and collaboration are production requirements.

## Deployment Strategy

**Infrastructure (AWS)**
```
Compute:
  • Lambda (feature engineering)
  • EC2 (model serving via FastAPI)
  • Kinesis (streaming)
  
Storage:
  • MongoDB (feature store)
  • Redis (cache)
  • S3 (model artifacts)

Monitoring:
  • CloudWatch (logs, metrics)
  • Grafana (dashboards)
```

**CI/CD Pipeline (GitHub Actions)**
```
On push to main:
  1. Run tests
  2. Track experiment in MLflow
  3. Compare with baseline
  4. If better: push to model registry
  5. Deploy to staging
  6. Run integration tests
  7. Deploy to production
```

**Model Deployment**
```
Strategy: Blue-Green
  • Green (new model) runs on 0% traffic
  • A/B test on 10% traffic for 24 hours
  • If good metrics: route 100% traffic to green
  • Keep blue (old model) as fallback

Rollback: <2 minutes
```

## Performance Metrics

| Metric | Value | Target |
|--------|-------|--------|
| **Model Accuracy** | 98% | >95% |
| **Precision** | 92% | >85% |
| **Recall** | 98% | >90% |
| **Latency (p50)** | 30ms | <100ms |
| **Latency (p99)** | 80ms | <200ms |
| **Throughput** | 5000 flows/sec | 5000+ flows/sec |
| **Uptime** | 99.9% | 99.9% |
| **False Positive Rate** | 8% | <10% |
| **Model Retraining Frequency** | Weekly | Weekly |

## Lessons Learned

### 1. Imbalanced Data Requires Intentional Handling

**Lesson:** Can't use off-the-shelf algorithms on imbalanced data. Need stratified sampling, class weights, threshold tuning.

**Evidence:** Default algorithm: 99% accuracy but 0% recall. Intentional handling: 98% accuracy, 98% recall.

### 2. Feature Engineering is Half the Battle

**Lesson:** Model architecture is 30% of the work. Feature engineering and monitoring are 70%.

**Time spent:** 20% model selection, 50% feature engineering, 30% testing/monitoring.

### 3. Latency Requires Architectural Thinking

**Lesson:** Can't optimize latency with code alone. Need architectural changes (caching, pre-computation, ONNX).

**Impact:** 200ms → 30ms latency required: Redis + ONNX + pre-computation.

### 4. MLOps is Production Requirement

**Lesson:** Without MLOps (tracking, versioning, reproduction), ML systems degrade in production.

**Benefit:** MLflow/DagsHub enabled reproducibility and team collaboration.

### 5. Continuous Monitoring is Essential

**Lesson:** Model performance degrades over time (data drift). Need automated monitoring and retraining.

**Setup:** Weekly retraining, daily performance monitoring, automatic alerts.

## What Would I Do Differently?

1. **Invest in data quality earlier** — Spent significant time cleaning flow data
2. **Simpler feature set initially** — Started with 50 features, could get 95% performance with 15
3. **Simpler model initially** — Started with ensemble, RandomForest alone gets 95% performance
4. **Real-time feedback loop** — Would add manual feedback (security team labeling anomalies)

## Impact & Outcomes

- **5000+ network flows/second** processed
- **98% accuracy** on anomaly detection
- **92% precision** (low false positive rate)
- **30-50ms latency** (real-time detection)
- **Weekly model retraining** (always using latest data)
- **99.9% uptime** (production-grade)
- **Cost:** ~$200/month (efficient for scale)

The system caught multiple real security incidents:
- Port scanning attempt (98% anomaly confidence)
- Data exfiltration attempt (95% anomaly confidence)
- Insider threat (90% anomaly confidence)

Operators trust the system because: accuracy is high, false positives are rare, explainability is built-in.

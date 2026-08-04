# Network Security ML Pipeline

*Source: [network-security](https://github.com/0Vaibhav-Sinha0/network-security) — verified against the repo's README. Note: a separate repo, `network-security-ml-pipeline`, also exists on this account but its README is empty; this project is the documented one.*

## What This Is

An end-to-end machine learning pipeline for detecting malicious network activity, built as a learning project with a production-style structure: modular components, experiment tracking, and deployment to AWS. The README describes it directly as simulating a real-world Network Intrusion Detection System (IDS) — and explicitly labels the project as educational.

## Pipeline

```
MongoDB
  → Data Ingestion
  → Data Validation (schema rules)
  → Data Transformation (feature engineering)
  → Model Training
  → Model Evaluation
  → Model Pusher
  → Deployment (AWS: S3, ECR, EC2)
```

## Project Structure

```
network-security-ml-pipeline/
├── networksecurity/
│   ├── components/       # ingestion, validation, transformation, training
│   ├── pipeline/
│   ├── entity/
│   ├── utils/
│   ├── logging/
│   └── exception/
├── artifacts/
├── final_model/
├── logs/
├── templates/
├── app.py
├── main.py
├── requirements.txt
├── setup.py
└── Dockerfile
```

## Why This Structure

The pipeline follows a fairly standard modular ML project layout — separate components for each pipeline stage (ingestion, validation, transformation, training, evaluation, pushing), with dedicated modules for logging and custom exception handling rather than bare `try/except` scattered through the code. Data lives in MongoDB Atlas; trained models and artifacts are tracked and pushed toward AWS (S3 for storage, ECR for container images, EC2 for running the service). MLflow is used for experiment tracking.

This is a reasonable, textbook approach to structuring an ML pipeline — ingestion, validation, transformation, and training as clearly separated stages with schema-based validation in between, rather than a single monolithic training script.

## Tech Stack

Python · Scikit-learn · MLflow · MongoDB Atlas · AWS (S3, ECR, EC2) · Docker · GitHub Actions (CI/CD)

## What's Actually Built vs. What's Planned

The README is explicit about this, and it's worth repeating honestly rather than inflating it. **Built:**
- Modular pipeline (ingestion → validation → transformation → training → evaluation → pushing)
- Schema-based data validation
- MLflow experiment tracking
- Docker containerization
- Batch prediction support
- GitHub Actions CI/CD

**Explicitly listed as future improvements in the README, not yet built:**
- Real-time data streaming
- Advanced models (XGBoost / deep learning) — current models are Scikit-learn based
- A monitoring dashboard
- API-based serving with FastAPI

That last point matters: there's no low-latency real-time serving layer in this repo today. It's a batch training/evaluation pipeline with deployment infrastructure toward AWS, not a live streaming detection service.

## What I'd Flag Honestly

- No accuracy, precision, or recall numbers are published in the README — I don't have a verified metric to quote for this project, and I'd rather say that than invent one.
- The author's own framing is "educational purposes" — this is a well-structured learning project demonstrating pipeline design and MLOps tooling (MLflow, Docker, CI/CD), not a claim of a deployed intrusion-detection system catching live traffic.
- If asked in an interview about this project, the honest pitch is: "I built a modular, production-style ML pipeline architecture — ingestion through deployment — to learn the MLOps tooling (MLflow, Docker, schema validation, CI/CD) properly, rather than a single-notebook model." That's a legitimate and defensible thing to have built; overstating it isn't necessary and would be risky if a reviewer asks for specifics I can't back up.

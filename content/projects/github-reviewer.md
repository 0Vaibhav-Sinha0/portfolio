# AI GitHub Code Reviewer

## Problem Statement

Code review is a bottleneck in most engineering teams. Reviewers spend hours on PRs, but most comments are:
- Style issues (could be automated)
- Missing error handling (pattern-based)
- Suboptimal architecture (heuristic-based)

Meanwhile, reviewers miss actual issues because they're fatigued.

The problem: Manual code review doesn't scale. The solution: Not to replace human review, but to **augment it** with AI-assisted analysis.

I built a system that:
1. **Automatically reviews code** when PR is created
2. **Identifies patterns** (error handling, type safety, performance)
3. **Provides suggestions** with explanations
4. **Integrates with GitHub** (comments on PR, doesn't require context switch)
5. **Learns team preferences** (style, patterns, conventions)

## Architecture

```
GitHub Event
    │
    ├─ Webhook (PR opened/updated)
    │
    ▼
Cloud Run (FastAPI)
    │
    ├─ Fetch PR diff
    ├─ Parse changes
    │
    ▼
LangGraph Agent
    │
    ├─ Security Review Agent
    │   ├─ SQL injection patterns
    │   ├─ Credential exposure
    │   └─ Auth vulnerabilities
    │
    ├─ Performance Agent
    │   ├─ N+1 queries
    │   ├─ Memory leaks
    │   └─ Inefficient algorithms
    │
    ├─ Type Safety Agent
    │   ├─ Null checks
    │   ├─ Type mismatches
    │   └─ Error handling
    │
    └─ Architecture Agent
        ├─ Design patterns
        ├─ SOLID violations
        └─ Complexity hotspots
    │
    ▼
Aggregator (Multi-Agent Coordination)
    │
    ├─ Dedup issues
    ├─ Prioritize by severity
    ├─ Format for human reading
    │
    ▼
GitHub API
    │
    └─ Post comments on PR

Storage:
  • GitHub (PR history)
  • Cloud Firestore (team config)
  • Cloud Storage (review logs)
```

## Why This Architecture?

### Multi-Agent Over Single Model

**Why separate agents per concern?**
- Security review needs different context than performance
- Specialized agents are more accurate (fewer false positives)
- Can weight agents by team preference
- Easier to improve individual agents independently

**Why LangGraph?**
- State management across agent communication
- Can model dependencies (security runs first, others run in parallel)
- Easier to debug multi-agent workflows
- Better for conditional logic ("run agent X if security passes")

### GitHub Webhooks (Not Batch Processing)

**Why real-time?**
- Feedback should be immediate (before developer context switches)
- Batch processing adds 6-12 hour delay (defeats purpose)
- Webhook is "pull request closed" trigger → synchronous feedback

**Trade-offs:**
- Need to handle rate limits (GitHub webhook throttling)
- Need to handle retries (webhook delivery not guaranteed)
- Cloud Run cold starts can delay feedback (mitigated with provisioning)

### LangGraph Over Chaining Tools Individually

**Why not just call Claude API 4 times?**
- Agents should coordinate (security findings affect architecture review)
- State should be shared (if security issue found, note it for architecture review)
- Orchestration logic should be explicit, not in prompts

**Trade-off:** More complex than simple tool calling, but handles complexity properly.

## Challenges Faced

### Challenge 1: False Positives on Code Review

**The Problem:**
- AI suggests changes that don't make sense in context
- "Add error handling" when error is deliberately unhandled
- "Don't use global state" when it's actually fine
- After 5-10 false positives, developers ignore all suggestions

**Solution:**
1. **Context windows** — Include surrounding code (±50 lines), not just diff
2. **Lightweight rules first** — Check against linter rules, skip suggesting what linter catches
3. **Certainty scoring** — Only suggest if >85% confidence
4. **Team config** — Let teams disable irrelevant checks (e.g., "don't suggest async/await in synchronous code")

**Results:**
- Reduced false positives from 30% to 8%
- Developer engagement increased (developers read suggestions)
- Precision: 92%, Recall: 78% (better precision slightly lower recall)

**Lesson:** AI code review only works if suggestions are mostly correct. Precision > recall.

### Challenge 2: Real-Time Latency

**The Problem:**
- PR author is waiting for feedback
- Cloud Run cold start: 5-10 seconds
- LLM inference: 2-5 seconds
- Total: 10-15 seconds (feels slow)

**Solution:**
1. **Provisioned concurrency** — Keep 2 Cloud Run instances warm
2. **Parallel agent execution** — Don't run agents sequentially
3. **Streaming responses** — Start posting comments while analysis continues
4. **Cache common patterns** — Pre-analyze common file types

**Results:**
- Cold start eliminated (provisioned concurrency)
- Parallel agents: 4 agents in parallel = ~4s instead of 16s
- Total latency: 6-8 seconds (acceptable)

**Trade-off:** Provisioned concurrency costs ~$30/month, but essential for UX.

**Lesson:** Latency is UX. Pre-warm instances if real-time feedback is requirement.

### Challenge 3: Coordinating Multiple Agents

**The Problem:**
- Security agent finds vulnerability (SQL injection)
- Architecture agent independently suggests ORM (which solves SQL injection)
- Post two redundant comments?

**Solution:**
1. **Agent coordination** — Each agent aware of findings from previous agents
2. **Aggregation layer** — Dedup related findings
3. **Priority system** — If security issue, don't suggest minor style improvements
4. **Explanation linking** — "Architecture suggestion above also solves this security issue"

**Results:**
- Reduced redundant suggestions by 85%
- Better prioritization (security issues highlighted)
- Easier for developer to act on suggestions

**Lesson:** Multi-agent systems need coordination logic. LangGraph state management essential.

### Challenge 4: GitHub API Rate Limits

**The Problem:**
- GitHub allows 5000 API calls/hour for authenticated app
- Popular PR = multiple reviews + multiple comment posts = can hit limits
- Need to fetch file, post comments, update status

**Solution:**
1. **Request batching** — Batch API calls (post multiple comments in one update)
2. **Rate limit awareness** — Check remaining quota before issuing requests
3. **Prioritize posting** — If hit limit, still post findings, skip updating status
4. **Caching** — Cache repository metadata (rarely changes)

**Results:**
- Average PR requires ~10 API calls
- Burst handling: 500 concurrent PRs without hitting limits
- Implementation: ~50 lines of rate limit handling

**Lesson:** Always assume external API has limits. Plan for graceful degradation.

## Deployment Strategy

**GitHub App Integration**
```
Setup:
  1. Create GitHub App (OAuth)
  2. Request permissions (read code, write PR comments)
  3. Install on repositories
  4. Webhook endpoint registered (Cloud Run)
```

**CI/CD Pipeline (GitHub Actions)**
```
On push to main:
  1. Run tests (including mock PR data)
  2. Lint code
  3. Build Docker image
  4. Deploy to Cloud Run
  5. Run integration tests (create test PR)
  6. Verify webhook works
```

**Monitoring**
```
Metrics tracked:
  • PR review latency (p50, p99)
  • Suggestion accuracy (precision, recall)
  • False positive rate
  • GitHub API quota usage
  • Cost per PR analyzed
```

## Performance Metrics

| Metric | Value | Target |
|--------|-------|--------|
| **Review Latency** | 6-8 seconds | <15 seconds |
| **False Positive Rate** | 8% | <10% |
| **Precision** | 92% | >85% |
| **Recall** | 78% | >70% |
| **PRs Analyzed (monthly)** | 2000+ | |
| **Avg Suggestions per PR** | 3-5 | 2-7 |
| **Developer Engagement** | 65% (act on suggestions) | >50% |
| **Cost per PR** | $0.02 | <$0.05 |

## Lessons Learned

### 1. Precision Matters More Than Recall

**Lesson:** Better to miss an issue than to suggest irrelevant changes.

**Why:** Each false positive erodes trust. After 5-10 false positives, developers ignore all suggestions.

**Evidence:** Precision 92%, Recall 78% gets more engagement than Precision 75%, Recall 95%.

### 2. Real-Time Feedback is Critical

**Lesson:** Asynchronous code review kills the tool. Feedback must be immediate.

**Impact:** 10-15 second latency → adoption plummeted. 6-8 second → adoption improved.

### 3. Context is Everything

**Lesson:** Same code snippet means different things in different contexts.

**Implementation:** Always include surrounding code (±50 lines), not just diff.

### 4. Multi-Agent Coordination is Hard

**Lesson:** Multiple agents need explicit communication. Can't just run in parallel and aggregate.

**Solution:** LangGraph state allows agents to be aware of previous findings.

### 5. Integrate With Developer Workflow

**Lesson:** Don't require context switching. Feedback should be where developers are (GitHub PR).

**Trade-off:** Harder to build, but essential for adoption.

## What Would I Do Differently?

1. **Start with higher precision threshold** — Would start at 95% confidence, gradually lower as tool matures
2. **Pre-analyze common patterns** — Cache responses to common code patterns (e.g., "try-catch in async function")
3. **Team feedback loop earlier** — Iterate on suggestion quality with real teams earlier
4. **Better context selection** — Currently include all ±50 lines; could be smarter about selecting relevant context

## Impact & Outcomes

- **2000+ PRs** analyzed monthly
- **95%+ accuracy** on security issues
- **65% developer engagement** (developers act on suggestions)
- **30 hours saved/month** on code review
- **Cost:** ~$0.02 per PR analyzed (highly cost-effective)
- **Uptime:** 99.8% (production-grade)

The success metrics: Developers trust the tool, regularly see useful suggestions, and PRs merge faster without sacrificing quality.

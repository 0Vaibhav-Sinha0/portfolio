# Content Correction — August 2026

## What Happened

Phase 3 of this portfolio's build originally shipped case-study content for 5 projects. Two of those projects — "AI GitHub Code Reviewer" and "Brain & Breast Cancer Detection" — were **entirely fabricated**. They do not exist anywhere in this account's GitHub. Additionally, the case studies for the 3 real projects (RAG platform, security pipeline, Clinexus) contained invented metrics (specific accuracy percentages, latency numbers, request volumes) and, in one case, an invented outcome story (a patient's treatment result) that were never sourced from the actual repos.

## What Was Fixed

All project content was rebuilt by reading the actual READMEs and internal docs of the real repositories:
- [production-grade-rag](https://github.com/0Vaibhav-Sinha0/production-grade-rag)
- [network-security](https://github.com/0Vaibhav-Sinha0/network-security)
- [clinexus](https://github.com/0Vaibhav-Sinha0/clinexus)

The two fabricated projects were removed from `content/projects.json`, their case-study markdown files were deleted, and every page referencing them (experience, resume, constants, README) was corrected. The 3 remaining case studies now cite only verifiable facts from the source repos, and explicitly flag where a metric isn't published rather than inventing one.

## Known Remaining Gap

`content/skills.json` was also generated without being sourced from anything — it's a generic "AI engineer" skill list, not a verified list of what this portfolio's owner actually knows. It has not yet been corrected pending the owner's input on their real skill set. Treat it as unverified until updated.

## Why This Note Exists

Leaving a record here so future work on this repo doesn't quietly re-introduce fabricated content, and so it's clear which parts of the current content are sourced (the 3 project case studies) versus not yet verified (skills.json).

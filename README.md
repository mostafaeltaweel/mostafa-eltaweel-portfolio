# Mostafa Eltaweel — AI Engineering Portfolio

[![Deploy to GitHub Pages](https://github.com/mostafaeltaweel/mostafa-eltaweel-portfolio/actions/workflows/pages.yml/badge.svg)](https://github.com/mostafaeltaweel/mostafa-eltaweel-portfolio/actions/workflows/pages.yml)
[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-10b981?style=flat-square&logo=googlechrome&logoColor=white)](https://mostafaeltaweel.github.io/mostafa-eltaweel-portfolio/)

**AI Engineering | Agentic AI & LLMs | Python Automation | RAG**

Data-driven, zero-dependency portfolio featuring a **Two-Tier Project Architecture**, an embedded grounded **Ask Mostafa AI** assistant, unified studio-grade showcase visuals, and strict automated verification.

> Engineering rules & cross-platform sync contract live in [`AGENTS.md`](AGENTS.md) and [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Two-Tier Project Showcase (10 Projects)

### Tier 1 — Core AI Engineering & Agentic Systems (7)
1. **[FoodWise AI](https://foodwise.mostafa-eltaweel000.workers.dev)** *(Flagship)* — LangGraph, `pgvector` Hybrid RAG, FastAPI, Supabase `50/50` RLS (`315` passed tests, `10/10` evals, `Recall@5 = 1.0000`, `0` violations).
2. **[Job Fair AI Recruiter Copilot](https://2baea7d7.job-fair-portfolio.pages.dev/)** — Cloudflare Edge Worker LLM proxy + Gemini API + Streamlit companion + deterministic fallback.
3. **[Autonomous AI Lead Qualification Agent](https://github.com/mostafaeltaweel/ai-lead-qualification-agent)** — 4-pipeline n8n + Groq Llama 3 70B (`<30s` response latency).
4. **RxHand-AI** — Open-vocabulary TrOCR + CLAHE + SQLite HITL (`8.4%` CER, `72.9%` zero-shot OOV accuracy).
5. **[Hotel Booking Diagnostics & LangChain Agent](https://github.com/mostafaeltaweel/hotel-booking-analytics)** — `119,390` records, SQL CTEs, Power BI DAX, LangChain/Gemini agent.
6. **[Electricity Theft Detection](https://theft-electric-detection-c.streamlit.app/)** — Dual-branch `2D-CNN + LSTM` on Streamlit Cloud.
7. **[EmoLens](https://facial-emotion-recognition-m.streamlit.app/)** — Real-time `EfficientNet-B3 + CBAM` (`<45ms`) on Streamlit Cloud.

### Tier 2 — Enterprise SaaS, Product Engineering & BI (3)
8. **HMS Multi-Tenant Hospitality SaaS (iTechPro · Group D Pricing Engine)** — `.NET 10` Clean Architecture, `Next.js 15`, `62` tables, `TenantId` isolation, price-freeze snapshots & immutable invoicing.
9. **CardStudio 90×50** — Zero-build ES6, 300 DPI Canvas (`1063×591px`), offline Reed-Solomon QR engine, `jsPDF` 2-page print export, AR/EN RTL.
10. **Financial Fraud Analytics at Scale (PL-300)** — Power BI DAX model auditing `1.049M` synthetic transactions (`1,142` fraud-labeled cases).

## Build & Verify

```bash
npm run build   # Validates src/data/*.json and compiles index.html + clean _site/
npm test        # Verifies schema, counts, case-sensitive paths, AI KB & zero legacy clutter
```

# 🌾 FarmLedger — Farmers Credit Profile

An AI-powered website that estimates the creditworthiness of smallholder
farmers from everyday socio-economic factors, so farmers get a fair shot
and lenders get a clearer signal.

This started as a Streamlit prototype and has been rebuilt as a real
website: a **React + TypeScript** frontend backed by a **FastAPI** REST
API. The original Streamlit app is preserved under [`legacy_streamlit/`](./legacy_streamlit)
for reference.

---

## ✨ What's inside

| Section | Description |
| --- | --- |
| **Home** | Landing page with hero, stats, "how it works," feature overview, testimonials |
| **Farmer Credit Profile** | Multi-step form that scores an individual farmer and returns tailored tips |
| **Lender Dashboard** | Batch-score a CSV of applicants, with summary charts and a downloadable report |
| **AI Assistant** | Natural-language chatbot ("Will a 40-year-old rural farmer... get a loan?") |
| **Insights & Analytics** | Feature-importance charts per model, plus an embedded Power BI dashboard |
| **Resource Hub** | Articles on cooperatives, record keeping, digital access, and more |
| **Loan Calculator** | Estimate monthly repayments and total interest before applying |
| **FAQ / About / Contact** | Supporting pages for trust, transparency, and reachability |

**Color palette** is intentionally nature-inspired: forest green (primary),
sage green (secondary), harvest wheat/gold (accent), and warm earth/cream
tones for backgrounds — see `frontend/src/index.css`.

---

## 🧱 Architecture

```
├─ frontend/            # React + Vite + TypeScript + Tailwind CSS
│  └─ src/
│     ├─ pages/         # One file per site section
│     ├─ components/    # Navbar, Footer, Icon, ScoreGauge, Accordion
│     ├─ lib/api.ts     # Typed API client
│     └─ data/content.ts# Static copy (FAQ, testimonials, resources, team)
├─ backend/             # FastAPI service
│  └─ app/
│     ├─ main.py        # REST API: predict, batch predict, chatbot, insights
│     └─ models/        # Trained scikit-learn models (.pkl)
├─ legacy_streamlit/     # Original Streamlit multi-page app (kept for reference)
├─ notebooks/            # EDA & model training notebook
└─ LICENSE
```

---

## 🚀 Running locally

### Backend (FastAPI)

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api/*` to `http://localhost:8000`, so run
both at once. Visit `http://localhost:5173`.

### Production build

```bash
cd frontend && npm run build   # outputs static site to frontend/dist
```

Deploy `frontend/dist` to any static host and the FastAPI app to any
Python host (Render, Fly.io, a VM, etc.), setting `VITE_API_URL` at build
time if the API isn't served from the same origin under `/api`.

---

## 🔌 API overview

| Endpoint | Description |
| --- | --- |
| `GET /api/health` | Health check + which models loaded successfully |
| `GET /api/models` | List available prediction models |
| `GET /api/education-levels` | Valid education level options |
| `POST /api/predict` | Score a single farmer profile |
| `POST /api/predict/batch` | Score a CSV of farmer profiles |
| `GET /api/predict/batch/sample-csv` | Download a sample CSV template |
| `GET /api/insights/feature-importance` | Per-model feature importance |
| `POST /api/chatbot` | Natural-language farmer scoring |

---

## 🧰 Technologies used

* **React 19 + TypeScript + Vite + Tailwind CSS** — the website
* **Recharts** — charts (feature importance, batch results, loan calculator)
* **FastAPI + scikit-learn + pandas** — the scoring API
* **Power BI** — embedded analytics dashboard

---

## 📊 Insights example

* Most influential features: **sector (rural/urban)**, **women's support
  access**, and **phone access**.
* Rural farmers with cooperative or women's-support access and mobile
  phone access tend to have the highest predicted creditworthiness.

---

## 🎓 About the authors

**Mujeebat Muritala** – Machine Learning Engineer.
[LinkedIn](https://www.linkedin.com/in/mujeebat-muritala-134210175)

**Lawal AbdSalam** – Data Analyst

**Aderoju AbdulSalam** – Machine Learning Engineer and Pipeline Expert

**Owodunni Aminat** – Data Engineer

---

## ✨ License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

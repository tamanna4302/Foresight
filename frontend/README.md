# Foresight

AI-native financial scenario planning for small businesses.

Foresight is a lightweight full-stack prototype that allows SMB operators to model operational decisions using natural language instead of spreadsheets.

Users upload transaction data, describe a business scenario, and receive a structured financial impact assessment with projected cash flow impact, operational risks, assumptions, and recommended actions.

---

## Example Scenario

> "Can the business sustain a new product launch without increasing burn rate?"

Foresight analyzes uploaded financial data and generates:

- Executive-style financial summaries
- Estimated monthly cash flow impact
- Risk assessments
- Scenario assumptions
- Recommended operational actions

---

## Tech Stack

### Frontend
- Next.js
- TypeScript
- TailwindCSS

### Backend
- FastAPI
- Python
- Pandas

### AI Layer
- Anthropic Claude API

### AI Development Workflow
- Claude Code
- Cursor

---

## Features

- CSV upload workflow
- Natural language financial scenario simulation
- AI-generated operational risk analysis
- Structured recommendation engine
- Executive-style financial summaries
- Real-time full-stack interaction

---

## Architecture

1. User uploads transaction data as CSV
2. Backend preprocesses and summarizes financial data using pandas
3. Scenario prompt is dynamically generated
4. Claude generates structured financial reasoning
5. Backend validates and parses structured JSON responses
6. Frontend renders the financial analysis dashboard

---

## Local Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd foresight
```

---

### 2. Backend Setup

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

Run backend:

```bash
uvicorn main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

---

### 3. Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Demo Workflow

1. Upload business transaction CSV
2. Enter a business scenario
3. Generate financial analysis
4. Review projected impact, risks, assumptions, and recommendations

---

## Example CSV Format

```csv
date,type,category,description,amount
2026-01-01,income,sales,Monthly revenue,32000
2026-01-02,expense,payroll,Salaries,5000
2026-01-03,expense,marketing,Ads,1200
```

---

## Project Goal

Foresight was built to explore how AI-native workflows can help operators make faster financial decisions under uncertainty.

The focus was rapid experimentation, conversational workflows, and translating raw financial data into actionable operational reasoning.
import json
import os
from io import BytesIO

import pandas as pd
from anthropic import Anthropic
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))


def summarize_transactions(df: pd.DataFrame) -> dict:
    df["amount"] = pd.to_numeric(df["amount"], errors="coerce").fillna(0)

    income = df[df["amount"] > 0]["amount"].sum()
    expenses = abs(df[df["amount"] < 0]["amount"].sum())
    net_cash_flow = income - expenses

    category_summary = (
        df.groupby("category")["amount"]
        .sum()
        .sort_values()
        .to_dict()
    )

    return {
        "total_income": round(float(income), 2),
        "total_expenses": round(float(expenses), 2),
        "net_cash_flow": round(float(net_cash_flow), 2),
        "category_summary": category_summary,
        "transaction_count": len(df),
    }


@app.get("/")
def health_check():
    return {"status": "ok"}


@app.post("/analyze")
async def analyze(file: UploadFile = File(...), question: str = Form(...)):
    contents = await file.read()
    df = pd.read_csv(BytesIO(contents))

    summary = summarize_transactions(df)

    prompt = f"""
You are an AI CFO assistant for a small business owner.

Financial summary:
{summary}

User scenario:
{question}

Return ONLY valid JSON with this exact shape:

{{
  "headline": "Short one-line answer",
  "current_snapshot": {{
    "income": number,
    "expenses": number,
    "net_cash_flow": number
  }},
  "scenario_impact": {{
    "estimated_monthly_change": number,
    "new_net_cash_flow": number,
    "runway_assessment": "Short explanation"
  }},
  "assumptions": ["assumption 1", "assumption 2", "assumption 3"],
  "risks": [
    {{
      "title": "risk title",
      "description": "risk description",
      "severity": "low | medium | high"
    }}
  ],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3"]
}}

Rules:
- Return JSON only.
- Do not include markdown.
- Do not include explanations outside JSON.
- Be practical and realistic.
- Do not pretend certainty.
"""


    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1200,
        messages=[{"role": "user", "content": prompt}],
    )

    raw_text = message.content[0].text.strip()

    if raw_text.startswith("```"):
        raw_text = raw_text.split("\n", 1)[-1]
        raw_text = raw_text.rsplit("```", 1)[0].strip()

    parsed = json.loads(raw_text)

    return parsed
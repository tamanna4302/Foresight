"use client";

import { useState } from "react";

type Risk = {
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
};

type Analysis = {
  headline: string;
  current_snapshot: {
    income: number;
    expenses: number;
    net_cash_flow: number;
  };
  scenario_impact: {
    estimated_monthly_change: number;
    new_net_cash_flow: number;
    runway_assessment: string;
  };
  assumptions: string[];
  risks: Risk[];
  recommendations: string[];
};

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function severityStyle(severity: string) {
  if (severity === "high") return "border-rose-200 bg-rose-50 text-rose-700";
  if (severity === "medium") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-emerald-200 bg-emerald-50 text-emerald-700";
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);

  async function runScenario() {
    if (!file || !question) {
      alert("Please upload a CSV and enter a scenario.");
      return;
    }

    setLoading(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("question", question);

    try {
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Backend request failed");
      }

      const data = await res.json();
      console.log("API response:", data);
      setAnalysis(data);
    } catch (error) {
      console.error("Scenario error:", error);
      alert("Something went wrong. Check that your backend is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-[#1f2933] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-stone-200 px-4 py-2 text-sm text-stone-700 shadow-sm mb-5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            AI-native SMB finance prototype
          </div>

          <h1 className="text-5xl font-bold tracking-tight mb-4 text-[#17212f]">
            Foresight
          </h1>

          <p className="text-stone-600 max-w-3xl text-lg leading-8">
            AI-native financial scenario planning for small businesses.
            Model cash flow, hiring decisions, and revenue risk before making critical moves.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <section className="bg-white/80 backdrop-blur border border-stone-200 shadow-sm rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold mb-2 text-[#17212f]">
              Upload business data
            </h2>
            <p className="text-stone-500 text-sm mb-5">
              Add a simple CSV with income and expenses.
            </p>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-stone-300 rounded-[1.5rem] p-8 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/40 transition">
              <input
                type="file"
                accept=".csv"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />

              <div className="h-12 w-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-3">
                ↑
              </div>

              <p className="font-medium text-[#17212f]">
                {file ? file.name : "Choose CSV file"}
              </p>

              <p className="text-sm text-stone-500 mt-1">
                Transactions, revenue, expenses
              </p>
            </label>

            {file && (
              <p className="mt-4 text-sm text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3">
                Uploaded: {file.name}
              </p>
            )}
          </section>

          <section className="bg-white/80 backdrop-blur border border-stone-200 shadow-sm rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold mb-2 text-[#17212f]">
              Model a business scenario
            </h2>
            <p className="text-stone-500 text-sm mb-5">
              Explore the financial impact of operational decisions.
            </p>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Example: What if I hire one employee at $7,000/month?"
              className="w-full h-36 rounded-[1.5rem] bg-stone-50 border border-stone-200 p-4 text-[#17212f] placeholder:text-stone-400 focus:outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-400"
            />

            <button
              onClick={runScenario}
              disabled={loading}
              className="mt-4 w-full rounded-[1.5rem] bg-[#17212f] py-3.5 font-semibold text-white hover:bg-[#253246] disabled:opacity-50 transition"
            >
              {loading ? "Running scenario..." : "Run Scenario"}
            </button>
          </section>
        </div>

        {!analysis && (
          <section className="bg-white/80 backdrop-blur border border-stone-200 shadow-sm rounded-[2rem] p-12 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-4">
              📊
            </div>
            <h2 className="font-semibold text-xl mb-2 text-[#17212f]">
              Your CFO dashboard will appear here
            </h2>
            <p className="text-stone-500">
              Upload a CSV and ask a scenario question to generate financial
              impact, risks, and recommended actions.
            </p>
          </section>
        )}

        {analysis && (
          <div className="space-y-6">
            <section className="bg-[#17212f] text-white rounded-[2rem] p-7 shadow-sm">
              <p className="text-emerald-200 text-sm mb-2">AI CFO Takeaway</p>
              <h2 className="text-2xl font-bold leading-9">
                {analysis.headline}
              </h2>
            </section>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
                <p className="text-stone-500 text-sm">Current Income</p>
                <p className="text-3xl font-bold mt-2 text-emerald-700">
                  {formatMoney(analysis.current_snapshot.income)}
                </p>
              </div>

              <div className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
                <p className="text-stone-500 text-sm">Current Expenses</p>
                <p className="text-3xl font-bold mt-2 text-rose-600">
                  {formatMoney(analysis.current_snapshot.expenses)}
                </p>
              </div>

              <div className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
                <p className="text-stone-500 text-sm">Net Cash Flow</p>
                <p className="text-3xl font-bold mt-2 text-[#17212f]">
                  {formatMoney(analysis.current_snapshot.net_cash_flow)}
                </p>
              </div>
            </div>

            <section className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-5 text-[#17212f]">
                Scenario Impact
              </h2>

              <div className="grid md:grid-cols-2 gap-4 mb-5">
                <div className="rounded-[1.5rem] bg-stone-50 border border-stone-200 p-5">
                  <p className="text-stone-500 text-sm">
                    Estimated Monthly Change
                  </p>
                  <p
                    className={`text-3xl font-bold mt-2 ${
                      analysis.scenario_impact.estimated_monthly_change < 0
                        ? "text-rose-600"
                        : analysis.scenario_impact.estimated_monthly_change > 0
                        ? "text-emerald-700"
                        : "text-[#17212f]"
                    }`}
                  >
                    {formatMoney(
                      analysis.scenario_impact.estimated_monthly_change
                    )}
                  </p>
                </div>

                <div className="rounded-[1.5rem] bg-stone-50 border border-stone-200 p-5">
                  <p className="text-stone-500 text-sm">New Net Cash Flow</p>
                  <p className="text-3xl font-bold mt-2 text-[#17212f]">
                    {formatMoney(analysis.scenario_impact.new_net_cash_flow)}
                  </p>
                </div>
              </div>

              <p className="text-stone-600 leading-7">
                {analysis.scenario_impact.runway_assessment}
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <section className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-[#17212f]">
                  Key Assumptions
                </h2>

                <ul className="space-y-3">
                  {analysis.assumptions.map((item, index) => (
                    <li
                      key={index}
                      className="text-stone-600 bg-stone-50 border border-stone-100 rounded-[1.5rem] p-4"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-[#17212f]">
                  Recommended Actions
                </h2>

                <ul className="space-y-3">
                  {analysis.recommendations.map((item, index) => (
                    <li
                      key={index}
                      className="text-stone-600 bg-stone-50 border border-stone-100 rounded-[1.5rem] p-4"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="bg-white/80 border border-stone-200 rounded-[2rem] p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-[#17212f]">
                Risk Flags
              </h2>

              <div className="grid md:grid-cols-3 gap-4">
                {analysis.risks.map((risk, index) => (
                  <div
                    key={index}
                    className={`rounded-[1.5rem] border p-5 ${severityStyle(
                      risk.severity
                    )}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold">{risk.title}</h3>
                      <span className="text-xs uppercase font-semibold">
                        {risk.severity}
                      </span>
                    </div>

                    <p className="text-sm leading-6">{risk.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
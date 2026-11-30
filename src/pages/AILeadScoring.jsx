import { useState } from "react";
import Layout from "../components/Layout";
import Badge from "../components/Badge";
import { useLeads } from "../hooks/useLeads";

export default function AILeadScoring() {
  const { leads } = useLeads();
  const sortedLeads = [...leads].sort((a, b) => b.score - a.score);
  
  // Select the highest scoring lead by default, or the first one
  const [selected, setSelected] = useState(sortedLeads[0] || null);

  if (!selected) {
    return (
      <Layout title="AI Lead Scoring" subtitle="ML-powered propensity scores.">
        <div className="bg-white p-8 text-center rounded-xl border border-slate-200 text-slate-500">
          No leads available to score. Add a lead first!
        </div>
      </Layout>
    );
  }

  // Generate mock breakdown signals based on their actual score
  const signals = [
    { label: "Email engagement", weight: 30, score: selected.score },
    { label: "Website activity", weight: 25, score: Math.min(100, selected.score + 5) },
    { label: "Firmographic fit", weight: 20, score: Math.max(40, selected.score - 8) },
    { label: "Buying intent signals", weight: 15, score: Math.max(30, selected.score - 15) },
    { label: "Historical win patterns", weight: 10, score: 85 },
  ];

  return (
    <Layout title="AI Lead Scoring" subtitle="ML-powered propensity scores to prioritize high-value pharma leads.">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Sidebar: List of Leads */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <h3 className="font-bold text-navy-900 mb-3 px-2">Priority Queue</h3>
          <div className="space-y-1">
            {sortedLeads.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelected(l)}
                className={`w-full text-left p-3 rounded-lg transition ${
                  selected.id === l.id ? "bg-teal-50 border border-teal-200" : "hover:bg-slate-50"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <p className="font-semibold text-sm text-navy-900">{l.contact}</p>
                  <span className={`text-sm font-bold ${l.score >= 85 ? "text-green-600" : "text-teal-600"}`}>{l.score}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{l.orgName}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Score Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Top Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex items-center gap-6">
            <div className="relative w-24 h-24 rounded-full flex items-center justify-center bg-slate-100 flex-shrink-0">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-200" />
                <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent"
                  strokeDasharray={`${selected.score * 2.76} 276`} 
                  className={selected.score >= 85 ? "text-green-500" : "text-teal-500"} />
              </svg>
              <span className="text-2xl font-bold text-navy-900">{selected.score}</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900">{selected.contact}</h2>
              <p className="text-slate-500">{selected.orgName}</p>
              <div className="flex gap-2 mt-2">
                <Badge color={selected.intent === "High" ? "green" : "amber"}>
                  {selected.intent} Intent
                </Badge>
                <Badge color="blue">{selected.source}</Badge>
              </div>
            </div>
          </div>

          {/* Breakdown Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-navy-900 mb-4">Score Breakdown</h3>
            
            {/* FEATURE 1: Explainable AI summary box */}
            <div className="mb-6 bg-teal-50 border border-teal-100 p-4 rounded-lg">
              <p className="text-sm text-teal-800">
                <span className="font-bold">🧠 Explainable AI:</span> This lead matches your ideal profile due to their strong <strong>{selected.specialty}</strong> specialty, <strong>{selected.intent}</strong> purchase intent, and <strong>{selected.engagement}</strong> engagement level.
              </p>
            </div>

            <div className="space-y-4">
              {signals.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">{s.label} <span className="text-slate-400 text-xs">({s.weight}% weight)</span></span>
                    <span className="font-bold text-navy-900">{s.score}/100</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-400 to-green-500 rounded-full" style={{ width: `${s.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </Layout>
  );
}
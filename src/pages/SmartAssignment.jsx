import { useState } from "react";
import Layout from "../components/Layout";
import { useLeads } from "../hooks/useLeads";

export default function SmartAssignment() {
  const { leads } = useLeads();
  const [assigned, setAssigned] = useState(false);

  // Mock Sales Reps
  const reps = [
    { id: 1, name: "Alex Rivera", region: "Northeast", activeLeads: 8, quota: 92, avatar: "AR" },
    { id: 2, name: "Priya Shah", region: "South", activeLeads: 6, quota: 78, avatar: "PS" },
    { id: 3, name: "Marcus Lee", region: "West", activeLeads: 9, quota: 88, avatar: "ML" },
    { id: 4, name: "Dana Fischer", region: "Midwest", activeLeads: 5, quota: 65, avatar: "DF" },
  ];

  // Get 3 leads to show as "unassigned"
  const unassignedLeads = leads.slice(0, 3);

  return (
    <Layout title="Smart Assignment" subtitle="AI-driven routing of leads to the best-fit sales representatives.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Unassigned Leads */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col">
          <h2 className="font-bold text-navy-900 mb-4">Unassigned High-Value Leads</h2>
          <div className="space-y-3 flex-1">
            {unassignedLeads.map((l) => (
              <div key={l.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg bg-slate-50">
                <div>
                  <p className="font-semibold text-sm text-navy-900">{l.contact}</p>
                  <p className="text-xs text-slate-500">{l.orgName} • ${(l.value / 1000).toFixed(0)}k</p>
                </div>
                <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">
                  Score: {l.score}
                </span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => setAssigned(true)} 
            className="mt-6 w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-3 rounded-lg transition"
          >
            Run AI Auto-Assign
          </button>
          {assigned && (
            <p className="text-green-600 text-sm mt-3 text-center font-medium">
              ✓ Leads successfully routed to best-fit reps!
            </p>
          )}
        </div>

        {/* Right Side: Rep Matchmaking */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-bold text-navy-900 mb-4">Rep Matchmaking Engine</h2>
          <div className="space-y-4">
            {reps.map((r) => (
              <div key={r.id} className="flex items-center gap-4 p-4 border border-slate-100 rounded-lg hover:border-teal-300 transition">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {r.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-navy-900">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.region} Region • {r.activeLeads} Active Leads</p>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-teal-400 rounded-full" style={{ width: `${r.quota}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Quota</p>
                  <p className="font-bold text-navy-900">{r.quota}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}
import React, { useState } from 'react';

const initialLeads = [
  { id: 1, name: "Robert Smith", org: "BioMed Distributors", specialty: "Immunology", score: 75, intent: "Medium", assignedTo: null },
  { id: 2, name: "Dr. Alan Grant", org: "Johns Hopkins", specialty: "Neurology", score: 85, intent: "High", assignedTo: null },
  { id: 3, name: "Dr. Sarah Jenkins", org: "Memorial Sloan", specialty: "Oncology", score: 95, intent: "High", assignedTo: null },
  { id: 4, name: "Dr. Sarah Chen", org: "Boston Medical", specialty: "Oncology", score: 94, intent: "High", assignedTo: null },
  { id: 5, name: "Dr. Raj Patel", org: "Houston Methodist", specialty: "Cardiology", score: 88, intent: "Medium", assignedTo: null }
];

const initialReps = [
  { id: 101, name: "Alice Smith", specialty: "Oncology", status: "Active", workload: 2 },
  { id: 102, name: "Bob Jones", specialty: "Oncology", status: "Active", workload: 0 },
  { id: 103, name: "Charlie Brown", specialty: "Cardiology", status: "Active", workload: 1 },
  { id: 104, name: "Diana Prince", specialty: "Neurology", status: "Active", workload: 0 }
];

export default function LeadManagement() {
  const [leads, setLeads] = useState(initialLeads);
  const [reps, setReps] = useState(initialReps);

  const toggleLeave = (id) => setReps(reps.map(r => r.id === id ? { ...r, status: r.status === "Active" ? "On Leave" : "Active" } : r));

  const autoAssign = () => {
    let newLeads = [...leads];
    let newReps = [...reps];
    newLeads.forEach((lead, idx) => {
      if (lead.score >= 85 && !lead.assignedTo) {
        let available = newReps.filter(r => r.specialty === lead.specialty && r.status === "Active").sort((a, b) => a.workload - b.workload);
        if (available.length > 0) {
          newLeads[idx].assignedTo = available[0].name;
          available[0].workload += 1;
        }
      }
    });
    setLeads(newLeads);
    setReps(newReps);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lead Management (Mystery Challenge)</h1>
      
      <div className="bg-white p-4 rounded shadow-sm border mb-6">
        <div className="flex justify-between items-center mb-4">
          <p className="font-semibold text-gray-700">Smart Assignment Panel</p>
          <button onClick={autoAssign} className="bg-green-600 text-white px-4 py-2 rounded font-medium shadow hover:bg-green-700">▶️ Run Auto-Assignment</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {reps.map(r => (
            <div key={r.id} className={`p-3 border rounded ${r.status === "Active" ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
              <p className="font-semibold text-sm">{r.name}</p>
              <p className="text-xs text-gray-500 mb-2">{r.specialty} | Load: {r.workload}</p>
              <button onClick={() => toggleLeave(r.id)} className={`w-full py-1 text-xs font-medium rounded ${r.status === "Active" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                {r.status === "Active" ? "Put On Leave" : "Mark Active"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <table className="w-full text-left bg-white border border-gray-200">
        <thead className="bg-gray-50 border-b text-xs text-gray-600 uppercase">
          <tr>
            <th className="p-3">Contact & Org</th>
            <th className="p-3">Specialty</th>
            <th className="p-3">Score</th>
            <th className="p-3">Intent</th>
            <th className="p-3 text-blue-600">Assigned Rep</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {leads.map(l => (
            <tr key={l.id} className="hover:bg-gray-50">
              <td className="p-3">
                <p className="font-medium text-sm">{l.name}</p>
                <p className="text-xs text-gray-500">{l.org}</p>
              </td>
              <td className="p-3 text-sm">{l.specialty}</td>
              <td className="p-3 text-sm font-bold">{l.score}</td>
              <td className="p-3 text-sm">
                <span className={`px-2 py-1 rounded text-xs ${l.intent === "High" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>{l.intent}</span>
              </td>
              <td className="p-3 text-sm font-semibold text-blue-600">{l.assignedTo || <span className="text-gray-400 italic">Unassigned</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
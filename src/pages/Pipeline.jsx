import Layout from "../components/Layout";
import { useLeads } from "../hooks/useLeads";

export default function Pipeline() {
  const { leads } = useLeads();

  const stages = ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"];
  
  const getLeadsByStage = (stageIndex) => {
    return leads.filter((_, index) => index % 5 === stageIndex);
  };

  return (
    <Layout title="Opportunity Pipeline" subtitle="Track deal progression across all sales stages.">
      <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-12rem)]">
        {stages.map((stage, index) => {
          const stageLeads = getLeadsByStage(index);
          const totalValue = stageLeads.reduce((sum, l) => sum + (l.value || 0), 0);
          
          return (
            <div key={stage} className="w-80 flex-shrink-0 bg-slate-100 rounded-xl p-3 flex flex-col">
              <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="font-bold text-navy-900 text-sm">{stage}</h3>
                <span className="bg-white text-slate-500 text-xs font-bold px-2 py-0.5 rounded-full">
                  ${(totalValue / 1000).toFixed(0)}k
                </span>
              </div>
              
              <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                {stageLeads.map((l) => (
                  <div key={l.id} className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing hover:border-teal-300 transition">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-bold text-sm text-navy-900 leading-tight">{l.contact}</p>
                    </div>
                    <p className="text-xs text-slate-500 mb-3 truncate">{l.orgName}</p>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                      <span className="text-xs font-semibold text-navy-900">${(l.value / 1000).toFixed(0)}k</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${l.score >= 80 ? "bg-green-50 text-green-600" : "bg-teal-50 text-teal-600"}`}>
                        Score {l.score}
                      </span>
                    </div>
                  </div>
                ))}
                {stageLeads.length === 0 && (
                  <div className="text-center py-6 text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                    Drop deals here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
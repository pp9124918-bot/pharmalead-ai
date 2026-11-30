import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { useLeads } from "../hooks/useLeads";

export default function Dashboard() {
  const { leads } = useLeads();
  
  const totalPipeline = leads.reduce((sum, lead) => sum + lead.value, 0);

  return (
    <Layout title="Dashboard" subtitle="Welcome back, Alex. Here's your pharma sales overview.">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={leads.length} change="+12%" icon="👥" accent="teal" />
        <StatCard label="High Intent" value={leads.filter(l => l.intent === "High").length} change="+8%" icon="✅" accent="green" />
        <StatCard label="Pipeline Value" value={`$${(totalPipeline / 1000000).toFixed(1)}M`} change="+18%" icon="💰" accent="navy" />
        <StatCard label="Avg. Score" value={Math.round(leads.reduce((sum, l) => sum + l.score, 0) / (leads.length || 1))} change="+4%" icon="🏆" accent="amber" />
      </div>
    </Layout>
  );
}
export default function StatCard({ label, value, change, icon, accent = "teal" }) {
  const accents = {
    teal: "from-teal-500 to-teal-600",
    green: "from-green-500 to-green-600",
    navy: "from-slate-700 to-slate-900",
    amber: "from-amber-500 to-amber-600",
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg hover:border-teal-300 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
        </div>
        <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${accents[accent]} flex items-center justify-center text-white text-xl`}>
          {icon}
        </div>
      </div>
      {change && <p className="mt-3 text-xs font-medium text-green-600 flex items-center gap-1"><span>▲</span> {change} vs last month</p>}
    </div>
  );
}
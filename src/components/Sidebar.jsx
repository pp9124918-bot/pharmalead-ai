import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-teal-500/15 text-teal-300 border-l-2 border-teal-400"
        : "hover:bg-white/5 hover:text-white"
    }`;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex-col hidden lg:flex">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-green-500 flex items-center justify-center text-white font-bold">
          Rx
        </div>
        <div>
          <p className="text-white font-bold leading-tight">PharmaLead</p>
          <p className="text-[11px] text-teal-400 font-semibold tracking-wide">AI CRM</p>
        </div>
      </div>
      
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <NavLink to="/" className={linkClass}>📊 Dashboard</NavLink>
        <NavLink to="/leads" className={linkClass}>👥 Lead Management</NavLink>
        <NavLink to="/add-lead" className={linkClass}>➕ Add Lead</NavLink>
        <NavLink to="/scoring" className={linkClass}>🧠 AI Lead Scoring</NavLink>
        <NavLink to="/pipeline" className={linkClass}>🔀 Opportunity Pipeline</NavLink>
        <NavLink to="/assignment" className={linkClass}>🎯 Smart Assignment</NavLink>
        <NavLink to="/copilot" className={linkClass}>🤖 AI Sales Copilot</NavLink>
        <NavLink to="/analytics" className={linkClass}>📈 Analytics</NavLink>
        <NavLink to="/compliance" className={linkClass}>🛡️ Compliance</NavLink>
      </nav>
    </aside>
  );
}
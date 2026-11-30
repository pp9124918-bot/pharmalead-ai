import React, { useState } from 'react';
import LeadManagement from './pages/LeadManagement';

export default function App() {
  const [tab, setTab] = useState('Lead Management');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI Copilot. How can I help you close deals today?' }
  ]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    setChatMessages((prev) => [...prev, { sender: 'user', text }]);
    setChatInput('');

    setTimeout(() => {
      let botResponse = "I am analyzing the CRM data. Could you clarify what you need?";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('draft') || lowerText.includes('email') || lowerText.includes('jenkins')) {
        botResponse = "Here is a draft for Dr. Sarah Jenkins:\n\n\"Subject: Next Steps Regarding Oncology Trial\n\nDear Dr. Jenkins,\n\nGiven your focus on Oncology and your impressive recent work at Memorial Sloan Kettering, I would love to schedule a brief call to discuss our upcoming clinical trials. Please let me know your availability.\"";
      } 
      else if (lowerText.includes('summarize') || lowerText.includes('cardiology')) {
        botResponse = "Here is a summary of your Cardiology leads:\n• Dr. Raj Patel (Score: 88) - Requested info on the new cardiovascular drug.\n• Dr. Marcus Vane (Score: 75) - Nurture call scheduled for Friday.\n\nOverall Cardiology intent is trending up by 12% this month.";
      } 
      else if (lowerText.includes('time') || lowerText.includes('patel')) {
        botResponse = "Based on Dr. Raj Patel's recent activity, the best time to call is Tuesday or Thursday between 2:00 PM and 4:00 PM. He is typically responsive to emails in the morning.";
      } 
      else if (lowerText.includes('score') || lowerText.includes('priority')) {
        botResponse = "Your highest priority lead is Dr. Sarah Jenkins (Score: 95, Oncology), followed closely by Dr. Sarah Chen (Score: 94, Oncology). Both have expressed high intent and consent.";
      }

      setChatMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1200);
  };

  const menu = ['Dashboard','Lead Management','Add Lead','AI Lead Scoring','Opportunity Pipeline','Smart Assignment','AI Sales Copilot','Analytics','Compliance'];
  const icons = {'Dashboard':'📊','Lead Management':'📄','Add Lead':'➕','AI Lead Scoring':'⭐','Opportunity Pipeline':'📈','Smart Assignment':'👤','AI Sales Copilot':'🤖','Analytics':'📉','Compliance':'🛡️'};

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      <div className="w-64 bg-[#0f172a] text-white flex flex-col shadow-2xl z-20">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-lg font-bold flex items-center justify-center shadow-lg text-lg">Rx</div>
          <div>
            <h1 className="text-xl font-bold tracking-wide leading-tight">PharmaLead</h1>
            <p className="text-[10px] text-emerald-400 font-semibold uppercase tracking-widest">AI CRM</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {menu.map((m) => (
            <button key={m} onClick={() => setTab(m)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                tab === m ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}>
              <span className="text-lg">{icons[m]}</span> {m}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
          <h2 className="text-lg font-semibold text-slate-700">{tab}</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64" />
              <span className="absolute left-3 top-2.5 text-slate-400">🔍</span>
            </div>
            <div className="w-9 h-9 bg-slate-200 rounded-full border-2 border-white shadow-sm flex items-center justify-center font-bold text-slate-500">AJ</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          
          {tab === 'Lead Management' && <LeadManagement />}
          
          {tab === 'Dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { title: 'Total Leads', val: '1,248', trend: '+12%', color: 'text-emerald-500' },
                  { title: 'Conversion Rate', val: '24.5%', trend: '+3.1%', color: 'text-emerald-500' },
                  { title: 'Active Reps', val: '18', trend: '2 on leave', color: 'text-red-500' },
                  { title: 'Revenue (MTD)', val: '$84,500', trend: '+18%', color: 'text-emerald-500' }
                ].map((card, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-sm font-medium">{card.title}</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 mt-2">{card.val}</h3>
                    <p className={`text-sm font-semibold mt-2 ${card.color}`}>{card.trend}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-64 flex flex-col justify-center items-center">
                 <p className="text-slate-400">Dashboard widgets loading from pipeline...</p>
              </div>
            </div>
          )}

          {tab === 'Add Lead' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold mb-6 text-slate-800 border-b pb-4">Create New Lead Record</h2>
                <form onSubmit={(e) => { e.preventDefault(); alert("Lead Saved!"); }}>
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Contact Name</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Dr. Jane Smith" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Organization</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="City Hospital" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Specialty</label>
                      <select className="w-full bg-slate-50 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option>Oncology</option><option>Cardiology</option><option>Neurology</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">AI Score (0-100)</label>
                      <input type="number" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="85" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Intent</label>
                      <select className="w-full bg-slate-50 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
                        <option>High</option><option>Medium</option><option>Low</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold shadow hover:bg-emerald-700 transition">Save Record</button>
                </form>
              </div>
            </div>
          )}

          {tab === 'AI Lead Scoring' && (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-3xl">
              <h2 className="text-xl font-bold mb-6 text-slate-800">Predictive Lead Scores</h2>
              <div className="space-y-6">
                {[['Dr. Sarah Jenkins','Oncology','95','bg-emerald-500'],['Dr. Sarah Chen','Oncology','94','bg-emerald-500'],['Dr. Raj Patel','Cardiology','88','bg-amber-400']].map(([name, spec, score, color], i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-2">
                      <div><span className="font-bold text-slate-800 text-base">{name}</span><span className="text-slate-500 ml-2">({spec})</span></div>
                      <span className="font-extrabold text-lg">{score}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                      <div className={`${color} h-3 rounded-full`} style={{width: `${score}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'Opportunity Pipeline' && (
            <div className="flex gap-6 h-full items-start overflow-x-auto pb-4">
              {['New Leads', 'Contacted', 'Demo Scheduled', 'Closed Won'].map((col, i) => (
                <div key={i} className="bg-slate-100 p-4 rounded-xl border border-slate-200 w-80 flex-shrink-0">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-700">{col}</h3>
                    <span className="bg-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded-full font-bold">2</span>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 border-l-4 border-l-blue-500 mb-3">
                    <p className="font-bold text-slate-800 text-sm">Dr. Sarah Jenkins</p>
                    <p className="text-xs text-slate-500 mt-1">Memorial Sloan Kettering</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-1 rounded">Score: 95</span>
                      <span className="text-xs text-slate-400">Oncology</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === 'Smart Assignment' && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-slate-500 text-sm font-medium">Total Reps</p>
                  <h3 className="text-3xl font-extrabold text-slate-800 mt-2">5</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-slate-500 text-sm font-medium">Active Now</p>
                  <h3 className="text-3xl font-extrabold text-emerald-500 mt-2">3</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <p className="text-slate-500 text-sm font-medium">On Leave</p>
                  <h3 className="text-3xl font-extrabold text-red-500 mt-2">2</h3>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-800">Representative Workload</h2>
                  <button onClick={() => setTab('Lead Management')} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold shadow hover:bg-blue-700 transition">Go to Algorithm</button>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Bob Jones', spec: 'Oncology', status: 'Active', load: '0', width: '10%', color: 'bg-emerald-500' },
                    { name: 'Alice Smith', spec: 'Oncology', status: 'Active', load: '2', width: '40%', color: 'bg-amber-400' },
                    { name: 'Charlie Brown', spec: 'Cardiology', status: 'On Leave', load: '1', width: '20%', color: 'bg-slate-300' },
                  ].map((rep, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-48">
                        <p className="font-bold text-slate-800 text-sm">{rep.name}</p>
                        <p className="text-xs text-slate-500">{rep.spec} • {rep.status}</p>
                      </div>
                      <div className="flex-1 bg-slate-100 h-4 rounded-full overflow-hidden">
                        <div className={`${rep.color} h-4 rounded-full`} style={{width: rep.width}}></div>
                      </div>
                      <span className="text-sm font-bold text-slate-600 w-12 text-right">{rep.load} leads</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'AI Sales Copilot' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 max-w-4xl mx-auto overflow-hidden flex flex-col h-[650px]">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl shadow-sm">🤖</div>
                <div>
                  <h3 className="font-bold text-slate-800">Copilot Assistant</h3>
                  <p className="text-xs text-emerald-500 font-bold">● Online</p>
                </div>
              </div>
              <div className="flex-1 p-6 space-y-4 bg-slate-50 overflow-y-auto">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`p-4 rounded-xl text-sm max-w-[75%] shadow-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white ml-auto rounded-tr-none' : 'bg-white border text-slate-700 rounded-tl-none'}`}>
                    {msg.text.split('\n').map((line, j) => <span key={j}>{line}<br/></span>)}
                  </div>
                ))}
              </div>
              <div className="px-6 py-3 border-t border-slate-200 bg-white flex gap-2 overflow-x-auto">
                <button onClick={() => handleSend("Draft a follow-up email for Dr. Sarah Jenkins")} className="whitespace-nowrap bg-blue-50 text-blue-600 border border-blue-100 px-4 py-2 rounded-full text-xs font-bold hover:bg-blue-100">Draft email for Sarah</button>
                <button onClick={() => handleSend("Summarize the latest notes on Cardiology leads")} className="whitespace-nowrap bg-blue-50 text-blue-600 border border-blue-100 px-4 py-2 rounded-full text-xs font-bold hover:bg-blue-100">Summarize Cardiology</button>
                <button onClick={() => handleSend("What is the best time to call Dr. Raj Patel?")} className="whitespace-nowrap bg-blue-50 text-blue-600 border border-blue-100 px-4 py-2 rounded-full text-xs font-bold hover:bg-blue-100">Best time to call Raj</button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleSend(chatInput); }} className="p-4 border-t border-slate-200 bg-white flex gap-3">
                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask Copilot to draft an email..." className="flex-1 bg-slate-100 border-none rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-sm font-bold shadow hover:bg-blue-700">Send</button>
              </form>
            </div>
          )}

          {tab === 'Analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-slate-500 text-sm font-medium mb-1">Total Revenue Forecast</h3>
                  <p className="text-3xl font-extrabold text-slate-800">$2.4M</p>
                  <div className="w-full bg-slate-100 h-2 mt-4 rounded-full"><div className="bg-emerald-500 w-[75%] h-2 rounded-full"></div></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-slate-500 text-sm font-medium mb-1">Avg Deal Size</h3>
                  <p className="text-3xl font-extrabold text-slate-800">$12,400</p>
                  <div className="w-full bg-slate-100 h-2 mt-4 rounded-full"><div className="bg-blue-500 w-[60%] h-2 rounded-full"></div></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-slate-500 text-sm font-medium mb-1">Win Rate</h3>
                  <p className="text-3xl font-extrabold text-slate-800">64%</p>
                  <div className="w-full bg-slate-100 h-2 mt-4 rounded-full"><div className="bg-purple-500 w-[64%] h-2 rounded-full"></div></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-slate-800 font-bold mb-6">Monthly Revenue Trend</h3>
                  <div className="flex items-end gap-3 h-48">
                    {[40, 55, 45, 70, 65, 90, 85].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-blue-100 to-blue-500 rounded-t-md relative group" style={{height: `${h}%`}}>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">{h}k</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 mt-4"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-center items-center">
                  <h3 className="text-slate-800 font-bold mb-6 self-start w-full">Leads by Specialty</h3>
                  <div className="w-40 h-40 rounded-full flex items-center justify-center" style={{ background: 'conic-gradient(#3b82f6 0% 45%, #8b5cf6 45% 75%, #10b981 75% 100%)' }}>
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner">
                      <span className="text-sm font-bold text-slate-600">100%</span>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6 text-xs font-medium text-slate-600">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-500 rounded-full"></span> Oncology</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-500 rounded-full"></span> Cardiology</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500 rounded-full"></span> Other</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'Compliance' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center text-2xl shadow-md">🛡️</div>
                  <div>
                    <h2 className="text-xl font-bold text-emerald-900">System Secure & Compliant</h2>
                    <p className="text-sm text-emerald-700">Last security audit completed 2 hours ago.</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-200 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">Score: 98/100</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { title: 'HIPAA', desc: 'Patient Data Privacy', status: 'Compliant' },
                  { title: 'GDPR', desc: 'EU Data Protection', status: 'Compliant' },
                  { title: 'SOC 2 Type II', desc: 'Security Controls', status: 'Certified' },
                ].map((cert, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-slate-800">{cert.title}</h3>
                        <span className="text-emerald-500 text-xl">✅</span>
                      </div>
                      <p className="text-sm text-slate-500">{cert.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">{cert.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200">
                  <h3 className="text-lg font-bold text-slate-800">Recent Data Access Logs</h3>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                    <tr><th className="p-4">User</th><th className="p-4">Action</th><th className="p-4">IP Address</th><th className="p-4">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    <tr><td className="p-4 text-slate-800 font-medium">Admin (You)</td><td className="p-4 text-slate-500">Export Lead Data</td><td className="p-4 text-slate-500">192.168.1.1</td><td className="p-4 text-emerald-600 font-bold">Allowed</td></tr>
                    <tr><td className="p-4 text-slate-800 font-medium">System API</td><td className="p-4 text-slate-500">Read Patient Record</td><td className="p-4 text-slate-500">10.0.0.42</td><td className="p-4 text-emerald-600 font-bold">Allowed</td></tr>
                    <tr><td className="p-4 text-slate-800 font-medium">Unknown IP</td><td className="p-4 text-slate-500">Login Attempt</td><td className="p-4 text-slate-500">45.22.11.9</td><td className="p-4 text-red-600 font-bold">Blocked</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
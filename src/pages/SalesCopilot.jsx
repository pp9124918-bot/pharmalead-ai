import { useState } from "react";
import Layout from "../components/Layout";

export default function SalesCopilot() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello! I'm your PharmaCopilot. I've analyzed your pipeline. Dr. Sarah Chen is showing strong buying signals. Would you like me to draft a follow-up email for her?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const send = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    // Add user message
    setMessages((prev) => [...prev, { role: "user", text: input }]);
    setInput("");
    setIsLoading(true);

    // Simulate AI thinking
    setTimeout(() => {
      let aiResponse = "";
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes("email") || lowerInput.includes("draft")) {
        aiResponse = `Subject: Next Steps Regarding Our Oncology Trial\n\nDear Dr. Chen,\n\nI hope this message finds you well. Given your interest in our recent developments, I would love to schedule a brief call to discuss how our new oncology trial data might align with your current research at Boston Medical Center.\n\nBest regards,\nAlex Rivera`;
      } else if (lowerInput.includes("summarize") || lowerInput.includes("call")) {
        aiResponse = "Here is a summary of your last call: Dr. Chen expressed high interest in the Phase III trial. Main concern was patient onboarding timeline. Next step: Send the clinical trial protocol document.";
      } else {
        aiResponse = "Based on the latest interaction data, I recommend highlighting the Phase III trial results. I have added a follow-up task to your daily list. Let me know if you need me to draft a specific email!";
      }

      setMessages((prev) => [...prev, { role: "ai", text: aiResponse }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Layout title="AI Sales Copilot" subtitle="Your 24/7 pharmaceutical sales assistant.">
      <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 h-[calc(100vh-12rem)] flex flex-col overflow-hidden shadow-sm">
        
        <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-xl">🤖</div>
          <div>
            <h2 className="font-bold">PharmaCopilot</h2>
            <p className="text-xs text-teal-300">Online • Ready to assist</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-xl p-3 text-sm whitespace-pre-wrap ${
                m.role === "user" 
                  ? "bg-teal-500 text-white rounded-br-none" 
                  : "bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm"
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 text-slate-500 rounded-xl p-3 rounded-bl-none shadow-sm text-sm italic">
                PharmaCopilot is typing...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={send} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask Copilot to draft emails, summarize calls, or suggest next steps..."
            className="flex-1 border border-slate-200 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-slate-100"
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition disabled:opacity-50"
          >
            {isLoading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
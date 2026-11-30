import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import { useLeads } from "../hooks/useLeads";

export default function AddLead() {
  const navigate = useNavigate();
  const location = useLocation();
  const { leads, addLead, updateLead } = useLeads();
  
  const editId = location.state?.editId;
  const existingLead = leads.find(l => l.id === editId);

  const [form, setForm] = useState({
    orgName: "", contact: "", email: "", phone: "",
    orgType: "Hospital", specialty: "Oncology", product: "OncoBoost",
    location: "", source: "Website", intent: "Medium",
    engagement: "Warm", consent: false
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (existingLead) setForm(existingLead);
  }, [existingLead]);

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const isDuplicate = leads.find(
      (l) => l.email.toLowerCase() === form.email.toLowerCase() && l.id !== editId
    );
    if (isDuplicate) {
      setError("A lead with this email already exists!");
      return;
    }
    if (editId) {
      updateLead(editId, form);
    } else {
      addLead(form);
    }
    navigate("/leads");
  };

  return (
    <Layout title={editId ? "Edit Lead" : "Add New Lead"} subtitle="Capture pharmaceutical professional details.">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 max-w-4xl shadow-sm">
        {error && <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200">{error}</div>}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Organization Name *</label>
            <input required name="orgName" value={form.orgName} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="e.g., Boston Medical Center" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person *</label>
            <input required name="contact" value={form.contact} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="e.g., Dr. Sarah Chen" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
            <input required type="email" name="email" value={form.email} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="name@hospital.org" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="555-000-0000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Organization Type</label>
            <select name="orgType" value={form.orgType} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["Hospital", "Clinic", "Pharmacy", "Research Lab", "Distributor"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Specialty</label>
            <select name="specialty" value={form.specialty} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["Oncology", "Cardiology", "Neurology", "Immunology", "General"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Product Interest</label>
            <select name="product" value={form.product} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["OncoBoost", "CardioMax", "NeuroCalm", "ImmunoShield"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input name="location" value={form.location} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none" placeholder="City, State" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Lead Source</label>
            <select name="source" value={form.source} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["Website", "Referral", "Conference", "LinkedIn", "Cold Call"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Intent</label>
            <select name="intent" value={form.intent} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["High", "Medium", "Low"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Engagement Level</label>
            <select name="engagement" value={form.engagement} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
              {["Hot", "Warm", "Cold"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="flex items-center mt-6">
            <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500" />
            <label className="ml-2 text-sm text-slate-700">Consent for data processing (GDPR/HIPAA)</label>
          </div>
        </div>
        <div className="mt-8 flex gap-3 border-t border-slate-100 pt-5">
          <button type="submit" className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-2.5 rounded-lg transition">
            {editId ? "Save Changes" : "Create Lead"}
          </button>
          <button type="button" onClick={() => navigate("/leads")} className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-6 py-2.5 rounded-lg transition">
            Cancel
          </button>
        </div>
      </form>
    </Layout>
  );
}
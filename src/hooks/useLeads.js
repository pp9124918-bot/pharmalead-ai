import { useState, useEffect } from "react";

const INITIAL_LEADS = [
  { id: "L-1001", orgName: "Boston Medical Center", contact: "Dr. Sarah Chen", email: "s.chen@bmc.org", phone: "617-555-0142", orgType: "Hospital", specialty: "Oncology", product: "OncoBoost", location: "Boston, MA", source: "Conference", intent: "High", engagement: "Hot", consent: true, score: 94, value: 245000 },
  { id: "L-1002", orgName: "Houston Methodist", contact: "Dr. Raj Patel", email: "r.patel@houstonmethodist.org", phone: "713-555-0188", orgType: "Hospital", specialty: "Cardiology", product: "CardioMax", location: "Houston, TX", source: "Referral", intent: "Medium", engagement: "Warm", consent: true, score: 88, value: 180000 },
  { id: "L-1003", orgName: "Cleveland Clinic", contact: "Maria Gonzalez", email: "m.gonzalez@ccf.org", phone: "216-555-0123", orgType: "Clinic", specialty: "General", product: "ImmunoShield", location: "Cleveland, OH", source: "Website", intent: "Low", engagement: "Cold", consent: true, score: 76, value: 320000 },
];

export function useLeads() {
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("pharmalead_data");
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem("pharmalead_data", JSON.stringify(leads));
  }, [leads]);

  const addLead = (newLead) => {
    let score = 50;
    if (newLead.intent === "High") score += 25;
    if (newLead.intent === "Medium") score += 15;
    if (newLead.engagement === "Hot") score += 20;
    if (newLead.engagement === "Warm") score += 10;

    const lead = {
      ...newLead,
      id: `L-${Date.now()}`,
      score: Math.min(100, score),
      value: Math.floor(Math.random() * 300000) + 50000,
    };
    setLeads((prev) => [lead, ...prev]);
  };

  const updateLead = (id, updatedLead) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...updatedLead } : l)));
  };

  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  return { leads, addLead, updateLead, deleteLead };
}
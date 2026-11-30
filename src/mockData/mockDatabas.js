// src/data/mockDatabase.js

// 1. THE LEADS (Based on your screenshot)
export const initialLeads = [
  { id: 1, name: "Robert Smith", org: "BioMed Distributors", specialty: "Immunology", score: 75, intent: "Medium", consent: "Yes", status: "Unassigned" },
  { id: 2, name: "Dr. Emily Chen", org: "Austin Family Health clinic", specialty: "General", score: 50, intent: "Low", consent: "No", status: "Unassigned" },
  { id: 3, name: "Dr. Alan Grant", org: "Johns Hopkins Research Lab", specialty: "Neurology", score: 85, intent: "High", consent: "Yes", status: "Unassigned" },
  { id: 4, name: "Dr. Marcus Vane", org: "Cleveland Clinic", specialty: "Cardiology", score: 75, intent: "Medium", consent: "Yes", status: "Unassigned" },
  { id: 5, name: "Dr. Sarah Jenkins", org: "Memorial Sloan Kettering", specialty: "Oncology", score: 95, intent: "High", consent: "Yes", status: "Unassigned" },
  { id: 6, name: "Dr. Test", org: "Test Hospital", specialty: "Oncology", score: 75, intent: "Medium", consent: "Yes", status: "Unassigned" },
  { id: 7, name: "Dr. Sarah Chen", org: "Boston Medical Center", specialty: "Oncology", score: 94, intent: "High", consent: "Yes", status: "Unassigned" },
  { id: 8, name: "Dr. Raj Patel", org: "Houston Methodist", specialty: "Cardiology", score: 88, intent: "Medium", consent: "Yes", status: "Unassigned" }
];

// 2. THE REPRESENTATIVES (The Mystery Challenge Feature)
export const initialReps = [
  { id: 101, name: "Alice Smith", specialty: "Oncology", status: "Active", workload: 2 },
  { id: 102, name: "Bob Jones", specialty: "Oncology", status: "Active", workload: 0 }, // Ready for Sarah Jenkins
  { id: 103, name: "Charlie Brown", specialty: "Cardiology", status: "Active", workload: 1 },
  { id: 104, name: "Diana Prince", specialty: "Neurology", status: "Active", workload: 0 },
  { id: 105, name: "Evan Wright", specialty: "General", status: "Active", workload: 0 },
  { id: 106, name: "Fiona Gallagher", specialty: "Cardiology", status: "Active", workload: 3 }
];
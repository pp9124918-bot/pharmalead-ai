import Layout from "../components/Layout";
import Badge from "../components/Badge";

export default function Compliance() {
  return (
    <Layout title="Compliance" subtitle="Ensure adherence to Sunshine Act, HIPAA, and internal pharma regulations.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Sunshine Act Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Sunshine Act Reporting</h2>
            <Badge color="green">Compliant</Badge>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            All payments and transfers of value to Healthcare Professionals (HCPs) and Teaching Hospitals are logged and ready for CMS submission.
          </p>
          <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-medium">Last Export</p>
              <p className="font-semibold text-slate-900">Nov 28, 2026</p>
            </div>
            <button className="text-teal-600 font-semibold text-sm hover:underline">Download CSV</button>
          </div>
        </div>

        {/* HIPAA Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">HIPAA Data Security</h2>
            <Badge color="green">Passed</Badge>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Patient data is encrypted at rest (AES-256) and in transit (TLS 1.3). Role-based access controls are strictly enforced.
          </p>
          <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="text-xs text-slate-500 font-medium">Next Audit</p>
              <p className="font-semibold text-slate-900">Dec 15, 2026</p>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">Auto-scheduled</span>
          </div>
        </div>

      </div>
    </Layout>
  );
}
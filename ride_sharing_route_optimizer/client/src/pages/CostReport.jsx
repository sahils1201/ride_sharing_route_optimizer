import { useState, useEffect } from "react";
import { getLocations, getCostReport } from "../services/api";
import CostComparison from "../components/CostComparison";
import { FileText } from "lucide-react";

export default function CostReport() {
  const [locations, setLocations] = useState([]);
  const [form, setForm] = useState({ pickup: "A", destination: "D" });
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getLocations().then((res) => setLocations(res.data));
    loadReport("A", "D");
  }, []);

  const loadReport = async (pickup, destination) => {
    setLoading(true);
    try {
      const { data } = await getCostReport(pickup, destination);
      setReport(data);
    } catch {
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loadReport(form.pickup, form.destination);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <FileText className="w-8 h-8 text-brand-500" />
          Cost Comparison Report
        </h1>
        <p className="text-gray-400 mt-2">
          Compare solo, shared, and optimized routes side by side
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card grid sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Pickup</label>
          <select
            className="select-field"
            value={form.pickup}
            onChange={(e) => setForm({ ...form, pickup: e.target.value })}
          >
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} ({l.id})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Destination</label>
          <select
            className="select-field"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
          >
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} ({l.id})
              </option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Generating..." : "Generate Report"}
        </button>
      </form>

      {report && (
        <>
          <p className="text-gray-400 text-sm">
            Route: <span className="text-white">{report.pickupLabel}</span> →{" "}
            <span className="text-white">{report.destinationLabel}</span>
          </p>
          <CostComparison report={report} />
        </>
      )}
    </div>
  );
}

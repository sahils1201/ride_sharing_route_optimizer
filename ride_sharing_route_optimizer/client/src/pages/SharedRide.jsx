import { useState, useEffect } from "react";
import { getLocations, matchSharedRide } from "../services/api";
import GraphVisualization from "../components/GraphVisualization";
import { getGraph } from "../services/api";
import { Users, Clock, IndianRupee, Percent } from "lucide-react";

export default function SharedRide() {
  const [locations, setLocations] = useState([]);
  const [graph, setGraph] = useState(null);
  const [form, setForm] = useState({ pickup: "A", destination: "D" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getLocations().then((res) => setLocations(res.data));
    getGraph().then((res) => setGraph(res.data));
  }, []);

  const handleMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await matchSharedRide(form);
      setResult(data);
    } catch {
      alert("Matching failed");
    } finally {
      setLoading(false);
    }
  };

  const match = result?.match;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Users className="w-8 h-8 text-brand-500" />
          Shared Ride Matching
        </h1>
        <p className="text-gray-400 mt-2">
          Find compatible carpool partners with overlapping routes and detour analysis
        </p>
      </div>

      <form onSubmit={handleMatch} className="card grid sm:grid-cols-3 gap-4 items-end">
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
          {loading ? "Matching..." : "Find Shared Ride"}
        </button>
      </form>

      {match && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card space-y-4">
            <h3 className="font-semibold text-white">
              {match.compatible ? "Match Found" : "No Full Match"}
            </h3>
            {match.message && (
              <p className="text-sm text-yellow-400">{match.message}</p>
            )}

            <div className="grid grid-cols-2 gap-4">
              <Metric icon={IndianRupee} label="Solo Fare" value={`₹${match.soloFare}`} />
              <Metric
                icon={IndianRupee}
                label="Shared Fare"
                value={`₹${match.sharedFare}`}
                highlight
              />
              <Metric
                icon={Percent}
                label="Savings"
                value={`${match.savingsPercent}%`}
                highlight
              />
              <Metric
                icon={Clock}
                label="Added Time"
                value={`+${match.addedTravelTime || 0} min`}
              />
            </div>

            <div className="space-y-3 text-sm">
              <RouteBlock title="Driver Route" path={match.existingRoute} color="text-gray-300" />
              <RouteBlock title="Your Route" path={match.passengerRoute} color="text-blue-400" />
              {match.mergedRoute && (
                <RouteBlock title="Merged Route" path={match.mergedRoute} color="text-brand-500" />
              )}
            </div>
          </div>

          <GraphVisualization
            graph={graph}
            selectedRoute={match.passengerRoute || []}
            sharedRoute={match.mergedRoute || match.existingRoute || []}
            height="400px"
          />
        </div>
      )}

      {result?.matches?.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-white mb-4">
            Available Pool Rides ({result.matches.length})
          </h3>
          <div className="space-y-3">
            {result.matches.map((m, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-dark-900 rounded-xl p-4"
              >
                <span className="text-gray-300 font-mono text-sm">
                  {m.driverRoute?.join(" → ")}
                </span>
                <span className="text-brand-500 font-medium">
                  Save {m.match.savingsPercent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Metric({ icon: Icon, label, value, highlight }) {
  return (
    <div className="bg-dark-900 rounded-xl p-3 text-center">
      <Icon className={`w-4 h-4 mx-auto mb-1 ${highlight ? "text-brand-500" : "text-gray-500"}`} />
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`font-bold ${highlight ? "text-brand-500" : "text-white"}`}>{value}</p>
    </div>
  );
}

function RouteBlock({ title, path, color }) {
  return (
    <div>
      <p className="text-gray-500 mb-1">{title}</p>
      <p className={`font-mono ${color}`}>{path?.join(" → ")}</p>
    </div>
  );
}

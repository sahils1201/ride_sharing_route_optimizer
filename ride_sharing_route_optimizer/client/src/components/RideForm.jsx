import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Navigation, Zap, DollarSign, Route } from "lucide-react";
import { getLocations, optimizeRoute } from "../services/api";

const priorities = [
  { value: "distance", label: "Shortest Route", icon: Route },
  { value: "time", label: "Fastest Route", icon: Zap },
  { value: "fare", label: "Cheapest Route", icon: DollarSign },
];

export default function RideForm() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    pickup: "A",
    destination: "D",
    rideType: "solo",
    priority: "distance",
  });

  useEffect(() => {
    getLocations()
      .then((res) => setLocations(res.data))
      .catch(() => setError("Failed to load locations"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.pickup === form.destination) {
      setError("Pickup and destination must be different");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { data } = await optimizeRoute(form);
      navigate("/route-result", { state: { route: data, form } });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to optimize route");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card animate-slide-up space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Book Your Ride</h2>
        <p className="text-gray-400 text-sm">
          Dijkstra-powered route optimization across Mumbai nodes
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
            <MapPin className="w-4 h-4 text-brand-500" />
            Pickup Location
          </label>
          <select
            className="select-field"
            value={form.pickup}
            onChange={(e) => setForm({ ...form, pickup: e.target.value })}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.label} ({loc.id})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
            <Navigation className="w-4 h-4 text-brand-500" />
            Destination
          </label>
          <select
            className="select-field"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.label} ({loc.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          Ride Type
        </label>
        <div className="grid grid-cols-2 gap-3">
          {["solo", "shared"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setForm({ ...form, rideType: type })}
              className={`py-3 px-4 rounded-xl border font-medium capitalize transition-all ${
                form.rideType === type
                  ? "border-brand-500 bg-brand-600/20 text-brand-500"
                  : "border-gray-700 text-gray-400 hover:border-gray-600"
              }`}
            >
              {type === "solo" ? "Solo Ride" : "Shared Ride"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-300 mb-3 block">
          Route Priority
        </label>
        <div className="grid sm:grid-cols-3 gap-3">
          {priorities.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setForm({ ...form, priority: value })}
              className={`flex items-center gap-2 py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                form.priority === value
                  ? "border-brand-500 bg-brand-600/20 text-brand-500"
                  : "border-gray-700 text-gray-400 hover:border-gray-600"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? "Optimizing Route..." : "Find Best Route"}
      </button>
    </form>
  );
}

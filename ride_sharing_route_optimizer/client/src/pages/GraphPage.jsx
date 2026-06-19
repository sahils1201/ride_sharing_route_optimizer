import { useState, useEffect } from "react";
import { getGraph, optimizeRoute } from "../services/api";
import GraphVisualization from "../components/GraphVisualization";
import { Map, Play } from "lucide-react";

export default function GraphPage() {
  const [graph, setGraph] = useState(null);
  const [form, setForm] = useState({ pickup: "A", destination: "I", priority: "distance" });
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getGraph().then((res) => setGraph(res.data));
  }, []);

  const runDijkstra = async () => {
    setLoading(true);
    try {
      const { data } = await optimizeRoute(form);
      setRoute(data);
    } catch {
      alert("Route not found");
    } finally {
      setLoading(false);
    }
  };

  const nodes = graph?.nodes || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Map className="w-8 h-8 text-brand-500" />
          Graph Visualization
        </h1>
        <p className="text-gray-400 mt-2">
          Interactive map of city nodes, edges, and Dijkstra-optimized routes
        </p>
      </div>

      <div className="card grid sm:grid-cols-4 gap-4 items-end">
        <div>
          <label className="text-sm text-gray-400 mb-2 block">From</label>
          <select
            className="select-field"
            value={form.pickup}
            onChange={(e) => setForm({ ...form, pickup: e.target.value })}
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label} ({n.id})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-gray-400 mb-2 block">To</label>
          <select
            className="select-field"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label} ({n.id})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Priority</label>
          <select
            className="select-field"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="distance">Shortest</option>
            <option value="time">Fastest</option>
            <option value="fare">Cheapest</option>
          </select>
        </div>
        <button onClick={runDijkstra} disabled={loading} className="btn-primary flex items-center justify-center gap-2">
          <Play className="w-4 h-4" />
          {loading ? "Running..." : "Run Dijkstra"}
        </button>
      </div>

      {route && (
        <div className="card flex flex-wrap gap-6 text-sm">
          <span>
            Path:{" "}
            <strong className="text-brand-500 font-mono">
              {route.path.join(" → ")}
            </strong>
          </span>
          <span>
            Distance: <strong className="text-white">{route.distance} km</strong>
          </span>
          <span>
            Time: <strong className="text-white">{route.time} min</strong>
          </span>
          <span>
            Fare: <strong className="text-white">₹{route.fare}</strong>
          </span>
        </div>
      )}

      <GraphVisualization
        graph={graph}
        selectedRoute={route?.path || []}
        height="550px"
      />

      <div className="card">
        <h3 className="font-semibold text-white mb-3">Adjacency List (Sample)</h3>
        <pre className="text-xs text-gray-400 overflow-x-auto font-mono bg-dark-900 p-4 rounded-xl">
          {JSON.stringify(
            graph?.adjacencyList
              ? Object.fromEntries(Object.entries(graph.adjacencyList).slice(0, 3))
              : {},
            null,
            2
          )}
          {graph?.adjacencyList && "\n// ... 12 more nodes"}
        </pre>
      </div>
    </div>
  );
}

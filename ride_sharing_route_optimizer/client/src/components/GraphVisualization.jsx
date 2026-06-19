import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  CircleMarker,
} from "react-leaflet";
import L from "leaflet";

const defaultIcon = L.divIcon({
  className: "custom-marker",
  html: `<div style="background:#22c55e;width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4)"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

const highlightIcon = L.divIcon({
  className: "custom-marker",
  html: `<div style="background:#3b82f6;width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 0 10px #3b82f6"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export default function GraphVisualization({
  graph,
  selectedRoute = [],
  sharedRoute = [],
  height = "500px",
}) {
  const center = useMemo(() => {
    if (!graph?.nodes?.length) return [19.076, 72.8777];
    const lats = graph.nodes.map((n) => n.lat);
    const lngs = graph.nodes.map((n) => n.lng);
    return [
      (Math.min(...lats) + Math.max(...lats)) / 2,
      (Math.min(...lngs) + Math.max(...lngs)) / 2,
    ];
  }, [graph]);

  const routeCoords = useMemo(() => {
    if (!graph?.nodes || !selectedRoute.length) return [];
    const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
    return selectedRoute
      .map((id) => nodeMap[id])
      .filter(Boolean)
      .map((n) => [n.lat, n.lng]);
  }, [graph, selectedRoute]);

  const sharedCoords = useMemo(() => {
    if (!graph?.nodes || !sharedRoute.length) return [];
    const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
    return sharedRoute
      .map((id) => nodeMap[id])
      .filter(Boolean)
      .map((n) => [n.lat, n.lng]);
  }, [graph, sharedRoute]);

  const edgeLines = useMemo(() => {
    if (!graph?.edges || !graph?.nodes) return [];
    const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
    return graph.edges.map((e) => {
      const from = nodeMap[e.from];
      const to = nodeMap[e.to];
      if (!from || !to) return null;
      return {
        key: `${e.from}-${e.to}`,
        positions: [
          [from.lat, from.lng],
          [to.lat, to.lng],
        ],
      };
    }).filter(Boolean);
  }, [graph]);

  const routeSet = new Set(selectedRoute);
  const sharedSet = new Set(sharedRoute);

  if (!graph) {
    return (
      <div
        className="card flex items-center justify-center text-gray-500"
        style={{ height }}
      >
        Loading map...
      </div>
    );
  }

  return (
    <div className="card p-2 overflow-hidden" style={{ height }}>
      <MapContainer
        center={center}
        zoom={11}
        style={{ height: "100%", width: "100%", borderRadius: "0.75rem" }}
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {edgeLines.map((edge) => (
          <Polyline
            key={edge.key}
            positions={edge.positions}
            pathOptions={{ color: "#4b5563", weight: 2, opacity: 0.6 }}
          />
        ))}

        {routeCoords.length > 1 && (
          <Polyline
            positions={routeCoords}
            pathOptions={{ color: "#22c55e", weight: 5, opacity: 0.9 }}
          />
        )}

        {sharedCoords.length > 1 && (
          <Polyline
            positions={sharedCoords}
            pathOptions={{
              color: "#3b82f6",
              weight: 4,
              opacity: 0.8,
              dashArray: "8 8",
            }}
          />
        )}

        {graph.nodes.map((node) => (
          <Marker
            key={node.id}
            position={[node.lat, node.lng]}
            icon={
              routeSet.has(node.id) || sharedSet.has(node.id)
                ? highlightIcon
                : defaultIcon
            }
          >
            <Popup>
              <strong>
                {node.label} ({node.id})
              </strong>
            </Popup>
          </Marker>
        ))}

        {routeCoords.map((pos, i) => (
          <CircleMarker
            key={`route-${i}`}
            center={pos}
            radius={6}
            pathOptions={{ color: "#22c55e", fillColor: "#22c55e", fillOpacity: 0.8 }}
          />
        ))}
      </MapContainer>

      <div className="flex gap-4 mt-2 px-2 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <span className="w-3 h-1 bg-brand-500 rounded" /> Optimized Route
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-1 bg-blue-500 rounded border-dashed" /> Shared Route
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-1 bg-gray-500 rounded" /> City Roads
        </span>
      </div>
    </div>
  );
}

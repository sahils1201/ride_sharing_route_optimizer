/**
 * City road network represented as an adjacency list.
 * Each edge: distance (km), time (min), costFactor (fare multiplier).
 * Node coordinates support map visualization.
 */

const nodeCoordinates = {
  A: { lat: 19.076, lng: 72.8777, label: "Andheri" },
  B: { lat: 19.0896, lng: 72.8656, label: "Bandra" },
  C: { lat: 19.1075, lng: 72.8263, label: "Juhu" },
  D: { lat: 19.017, lng: 72.8478, label: "Dadar" },
  E: { lat: 19.033, lng: 72.8697, label: "Kurla" },
  F: { lat: 19.2183, lng: 72.9781, label: "Thane" },
  G: { lat: 19.1197, lng: 72.8464, label: "Goregaon" },
  H: { lat: 19.155, lng: 72.8497, label: "Malad" },
  I: { lat: 19.186, lng: 72.848, label: "Borivali" },
  J: { lat: 18.9894, lng: 72.8328, label: "Worli" },
  K: { lat: 18.975, lng: 72.8258, label: "Colaba" },
  L: { lat: 19.0596, lng: 72.8295, label: "Lower Parel" },
  M: { lat: 19.0728, lng: 72.8826, label: "Santacruz" },
  N: { lat: 19.1364, lng: 72.8276, label: "Versova" },
  O: { lat: 19.163, lng: 72.863, label: "Kandivali" },
};

const cityGraph = {
  A: [
    { node: "B", distance: 4, time: 8, costFactor: 1.0 },
    { node: "C", distance: 2, time: 5, costFactor: 0.9 },
    { node: "M", distance: 3, time: 6, costFactor: 1.0 },
  ],
  B: [
    { node: "A", distance: 4, time: 8, costFactor: 1.0 },
    { node: "D", distance: 6, time: 10, costFactor: 1.1 },
    { node: "L", distance: 3, time: 7, costFactor: 1.0 },
    { node: "M", distance: 2, time: 4, costFactor: 0.95 },
  ],
  C: [
    { node: "A", distance: 2, time: 5, costFactor: 0.9 },
    { node: "D", distance: 3, time: 6, costFactor: 1.0 },
    { node: "N", distance: 2, time: 4, costFactor: 0.85 },
    { node: "J", distance: 5, time: 9, costFactor: 1.05 },
  ],
  D: [
    { node: "B", distance: 6, time: 10, costFactor: 1.1 },
    { node: "C", distance: 3, time: 6, costFactor: 1.0 },
    { node: "E", distance: 4, time: 8, costFactor: 1.0 },
    { node: "L", distance: 2, time: 5, costFactor: 0.9 },
  ],
  E: [
    { node: "D", distance: 4, time: 8, costFactor: 1.0 },
    { node: "F", distance: 8, time: 14, costFactor: 1.2 },
    { node: "L", distance: 3, time: 6, costFactor: 1.0 },
  ],
  F: [
    { node: "E", distance: 8, time: 14, costFactor: 1.2 },
    { node: "G", distance: 6, time: 11, costFactor: 1.1 },
  ],
  G: [
    { node: "F", distance: 6, time: 11, costFactor: 1.1 },
    { node: "H", distance: 3, time: 6, costFactor: 1.0 },
    { node: "M", distance: 4, time: 8, costFactor: 1.0 },
  ],
  H: [
    { node: "G", distance: 3, time: 6, costFactor: 1.0 },
    { node: "I", distance: 4, time: 7, costFactor: 1.0 },
    { node: "O", distance: 3, time: 5, costFactor: 0.95 },
  ],
  I: [
    { node: "H", distance: 4, time: 7, costFactor: 1.0 },
    { node: "O", distance: 2, time: 4, costFactor: 0.9 },
  ],
  J: [
    { node: "C", distance: 5, time: 9, costFactor: 1.05 },
    { node: "K", distance: 3, time: 6, costFactor: 1.1 },
    { node: "L", distance: 4, time: 8, costFactor: 1.0 },
  ],
  K: [
    { node: "J", distance: 3, time: 6, costFactor: 1.1 },
    { node: "L", distance: 5, time: 10, costFactor: 1.15 },
  ],
  L: [
    { node: "B", distance: 3, time: 7, costFactor: 1.0 },
    { node: "D", distance: 2, time: 5, costFactor: 0.9 },
    { node: "E", distance: 3, time: 6, costFactor: 1.0 },
    { node: "J", distance: 4, time: 8, costFactor: 1.0 },
    { node: "K", distance: 5, time: 10, costFactor: 1.15 },
  ],
  M: [
    { node: "A", distance: 3, time: 6, costFactor: 1.0 },
    { node: "B", distance: 2, time: 4, costFactor: 0.95 },
    { node: "G", distance: 4, time: 8, costFactor: 1.0 },
    { node: "N", distance: 3, time: 5, costFactor: 0.9 },
  ],
  N: [
    { node: "C", distance: 2, time: 4, costFactor: 0.85 },
    { node: "M", distance: 3, time: 5, costFactor: 0.9 },
  ],
  O: [
    { node: "H", distance: 3, time: 5, costFactor: 0.95 },
    { node: "I", distance: 2, time: 4, costFactor: 0.9 },
  ],
};

const locationLabels = Object.fromEntries(
  Object.entries(nodeCoordinates).map(([id, data]) => [id, data.label])
);

function getGraphForApi() {
  return {
    nodes: Object.entries(nodeCoordinates).map(([id, coords]) => ({
      id,
      ...coords,
    })),
    edges: Object.entries(cityGraph).flatMap(([from, neighbors]) =>
      neighbors
        .filter((edge) => from < edge.node)
        .map((edge) => ({
          from,
          to: edge.node,
          distance: edge.distance,
          time: edge.time,
          costFactor: edge.costFactor,
        }))
    ),
    adjacencyList: cityGraph,
    labels: locationLabels,
  };
}

module.exports = { cityGraph, nodeCoordinates, locationLabels, getGraphForApi };

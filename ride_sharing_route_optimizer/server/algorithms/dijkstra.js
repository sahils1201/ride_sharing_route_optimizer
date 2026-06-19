const { Heap } = require("heap-js");
const { cityGraph } = require("../data/cityGraph");

const BASE_FARE = Number(process.env.BASE_FARE) || 50;
const FARE_PER_KM = Number(process.env.FARE_PER_KM) || 15;

/**
 * Dijkstra's algorithm with Min Heap priority queue.
 * Time complexity: O((V + E) log V)
 */
function dijkstra(start, end, weightKey = "distance") {
  if (!cityGraph[start] || !cityGraph[end]) {
    return null;
  }
  if (start === end) {
    return { path: [start], distance: 0, time: 0, fare: BASE_FARE };
  }

  const distances = {};
  const times = {};
  const fares = {};
  const previous = {};
  const visited = new Set();

  for (const node of Object.keys(cityGraph)) {
    distances[node] = Infinity;
    times[node] = Infinity;
    fares[node] = Infinity;
    previous[node] = null;
  }

  distances[start] = 0;
  times[start] = 0;
  fares[start] = 0;

  const heap = new Heap((a, b) => a.priority - b.priority);
  heap.push({ node: start, priority: 0 });

  while (!heap.isEmpty()) {
    const { node: current } = heap.pop();
    if (visited.has(current)) continue;
    visited.add(current);

    if (current === end) break;

    const neighbors = cityGraph[current] || [];
    for (const edge of neighbors) {
      const { node: neighbor, distance, time, costFactor } = edge;
      const edgeFare = distance * FARE_PER_KM * costFactor;
      const edgeWeight =
        weightKey === "time"
          ? time
          : weightKey === "fare"
            ? edgeFare
            : distance;

      const currentWeight =
        weightKey === "time"
          ? times[current]
          : weightKey === "fare"
            ? fares[current]
            : distances[current];

      const newWeight = currentWeight + edgeWeight;

      const existingWeight =
        weightKey === "time"
          ? times[neighbor]
          : weightKey === "fare"
            ? fares[neighbor]
            : distances[neighbor];

      if (newWeight < existingWeight) {
        distances[neighbor] = distances[current] + distance;
        times[neighbor] = times[current] + time;
        fares[neighbor] = fares[current] + edgeFare;
        previous[neighbor] = current;
        heap.push({ node: neighbor, priority: newWeight });
      }
    }
  }

  if (distances[end] === Infinity) {
    return null;
  }

  const path = [];
  let cursor = end;
  while (cursor) {
    path.unshift(cursor);
    cursor = previous[cursor];
  }

  return {
    path,
    distance: Math.round(distances[end] * 100) / 100,
    time: Math.round(times[end] * 100) / 100,
    fare: Math.round((BASE_FARE + fares[end]) * 100) / 100,
  };
}

function findShortestRoute(start, end) {
  return dijkstra(start, end, "distance");
}

function findFastestRoute(start, end) {
  return dijkstra(start, end, "time");
}

function findCheapestRoute(start, end) {
  return dijkstra(start, end, "fare");
}

function optimizeRoute(pickup, destination, priority = "distance") {
  switch (priority) {
    case "time":
      return findFastestRoute(pickup, destination);
    case "fare":
      return findCheapestRoute(pickup, destination);
    case "distance":
    default:
      return findShortestRoute(pickup, destination);
  }
}

module.exports = {
  dijkstra,
  findShortestRoute,
  findFastestRoute,
  findCheapestRoute,
  optimizeRoute,
};

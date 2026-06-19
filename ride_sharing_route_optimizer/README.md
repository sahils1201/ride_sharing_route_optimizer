# Ride Sharing Route Optimizer

A MERN stack ride-sharing platform that uses **graph data structures** and **Dijkstra's algorithm** with a **min-heap priority queue** to find optimal routes across a city road network.

## Project Overview

| | |
|---|---|
| **Topic** | Graph + Dijkstra |
| **Industry** | Transportation |

### Problem Statement

Build a route optimization system for ride-sharing services that models city roads as a weighted graph and computes optimal pickup and drop-off routes while estimating travel cost and time.

### Technical Implementation

- Use **weighted graphs** for city roads (adjacency list with distance, time, and cost per edge)
- Apply **Dijkstra's algorithm** with a min-heap priority queue for shortest-path search
- **Optimize pickup and drop routes** under distance, time, or fare priorities
- **Calculate travel cost and time** from graph weights and configurable fare rules
- Support **shared ride matching** with detour analysis and fare savings

### Product Details

#### Core Features and Functionalities

- City road network modeled as a weighted graph (nodes = locations, edges = roads)
- Route optimization engine supporting shortest, fastest, and cheapest paths
- Shared ride matching with overlapping route detection
- Travel analytics dashboard (rides, fares, trends)
- Cost comparison report (solo vs shared vs optimized)
- Interactive graph and route visualization on a map
- Ride booking, history, and MongoDB persistence

#### Target Users and Usage Scenarios

| User | Scenario |
|------|----------|
| **Passengers** | Book a ride, compare solo vs shared fares, and view the optimal route on a map |
| **Drivers / dispatch** | Get recommended pickup-to-destination paths minimizing distance, time, or cost |
| **Operators / analysts** | Review ride analytics, fare trends, and route efficiency over time |

#### Expected Inputs and Outputs

**Inputs**

- Pickup and destination node IDs (e.g. `A`, `D`)
- Route priority: `distance`, `time`, or `fare`
- Ride type: `solo` or `shared`
- Optional shared-ride matching parameters (second passenger pickup/destination)

**Outputs**

- Optimized path (ordered list of nodes)
- Total distance (km), travel time (min), and estimated fare
- Human-readable location labels
- Cost comparison report across ride modes
- Analytics aggregates for dashboards

#### Scalability, Usability, and Performance Considerations

- **Scalability** — Adjacency-list graphs scale to large road networks; Dijkstra with a min-heap runs in O((V + E) log V); MongoDB indexes and in-memory route caching reduce repeated query load
- **Usability** — React UI with map visualization, clear route cards, and one-click cost comparison; REST API with simple JSON request/response shapes
- **Performance** — Priority-queue Dijkstra avoids brute-force path enumeration; TTL-based route caching for hot pickup/destination pairs; indexed ride queries for analytics

#### How DSA Improves Product Efficiency

Graphs model the city road network naturally: intersections are **vertices**, roads are **weighted edges** (distance, time, cost). Dijkstra's algorithm guarantees the optimal path for non-negative edge weights, so every route recommendation is provably shortest/fastest/cheapest under the chosen metric. The min-heap priority queue keeps per-query complexity at O((V + E) log V) instead of exploring all possible paths exponentially, which is essential as the network grows.

### Deliverables

| Deliverable | Location |
|-------------|----------|
| **Ride-sharing graph** | `server/data/cityGraph.js` — 15-node Mumbai-area network with weighted edges |
| **Route optimization engine** | `server/algorithms/dijkstra.js` — Dijkstra with distance, time, and fare objectives |
| **Travel analytics** | `server/controllers/analyticsController.js` + Analytics dashboard (Recharts) |
| **Cost comparison report** | `GET /api/cost-report` — solo vs shared vs optimized fare breakdown |

## Features

- **Route Optimization** — Shortest, fastest, and cheapest routes via Dijkstra (O((V+E) log V))
- **Shared Ride Matching** — Overlapping path detection, detour analysis, fare savings
- **Cost Comparison Report** — Solo vs shared vs optimized route comparison
- **Analytics Dashboard** — Recharts visualizations for rides, fares, and trends
- **Graph Visualization** — React Leaflet map with nodes, edges, and highlighted routes
- **Route Caching** — In-memory TTL cache for repeated queries
- **MongoDB Persistence** — Ride history and analytics with indexed schemas

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, React Router, Tailwind CSS, Axios, Recharts, React Leaflet |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| DSA | Adjacency List, Dijkstra, Min Heap (`heap-js`) |

## Project Structure

```
ride_sharing_route_optimizer/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Navbar, RideForm, RouteCard, charts, map
│       ├── pages/          # Home, Book, Results, Analytics, etc.
│       └── services/api.js
└── server/                 # Express API
    ├── algorithms/dijkstra.js
    ├── data/cityGraph.js
    ├── models/
    ├── controllers/
    └── routes/
```

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

### 1. Clone & install

```bash
cd ride_sharing_route_optimizer

# Server
cd server && npm install && cp .env.example .env

# Client
cd ../client && npm install
```

### 2. Configure environment

Edit `server/.env`:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/
CLIENT_URL=http://localhost:5173
BASE_FARE=50
FARE_PER_KM=15
```

### 3. Start MongoDB

```bash
# macOS with Homebrew
brew services start mongodb-community

# Or Docker
docker run -d -p 27017:27017 --name mongo mongo:7
```

### 4. Run the app

```bash
# Terminal 1 — API
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

Open **http://localhost:5173**

## API Documentation

### `GET /api/health`
Health check and MongoDB status.

### `GET /api/graph`
Returns city graph (nodes, edges, adjacency list, labels).

### `POST /api/routes/optimize`
Run Dijkstra route optimization.

**Request:**
```json
{
  "pickup": "A",
  "destination": "D",
  "priority": "distance",
  "rideType": "solo"
}
```

**Response:**
```json
{
  "path": ["A", "C", "D"],
  "distance": 5,
  "time": 11,
  "fare": 125,
  "pickupLabel": "Andheri",
  "destinationLabel": "Dadar"
}
```

`priority`: `distance` | `time` | `fare`

### `POST /api/routes/match-shared`
Shared ride matching with detour analysis.

### `GET /api/rides`
Ride history (latest 100).

### `POST /api/rides`
Create a booked ride.

### `GET /api/analytics`
Dashboard statistics.

### `GET /api/cost-report?pickup=A&destination=D`
Solo vs shared vs optimized cost comparison.

## Sample City Graph

15 Mumbai-area nodes (A–O) with weighted edges:

```javascript
A: [{ node: "B", distance: 4, time: 8, costFactor: 1.0 }, ...]
```

Each edge has **distance** (km), **time** (min), and **costFactor**.

## Dijkstra Implementation

Located in `server/algorithms/dijkstra.js`:

- `findShortestRoute(start, end)` — minimize distance
- `findFastestRoute(start, end)` — minimize time
- `findCheapestRoute(start, end)` — minimize fare
- Uses `heap-js` min-heap priority queue
- Time complexity: **O((V + E) log V)**

## Scalability

- Adjacency list graph representation
- Min-heap Dijkstra for large graphs (10k+ nodes)
- MongoDB indexes on `pickup`, `destination`, `createdAt`
- Route result caching with configurable TTL

## Future Scope

- A* search with heuristics
- Real-time traffic data integration
- GPS tracking
- Dynamic pricing
- Multi-stop carpooling

## License

MIT

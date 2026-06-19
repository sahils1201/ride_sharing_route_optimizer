import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
  headers: { "Content-Type": "application/json" },
});

export const getGraph = () => API.get("/graph");
export const optimizeRoute = (data) => API.post("/routes/optimize", data);
export const matchSharedRide = (data) => API.post("/routes/match-shared", data);
export const getRides = () => API.get("/rides");
export const createRide = (data) => API.post("/rides", data);
export const getLocations = () => API.get("/rides/locations");
export const getAnalytics = () => API.get("/analytics");
export const getCostReport = (pickup, destination) =>
  API.get("/cost-report", { params: { pickup, destination } });

export default API;

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BookRide from "./pages/BookRide";
import RouteResult from "./pages/RouteResult";
import SharedRide from "./pages/SharedRide";
import CostReport from "./pages/CostReport";
import Analytics from "./pages/Analytics";
import GraphPage from "./pages/GraphPage";

export default function App() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookRide />} />
          <Route path="/route-result" element={<RouteResult />} />
          <Route path="/shared" element={<SharedRide />} />
          <Route path="/cost-report" element={<CostReport />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/graph" element={<GraphPage />} />
        </Routes>
      </main>
    </div>
  );
}

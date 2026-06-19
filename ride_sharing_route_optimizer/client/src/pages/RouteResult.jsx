import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import RouteCard from "../components/RouteCard";
import GraphVisualization from "../components/GraphVisualization";
import { createRide, getGraph } from "../services/api";
import { useEffect } from "react";
import { CheckCircle, ArrowLeft } from "lucide-react";

export default function RouteResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [graph, setGraph] = useState(null);
  const [booked, setBooked] = useState(false);
  const [booking, setBooking] = useState(false);

  const route = state?.route;
  const form = state?.form;

  useEffect(() => {
    if (!route) navigate("/book");
    getGraph().then((res) => setGraph(res.data));
  }, [route, navigate]);

  const handleBook = async () => {
    setBooking(true);
    try {
      await createRide({
        pickup: form.pickup,
        destination: form.destination,
        distance: route.distance,
        time: route.time,
        fare: route.fare,
        rideType: form.rideType,
        priority: form.priority,
        route: route.path,
      });
      setBooked(true);
    } catch {
      alert("Booking failed. Is MongoDB running?");
    } finally {
      setBooking(false);
    }
  };

  if (!route) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8 animate-fade-in">
      <Link
        to="/book"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to booking
      </Link>

      {booked ? (
        <div className="card text-center py-12">
          <CheckCircle className="w-16 h-16 text-brand-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Ride Booked!</h2>
          <p className="text-gray-400 mb-6">
            Your {form.rideType} ride from {route.pickupLabel} to{" "}
            {route.destinationLabel} is confirmed.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/cost-report" className="btn-secondary">
              Cost Report
            </Link>
            <Link to="/book" className="btn-primary">
              Book Another
            </Link>
          </div>
        </div>
      ) : (
        <>
          <RouteCard
            route={route}
            form={form}
            onBook={booking ? undefined : handleBook}
          />
          {booking && (
            <p className="text-center text-gray-400 text-sm">Confirming ride...</p>
          )}
          <GraphVisualization
            graph={graph}
            selectedRoute={route.path}
            sharedRoute={route.sharedRide?.mergedRoute || []}
            height="450px"
          />
        </>
      )}
    </div>
  );
}

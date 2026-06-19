import { MapPin, Clock, IndianRupee, Route, Percent } from "lucide-react";

export default function RouteCard({ route, form, onBook }) {
  if (!route) return null;

  const priorityLabels = {
    distance: "Shortest",
    time: "Fastest",
    fare: "Cheapest",
  };

  return (
    <div className="card animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-xs font-medium text-brand-500 uppercase tracking-wider">
            {priorityLabels[form?.priority] || "Optimized"} Route
          </span>
          <h3 className="text-xl font-bold text-white mt-1">
            {route.pickupLabel} → {route.destinationLabel}
          </h3>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            form?.rideType === "shared"
              ? "bg-blue-500/20 text-blue-400"
              : "bg-gray-700 text-gray-300"
          }`}
        >
          {form?.rideType === "shared" ? "Shared" : "Solo"}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <Stat icon={Route} label="Distance" value={`${route.distance} km`} />
        <Stat icon={Clock} label="Time" value={`${route.time} min`} />
        <Stat icon={IndianRupee} label="Fare" value={`₹${route.fare}`} />
        {route.savingsPercent > 0 && (
          <Stat
            icon={Percent}
            label="Savings"
            value={`${route.savingsPercent}%`}
            highlight
          />
        )}
      </div>

      <div className="bg-dark-900 rounded-xl p-4 mb-4">
        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> Route Path
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {route.path.map((node, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="bg-brand-600/20 text-brand-500 px-3 py-1 rounded-lg text-sm font-mono font-medium">
                {node}
              </span>
              {i < route.path.length - 1 && (
                <span className="text-gray-600">→</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {route.sharedRide?.compatible && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-4 text-sm">
          <p className="text-blue-400 font-medium mb-1">Shared Ride Match Found</p>
          <p className="text-gray-400">
            Save {route.sharedRide.savingsPercent}% (₹{route.sharedRide.soloFare} → ₹
            {route.sharedRide.sharedFare})
          </p>
        </div>
      )}

      {onBook && (
        <button onClick={onBook} className="btn-primary w-full">
          Confirm & Book Ride
        </button>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value, highlight }) {
  return (
    <div className="text-center">
      <Icon
        className={`w-5 h-5 mx-auto mb-1 ${highlight ? "text-brand-500" : "text-gray-500"}`}
      />
      <p className="text-xs text-gray-500">{label}</p>
      <p
        className={`font-bold ${highlight ? "text-brand-500" : "text-white"}`}
      >
        {value}
      </p>
    </div>
  );
}

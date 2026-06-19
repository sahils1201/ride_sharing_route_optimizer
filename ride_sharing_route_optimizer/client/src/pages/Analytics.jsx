import { useEffect, useState } from "react";
import { getAnalytics } from "../services/api";
import {
  DailyRidesChart,
  PopularRoutesChart,
  RideTypePie,
} from "../components/AnalyticsChart";
import { BarChart3, Car, Users, IndianRupee, Route } from "lucide-react";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalytics()
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-gray-400">
        Loading analytics...
      </div>
    );
  }

  const stats = [
    {
      icon: Car,
      label: "Total Rides",
      value: data?.totalRides ?? 0,
      color: "text-brand-500",
    },
    {
      icon: Users,
      label: "Shared Rides",
      value: data?.sharedRides ?? 0,
      color: "text-blue-400",
    },
    {
      icon: IndianRupee,
      label: "Avg Fare",
      value: `₹${(data?.averageFare ?? 0).toFixed(0)}`,
      color: "text-yellow-400",
    },
    {
      icon: Route,
      label: "Avg Distance",
      value: `${(data?.averageDistance ?? 0).toFixed(1)} km`,
      color: "text-purple-400",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-brand-500" />
          Analytics Dashboard
        </h1>
        <p className="text-gray-400 mt-2">Ride trends, fares, and popular routes</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className="w-12 h-12 bg-dark-900 rounded-xl flex items-center justify-center">
              <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-white mb-4">Daily Ride Count</h3>
          <DailyRidesChart data={data?.dailyRideCount} />
        </div>
        <div className="card">
          <h3 className="font-semibold text-white mb-4">Ride Type Distribution</h3>
          <RideTypePie
            totalRides={data?.totalRides ?? 0}
            sharedRides={data?.sharedRides ?? 0}
          />
        </div>
        <div className="card lg:col-span-2">
          <h3 className="font-semibold text-white mb-4">Popular Routes</h3>
          <PopularRoutesChart data={data?.popularRoutes} />
        </div>
      </div>
    </div>
  );
}

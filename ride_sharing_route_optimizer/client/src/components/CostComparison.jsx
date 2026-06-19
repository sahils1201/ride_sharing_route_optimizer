import { IndianRupee, Clock, Route, Percent, TrendingDown } from "lucide-react";

export default function CostComparison({ report }) {
  if (!report?.comparison) return null;

  const solo = report.comparison.find((c) => c.type === "Solo Ride");
  const shared = report.comparison.find((c) => c.type === "Shared Ride");

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="card bg-gradient-to-br from-brand-600/20 to-dark-800 border-brand-600/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">Maximum Savings with Shared Ride</p>
            <p className="text-3xl font-bold text-brand-500">
              {report.bestSavings}%
            </p>
            {solo && shared && (
              <p className="text-gray-400 text-sm mt-1">
                ₹{solo.fare} → ₹{shared.fare} per ride
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Type</th>
              <th className="text-center py-3 px-4 text-gray-400 font-medium">
                <Route className="w-4 h-4 inline mr-1" />
                Distance
              </th>
              <th className="text-center py-3 px-4 text-gray-400 font-medium">
                <Clock className="w-4 h-4 inline mr-1" />
                Time
              </th>
              <th className="text-center py-3 px-4 text-gray-400 font-medium">
                <IndianRupee className="w-4 h-4 inline mr-1" />
                Fare
              </th>
              <th className="text-center py-3 px-4 text-gray-400 font-medium">
                <Percent className="w-4 h-4 inline mr-1" />
                Savings
              </th>
            </tr>
          </thead>
          <tbody>
            {report.comparison.map((row, i) => (
              <tr
                key={i}
                className={`border-b border-gray-800 hover:bg-gray-800/30 transition-colors ${
                  row.type === "Shared Ride" ? "bg-brand-600/5" : ""
                }`}
              >
                <td className="py-4 px-4 font-medium text-white">{row.type}</td>
                <td className="py-4 px-4 text-center text-gray-300">
                  {row.distance} km
                </td>
                <td className="py-4 px-4 text-center text-gray-300">
                  {row.time} min
                </td>
                <td className="py-4 px-4 text-center font-semibold text-white">
                  ₹{row.fare}
                </td>
                <td className="py-4 px-4 text-center">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      row.savingsPercent > 0
                        ? "bg-brand-600/20 text-brand-500"
                        : "bg-gray-700 text-gray-400"
                    }`}
                  >
                    {row.savingsPercent > 0 ? `${row.savingsPercent}%` : "—"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {report.comparison.map((row, i) => (
          <div key={i} className="card p-4">
            <p className="text-xs text-gray-500 mb-2">{row.type}</p>
            <div className="flex flex-wrap gap-1">
              {row.route?.map((node, j) => (
                <span
                  key={j}
                  className="text-xs bg-dark-900 text-brand-500 px-2 py-0.5 rounded font-mono"
                >
                  {node}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

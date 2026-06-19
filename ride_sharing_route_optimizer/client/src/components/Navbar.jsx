import { Link, useLocation } from "react-router-dom";
import { Car, BarChart3, Map, Users, FileText, Home } from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/book", label: "Book Ride", icon: Car },
  { to: "/shared", label: "Shared Ride", icon: Users },
  { to: "/cost-report", label: "Cost Report", icon: FileText },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/graph", label: "Graph Map", icon: Map },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-white">RideOpt</span>
              <span className="hidden sm:block text-xs text-gray-400">
                Route Optimizer
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === to
                    ? "bg-brand-600/20 text-brand-500"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:hidden flex gap-1 pb-3 overflow-x-auto">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                location.pathname === to
                  ? "bg-brand-600/20 text-brand-500"
                  : "text-gray-400"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

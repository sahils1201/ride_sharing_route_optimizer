import { Link } from "react-router-dom";
import { Car, Zap, Users, BarChart3, ArrowRight, Route } from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Dijkstra Optimization",
    desc: "Min-heap priority queue finds shortest, fastest, and cheapest routes in O((V+E) log V).",
  },
  {
    icon: Users,
    title: "Shared Ride Matching",
    desc: "Match passengers on overlapping paths with detour analysis and cost savings.",
  },
  {
    icon: Zap,
    title: "Real-time Analytics",
    desc: "Track rides, fares, popular routes, and daily trends with interactive charts.",
  },
  {
    icon: BarChart3,
    title: "Cost Comparison",
    desc: "Compare solo vs shared vs optimized routes with fare savings breakdown.",
  },
];

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/10 via-transparent to-blue-600/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-brand-600/20 text-brand-500 text-sm font-medium rounded-full mb-4">
              Graph + Dijkstra + MERN Stack
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-6">
              Smart Routes for{" "}
              <span className="text-brand-500">Shared Mobility</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Optimize your ride with graph-based route planning. Book solo or
              shared rides across Mumbai's road network with distance, time, and
              fare calculations powered by Dijkstra's algorithm.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book" className="btn-primary flex items-center gap-2">
                <Car className="w-5 h-5" />
                Book a Ride
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/graph" className="btn-secondary">
                View City Graph
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">
          Platform Features
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="card hover:border-brand-600/30 transition-colors group"
            >
              <div className="w-12 h-12 bg-brand-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-brand-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="card bg-gradient-to-r from-dark-800 to-brand-900/20 text-center py-12">
          <h2 className="text-2xl font-bold text-white mb-3">
            15 Nodes · 40+ Edges · Mumbai Network
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Scalable adjacency-list graph with route caching, MongoDB indexing,
            and min-heap Dijkstra ready for 10,000+ nodes.
          </p>
          <Link to="/analytics" className="btn-primary inline-flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            View Analytics
          </Link>
        </div>
      </section>
    </div>
  );
}

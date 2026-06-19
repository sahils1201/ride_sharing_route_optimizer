import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

export function DailyRidesChart({ data }) {
  if (!data?.length) {
    return <EmptyChart message="No daily ride data yet" />;
  }
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 11 }} />
        <YAxis stroke="#9ca3af" />
        <Tooltip
          contentStyle={{
            background: "#1a1a2e",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="count" fill="#22c55e" name="Total Rides" radius={[4, 4, 0, 0]} />
        <Bar dataKey="shared" fill="#3b82f6" name="Shared Rides" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PopularRoutesChart({ data }) {
  if (!data?.length) {
    return <EmptyChart message="No popular routes yet" />;
  }
  const chartData = data.map((r) => ({
    name: `${r.pickup}→${r.destination}`,
    count: r.count,
  }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chartData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis type="number" stroke="#9ca3af" />
        <YAxis dataKey="name" type="category" stroke="#9ca3af" width={80} tick={{ fontSize: 11 }} />
        <Tooltip
          contentStyle={{
            background: "#1a1a2e",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="count" fill="#22c55e" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RideTypePie({ totalRides, sharedRides }) {
  const solo = totalRides - sharedRides;
  const data = [
    { name: "Solo", value: solo || 1 },
    { name: "Shared", value: sharedRides || 0 },
  ];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          dataKey="value"
          label={({ name, percent }) =>
            `${name} ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "#1a1a2e",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function FareTrendChart({ data }) {
  if (!data?.length) return <EmptyChart message="No fare trend data" />;
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 11 }} />
        <YAxis stroke="#9ca3af" />
        <Tooltip
          contentStyle={{
            background: "#1a1a2e",
            border: "1px solid #374151",
            borderRadius: "8px",
          }}
        />
        <Line type="monotone" dataKey="count" stroke="#22c55e" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function EmptyChart({ message }) {
  return (
    <div className="h-[220px] flex items-center justify-center text-gray-500 text-sm">
      {message}
    </div>
  );
}

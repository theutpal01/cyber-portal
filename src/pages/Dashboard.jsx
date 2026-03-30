import { useEffect, useState, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";
import API from "../services/api";

// ✅ Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Dashboard() {

  const [stats, setStats] = useState({
    total: 0,
    resolved: 0,
    pending: 0,
    types: []
  });

  const [loading, setLoading] = useState(true);

  // ✅ Fetch data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/complaints/stats/all");

        setStats({
          total: res.data.total || 0,
          resolved: res.data.resolved || 0,
          pending: res.data.pending || 0,
          types: res.data.types || []
        });

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // ✅ Bar Chart Data
  const barData = useMemo(() => ({
    labels: stats.types.map(t => t._id),
    datasets: [
      {
        label: "Cases",
        data: stats.types.map(t => t.count),
        backgroundColor: [
          "rgba(59,130,246,0.8)",
          "rgba(34,211,238,0.8)",
          "rgba(248,113,113,0.8)"
        ],
        borderRadius: 8,
      },
    ],
  }), [stats.types]);

  // ✅ Pie Chart Data
  const pieData = useMemo(() => ({
    labels: ["Resolved", "Pending"],
    datasets: [
      {
        data: [stats.resolved, stats.pending],
        backgroundColor: ["#22c55e", "#f87171"]
      },
    ],
  }), [stats.resolved, stats.pending]);

  // ✅ Chart Options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#fff" }
      }
    },
    scales: {
      x: {
        ticks: { color: "#fff" },
        grid: { color: "rgba(255,255,255,0.1)" }
      },
      y: {
        ticks: { color: "#fff" },
        grid: { color: "rgba(255,255,255,0.1)" }
      }
    }
  };

  return (
    <div className="section">

      {/* 🔥 STATS CARDS */}
      <div className="grid grid-3" style={{ marginBottom: "20px" }}>

        <div className="glass">
          <h3>{stats.total}</h3>
          <p>Total Complaints</p>
        </div>

        <div className="glass">
          <h3>{stats.resolved}</h3>
          <p>Resolved</p>
        </div>

        <div className="glass">
          <h3>{stats.pending}</h3>
          <p>Pending</p>
        </div>

      </div>

      {/* 🔥 CHARTS */}
      <div className="grid grid-2">

        {/* BAR CHART */}
        <div className="glass chart-box">
          <h3 style={{ marginBottom: "10px" }}>Complaints Overview</h3>

          {loading ? (
            <p>Loading...</p>
          ) : stats.types.length > 0 ? (
            <div style={{ height: "250px" }}>
              <Bar
                key={JSON.stringify(barData)}
                data={barData}
                options={options}
              />
            </div>
          ) : (
            <p>No data available</p>
          )}
        </div>

        {/* PIE CHART */}
        <div className="glass chart-box">
          <h3 style={{ marginBottom: "10px" }}>Status Breakdown</h3>

          {loading ? (
            <p>Loading...</p>
          ) : stats.resolved + stats.pending > 0 ? (
            <div style={{ height: "250px" }}>
              <Doughnut
                key={JSON.stringify(pieData)}
                data={pieData}
              />
            </div>
          ) : (
            <p>No data available</p>
          )}
        </div>

      </div>

    </div>
  );
}
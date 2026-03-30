import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    color: pathname === path ? "#22d3ee" : "#fff",
    textDecoration: "none"
  });

  return (
    <div style={{
      position: "sticky",
      top: 0,
	  height: "8vh",
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      backdropFilter: "blur(10px)",
      background: "rgba(2,6,23,0.7)",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      zIndex: 10
    }}>
      <h2 style={{ color: "#22d3ee" }}>CyberSafe</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
        <Link style={linkStyle("/")} to="/">Home</Link>
        <Link style={linkStyle("/report")} to="/report">Report</Link>
        <Link style={linkStyle("/track")} to="/track">Track</Link>
        <Link style={linkStyle("/dashboard")} to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}
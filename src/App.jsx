import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ReportCrime from "./pages/ReportCrime";
import TrackComplaint from "./pages/TrackComplaint";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import "./styles/global.css";

function App() {
  return (
    <Router>
      <Navbar />

      {/* ✅ THIS FIXES GLOBAL SPACING */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
		  <Route path="/admin" element={<Admin />} />
          <Route path="/report" element={<ReportCrime />} />
          <Route path="/track" element={<TrackComplaint />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
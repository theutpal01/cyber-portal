import { useState } from "react";
import StatusTracker from "../components/StatusTracker";
import API from "../services/api";

export default function TrackComplaint() {
	const [status, setStatus] = useState(null);
	const [loading, setLoading] = useState(false);
	const [inputId, setInputId] = useState("");
	const [complaint, setComplaint] = useState(null);

	const track = async () => {
		try {
			setLoading(true);

			const res = await API.get(`/complaints/${inputId}`);

			setComplaint(res.data);
			setStatus(res.data.status);

			setLoading(false);

		} catch (err) {
			setLoading(false);
			alert("Complaint not found");
		}
	};

	return (
		<div className="section">
			<div className="glass">

				<h2>Track Complaint</h2>

				<div className="grid">
					<input
						placeholder="Enter Complaint ID"
						onChange={(e) => setInputId(e.target.value)}
					/>
					<button onClick={track}>
						{loading ? "Checking..." : "Track"}
					</button>
				</div>

				{status && (
					<div style={{ marginTop: "25px" }}>
						<StatusTracker status={status} />
					</div>
				)}

				{complaint && (
					<div style={{ marginTop: "20px" }}>
						{complaint.history.map((h, i) => (
							<div style={{marginBottom: "10px"}} key={i} className="glass">
								<p>{h.status}</p>
								<small>{new Date(h.date).toLocaleString()}</small>
							</div>
						))}
					</div>
				)}

			</div>
		</div>
	);
}
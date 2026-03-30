import { useNavigate } from "react-router-dom";


export default function Home() {
	const navigate = useNavigate();
	const alerts = [
		{ type: "UPI Fraud", message: "Fake payment request scam rising!" },
		{ type: "Phishing", message: "Fake bank emails detected!" },
		{ type: "Identity Theft", message: "PAN misuse cases reported!" }
	];

	return (
		<div>

			{/* HERO */}
			<div className="section">
				<div className="glass">
					<h1>Stay Safe in the Digital World 🚨</h1>
					<p>Report cyber crimes, track complaints, and stay updated.</p>
				</div>
			</div>

			{/* ALERTS */}
			<div className="section">
				<div className="grid grid-3">
					{alerts.map((a, i) => (
						<div key={i} className="glass">
							<h3>{a.type}</h3>
							<p>{a.message}</p>
						</div>
					))}
				</div>
			</div>

			<button onClick={() => navigate("/report")}>
				Report a Crime
			</button>
		</div>
	);
}
import { useState } from "react";
import Toast from "../components/Toast";
import API from "../services/api";


export default function ReportCrime() {
	const [step, setStep] = useState(1);
	const [showToast, setShowToast] = useState(false);
	const [res, setRes] = useState(null);

	const [form, setForm] = useState({
		name: "",
		type: "",
		description: "",
		file: null
	});

	const next = () => setStep(step + 1);
	const prev = () => setStep(step - 1);

	const submit = async () => {
		try {
			const formData = new FormData();

			formData.append("name", form.name);
			formData.append("type", form.type);
			formData.append("description", form.description);
			formData.append("file", form.file);

			const res = await API.post("/complaints", formData, {
				headers: {
					"Content-Type": "multipart/form-data"
				}
			});

			setRes(res.data);

			setShowToast(true);
			setStep(4);

		} catch (err) {
			console.error(err);
			alert("Error submitting complaint");
		}
	};

	return (
		<div className="section">
			<div className="glass">

				<h2>Report Cyber Crime</h2>

				{/* STEP INDICATOR */}
				<div className="flex" style={{ marginBottom: "20px" }}>
					{[1, 2, 3].map(s => (
						<div key={s}
							style={{
								padding: "6px 12px",
								borderRadius: "20px",
								background: step === s ? "#22d3ee" : "#1e293b"
							}}>
							Step {s}
						</div>
					))}
				</div>

				{/* STEP 1 */}
				{step === 1 && (
					<div className="grid">
						<input
							placeholder="Your Name"
							onChange={(e) => setForm({ ...form, name: e.target.value })}
						/>
						<button onClick={next}>Next</button>
					</div>
				)}

				{/* STEP 2 */}
				{step === 2 && (
					<div className="grid">
						<select onChange={(e) => setForm({ ...form, type: e.target.value })}>
							<option>Select Category</option>
							<option>UPI Fraud</option>
							<option>Phishing</option>
							<option>Identity Theft</option>
						</select>

						<textarea
							placeholder="Describe incident"
							onChange={(e) => setForm({ ...form, description: e.target.value })}
						/>

						<div className="flex">
							<button onClick={prev}>Back</button>
							<button onClick={next}>Next</button>
						</div>
					</div>
				)}

				{/* STEP 3 */}
				{step === 3 && (
					<div className="grid">
						<input type="file"
							onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
						/>

						<div className="flex">
							<button onClick={prev}>Back</button>
							<button onClick={submit}>Submit</button>
						</div>
					</div>
				)}

				{/* SUCCESS */}
				{step === 4 && (
					<div style={{ textAlign: "center" }}>
						<h3>✅ Complaint Submitted</h3>
						<p>Your Complaint ID: <b>{res?.complaintId}</b></p>
					</div>
				)}

			</div>

			<Toast message="Complaint submitted!" show={showToast} setShow={setShowToast} />
		</div>
	);
}
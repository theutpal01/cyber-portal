import { useEffect, useState, useCallback } from "react";
import API from "../services/api";
import Toast from "../components/Toast";

export default function Admin() {
	const [complaints, setComplaints] = useState([]);
	const [filter, setFilter] = useState("All");
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [toast, setToast] = useState("");
	const [showToast, setShowToast] = useState(false);

	const fetchComplaints = useCallback(async () => {
		const res = await API.get(`/complaints?page=${page}`);
		setComplaints(res.data.complaints);
		setTotalPages(res.data.totalPages);
	}, [page]);

	useEffect(() => {
		fetchComplaints();
	}, [fetchComplaints]);

	const updateStatus = async (id, status) => {
		try {
			await API.put(`/complaints/${id}`, { status });

			// 🔥 TOAST TRIGGER
			setToast(`Status updated to ${status}`);
			setShowToast(true);

			fetchComplaints();

		} catch (err) {
			console.error(err);
			setToast("Error updating status");
			setShowToast(true);
		}
	};

	const filtered =
		filter === "All"
			? complaints
			: complaints.filter(c => c.status === filter);

	return (
		<div className="section">

			<div className="glass">
				<h2>Admin Panel</h2>

				{/* FILTER */}
				<select onChange={(e) => setFilter(e.target.value)}>
					<option>All</option>
					<option>Filed</option>
					<option>Under Review</option>
					<option>Action Taken</option>
				</select>

				{/* TABLE */}
				<div className="grid" style={{ marginTop: "20px" }}>

					{filtered.length === 0 && (
						<div className="empty">No complaints found</div>
					)}

					{filtered.map((c) => (
						<div key={c._id} className="glass">

							<h3>{c.type}</h3>
							<p>{c.description}</p>

							<p><b>ID:</b> {c.complaintId}</p>
							<p tyle={{
								color:
									c.status === "Filed" ? "#facc15" :
										c.status === "Under Review" ? "#3b82f6" :
											"#22c55e"
							}}><b>Status:</b> {c.status}</p>

							{/* IMAGE */}
							{c.evidence && (
								<img
									src={`http://localhost:5000/uploads/${c.evidence}`}
									width="200"
									alt="Complaint evidence"
								/>
							)}

							{/* ACTIONS */}
							<div className="flex">
								<button onClick={() => updateStatus(c.complaintId, "Under Review")}>
									Review
								</button>

								<button onClick={() => updateStatus(c.complaintId, "Action Taken")}>
									Resolve
								</button>
							</div>

						</div>
					))}

				</div>

			</div>

			<div className="flex" style={{ marginTop: "20px", justifyContent: "center" }}>

				<button
					disabled={page === 1}
					onClick={() => setPage(page - 1)}
				>
					Prev
				</button>

				<span style={{ padding: "10px" }}>
					Page {page} of {totalPages}
				</span>

				<button
					disabled={page === totalPages}
					onClick={() => setPage(page + 1)}
				>
					Next
				</button>

			</div>
			<Toast
				message={toast}
				show={showToast}
				setShow={setShowToast}
			/>

		</div>
	);
}
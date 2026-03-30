export default function StatusTracker({ status }) {
  const steps = ["Filed", "Under Review", "Action Taken"];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {steps.map((step) => (
        <div
          key={step}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            background: step === status ? "#22c55e" : "#1e293b"
          }}
        >
          {step}
        </div>
      ))}
    </div>
  );
}
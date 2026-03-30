export default function AlertCard({ alert }) {
  return (
    <div className="glass">
      <h3 style={{ color: "#f87171" }}>{alert.type}</h3>
      <p>{alert.message}</p>
    </div>
  );
}
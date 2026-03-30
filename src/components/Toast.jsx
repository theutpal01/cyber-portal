import { useEffect } from "react";

export default function Toast({ message, show, setShow }) {

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => setShow(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [show, setShow]);

  if (!show) return null;

  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      right: "20px",
      background: "#22c55e",
      padding: "12px 18px",
      borderRadius: "10px",
      zIndex: 1000
    }}>
      {message}
    </div>
  );
}
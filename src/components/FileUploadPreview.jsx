import { useState } from "react";

export default function FileUploadPreview({ setForm, form }) {
  const [preview, setPreview] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, file });

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="glass" style={{ textAlign: "center" }}>
      <p>Upload Evidence</p>
      <input type="file" onChange={handleFile} />

      {preview && (
        <img src={preview} alt="Complaint evidence" width="200" style={{ marginTop: "10px" }} />
      )}
    </div>
  );
}
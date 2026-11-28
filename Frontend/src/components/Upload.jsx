import { useState } from "react";
import API from "../services/api";

function Upload({ role }) {
  const [caseId, setCaseId] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [ipfsHash, setIpfsHash] = useState("");

  const handleUpload = async () => {
    if (!caseId || !file) {
      setMessage("Please enter Case ID and select a file.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setIpfsHash("");

     const formData = new FormData();
formData.append("file", file);
formData.append("caseId", caseId);
formData.append("uploadedBy", localStorage.getItem("username"));

const res = await API.post("/evidence/upload", formData, {
  headers: {
    "Content-Type": "multipart/form-data"
  }
});

      setMessage("Evidence uploaded successfully.");
      setIpfsHash(res.data.ipfsHash || "Uploaded");

      setCaseId("");
      setFile(null);

    } catch (err) {
      console.error(err);
      setMessage("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        background: "white",
        padding: "35px",
        borderRadius: "20px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: "30px" }}>
        <h1
          style={{
            margin: 0,
            color: "#0f172a",
            fontSize: "34px"
          }}
        >
          Upload Evidence
        </h1>

        <p
          style={{
            color: "#64748b",
            marginTop: "8px"
          }}
        >
          Role: {role} | Securely store evidence on Blockchain + IPFS
        </p>
      </div>

      {/* CASE ID */}
      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
            color: "#334155"
          }}
        >
          Case ID
        </label>

        <input
          type="text"
          placeholder="Enter Case ID"
          value={caseId}
          onChange={(e) => setCaseId(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #cbd5e1",
            fontSize: "16px"
          }}
        />
      </div>

      {/* FILE INPUT */}
      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
            color: "#334155"
          }}
        >
          Select Evidence File
        </label>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{
            width: "100%",
            padding: "12px",
            border: "2px dashed #94a3b8",
            borderRadius: "10px",
            background: "#f8fafc"
          }}
        />

        {file && (
          <p
            style={{
              marginTop: "10px",
              color: "#2563eb",
              fontWeight: "500"
            }}
          >
            Selected: {file.name}
          </p>
        )}
      </div>

      {/* BUTTON */}
      <button
        onClick={handleUpload}
        disabled={loading}
        style={{
          width: "100%",
          padding: "16px",
          background: loading
            ? "#94a3b8"
            : "linear-gradient(135deg, #1e3a8a, #2563eb)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: loading ? "not-allowed" : "pointer"
        }}
      >
        {loading ? "Uploading..." : "Upload Securely"}
      </button>

      {/* MESSAGE */}
      {message && (
        <div
          style={{
            marginTop: "20px",
            padding: "14px",
            borderRadius: "10px",
            background:
              message === "Evidence uploaded successfully."
                ? "#dcfce7"
                : "#fee2e2",
            color:
              message === "Evidence uploaded successfully."
                ? "#166534"
                : "#991b1b",
            fontWeight: "bold"
          }}
        >
          {message}
        </div>
      )}

      {/* IPFS HASH */}
      {ipfsHash && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#eff6ff",
            borderRadius: "12px"
          }}
        >
          <h3
            style={{
              margin: "0 0 8px",
              color: "#1e3a8a"
            }}
          >
            IPFS Hash
          </h3>

          <p
            style={{
              wordBreak: "break-all",
              color: "#334155"
            }}
          >
            {ipfsHash}
          </p>
        </div>
      )}
    </div>
  );
}

export default Upload;
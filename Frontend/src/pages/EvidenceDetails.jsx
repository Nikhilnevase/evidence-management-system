import { useEffect, useState } from "react";
import API from "../services/api";

function EvidenceDetails({ evidenceId, goBack }) {
  const [evidence, setEvidence] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchEvidenceDetails();
  }, []);

  const fetchEvidenceDetails = async () => {
    try {
      // 🔥 Fetch single evidence
      const evidenceRes = await API.get(`/evidence/${evidenceId}`);
      setEvidence(evidenceRes.data);

      // 🔥 Fetch custody logs (safe fallback if backend not ready)
      try {
        const logRes = await API.get(`/custody/${evidenceId}`);
        setLogs(logRes.data);
      } catch {
        setLogs([]);
      }

    } catch (err) {
      console.error("Error loading evidence details:", err);
    }
  };

  if (!evidence) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          color: "#0f172a"
        }}
      >
        Loading Evidence Details...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "30px"
      }}
    >
      {/* 🔥 Back Button */}
      <button
        onClick={goBack}
        style={{
          background: "#0f172a",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "25px"
        }}
      >
        ← Back to Dashboard
      </button>

      {/* 🔥 Main Card */}
      <div
        style={{
          background: "white",
          borderRadius: "18px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
        }}
      >
        <h1
          style={{
            color: "#0f172a",
            marginBottom: "25px"
          }}
        >
          Evidence #{evidence.id}
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "30px"
          }}
        >
          {/* 🔥 Evidence Preview */}
          <div>
            <h2 style={{ color: "#1e293b", marginBottom: "15px" }}>
              Evidence Preview
            </h2>

            <iframe
              src={`https://ipfs.io/ipfs/${evidence.ipfsHash}`}
              width="100%"
              height="500px"
              title="Evidence Preview"
              style={{
                borderRadius: "14px",
                border: "1px solid #cbd5e1"
              }}
            />
          </div>

          {/* 🔥 Metadata */}
          <div>
            <h2 style={{ color: "#1e293b", marginBottom: "15px" }}>
              Evidence Information
            </h2>

            <div style={infoCard}>
              <p><strong>Case ID:</strong> {evidence.caseId}</p>
              <p><strong>File Name:</strong> {evidence.fileName}</p>
              <p><strong>Uploaded By:</strong> {evidence.uploadedBy}</p>
              <p><strong>Status:</strong> {evidence.status}</p>
              <p><strong>Uploaded At:</strong> {evidence.uploadedAt}</p>
              <p>
                <strong>Blockchain TX:</strong><br />
                {evidence.transactionHash || "Not Available"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 Chain of Custody */}
      <div
        style={{
          marginTop: "30px",
          background: "white",
          borderRadius: "18px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
        }}
      >
        <h2
          style={{
            color: "#0f172a",
            marginBottom: "20px"
          }}
        >
          Chain of Custody
        </h2>

        {logs.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            No custody logs available yet.
          </p>
        ) : (
          logs.map((log, index) => (
            <div
              key={index}
              style={{
                borderLeft: "4px solid #2563eb",
                padding: "15px",
                marginBottom: "15px",
                background: "#f8fafc",
                borderRadius: "10px"
              }}
            >
              <p><strong>Action:</strong> {log.action}</p>
              <p><strong>Performed By:</strong> {log.performedBy}</p>
              <p><strong>Target Role:</strong> {log.targetRole}</p>
              <p><strong>Remarks:</strong> {log.remarks}</p>
              <p><strong>Time:</strong> {log.timestamp}</p>
              <p><strong>TX Hash:</strong> {log.transactionHash || "N/A"}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const infoCard = {
  background: "#f8fafc",
  padding: "20px",
  borderRadius: "14px",
  lineHeight: "2",
  color: "#334155",
  border: "1px solid #e2e8f0"
};

export default EvidenceDetails;
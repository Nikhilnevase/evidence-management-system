import { useEffect, useState } from "react";
import API from "../services/api";

function EvidenceTable({ role, onViewEvidence }) {
  const [data, setData] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchEvidence();
  }, []);

  const fetchEvidence = async () => {
    try {
      const res = await API.get("/evidence/all");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/evidence/${id}/status?status=${status}`);
      fetchEvidence();
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return {
          background: "#dcfce7",
          color: "#166534"
        };

      case "REJECTED":
        return {
          background: "#fee2e2",
          color: "#991b1b"
        };

      default:
        return {
          background: "#fef3c7",
          color: "#92400e"
        };
    }
  };

 const filteredData =
  role === "JUDGE"
    ? data.filter(
        (e) =>
          e.id.toString().includes(searchTerm) ||

          e.caseId
            ?.toString()
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||

          e.fileName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      )
    : data;

  return (
    <div
      style={{
        background: "white",
        borderRadius: "18px",
        padding: "25px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
      }}
    >
      {/* 🔥 Header */}
      <h2
        style={{
          marginBottom: "20px",
          color: "#0f172a"
        }}
      >
        Evidence Records
      </h2>

      {role === "JUDGE" && (
  <input
    type="text"
    placeholder="Search by Evidence ID, Case ID, or File Name..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      width: "350px",
      padding: "12px",
      marginBottom: "20px",
      border: "1px solid #cbd5e1",
      borderRadius: "10px",
      fontSize: "15px"
    }}
  />
)}

      {/* 🔥 Table */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Case ID</th>
              <th style={thStyle}>File Name</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Evidence</th>
              <th style={thStyle}>Blockchain</th>

              {role === "JUDGE" && (
                <th style={thStyle}>Action</th>
              )}
            </tr>
          </thead>

          <tbody>
           {filteredData.map((e) => (
              <tr key={e.id}>
                <td style={tdStyle}>{e.id}</td>
                <td style={tdStyle}>{e.caseId}</td>
                <td style={tdStyle}>{e.fileName}</td>

                {/* 🔥 Status */}
                <td style={tdStyle}>
                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontWeight: "bold",
                      fontSize: "13px",
                      ...getStatusStyle(e.status)
                    }}
                  >
                    {e.status}
                  </span>
                </td>

                {/* 🔥 Preview + Details */}
                <td style={tdStyle}>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px"
                    }}
                  >
                    {/* Preview */}
                    <button
                      onClick={() => setSelectedFile(e.ipfsHash)}
                      style={{
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                    >
                      Preview
                    </button>

                    {/* Details */}
                    <button
                      onClick={() => onViewEvidence(e.id)}
                      style={{
                        background: "#0f172a",
                        color: "white",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                    >
                      Details
                    </button>
                  </div>
                </td>

                {/* 🔥 Blockchain */}
                <td style={tdStyle}>
                  {e.transactionHash ? "✔ Verified" : "✖ Missing"}
                </td>

                {/* 🔥 Judge Actions */}
                {role === "JUDGE" && (
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px"
                      }}
                    >
                      <button
                        onClick={() =>
                          updateStatus(e.id, "APPROVED")
                        }
                        style={{
                          background: "#16a34a",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer"
                        }}
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(e.id, "REJECTED")
                        }
                        style={{
                          background: "#dc2626",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer"
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔥 FILE MODAL */}
      {selectedFile && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <div
            style={{
              width: "85%",
              height: "85%",
              background: "white",
              borderRadius: "18px",
              padding: "20px"
            }}
          >
            <button
              onClick={() => setSelectedFile(null)}
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
                marginBottom: "15px"
              }}
            >
              Close
            </button>

            <iframe
              src={`https://ipfs.io/ipfs/${selectedFile}`}
              width="100%"
              height="90%"
              title="IPFS Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
}

const thStyle = {
  padding: "14px",
  textAlign: "left",
  borderBottom: "1px solid #e2e8f0",
  color: "#334155"
};

const tdStyle = {
  padding: "14px",
  borderBottom: "1px solid #e2e8f0"
};

export default EvidenceTable;
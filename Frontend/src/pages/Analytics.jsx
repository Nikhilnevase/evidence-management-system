import { useEffect, useState } from "react";
import API from "../services/api";

function Analytics() {
  const [data, setData] = useState([]);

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

  const total = data.length;

  const approved = data.filter(
    (e) => e.status === "APPROVED"
  ).length;

  const rejected = data.filter(
    (e) => e.status === "REJECTED"
  ).length;

  const pending = data.filter(
    (e) =>
      e.status !== "APPROVED" &&
      e.status !== "REJECTED"
  ).length;

  const verified = data.filter(
    (e) => e.transactionHash
  ).length;

  const verificationRate =
    total > 0 ? Math.round((verified / total) * 100) : 0;

  return (
    <div>
      {/* HEADER */}
      <div style={{ marginBottom: "30px" }}>
        <h1
          style={{
            color: "#0f172a",
            marginBottom: "8px"
          }}
        >
          Analytics Dashboard
        </h1>

        <p
          style={{
            color: "#64748b"
          }}
        >
          Blockchain Evidence Insights
        </p>
      </div>

      {/* CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "35px"
        }}
      >
        <Card
          title="Total Evidence"
          value={total}
          bg="linear-gradient(135deg, #1e3a8a, #2563eb)"
        />

        <Card
          title="Approved"
          value={approved}
          bg="linear-gradient(135deg, #166534, #22c55e)"
        />

        <Card
          title="Rejected"
          value={rejected}
          bg="linear-gradient(135deg, #991b1b, #ef4444)"
        />

        <Card
          title="Pending"
          value={pending}
          bg="linear-gradient(135deg, #92400e, #f59e0b)"
        />
      </div>

      {/* BLOCKCHAIN STATUS */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            color: "#0f172a"
          }}
        >
          Blockchain Verification Status
        </h2>

        <div
          style={{
            width: "100%",
            height: "24px",
            background: "#e2e8f0",
            borderRadius: "20px",
            overflow: "hidden",
            marginBottom: "15px"
          }}
        >
          <div
            style={{
              width: `${verificationRate}%`,
              height: "100%",
              background:
                "linear-gradient(135deg, #1e3a8a, #2563eb)"
            }}
          />
        </div>

        <p
          style={{
            fontSize: "18px",
            color: "#334155",
            fontWeight: "bold"
          }}
        >
          {verificationRate}% Verified on Blockchain
        </p>

        <p
          style={{
            marginTop: "10px",
            color: "#64748b"
          }}
        >
          {verified} out of {total} records secured.
        </p>
      </div>
    </div>
  );
}

function Card({ title, value, bg }) {
  return (
    <div
      style={{
        background: bg,
        color: "white",
        padding: "25px",
        borderRadius: "18px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.12)"
      }}
    >
      <h3
        style={{
          margin: 0,
          fontSize: "18px"
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          margin: "12px 0 0",
          fontSize: "42px"
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default Analytics;
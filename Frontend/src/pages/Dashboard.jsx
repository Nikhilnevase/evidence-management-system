import EvidenceTable from "../components/EvidenceTable";

function Dashboard({ role, onViewEvidence }) {
  return (
    <div>
      {/* 🔥 Welcome Header */}
      <div
        style={{
          marginBottom: "25px"
        }}
      >
        <h1
          style={{
            color: "#0f172a",
            fontSize: "34px",
            marginBottom: "8px"
          }}
        >
          Welcome, {role}
        </h1>

        <p
          style={{
            color: "#64748b",
            fontSize: "16px"
          }}
        >
          Securely manage, verify, and track digital evidence with blockchain-backed integrity.
        </p>
      </div>

      {/* 🔥 Main Evidence Table */}
      <EvidenceTable
        role={role}
        onViewEvidence={onViewEvidence}
      />
    </div>
  );
}

export default Dashboard;
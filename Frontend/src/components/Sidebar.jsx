function Sidebar({ setPage }) {
  const role = localStorage.getItem("role");

  return (
    <div
      style={{
        width: "270px",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0f172a, #1e3a8a)",
        color: "white",
        padding: "30px 20px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0 20px rgba(0,0,0,0.15)"
      }}
    >
      {/* LOGO / TITLE */}
      <div style={{ marginBottom: "40px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            lineHeight: "1.3",
            color: "white",
          }}
        >
          Evidence Blockchain 
        </h1>

        <p
          style={{
            color: "white",
            marginTop: "10px",
            fontSize: "14px"
          }}
        >
          Securing the Future of Evidence
        </p>
      </div>

      {/* ROLE CARD */}
      <div
        style={{
          background: "rgba(255,255,255,0.12)",
          padding: "16px",
          borderRadius: "14px",
          marginBottom: "35px"
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#cbd5e1"
          }}
        >
          Logged in as
        </p>

        <h3
          style={{
            margin: "8px 0 0",
            fontSize: "18px",
            color: "white",
          }}
        >
          {role}
        </h3>
      </div>

      {/* MENU */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }}
      >
        <SidebarButton
          label="🏠 Home"
          onClick={() => setPage("home")}
        />

        <SidebarButton
          label="📊 Dashboard"
          onClick={() => setPage("dashboard")}
        />

       {role === "JUDGE" ? (
  <SidebarButton
    label="🔍 Search Evidence"
    onClick={() => setPage("dashboard")}
  />
) : (
  <SidebarButton
    label="⬆ Upload Evidence"
    onClick={() => setPage("upload")}
  />
)}

        <SidebarButton
          label="📈 Analytics"
          onClick={() => setPage("analytics")}
        />
      </nav>

      {/* FOOTER */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: "30px",
          color: "#cbd5e1",
          fontSize: "13px"
        }}
      >
        Blockchain + IPFS  
        <br />
        Tamperproof | Immutable
      </div>
    </div>
  );
}

/* BUTTON */
function SidebarButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.08)",
        color: "white",
        border: "none",
        padding: "14px 18px",
        textAlign: "left",
        borderRadius: "12px",
        cursor: "pointer",
        fontSize: "16px",
        transition: "0.3s"
      }}
      onMouseOver={(e) =>
        (e.target.style.background =
          "rgba(255,255,255,0.18)")
      }
      onMouseOut={(e) =>
        (e.target.style.background =
          "rgba(255,255,255,0.08)")
      }
    >
      {label}
    </button>
  );
}

export default Sidebar;
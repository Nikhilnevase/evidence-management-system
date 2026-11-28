function Home({ onLoginClick }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "Arial, sans-serif"
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 60px",
          background: "#0f172a",
          color: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
        }}
      >
        <h2
          style={{
            margin: 0,
            color:"white",
            fontSize: "28px",
            fontWeight: "bold"
          }}
        >
          Blockchain Based Evidence Management System
        </h2>

        <button
          onClick={onLoginClick}
          style={{
            padding: "12px 28px",
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          🔐 Login
        </button>
      </nav>

      {/* HERO SECTION */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 60px",
          flexWrap: "wrap"
        }}
      >
        {/* LEFT CONTENT */}
        <div
          style={{
            maxWidth: "600px"
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              lineHeight: "1.2",
              marginBottom: "20px"
            }}
          >
            Blockchain Securing the Future of Evidence
          </h1>

          <p
            style={{
              fontSize: "22px",
              color: "#475569",
              lineHeight: "1.8",
              marginBottom: "30px"
            }}
          >
            Make evidence tamperproof, immutable, and secure using
            blockchain-powered digital chain of custody for Police,
            Judges, Hospitals, and Labs.
          </p>

          <button
            onClick={onLoginClick}
            style={{
              padding: "16px 36px",
              background: "linear-gradient(135deg, #0f172a, #2563eb)",
              color: "white",
              border: "none",
              borderRadius: "14px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              marginRight: "15px"
            }}
          >
            Get Started
          </button>

          <button
            style={{
              padding: "16px 36px",
              background: "white",
              color: "#0f172a",
              border: "2px solid #cbd5e1",
              borderRadius: "14px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Learn More
          </button>
        </div>

        {/* RIGHT VISUAL */}
        <div
          style={{
            fontSize: "220px",
            marginTop: "20px"
          }}
        >
          ⛓️
        </div>
      </div>

      {/* FEATURES */}
      <div
        style={{
          padding: "40px 60px 80px"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "50px"
          }}
        >
          Why Choose Our Platform?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px"
          }}
        >
          {[
            ["🔒", "Tamperproof Storage", "Immutable blockchain-based evidence security"],
            ["⚖️", "Judicial Validation", "Judge approval and rejection workflow"],
            ["🏥", "Medical & Lab Access", "Hospitals and labs upload verified reports"],
            ["🌍", "IPFS Integration", "Decentralized evidence file storage"]
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "20px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                textAlign: "center"
              }}
            >
              <div style={{ fontSize: "50px", marginBottom: "15px" }}>
                {item[0]}
              </div>

              <h3 style={{ fontSize: "24px", marginBottom: "10px" }}>
                {item[1]}
              </h3>

              <p style={{ color: "#64748b", lineHeight: "1.6" }}>
                {item[2]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
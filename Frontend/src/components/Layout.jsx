import { useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "../pages/Dashboard";
import Analytics from "../pages/Analytics";
import Upload from "./Upload";
import Home from "../pages/Home";

function Layout({ role, setIsLoggedIn, onViewEvidence }) {
  // 🔥 Current page state
  const [page, setPage] = useState("dashboard");

  // 🔥 Use prop role first, fallback to localStorage
  const currentRole = role || localStorage.getItem("role");

  // 🔥 Logout
  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  // 🔥 Page Router
  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return (
          <Dashboard
            role={currentRole}
            onViewEvidence={onViewEvidence}
          />
        );

      case "upload":
        return <Upload role={currentRole} />;

      case "analytics":
        return <Analytics role={currentRole} />;

      case "home":
        return (
          <Home
            onLoginClick={() => setPage("dashboard")}
          />
        );

      default:
        return (
          <Dashboard
            role={currentRole}
            onViewEvidence={onViewEvidence}
          />
        );
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f1f5f9"
      }}
    >
      {/* 🔥 SIDEBAR */}
      <Sidebar setPage={setPage} />

      {/* 🔥 MAIN SECTION */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* 🔥 TOP NAVBAR */}
        <header
          style={{
            background: "white",
            padding: "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
            borderBottom: "1px solid #e2e8f0"
          }}
        >
          {/* LEFT */}
          <div>
            <h2
              style={{
                margin: 0,
                color: "#0f172a",
                fontSize: "28px",
                fontWeight: "700"
              }}
            >
              Blockchain Based Evidence Management System
            </h2>

            <p
              style={{
                margin: "6px 0 0",
                color: "#64748b",
                fontSize: "15px"
              }}
            >
              Logged in as:{" "}
              <span
                style={{
                  fontWeight: "bold",
                  color: "#2563eb"
                }}
              >
                {currentRole}
              </span>
            </p>
          </div>

          {/* RIGHT */}
          <button
            onClick={handleLogout}
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "12px 22px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px"
            }}
          >
            Logout
          </button>
        </header>

        {/* 🔥 PAGE CONTENT */}
        <main
          style={{
            padding: "30px",
            flex: 1
          }}
        >
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default Layout;
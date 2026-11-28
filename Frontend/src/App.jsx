import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import EvidenceDetails from "./pages/EvidenceDetails";

function App() {
  // 🔥 Navigation State
  const [page, setPage] = useState("home");

  // 🔥 Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 🔥 Selected Evidence for Details Page
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(null);

  // 🔥 Auto Login if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
      setPage("dashboard");
    }
  }, []);

  // 🔥 User Role
  const role = localStorage.getItem("role");

  // =====================================================
  // NOT LOGGED IN → HOME OR LOGIN
  // =====================================================
  if (!isLoggedIn) {
    if (page === "home") {
      return (
        <Home
          onLoginClick={() => setPage("login")}
        />
      );
    }

    return (
      <Login
        setIsLoggedIn={setIsLoggedIn}
      />
    );
  }

  // =====================================================
  // LOGGED IN → EVIDENCE DETAILS PAGE
  // =====================================================
  if (page === "details") {
    return (
      <EvidenceDetails
        evidenceId={selectedEvidenceId}
        goBack={() => setPage("dashboard")}
      />
    );
  }

  // =====================================================
  // LOGGED IN → MAIN DASHBOARD / LAYOUT
  // =====================================================
  return (
    <Layout
      role={role}
      setIsLoggedIn={(value) => {
        setIsLoggedIn(value);

        // On logout → back to home
        if (!value) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          setPage("home");
        }
      }}
      onViewEvidence={(id) => {
        setSelectedEvidenceId(id);
        setPage("details");
      }}
    />
  );
}

export default App;
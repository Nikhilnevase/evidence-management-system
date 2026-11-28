import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import EvidenceDetails from "./pages/EvidenceDetails";

function App() {
  
  const [page, setPage] = useState("home");

  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(null);

  
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
      setPage("dashboard");
    }
  }, []);


  const role = localStorage.getItem("role");

 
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

 
  if (page === "details") {
    return (
      <EvidenceDetails
        evidenceId={selectedEvidenceId}
        goBack={() => setPage("dashboard")}
      />
    );
  }

  
  return (
    <Layout
      role={role}
      setIsLoggedIn={(value) => {
        setIsLoggedIn(value);

      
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
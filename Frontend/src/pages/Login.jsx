import { useState } from "react";
import API from "../services/api";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await API.post("/auth/login", {
        username,
        password
      });

      localStorage.setItem("token", res.data.token);
localStorage.setItem("role", res.data.role);
localStorage.setItem("username", username);

setIsLoggedIn(true);

    } catch (err) {
      console.error("Login failed", err);
      setError("Invalid credentials or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "#f8fafc"
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          flex: 1,
          background:
            "linear-gradient(135deg, #0f172a, #1e3a8a)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px"
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            marginBottom: "20px",
            lineHeight: "1.2"
          }}
        >
          Secure Access to Blockchain Evidence
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#cbd5e1",
            lineHeight: "1.8",
            maxWidth: "600px"
          }}
        >
          Access tamperproof legal evidence with
          blockchain-backed authentication for Police,
          Judges, Hospitals, and Labs.
        </p>

        <div
          style={{
            marginTop: "30px",
            fontSize: "90px"
          }}
        >
          🔐
        </div>
      </div>

      {/* RIGHT LOGIN CARD */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            background: "white",
            padding: "45px",
            borderRadius: "24px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.08)"
          }}
        >
          <h2
            style={{
              marginBottom: "10px",
              color: "#0f172a",
              fontSize: "36px"
            }}
          >
            Login
          </h2>

          <p
            style={{
              color: "#64748b",
              marginBottom: "30px"
            }}
          >
            Enter your credentials to continue
          </p>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#334155"
              }}
            >
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid #cbd5e1",
                fontSize: "16px"
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#334155"
              }}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid #cbd5e1",
                fontSize: "16px"
              }}
            />
          </div>

          {error && (
            <div
              style={{
                background: "#fee2e2",
                color: "#991b1b",
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "20px"
              }}
            >
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              background: loading
                ? "#94a3b8"
                : "linear-gradient(135deg, #0f172a, #2563eb)",
              color: "white",
              border: "none",
              borderRadius: "14px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: loading
                ? "not-allowed"
                : "pointer"
            }}
          >
            {loading ? "Logging in..." : "Login Securely"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
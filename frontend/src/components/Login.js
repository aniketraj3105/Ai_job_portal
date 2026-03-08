import React, { useState } from "react";
import axios from "axios";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.msg === "success") {
        const userData = {
          email,
          name: email.split("@")[0],
        };
        onLoginSuccess(userData);
      } else {
        setError("❌ Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("❌ Login failed. Please check your credentials and try again.");
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      login();
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
    }}>
      <div style={{
        maxWidth: "420px",
        width: "100%",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      }}>
        {/* Header Icon */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <svg width="60" height="60" viewBox="0 0 60 60" style={{ margin: "0 auto" }}>
            <circle cx="30" cy="30" r="28" fill="#f5576c" opacity="0.2" />
            <circle cx="30" cy="24" r="8" fill="#f5576c" />
            <path d="M18 50 Q30 40 42 50" stroke="#f5576c" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
          <h1 style={{ color: "#333", marginTop: "15px", marginBottom: "5px" }}>Welcome Back</h1>
          <p style={{ color: "#666", margin: "0" }}>Sign in to your account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            color: "#c0392b",
            padding: "12px",
            marginBottom: "15px",
            backgroundColor: "#fadbd8",
            borderRadius: "6px",
            borderLeft: "4px solid #c0392b",
            fontSize: "14px"
          }}>
            {error}
          </div>
        )}

        {/* Form Fields */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#333", fontWeight: "500", fontSize: "14px" }}>📧 Email Address</label>
          <input
            placeholder="your@email.com"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              fontSize: "14px",
              boxSizing: "border-box",
              transition: "border-color 0.3s",
            }}
            onFocus={(e) => e.target.style.borderColor = "#f5576c"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#333", fontWeight: "500", fontSize: "14px" }}>🔒 Password</label>
          <input
            placeholder="••••••••"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              border: "2px solid #e0e0e0",
              borderRadius: "6px",
              fontSize: "14px",
              boxSizing: "border-box",
              transition: "border-color 0.3s",
            }}
            onFocus={(e) => e.target.style.borderColor = "#f5576c"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        {/* Login Button */}
        <button
          onClick={login}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#bdc3c7" : "#f5576c",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background-color 0.3s",
            marginBottom: "15px"
          }}
          onMouseEnter={(e) => {
            if (!loading) e.target.style.backgroundColor = "#d63d55";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.target.style.backgroundColor = "#f5576c";
          }}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", margin: "20px 0", gap: "10px" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#e0e0e0" }}></div>
          <span style={{ color: "#999", fontSize: "12px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#e0e0e0" }}></div>
        </div>

        {/* Register Link */}
        <p style={{ textAlign: "center", color: "#666", margin: "0", fontSize: "14px" }}>
          Don't have an account? <a href="#" style={{ color: "#f5576c", fontWeight: "bold", textDecoration: "none" }}>Register now</a>
        </p>

        {/* Demo Credentials */}
        <div style={{
          marginTop: "20px",
          padding: "12px",
          backgroundColor: "#f9f9f9",
          borderRadius: "6px",
          fontSize: "12px",
          color: "#666",
          textAlign: "center"
        }}>
          <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>Demo Credentials:</p>
          <p style={{ margin: "0" }}>Email: test@email.com | Password: password123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
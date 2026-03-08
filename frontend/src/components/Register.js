import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async () => {
    if (!name || !email || !password || !skills) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await axios.post("http://localhost:5000/register", {
        name,
        email,
        password,
        skills
      });
      setSuccess("✅ Registered successfully! You can now login.");
      setName("");
      setEmail("");
      setPassword("");
      setSkills("");
    } catch (error) {
      console.error("Registration error:", error);
      setError("❌ Registration failed. Please try again or use a different email.");
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submit();
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
    }}>
      <div style={{
        maxWidth: "450px",
        width: "100%",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      }}>
        {/* Header Icon */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <svg width="60" height="60" viewBox="0 0 60 60" style={{ margin: "0 auto" }}>
            <circle cx="30" cy="30" r="28" fill="#667eea" opacity="0.2" />
            <path d="M30 15 L38 25 L38 42 L22 42 L22 25 Z" fill="#667eea" />
            <circle cx="30" cy="24" r="5" fill="white" />
          </svg>
          <h1 style={{ color: "#333", marginTop: "15px", marginBottom: "5px" }}>Create Account</h1>
          <p style={{ color: "#666", margin: "0" }}>Join the AI Job Portal</p>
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

        {/* Success Message */}
        {success && (
          <div style={{
            color: "#27ae60",
            padding: "12px",
            marginBottom: "15px",
            backgroundColor: "#d5f4e6",
            borderRadius: "6px",
            borderLeft: "4px solid #27ae60",
            fontSize: "14px"
          }}>
            {success}
          </div>
        )}

        {/* Form Fields */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#333", fontWeight: "500", fontSize: "14px" }}>👤 Full Name</label>
          <input
            placeholder="John Doe"
            value={name}
            onChange={e => setName(e.target.value)}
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
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#333", fontWeight: "500", fontSize: "14px" }}>📧 Email</label>
          <input
            placeholder="you@example.com"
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
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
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
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#333", fontWeight: "500", fontSize: "14px" }}>🎓 Skills (comma separated)</label>
          <input
            placeholder="Python, React, JavaScript"
            value={skills}
            onChange={e => setSkills(e.target.value)}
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
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={submit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#bdc3c7" : "#667eea",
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
            if (!loading) e.target.style.backgroundColor = "#5568d3";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.target.style.backgroundColor = "#667eea";
          }}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        {/* Login Link */}
        <p style={{ textAlign: "center", color: "#666", margin: "0", fontSize: "14px" }}>
          Already have an account? <a href="#" style={{ color: "#667eea", fontWeight: "bold", textDecoration: "none" }}>Login here</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
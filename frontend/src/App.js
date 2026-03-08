import React, { useState } from "react";
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [currentView, setCurrentView] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentView("home");
  };

  const renderView = () => {
    switch(currentView) {
      case "home":
        return <Home />;
      case "register":
        return <Register />;
      case "login":
        return <Login onLoginSuccess={handleLoginSuccess} />;
      case "dashboard":
        return isLoggedIn ? (
          <Dashboard user={user} />
        ) : (
          <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
            <h2>Please login to view dashboard</h2>
            <button onClick={() => setCurrentView("login")}>Go to Login</button>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <nav style={{
        padding: "0",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        marginBottom: "0",
        display: "flex",
        gap: "0",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        height: "70px"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingLeft: "20px", color: "white", fontSize: "20px", fontWeight: "bold" }}>
          <img src="/logo.png" alt="AI Job Portal" style={{ height: "50px", width: "50px", borderRadius: "50%", objectFit: "cover", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
          AI Job Portal
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: "flex", gap: "5px", alignItems: "center", paddingRight: "20px" }}>
          <button
            onClick={() => setCurrentView("home")}
            style={{
              padding: "10px 16px",
              backgroundColor: currentView === "home" ? "rgba(255,255,255,0.3)" : "transparent",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = currentView === "home" ? "rgba(255,255,255,0.3)" : "transparent";
            }}
          >
            🏠 Home
          </button>

          {!isLoggedIn && (
            <>
              <button
                onClick={() => setCurrentView("register")}
                style={{
                  padding: "10px 16px",
                  backgroundColor: currentView === "register" ? "rgba(255,255,255,0.3)" : "transparent",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "500",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = currentView === "register" ? "rgba(255,255,255,0.3)" : "transparent";
                }}
              >
                📝 Register
              </button>
              
              <button
                onClick={() => setCurrentView("login")}
                style={{
                  padding: "10px 16px",
                  backgroundColor: currentView === "login" ? "rgba(255,255,255,0.3)" : "transparent",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "500",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = currentView === "login" ? "rgba(255,255,255,0.3)" : "transparent";
                }}
              >
                🔐 Login
              </button>
            </>
          )}

          {isLoggedIn && (
            <button
              onClick={() => setCurrentView("dashboard")}
              style={{
                padding: "10px 16px",
                backgroundColor: currentView === "dashboard" ? "rgba(255,255,255,0.3)" : "transparent",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "500",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = currentView === "dashboard" ? "rgba(255,255,255,0.3)" : "transparent";
              }}
            >
              💼 Dashboard
            </button>
          )}
        </div>

        {/* User Info & Logout */}
        {isLoggedIn && (
          <div style={{ display: "flex", gap: "15px", alignItems: "center", paddingRight: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <circle cx="12" cy="8" r="4" />
                <path d="M 4 20 Q 4 14 12 14 Q 20 14 20 20" />
              </svg>
              <span style={{ color: "white", fontWeight: "500", fontSize: "14px" }}>{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#e74c3c",
                padding: "8px 14px",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "bold",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#c0392b";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#e74c3c";
              }}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </nav>

      {renderView()}
    </div>
  );
}

export default App;
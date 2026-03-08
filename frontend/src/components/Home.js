import React from "react";

function Home(){
  return (
    <div>
      {/* Hero Banner */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
        marginBottom: "40px",
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <img src="/logo.png" alt="AI Job Portal" style={{ height: "160px", width: "160px", borderRadius: "50%", objectFit: "cover", marginBottom: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }} />
          <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>AI Job Portal</h1>
          <p style={{ fontSize: "18px", marginBottom: "5px" }}>Find Your Perfect Job Match with AI</p>
          <p style={{ fontSize: "14px", opacity: "0.9" }}>Intelligent skill matching for your career growth</p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
        
        {/* How it Works Section */}
        <div style={{ marginBottom: "50px" }}>
          <h2 style={{ color: "#333", marginBottom: "30px", textAlign: "center", fontSize: "28px" }}>How it Works</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
            {/* Step 1 */}
            <div style={{
              padding: "30px",
              backgroundColor: "#f0f4ff",
              borderRadius: "10px",
              textAlign: "center",
              border: "2px solid #667eea",
            }}>
              <svg width="60" height="60" viewBox="0 0 60 60" style={{ marginBottom: "15px" }}>
                <circle cx="30" cy="30" r="25" fill="#667eea" />
                <path d="M 22 30 Q 30 22 38 30 Q 30 38 22 30" fill="white" />
                <path d="M 25 35 L 35 35" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>Step 1: Register</h3>
              <p style={{ color: "#666", lineHeight: "1.5" }}>Create your account and list your skills. Tell us about your expertise.</p>
            </div>

            {/* Step 2 */}
            <div style={{
              padding: "30px",
              backgroundColor: "#fff0f5",
              borderRadius: "10px",
              textAlign: "center",
              border: "2px solid #e74c3c",
            }}>
              <svg width="60" height="60" viewBox="0 0 60 60" style={{ marginBottom: "15px" }}>
                <circle cx="30" cy="30" r="25" fill="#e74c3c" />
                <path d="M 22 25 L 22 40 L 38 40 L 38 25 Q 30 20 22 25" fill="white" />
                <line x1="22" y1="32" x2="38" y2="32" stroke="white" strokeWidth="1.5" />
              </svg>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>Step 2: Login</h3>
              <p style={{ color: "#666", lineHeight: "1.5" }}>Sign in to access personalized job recommendations.</p>
            </div>

            {/* Step 3 */}
            <div style={{
              padding: "30px",
              backgroundColor: "#f0fff0",
              borderRadius: "10px",
              textAlign: "center",
              border: "2px solid #27ae60",
            }}>
              <svg width="60" height="60" viewBox="0 0 60 60" style={{ marginBottom: "15px" }}>
                <circle cx="30" cy="30" r="25" fill="#27ae60" />
                <path d="M 20 35 L 28 43 L 40 20" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>Step 3: Apply</h3>
              <p style={{ color: "#666", lineHeight: "1.5" }}>Browse jobs and apply to positions matching your skills.</p>
            </div>
          </div>
        </div>

        {/* Featured Skills */}
        <div style={{
          padding: "30px",
          backgroundColor: "#f9f9f9",
          borderRadius: "10px",
          marginBottom: "30px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}>
          <h3 style={{ color: "#333", marginBottom: "20px", textAlign: "center" }}>Popular Skills We Match</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "15px" }}>
            {["Python", "JavaScript", "React", "Node.js", "Docker", "AWS", "MongoDB", "Machine Learning"].map((skill, idx) => (
              <div key={idx} style={{
                padding: "12px",
                backgroundColor: "white",
                borderRadius: "6px",
                textAlign: "center",
                border: "1px solid #ddd",
                cursor: "pointer",
                transition: "all 0.3s",
              }} onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#667eea";
                e.currentTarget.style.color = "white";
              }} onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "white";
                e.currentTarget.style.color = "black";
              }}>
                <span style={{ fontWeight: "bold" }}>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          color: "white",
          padding: "40px",
          borderRadius: "10px",
          textAlign: "center",
          marginBottom: "30px",
        }}>
          <h2 style={{ marginBottom: "15px", fontSize: "28px" }}>Ready to Find Your Next Opportunity?</h2>
          <p style={{ fontSize: "16px", marginBottom: "20px" }}>Join hundreds of professionals using AI-powered job matching</p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              padding: "12px 30px",
              backgroundColor: "white",
              color: "#f5576c",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}>
              Get Started Now
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          {[
            { number: "500+", label: "Active Jobs" },
            { number: "10K+", label: "Users" },
            { number: "95%", label: "Match Success Rate" }
          ].map((stat, idx) => (
            <div key={idx} style={{
              padding: "20px",
              backgroundColor: "#f0f4ff",
              borderRadius: "8px",
              textAlign: "center",
              border: "2px solid #667eea",
            }}>
              <div style={{ fontSize: "32px", fontWeight: "bold", color: "#667eea", marginBottom: "10px" }}>
                {stat.number}
              </div>
              <div style={{ color: "#666", fontWeight: "500" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
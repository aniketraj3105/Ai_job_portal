import React, { useState, useEffect } from "react";
import axios from "axios";

function Dashboard({ user }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // Job type icons mapping
  const jobIcons = {
    "Python Developer": "🐍",
    "React Developer": "⚛️",
    "Full Stack Developer": "🔧",
    "Data Scientist": "📊",
    "DevOps Engineer": "🚀"
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/jobs")
      .then(res => setJobs(res.data))
      .catch(err => {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs. Please check that the backend is running.");
      })
      .finally(() => setLoading(false));
  }, []);

  const applyForJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
      alert("Applied successfully! Check your email for confirmation.");
    } else {
      alert("You have already applied for this job.");
    }
  };

  if (loading) return <div style={{ padding: "20px", textAlign: "center" }}><h2>⏳ Loading jobs...</h2></div>;
  if (error) return <div style={{ padding: "20px", color: "red" }}><h2>❌ Error</h2><p>{error}</p></div>;

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      {/* User Header */}
      <div style={{
        marginBottom: "30px",
        padding: "20px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "10px",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {/* User Avatar SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" style={{ backgroundColor: "rgba(255,255,255,0.2)", borderRadius: "50%" }}>
            <circle cx="40" cy="40" r="35" fill="rgba(255,255,255,0.3)" />
            <circle cx="40" cy="28" r="15" fill="white" />
            <path d="M 20 60 Q 20 48 40 48 Q 60 48 60 60" fill="white" />
          </svg>
          <div>
            <h2 style={{ margin: "0 0 5px 0" }}>Welcome, {user?.name}! 👋</h2>
            <p style={{ margin: "0", opacity: "0.9" }}>{user?.email}</p>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "24px", marginBottom: "5px" }}>📍 Job Seeker</div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "15px", marginBottom: "30px" }}>
        <div style={{
          padding: "15px",
          backgroundColor: "#f0f4ff",
          borderRadius: "8px",
          border: "2px solid #667eea",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "24px", marginBottom: "5px" }}>📚</div>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#667eea" }}>{jobs.length}</div>
          <div style={{ color: "#666", fontSize: "12px" }}>Available Jobs</div>
        </div>
        <div style={{
          padding: "15px",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          border: "2px solid #27ae60",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "24px", marginBottom: "5px" }}>✅</div>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#27ae60" }}>{appliedJobs.length}</div>
          <div style={{ color: "#666", fontSize: "12px" }}>Applications</div>
        </div>
        <div style={{
          padding: "15px",
          backgroundColor: "#fff0f5",
          borderRadius: "8px",
          border: "2px solid #e74c3c",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "24px", marginBottom: "5px" }}>🎯</div>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#e74c3c" }}>{jobs.length - appliedJobs.length}</div>
          <div style={{ color: "#666", fontSize: "12px" }}>Remaining</div>
        </div>
      </div>

      {/* Jobs List */}
      <div>
        <h2 style={{ color: "#333", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
          <span>💼</span> Available Jobs ({jobs.length})
        </h2>
        
        {jobs.length === 0 ? (
          <p style={{ textAlign: "center", color: "#999", padding: "40px 20px" }}>No jobs available at the moment.</p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {jobs.map(job => (
              <div
                key={job[0]}
                style={{
                  border: "1px solid #ddd",
                  padding: "20px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  backgroundColor: appliedJobs.includes(job[0]) ? "#f0fff0" : "white",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                      <span style={{ fontSize: "32px" }}>{jobIcons[job[1]] || "💻"}</span>
                      <h3 style={{ margin: "0", color: "#333", fontSize: "20px" }}>{job[1]}</h3>
                    </div>
                    
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginTop: "12px" }}>
                      <div>
                        <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px", fontWeight: "bold" }}>COMPANY</p>
                        <p style={{ margin: "0", color: "#333", fontWeight: "500" }}>🏢 {job[2]}</p>
                      </div>
                      <div>
                        <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px", fontWeight: "bold" }}>REQUIRED SKILLS</p>
                        <p style={{ margin: "0", color: "#333", fontWeight: "500" }}>🎓 {job[3]}</p>
                      </div>
                    </div>

                    <div style={{ marginTop: "12px" }}>
                      <p style={{ margin: "0 0 5px 0", color: "#999", fontSize: "12px", fontWeight: "bold" }}>DESCRIPTION</p>
                      <p style={{ margin: "0", color: "#555", lineHeight: "1.5" }}>{job[4]}</p>
                    </div>
                  </div>

                  <div style={{ marginLeft: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <button
                      onClick={() => applyForJob(job[0])}
                      disabled={appliedJobs.includes(job[0])}
                      style={{
                        padding: "12px 24px",
                        backgroundColor: appliedJobs.includes(job[0]) ? "#27ae60" : "#3498db",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: appliedJobs.includes(job[0]) ? "not-allowed" : "pointer",
                        fontSize: "14px",
                        fontWeight: "bold",
                        minWidth: "120px",
                        transition: "all 0.3s",
                      }}
                      onMouseEnter={(e) => {
                        if (!appliedJobs.includes(job[0])) {
                          e.currentTarget.style.backgroundColor = "#2980b9";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!appliedJobs.includes(job[0])) {
                          e.currentTarget.style.backgroundColor = "#3498db";
                        }
                      }}
                    >
                      {appliedJobs.includes(job[0]) ? "✓ Applied" : "Apply Now"}
                    </button>
                    {appliedJobs.includes(job[0]) && (
                      <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "#27ae60", fontWeight: "bold" }}>✨ Applied</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Applications Summary */}
      {appliedJobs.length > 0 && (
        <div style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#fff3cd",
          borderRadius: "8px",
          borderLeft: "4px solid #f39c12",
        }}>
          <p style={{ margin: "0", fontWeight: "bold", color: "#856404" }}>
            🎉 Great! You have applied for <strong>{appliedJobs.length}</strong> job{appliedJobs.length > 1 ? "s" : ""}. Good luck!
          </p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
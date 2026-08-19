"use client";
import React from "react";
import Image from "next/image";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  const skills = {
    languages: ["Java", "JavaScript", "Python", "PHP", "HTML/CSS"],
    databases: ["MySQL", "SQLite", "Oracle"],
    tools: ["Git & GitHub", "VS Code", "Eclipse", "Canva / CorelDraw", "Adobe Photoshop"],
    libraries: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Flask", "React", "Next.js"],
  };

  const education = [
    {
      institution: "Christ University, Bangalore",
      degree: "Master of Computer Applications (MCA)",
      period: "May 2026 – Present",
      location: "Bangalore, Karnataka",
      details: "Focusing on Full-Stack Web Development, Cybersecurity, and Advanced Database Systems.",
      icon: "🎓",
    },
    {
      institution: "Institute of Engineering and Management (IEM)",
      degree: "Bachelor of Computer Applications (BCA)",
      period: "May 2023 – May 2026",
      location: "Kolkata, West Bengal",
      details: "DGPA: 9.46 (First Class) | Special focus on algorithms, Java programming, and database design.",
      icon: "🏛️",
    },
    {
      institution: "Techno India Group Public School (CBSE)",
      degree: "Class 12 – Commerce (Accounting & General)",
      period: "May 2021 – May 2023",
      location: "Chinsurah, Hooghly",
      details: "Percentage: 91% | Subject Topper in Home Science (100/100).",
      icon: "📚",
    },
  ];

  const projects = [
    {
      title: "🤖 NEXUS-AI-Chatbot",
      tech: "Python, Streamlit, LangChain, FAISS",
      desc: "Intelligent Multi-Mode Agent using LangChain for contextual AI replies, integrated with local vector search for rapid document retrieval.",
      link: "https://github.com/sohom09/NEXUS-AI-INTELLIGENT-MULTI-MODE-AGENT",
    },
    {
      title: "🛡️ WebSafe Extension",
      tech: "Python, Flask, Scikit-learn, JS",
      desc: "CatBoost-based threat detection browser security extension. Detects phishing sites and malicious URLs in real-time.",
      link: "https://github.com/sohom09/websafe_proto",
    },
    {
      title: "🐾 PawsConnect",
      tech: "React, Vite, CSS3",
      desc: "An interactive client-side pet adoption interface featuring responsive search, detailed animal filtering, and card deck layouts.",
      link: "https://github.com/sohom09/pet_adoption_card",
    },
  ];

  return (
    <div className="page-container" style={{ paddingTop: "80px" }}>
      {/* Printable Area Wrapper */}
      <div className="print-area">
        {/* Header Title for screen only */}
        <div className="no-print animate-fade-in-up" style={{ marginBottom: "32px" }}>
          <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
            // professional cv
          </p>
          <h1 className="section-title gradient-text">Resume / Curriculum Vitae</h1>
          <p style={{ color: "#8b949e", maxWidth: "600px", lineHeight: "1.7", marginTop: "8px" }}>
            View my professional credentials, skills, and projects online, or download a printable PDF copy.
          </p>
        </div>

        {/* Action Controls for screen only */}
        <div
          className="no-print glass-card"
          style={{
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <span style={{ fontSize: "0.875rem", color: "#8b949e" }}>
            Looking for a print copy? Download the official PDF resume.
          </span>
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={handlePrint}
              className="btn-outline"
              style={{ padding: "8px 18px", fontSize: "0.85rem" }}
            >
              🖨️ Print CV
            </button>
            <a
              href="/Sohom_Chakraborty_Resume.pdf"
              download="Sohom_Chakraborty_Resume.pdf"
              className="btn-accent"
              style={{ padding: "9px 20px", fontSize: "0.85rem", textDecoration: "none" }}
            >
              📄 Download PDF Resume
            </a>
          </div>
        </div>

        {/* Main Resume Card (Design mimics premium CV) */}
        <div
          className="glass-card animate-fade-in-up"
          style={{
            padding: "40px",
            border: "1px solid var(--border)",
            backgroundColor: "rgba(22, 27, 34, 0.95)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "24px",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "32px",
              marginBottom: "32px",
            }}
          >
            <div>
              <h1 style={{ fontSize: "2.2rem", fontWeight: 900, color: "#e6edf3", marginBottom: "6px" }}>
                Sohom Chakraborty
              </h1>
              <p
                className="mono"
                style={{ color: "#00e676", fontSize: "1.05rem", fontWeight: 600, margin: 0 }}
              >
                MCA Student · Cybersecurity Enthusiast · Web Developer
              </p>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.85rem", color: "#8b949e", minWidth: "240px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>✉️</span>
                <a href="mailto:sohomchakraborty.tigps.2005@gmail.com" style={{ color: "#c9d1d9", textDecoration: "none" }}>
                  sohomchakraborty.tigps.2005@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>📞</span>
                <span style={{ color: "#c9d1d9" }}>+91 8910778791</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>📍</span>
                <span style={{ color: "#c9d1d9" }}>Bangalore, Karnataka (Christ University)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>🔗</span>
                <a href="https://linkedin.com/in/sohom-chakraborty-a3a855281" target="_blank" rel="noopener noreferrer" style={{ color: "#00e676", textDecoration: "none" }}>
                  linkedin.com/in/sohom-chakraborty-a3a855281
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>🐙</span>
                <a href="https://github.com/sohom09" target="_blank" rel="noopener noreferrer" style={{ color: "#00e676", textDecoration: "none" }}>
                  github.com/sohom09
                </a>
              </div>
            </div>
          </div>

          {/* Grid Layout for CV Sections */}
          <div
            className="resume-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "36px",
            }}
          >
            {/* Left Column - Objective, Skills, Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {/* Objective */}
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "12px", borderBottom: "1px solid rgba(48,54,61,0.5)", paddingBottom: "6px" }}>
                  🎯 Career Objective
                </h3>
                <p style={{ color: "#8b949e", fontSize: "0.875rem", lineHeight: "1.7" }}>
                  A highly motivated and self-driven MCA student with a strong passion for{" "}
                  <span style={{ color: "#00e676" }}>Cybersecurity</span> and{" "}
                  <span style={{ color: "#00e676" }}>Web Development</span>. Committed to continuous
                  learning, aiming to build a career in Information Security, ethical hacking, and full-stack development to build secure, robust web applications.
                </p>
              </div>

              {/* Skills */}
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px", borderBottom: "1px solid rgba(48,54,61,0.5)", paddingBottom: "6px" }}>
                  ⚡ Technical Skills
                </h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {Object.entries(skills).map(([key, list]) => (
                    <div key={key}>
                      <span className="mono" style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#00e676", display: "block", marginBottom: "6px" }}>
                        {key === "tools" ? "Developer Tools" : key}
                      </span>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {list.map((s) => (
                          <span
                            key={s}
                            className="tag"
                            style={{
                              fontSize: "0.78rem",
                              padding: "4px 10px",
                              background: "rgba(0, 230, 118, 0.05)",
                              borderColor: "rgba(48, 54, 61, 0.8)",
                              color: "#e6edf3",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Interests & Languages */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e6edf3", marginBottom: "10px" }}>
                    Languages Known
                  </h4>
                  <ul style={{ color: "#8b949e", fontSize: "0.85rem", listStyleType: "none", padding: 0 }}>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>🟢 English (Fluent)</li>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>🟢 Bengali (Native)</li>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px" }}>🟢 Hindi (Conversational)</li>
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e6edf3", marginBottom: "10px" }}>
                    Areas of Focus
                  </h4>
                  <ul style={{ color: "#8b949e", fontSize: "0.85rem", listStyleType: "none", padding: 0 }}>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>🔒 Ethical Hacking</li>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>🌐 Threat Detection</li>
                    <li style={{ display: "flex", alignItems: "center", gap: "6px" }}>💻 Web Security</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column - Education, Projects, Achievements */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {/* Education */}
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px", borderBottom: "1px solid rgba(48,54,61,0.5)", paddingBottom: "6px" }}>
                  🎓 Education History
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {education.map((edu, idx) => (
                    <div key={idx} style={{ display: "flex", gap: "12px" }}>
                      <span style={{ fontSize: "1.2rem", marginTop: "2px" }}>{edu.icon}</span>
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "2px" }}>
                          <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#e6edf3" }}>{edu.institution}</h4>
                          <span className="mono" style={{ fontSize: "0.72rem", color: "#00e676" }}>{edu.period}</span>
                        </div>
                        <p style={{ fontSize: "0.85rem", color: "#e6edf3", fontWeight: 500, marginBottom: "2px" }}>{edu.degree}</p>
                        <p style={{ fontSize: "0.78rem", color: "#8b949e", margin: 0 }}>{edu.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px", borderBottom: "1px solid rgba(48,54,61,0.5)", paddingBottom: "6px" }}>
                  🚀 Highlight Projects
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {projects.map((proj, idx) => (
                    <div key={idx}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                        <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#e6edf3", margin: 0 }}>{proj.title}</h4>
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.75rem", color: "#00e676", textDecoration: "none" }} className="mono">
                          Code ↗
                        </a>
                      </div>
                      <p className="mono" style={{ fontSize: "0.72rem", color: "#8b949e", marginBottom: "4px" }}>
                        Tech Stack: {proj.tech}
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "#8b949e", margin: 0 }}>{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "12px", borderBottom: "1px solid rgba(48,54,61,0.5)", paddingBottom: "6px" }}>
                  🏆 Key Achievements
                </h3>
                <ul style={{ color: "#8b949e", fontSize: "0.82rem", lineHeight: "1.6", paddingLeft: "16px", margin: 0 }}>
                  <li style={{ marginBottom: "6px" }}>
                    🥇 <strong style={{ color: "#e6edf3" }}>1st Place</strong> — Innovation Sprint AI Hackathon 2026, CHRIST University & NeoStats.
                  </li>
                  <li style={{ marginBottom: "6px" }}>
                    📄 <strong style={{ color: "#e6edf3" }}>Best Paper Award</strong> — ICCARE-2026, IEM. For *"CatBoost-Based Intelligent Threat Detection for Browser Security"*.
                  </li>
                  <li style={{ marginBottom: "6px" }}>
                    📜 <strong style={{ color: "#e6edf3" }}>NPTEL Java Certification</strong> — 94% score (Elite badge, 12 Weeks).
                  </li>
                  <li>
                    🎯 <strong style={{ color: "#e6edf3" }}>Subject Topper</strong> — 100/100 marks in Home Science (CBSE Class 12, 2023).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* PDF Embedded Section */}
        <div className="no-print animate-fade-in-up" style={{ marginTop: "40px", animationDelay: "0.2s" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#e6edf3", margin: 0 }}>
              📄 Interactive PDF Preview
            </h2>
            <a
              href="/Sohom_Chakraborty_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "0.85rem", color: "#00e676", textDecoration: "none" }}
              className="mono"
            >
              Open PDF in New Tab ↗
            </a>
          </div>

          <div
            className="glass-card"
            style={{
              height: "650px",
              padding: "8px",
              overflow: "hidden",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              backgroundColor: "rgba(22, 27, 34, 0.4)",
            }}
          >
            <iframe
              src="/Sohom_Chakraborty_Resume.pdf"
              width="100%"
              height="100%"
              style={{ border: "none", borderRadius: "8px" }}
              title="Sohom Chakraborty Resume PDF"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .resume-grid {
            grid-template-columns: 2fr 3fr !important;
          }
        }
        
        /* Print styling rules */
        @media print {
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          .no-print {
            display: none !important;
          }
          .print-area {
            padding: 0 !important;
            margin: 0 !important;
          }
          .glass-card {
            background: none !important;
            border: none !important;
            box-shadow: none !important;
            color: #000000 !important;
            padding: 0 !important;
            transform: none !important;
          }
          h1, h2, h3, h4, span, p, a, li, strong {
            color: #000000 !important;
          }
          .tag {
            border: 1px solid #000000 !important;
            background: none !important;
            color: #000000 !important;
          }
          .resume-grid {
            grid-template-columns: 2fr 3fr !important;
            gap: 20px !important;
          }
          .page-container {
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}

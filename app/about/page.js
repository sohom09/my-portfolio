import Image from "next/image";

export const metadata = {
  title: "About | Sohom Chakraborty",
  description: "Learn more about Sohom Chakraborty – his education, background, and career goals.",
};

const education = [
  {
    institution: "Christ University, Bangalore",
    degree: "Master of Computer Applications (MCA)",
    period: "May 2026 – Present",
    location: "Bangalore, Karnataka",
    highlight: null,
    icon: "🎓",
  },
  {
    institution: "Institute of Engineering and Management (IEM)",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "May 2023 – May 2026",
    location: "Kolkata, Sector-V",
    highlight: "DGPA: 9.46 | First Class",
    icon: "🏛️",
  },
  {
    institution: "Techno India Group Public School (CBSE)",
    degree: "Class 12 – Commerce (Accounting and General)",
    period: "May 2021 – May 2023",
    location: "Chinsurah, Hooghly",
    highlight: "Percentage: 91%",
    icon: "📚",
  },
  {
    institution: "Techno India Group Public School (CBSE)",
    degree: "Class 10 – General",
    period: "April 2009 – March 2021",
    location: "Chinsurah, Hooghly",
    highlight: "Percentage: 93%",
    icon: "📖",
  },
];

const interests = [
  { label: "Cybersecurity", icon: "🔐" },
  { label: "Web Development", icon: "🌐" },
  { label: "Machine Learning", icon: "🤖" },
  { label: "Ethical Hacking", icon: "🛡️" },
  { label: "Secure Coding", icon: "💻" },
  { label: "Threat Analysis", icon: "🔍" },
];

export default function AboutPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "48px" }}>
        <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
          // about me
        </p>
        <h1 className="section-title gradient-text">About Me</h1>
        <p style={{ color: "#8b949e", maxWidth: "560px", lineHeight: "1.7", marginTop: "12px" }}>
          Get to know me — my background, education, and what drives me.
        </p>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px" }}
        className="about-grid"
      >
        {/* Left — Bio + Photo */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {/* Photo + Bio card */}
          <div className="glass-card" style={{ padding: "32px", display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid #00e676",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <Image src="/me.jpeg" alt="Sohom Chakraborty" fill sizes="100px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#e6edf3", marginBottom: "4px" }}>
                Sohom Chakraborty
              </h2>
              <p className="mono" style={{ color: "#00e676", fontSize: "0.82rem", marginBottom: "8px" }}>
                MCA Student · BCA Graduate (9.46 CGPA)
              </p>
              <p style={{ color: "#8b949e", fontSize: "0.85rem", lineHeight: "1.6" }}>
                📍 Bangalore, Karnataka &nbsp;|&nbsp; 📞 +91 8910778791
              </p>
            </div>
          </div>

          {/* Career Objective */}
          <div className="glass-card" style={{ padding: "28px" }}>
            <h3
              style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px", display: "flex", gap: "8px" }}
            >
              🎯 Career Objective
            </h3>
            <p style={{ color: "#8b949e", fontSize: "0.875rem", lineHeight: "1.8" }}>
              A highly motivated self-driven 1st-year MCA student with a strong passion for{" "}
              <span style={{ color: "#00e676" }}>Cybersecurity</span> and{" "}
              <span style={{ color: "#00e676" }}>Web Development</span>. Committed to continuous
              learning and skill development, aiming to build a career in Information Security and
              become a professional Web Developer. Eager to apply technical knowledge in ethical
              hacking, secure coding, and threat analysis. Aspiring to build a professional growth
              to a successful career in Information Network Security by staying ahead of evolving
              cyber threats and developing web pages as a full-stack web developer.
            </p>
          </div>

          {/* Interests */}
          <div className="glass-card" style={{ padding: "28px" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
              💡 Areas of Interest
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {interests.map((item) => (
                <span
                  key={item.label}
                  className="tag"
                  style={{ fontSize: "0.8rem", padding: "6px 14px" }}
                >
                  {item.icon} {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="glass-card" style={{ padding: "28px" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
              🌐 Languages Known
            </h3>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {["English", "Bengali", "Hindi (Basic)"].map((lang) => (
                <span key={lang} className="tag" style={{ fontSize: "0.8rem", padding: "6px 14px" }}>
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Education Timeline */}
        <div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#e6edf3", marginBottom: "28px" }}>
            📚 Education
          </h2>
          <div>
            {education.map((edu, i) => (
              <div key={i} className="timeline-item animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="glass-card" style={{ padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "1.2rem" }}>{edu.icon}</span>
                      <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e6edf3" }}>
                        {edu.institution}
                      </h3>
                    </div>
                    <span className="mono" style={{ fontSize: "0.72rem", color: "#00e676" }}>
                      {edu.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "#8b949e", marginBottom: "6px" }}>
                    {edu.degree}
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "#484f58", marginBottom: edu.highlight ? "8px" : 0 }}>
                    📍 {edu.location}
                  </p>
                  {edu.highlight && (
                    <span className="tag" style={{ fontSize: "0.75rem" }}>
                      ⭐ {edu.highlight}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}


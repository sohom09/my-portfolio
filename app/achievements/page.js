export const metadata = {
  title: "Achievements | Sohom Chakraborty",
  description: "Awards, certifications, and achievements of Sohom Chakraborty.",
};

const achievements = [
  {
    title: 'Subject Topper – 100 marks in Home Science (Commerce Stream)',
    org: 'TIGPS, CBSE',
    period: 'June 2022 – May 2023',
    location: 'Chinsurah, Hooghly',
    icon: '🥇',
    type: 'Academic',
    points: [
      'Secured 100 marks in Home Science in the Commerce Stream at TIGPS, CBSE.',
    ],
  },
  {
    title: 'Web Designer and Office Coordinator',
    org: 'Chandannagar Ispat Sangha (NGO)',
    period: 'Feb 2025 – Present',
    location: 'Chandannagar, Hooghly',
    icon: '🌐',
    type: 'Work',
    points: [
      'Volunteering as Web Designer and Office Coordinator at Chandannagar Ispat Sangha — a Non-Governmental Organization (NGO) serving the local community.',
      'Designed and maintained the organization\'s web presence to help the NGO reach more people and spread awareness about its social welfare activities.',
      'Contributed to the society by digitizing office operations, improving communication, and supporting the organization\'s mission to serve underprivileged communities.',
      'Applied professional web design skills for a social cause, gaining real-world experience while giving back to the community.',
    ],
  },
  {
    title: 'Best Paper Award – ICCARE-2026',
    org: 'IEM – BCA 2023–2026 · PBR VIOTS',
    period: 'March 2025',
    location: 'Kolkata, West Bengal',
    icon: '📄',
    type: 'Research',
    points: [
      'Received the Best Paper Award at the 2nd International Conference on Computing and Advanced Research in Engineering (ICCARE-2026).',
      'Awarded for the research paper titled CatBoost-Based Intelligent Threat Detection for Browser Security.',
      'Recognized for the research contribution in browser security using Machine Learning (CatBoost).',
      'Received a certificate of achievement of 1st Position.',
    ],
  },
  {
    title: 'Winner – Innovation Sprint AI Hackathon 2026',
    org: 'CHRIST University, in association with NeoStats',
    period: 'May 2026',
    location: 'Bangalore, Karnataka',
    icon: '🏆',
    type: 'Hackathon',
    points: [
      'Secured 1st Place in the Innovation Sprint AI Hackathon.',
      'Collaborated with a multidisciplinary team to develop and present an innovative solution.',
      'Demonstrated problem-solving, teamwork, innovation, and presentation skills under strict time constraints.',
      'Received a certificate of achievement and cash prize for outstanding performance.',
    ],
  },
];

const certifications = [
  {
    title: "Programming in Java",
    org: "NPTEL",
    duration: "12 Weeks · Elite",
    score: "94%",
    period: "July 2025 – Oct 2025",
    icon: "☕",
    color: "#b07219",
  },
  {
    title: "Computer Networks and Internet Protocol",
    org: "NPTEL",
    duration: "12 Weeks",
    score: "62%",
    period: "Jan – Apr 2026",
    icon: "🌐",
    color: "#00bcd4",
  },
  {
    title: "Database Management System",
    org: "NPTEL",
    duration: "8 Weeks",
    score: "54%",
    period: "Jan – Mar 2026",
    icon: "🗄️",
    color: "#00e676",
  },
];

const typeColors = {
  Academic: "#f59e0b",
  Work: "#3b82f6",
  Research: "#8b5cf6",
  Hackathon: "#00e676",
};

export default function AchievementsPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "48px" }}>
        <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
          // milestones & recognition
        </p>
        <h1 className="section-title gradient-text">Achievements</h1>
        <p style={{ color: "#8b949e", maxWidth: "560px", lineHeight: "1.7", marginTop: "12px" }}>
          Awards, recognitions, and certifications that mark my journey in academia and technology.
        </p>
      </div>

      {/* Achievements */}
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "24px" }}>
        🏆 Awards & Accomplishments
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "48px" }}>
        {achievements.map((a, i) => (
          <div
            key={i}
            className="glass-card animate-fade-in-up"
            style={{ padding: "24px", animationDelay: `${i * 0.1}s` }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "1.8rem" }}>{a.icon}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#e6edf3" }}>
                      {a.title}
                    </h3>
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: typeColors[a.type] || "#00e676",
                        background: `${typeColors[a.type] || "#00e676"}18`,
                        border: `1px solid ${typeColors[a.type] || "#00e676"}44`,
                        padding: "2px 8px",
                        borderRadius: "999px",
                      }}
                    >
                      {a.type}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "#8b949e" }}>
                    {a.org} &nbsp;·&nbsp; 📍 {a.location}
                  </p>
                </div>
              </div>
              <span className="mono" style={{ fontSize: "0.72rem", color: "#00e676", whiteSpace: "nowrap" }}>
                {a.period}
              </span>
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", paddingLeft: "8px" }}>
              {a.points.map((pt, j) => (
                <li key={j} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                  <span style={{ color: "#00e676", marginTop: "2px", fontSize: "0.75rem" }}>▸</span>
                  <span style={{ color: "#8b949e", fontSize: "0.84rem", lineHeight: "1.6" }}>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "24px" }}>
        📜 Certifications
      </h2>
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "16px" }}
        className="cert-grid"
      >
        {certifications.map((cert, i) => (
          <div
            key={i}
            className="glass-card animate-fade-in-up"
            style={{ padding: "24px", animationDelay: `${i * 0.1}s` }}
          >
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "10px",
                  background: `${cert.color}18`,
                  border: `1px solid ${cert.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.3rem",
                  flexShrink: 0,
                }}
              >
                {cert.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "4px" }}>
                  <h3 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#e6edf3" }}>
                    {cert.title}
                  </h3>
                  <span
                    style={{
                      fontSize: "1rem",
                      fontWeight: 800,
                      color: cert.color,
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    {cert.score}
                  </span>
                </div>
                <p style={{ fontSize: "0.78rem", color: "#8b949e", marginBottom: "8px" }}>
                  {cert.org} · {cert.duration}
                </p>
                <span className="mono" style={{ fontSize: "0.72rem", color: "#484f58" }}>
                  {cert.period}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (min-width: 640px) {
          .cert-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}


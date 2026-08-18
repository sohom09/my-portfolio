export default function SkillCard({ category, skills }) {
  const icons = {
    Languages: "💻",
    Databases: "🗄️",
    "Developer Tools": "🛠️",
    Libraries: "📚",
    "Other Skills": "⚡",
  };

  return (
    <div className="glass-card" style={{ padding: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <span style={{ fontSize: "1.4rem" }}>{icons[category] || "🔧"}</span>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3" }}>{category}</h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {skills.map((skill) => (
          <div key={skill.name}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "6px",
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "#c9d1d9", fontWeight: 500 }}>
                {skill.name}
              </span>
              <span className="mono" style={{ fontSize: "0.75rem", color: "#00e676" }}>
                {skill.level}%
              </span>
            </div>
            <div className="skill-bar-track">
              <div
                className="skill-bar-fill"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

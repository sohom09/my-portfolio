"use client";

const techStack = [
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛" },
  { name: "Streamlit", icon: "🎈" },
  { name: "LangChain", icon: "🔗" },
  { name: "Bootstrap 5", icon: "🅱" },
  { name: "Tailwind CSS", icon: "🌊" },
  { name: "FAISS", icon: "🔎" },
  { name: "OpenAI API", icon: "🤖" },
  { name: "GitHub Pages", icon: "🐙" },
  { name: "XAMPP", icon: "🛢️" },
];

export default function TechBubbles() {
  return (
    <div className="glass-card" style={{ padding: "32px" }}>
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "20px" }}>
        ⚡ Frameworks & Tools I Work With
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {techStack.map((tech) => (
          <div
            key={tech.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(0,230,118,0.05)",
              border: "1px solid rgba(0,230,118,0.2)",
              borderRadius: "10px",
              padding: "10px 16px",
              cursor: "default",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(0,230,118,0.12)";
              e.currentTarget.style.borderColor = "rgba(0,230,118,0.5)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,230,118,0.05)";
              e.currentTarget.style.borderColor = "rgba(0,230,118,0.2)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span style={{ fontSize: "1rem" }}>{tech.icon}</span>
            <span style={{ fontSize: "0.85rem", color: "#c9d1d9", fontWeight: 500 }}>
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

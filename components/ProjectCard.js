import Link from "next/link";

export default function ProjectCard({ project }) {
  const techColors = {
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    PHP: "#4F5D95",
    Java: "#b07219",
    HTML5: "#e34c26",
    CSS3: "#563d7c",
    MySQL: "#00758F",
    Bootstrap: "#7952b3",
    Flask: "#000000",
    React: "#61DAFB",
    "Next.js": "#000000",
    Git: "#F05032",
    Streamlit: "#FF4B4B",
    "Scikit-learn": "#F7931E",
  };

  return (
    <div
      className="glass-card"
      style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            background: "rgba(0,230,118,0.1)",
            border: "1px solid rgba(0,230,118,0.3)",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.3rem",
          }}
        >
          {project.icon || "🚀"}
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#8b949e",
                fontSize: "0.8rem",
                textDecoration: "none",
                padding: "4px 10px",
                border: "1px solid #30363d",
                borderRadius: "6px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#00e676";
                e.currentTarget.style.color = "#00e676";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#30363d";
                e.currentTarget.style.color = "#8b949e";
              }}
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>

      {/* Title & Date */}
      <div>
        <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#e6edf3", marginBottom: "4px" }}>
          {project.title}
        </h3>
        {project.date && (
          <span
            className="mono"
            style={{ fontSize: "0.72rem", color: "#00e676" }}
          >
            {project.date}
          </span>
        )}
      </div>

      {/* Description */}
      <p style={{ fontSize: "0.85rem", color: "#8b949e", lineHeight: "1.6", flex: 1 }}>
        {project.description}
      </p>

      {/* Tech Stack */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tech.map((t) => (
          <span
            key={t}
            className="tag"
            style={{ fontSize: "0.7rem" }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* View Details */}
      <Link
        href={`/projects/${project.id}`}
        style={{
          color: "#00e676",
          fontSize: "0.82rem",
          fontWeight: 600,
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          marginTop: "auto",
        }}
      >
        View Details →
      </Link>
    </div>
  );
}

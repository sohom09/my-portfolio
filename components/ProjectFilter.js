"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";

const ALL_PROJECTS = [
  {
    id: 1,
    title: "NEXUS-AI-Chatbot",
    date: "June 2026 – Present",
    icon: "🤖",
    description:
      "An AI-powered multi-mode agent built with Streamlit for interactive user conversations using Retrieval-Augmented Generation (RAG) capabilities. Features real-time chat, document upload, and knowledge retrieval.",
    tech: ["Python", "Streamlit", "LangChain", "FAISS", "SQLite", "OpenAI API"],
    github: "https://github.com/sohom09/NEXUS-AI-INTELLIGENT-MULTI-MODE-AGENT",
    category: "AI/ML",
  },
  {
    id: 2,
    title: "To-do-list-php",
    date: "June 2025 – August 2025",
    icon: "📝",
    description:
      "A secure task management web application using PHP and MySQL with full CRUD operations and user authentication.",
    tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript", "PHP", "MySQL", "Git"],
    github: "https://github.com/sohom09/To-do-list-php",
    category: "Web Dev",
  },
  {
    id: 3,
    title: "Gradient Calculator Web App",
    date: "March 2025 – April 2025",
    icon: "🎨",
    description:
      "A responsive calculator web app with light and dark theme switching, keyboard input support, percentage calculations, and gradient UI.",
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    github: "https://github.com/sohom09/Calculator",
    category: "Web Dev",
  },
  {
    id: 4,
    title: "WebSafe – Phishing Detection Browser Extension",
    date: "March 2025 – April 2026",
    icon: "🛡️",
    description:
      "A Machine Learning-based browser extension to detect phishing URLs in real time using Python, Flask, and Scikit-learn.",
    tech: ["Python", "Flask", "Scikit-learn", "JavaScript"],
    github: "https://github.com/sohom09/websafe_proto",
    category: "Cybersecurity",
  },
  {
    id: 5,
    title: "PawsConnect – Pet Adoption Platform",
    date: "2025",
    icon: "🐾",
    description:
      "A modern React web application for registering pets and matching them with loving homes. Features dynamic pet card generation, interactive category filters, animal welfare services, a simulated donation widget, and a validated contact form.",
    tech: ["React", "Vite", "JavaScript", "CSS3", "HTML"],
    github: "https://github.com/sohom09/pet_adoption_card",
    category: "Web Dev",
  },
  {
    id: 6,
    title: "Fancy Digital Clock",
    date: "2025",
    icon: "🕒",
    description:
      "A modern interactive Digital Clock built with HTML, CSS, and JavaScript featuring smooth animations, glowing effects, 12/24-hour toggle, date display, and an animated SVG progress ring for seconds.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/sohom09/Digital_Clock",
    category: "Web Dev",
  },
];

const CATEGORIES = ["All", "Web Dev", "AI/ML", "Cybersecurity"];

export default function ProjectFilter() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = ALL_PROJECTS.filter((p) => {
    const matchesCategory = active === "All" || p.category === active;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Search + Filter */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
        <input
          id="project-search"
          type="text"
          placeholder="🔍  Search by name or technology..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: "#1c2128",
            border: "1px solid #30363d",
            borderRadius: "10px",
            padding: "12px 16px",
            color: "#e6edf3",
            fontSize: "0.9rem",
            outline: "none",
            transition: "border-color 0.2s ease",
            width: "100%",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#00e676")}
          onBlur={(e) => (e.target.style.borderColor = "#30363d")}
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace("/", "-")}`}
              onClick={() => setActive(cat)}
              style={{
                padding: "7px 18px",
                borderRadius: "999px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
                background: active === cat ? "rgba(0,230,118,0.15)" : "transparent",
                color: active === cat ? "#00e676" : "#8b949e",
                border: active === cat ? "1px solid rgba(0,230,118,0.4)" : "1px solid #30363d",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p style={{ color: "#484f58", fontSize: "0.8rem", marginBottom: "20px", fontFamily: "JetBrains Mono, monospace" }}>
        Showing {filtered.length} of {ALL_PROJECTS.length} projects
      </p>

      {/* Grid */}
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "20px" }}
        className="projects-grid"
      >
        {filtered.length > 0 ? (
          filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#484f58", gridColumn: "1 / -1" }}>
            <p style={{ fontSize: "2rem" }}>🔍</p>
            <p>No projects found matching your search.</p>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 640px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}

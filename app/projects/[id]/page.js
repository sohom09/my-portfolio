import Link from "next/link";
import { notFound } from "next/navigation";

const PROJECTS = [
  {
    id: 1,
    title: "NEXUS-AI-Chatbot",
    date: "June 2026 – Present",
    icon: "🤖",
    category: "AI/ML",
    description:
      "An AI-powered multi-mode agent built with Streamlit for interactive user conversations using Retrieval-Augmented Generation (RAG) capabilities.",
    points: [
      "Developed an AI-powered multi-mode agent using Streamlit for interactive user conversations.",
      "Developed a responsive web interface with real-time chat, document upload, and knowledge retrieval features.",
      "Developed an interactive Streamlit dashboard for real-time document querying and AI-assisted responses.",
    ],
    tech: ["Python", "Streamlit", "LangChain", "FAISS", "SQLite", "OpenAI API"],
    github: "https://github.com/sohom09/NEXUS-AI-INTELLIGENT-MULTI-MODE-AGENT",
  },
  {
    id: 2,
    title: "To-do-list-php",
    date: "June 2025 – August 2025",
    icon: "📝",
    category: "Web Dev",
    description:
      "A secure task management web application using PHP and MySQL with full CRUD operations and user authentication.",
    points: [
      "Implemented user authentication with registration, login, logout, and session management.",
      "Designed CRUD functionality enabling users to create, update, delete, and manage personal tasks efficiently.",
      "Integrated MySQL database connectivity and optimized SQL queries for reliable data storage and retrieval.",
      "Built a responsive user interface using Bootstrap 5, HTML5, CSS, and JavaScript.",
      "Managed project version control using Git and GitHub.",
    ],
    tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript", "PHP", "MySQL", "Git"],
    github: "https://github.com/sohom09/To-do-list-php",
  },
  {
    id: 3,
    title: "Gradient Calculator Web App",
    date: "March 2025 – April 2025",
    icon: "🎨",
    category: "Web Dev",
    description:
      "A responsive calculator web app with light and dark theme switching, keyboard input support, and gradient UI.",
    points: [
      "Developed a responsive calculator web app using HTML5, CSS3, and JavaScript for basic arithmetic operations.",
      "Implemented light and dark theme switching with visually appealing linear gradient user interfaces.",
      "Added keyboard input support, percentage calculations, and interactive button sound effects to enhance user experience.",
      "Designed a mobile-friendly responsive layout ensuring seamless functionality across different screen sizes and devices.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    github: "https://github.com/sohom09/Calculator",
    demo: "https://github.com/sohom09/Calculator",
  },
  {
    id: 4,
    title: "WebSafe – Phishing Detection Browser Extension",
    date: "March 2025 – April 2026",
    icon: "🛡️",
    category: "Cybersecurity",
    description:
      "A Machine Learning-based browser extension to detect phishing URLs in real time using Python, Flask, and Scikit-learn.",
    points: [
      "Implements automatic webpage scanning and suspicious link detection to enhance user security during web browsing.",
      "Built a Machine Learning-based browser extension to detect phishing URLs in real time.",
      "Supported cross-browser deployment architecture with Chrome and Firefox extension compatibility.",
      "Designed an interactive browser extension interface for instant URL verification.",
    ],
    tech: ["Python", "Flask", "Scikit-learn", "JavaScript"],
    github: "https://github.com/sohom09/websafe_proto",
  },
  {
    id: 5,
    title: "PawsConnect – Pet Adoption Platform",
    date: "2025",
    icon: "🐾",
    category: "Web Dev",
    description:
      "A modern React web application built for registering pets and matching them with loving homes. Combines the design language of Supertails and the welfare services of Karuna Animal Welfare Association.",
    points: [
      "Built a Dynamic Pet Card Generator — controlled registration form (Name, ID, Breed, Location, Status) to instantly render a styled, downloadable-ready pet profile card with edit/update functionality.",
      "Implemented Interactive Category Filters with color-coded tab-cards (Dogs, Cats, Birds, Fish, Reptiles, Small Pets) and smooth transition animations.",
      "Added Animal Welfare Services panels detailing Ambulance Rescue, Shelter Sanctuaries, and Veterinary Clinics with a 24/7 flashing emergency alert box.",
      "Developed a Simulated Donation Widget with pre-defined or custom amount sponsorships, bank transfer coordinates, and a simulated 80G tax-exempt receipt card.",
      "Implemented an Interactive Contact Desk form with validation, loader animations, and success feedback.",
      "Leveraged 18 distinct useState hooks to manage forms, category filters, loadings, and toggle animation states.",
    ],
    tech: ["React", "Vite", "JavaScript", "CSS3", "HTML"],
    github: "https://github.com/sohom09/pet_adoption_card",
  },
  {
    id: 6,
    title: "Fancy Digital Clock",
    date: "2025",
    icon: "🕒",
    category: "Web Dev",
    description:
      "A modern interactive Digital Clock built with HTML, CSS, and JavaScript featuring smooth animations, glowing effects, 12/24-hour toggle, date display, and an animated SVG seconds progress ring.",
    points: [
      "Live Time Update — refreshes every second with precise JavaScript timing.",
      "12/24 Hour Format Toggle — switch with a smooth fade animation.",
      "Current Date Display — shows day, date, month, and year dynamically.",
      "Animated Seconds Ring — SVG circular progress animation for seconds.",
      "Stylish UI — gradient background, glowing text, and modern glassmorphism design.",
      "Basic Security — disables right-click and blocks common DevTools inspect shortcuts.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/sohom09/Digital_Clock",
  },
];

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }) {
  const id = parseInt((await params).id);
  const project = PROJECTS.find((p) => p.id === id);
  return {
    title: project ? `${project.title} | Sohom Chakraborty` : "Project Not Found",
  };
}

export default async function ProjectDetailPage({ params }) {
  const id = parseInt((await params).id);
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) notFound();

  return (
    <div className="page-container" style={{ maxWidth: "800px" }}>
      {/* Back */}
      <Link
        href="/projects"
        style={{
          color: "#8b949e",
          textDecoration: "none",
          fontSize: "0.85rem",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "32px",
          transition: "color 0.2s ease",
        }}
      >
        ← Back to Projects
      </Link>

      {/* Hero */}
      <div className="glass-card animate-fade-in-up" style={{ padding: "36px", marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <span style={{ fontSize: "2.5rem" }}>{project.icon}</span>
          <div>
            <span className="tag" style={{ marginBottom: "8px", display: "inline-block" }}>
              {project.category}
            </span>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#e6edf3" }}>
              {project.title}
            </h1>
            <p className="mono" style={{ fontSize: "0.78rem", color: "#00e676", marginTop: "4px" }}>
              {project.date}
            </p>
          </div>
        </div>
        <p style={{ color: "#8b949e", lineHeight: "1.8", fontSize: "0.925rem" }}>
          {project.description}
        </p>
      </div>

      {/* Key Points */}
      <div className="glass-card animate-fade-in-up" style={{ padding: "28px", marginBottom: "20px", animationDelay: "0.1s" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
          🔍 Key Features & Contributions
        </h2>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
          {project.points.map((pt, i) => (
            <li key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span style={{ color: "#00e676", marginTop: "2px" }}>▸</span>
              <span style={{ color: "#8b949e", fontSize: "0.875rem", lineHeight: "1.7" }}>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="glass-card animate-fade-in-up" style={{ padding: "28px", marginBottom: "24px", animationDelay: "0.2s" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
          ⚡ Technologies Used
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {project.tech.map((t) => (
            <span key={t} className="tag" style={{ fontSize: "0.82rem", padding: "6px 14px" }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-accent">
            🐙 View on GitHub
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">
            🌐 Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

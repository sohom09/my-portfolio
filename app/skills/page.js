import SkillCard from "../../components/SkillCard";
import TechBubbles from "../../components/TechBubbles";

export const metadata = {
  title: "Skills | Sohom Chakraborty",
  description: "Technical skills and expertise of Sohom Chakraborty.",
};

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Java", level: 70 },
      { name: "JavaScript", level: 60 },
      { name: "HTML/CSS", level: 80 },
      { name: "PHP", level: 65 },
      { name: "Python", level: 72 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", level: 72 },
      { name: "SQLite", level: 60 },
      { name: "Oracle", level: 50 },
    ],
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git & GitHub", level: 75 },
      { name: "VS Code", level: 85 },
      { name: "Eclipse", level: 60 },
      { name: "Canva / CorelDraw", level: 70 },
      { name: "Adobe Photoshop", level: 60 },
    ],
  },
  {
    category: "Libraries",
    skills: [
      { name: "Pandas", level: 65 },
      { name: "NumPy", level: 62 },
      { name: "Matplotlib", level: 60 },
      { name: "Scikit-learn", level: 58 },
      { name: "Flask", level: 65 },
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "48px" }}>
        <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
          // my expertise
        </p>
        <h1 className="section-title gradient-text">Skills & Technologies</h1>
        <p style={{ color: "#8b949e", maxWidth: "560px", lineHeight: "1.7", marginTop: "12px" }}>
          A curated view of my technical skills across languages, databases, tools, and frameworks.
        </p>
      </div>

      {/* Skill Cards Grid */}
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "20px", marginBottom: "48px" }}
        className="skills-grid"
      >
        {skillCategories.map((cat, i) => (
          <div
            key={cat.category}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <SkillCard category={cat.category} skills={cat.skills} />
          </div>
        ))}
      </div>

      <TechBubbles />

      {/* Other Skills */}
      <div className="glass-card" style={{ padding: "32px", marginTop: "20px" }}>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
          💼 Other Skills
        </h2>
        <p style={{ color: "#8b949e", fontSize: "0.875rem", lineHeight: "1.7" }}>
          MS Office (Excel, Word, PowerPoint) — Intermediate Proficiency
          <br />
          Design Tools: Canva, Adobe Photoshop, CorelDraw
          <br />
          Version Control: Git & GitHub — Project management and collaboration
        </p>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}


import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Sohom Chakraborty | Home",
  description: "Welcome to my personal portfolio – MCA Student, Cybersecurity Enthusiast & Full-Stack Developer.",
};

const stats = [
  { value: "9.46", label: "CGPA (BCA)", icon: "🎓" },
  { value: "4+", label: "Projects Built", icon: "🚀" },
  { value: "3", label: "Certifications", icon: "📜" },
  { value: "1st", label: "Hackathon Winner", icon: "🏆" },
];

const quickLinks = [
  { href: "/projects", label: "View Projects", variant: "accent" },
  { href: "/contact", label: "Contact Me", variant: "outline" },
];

export default function HomePage() {
  return (
    <div className="grid-bg" style={{ minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: "80px",
          paddingBottom: "60px",
        }}
      >
        {/* Hero Section */}
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
            alignItems: "center",
            marginBottom: "80px",
          }}
        >
          {/* Text Content */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(0,230,118,0.1)",
                border: "1px solid rgba(0,230,118,0.3)",
                borderRadius: "999px",
                padding: "6px 16px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#00e676",
                  boxShadow: "0 0 8px #00e676",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span
                className="mono"
                style={{ fontSize: "0.78rem", color: "#00e676", fontWeight: 600 }}
              >
                Available for Opportunities
              </span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3.8rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: "12px",
                color: "#e6edf3",
                whiteSpace: "nowrap",
              }}
            >
              Hi, I&apos;m <span className="gradient-text">Sohom Chakraborty</span>
            </h1>

            {/* Role */}
            <p
              className="mono"
              style={{
                fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                color: "#00e676",
                marginBottom: "20px",
                fontWeight: 500,
              }}
            >
              &gt; MCA Student · Cybersecurity Enthusiast · Web Developer
            </p>

            {/* Objective */}
            <p
              style={{
                fontSize: "0.95rem",
                color: "#8b949e",
                lineHeight: "1.8",
                maxWidth: "580px",
                marginBottom: "36px",
              }}
            >
              A highly motivated self-driven 1st-year MCA student with a strong passion for{" "}
              <span style={{ color: "#c9d1d9" }}>Cybersecurity</span> and{" "}
              <span style={{ color: "#c9d1d9" }}>Web Development</span>. Committed to continuous
              learning, aiming to build a career in Information Security and become a professional
              Full-Stack Web Developer.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "40px" }}>
              <Link href="/projects" className="btn-accent">
                🚀 View Projects
              </Link>
              <Link href="/contact" className="btn-outline">
                📬 Contact Me
              </Link>
              <a
                href="/Sohom_Chakraborty_Resume.pdf"
                download="Sohom_Chakraborty_Resume.pdf"
                className="btn-outline"
              >
                📄 Download CV
              </a>
              <a
                href="https://github.com/sohom09"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                GitHub ↗
              </a>
            </div>

            {/* Contact Strip */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {[
                { label: "+91 8910778791", icon: "📞" },
                { label: "sohomchakraborty.tigps.2005@gmail.com", icon: "✉️" },
                { label: "Bangalore, Karnataka", icon: "📍" },
              ].map((item) => (
                <span
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.78rem",
                    color: "#484f58",
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Profile Photo */}
          <div
            className="animate-float"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div
              style={{
                position: "relative",
                width: "260px",
                height: "260px",
              }}
            >
              {/* Outer glow ring */}
              <div
                style={{
                  position: "absolute",
                  inset: "-4px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #00e676, #00bcd4, #69f0ae)",
                  animation: "spin-slow 8s linear infinite",
                  zIndex: 0,
                }}
              />
              {/* Inner ring */}
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  borderRadius: "50%",
                  background: "#0d1117",
                  zIndex: 1,
                }}
              />
              {/* Photo */}
              <div
                style={{
                  position: "absolute",
                  inset: "6px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  zIndex: 2,
                }}
              >
                <Image
                  src="/me.jpeg"
                  alt="Sohom Chakraborty"
                  fill
                  sizes="260px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card animate-fade-in-up"
              style={{
                padding: "24px",
                textAlign: "center",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div style={{ fontSize: "1.8rem", marginBottom: "8px" }}>{stat.icon}</div>
              <div
                style={{ fontSize: "1.8rem", fontWeight: 900, color: "#00e676", marginBottom: "4px" }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "0.78rem", color: "#8b949e" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .hero-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}


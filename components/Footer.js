"use client";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "#0d1117",
        borderTop: "1px solid #30363d",
        padding: "40px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {/* Logo */}
        <span
          className="mono"
          style={{ fontSize: "1.4rem", fontWeight: 700, color: "#00e676" }}
        >
          &lt;SC /&gt;
        </span>

        {/* Links */}
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { href: "https://github.com/sohom09", label: "GitHub" },
            { href: "https://www.linkedin.com/in/sohom-chakraborty-a3a855281", label: "LinkedIn" },
            { href: "mailto:sohomchakraborty.tigps.2005@gmail.com", label: "Email" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#8b949e",
                textDecoration: "none",
                fontSize: "0.875rem",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#00e676")}
              onMouseLeave={(e) => (e.target.style.color = "#8b949e")}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          style={{
            color: "#484f58",
            fontSize: "0.8rem",
            textAlign: "center",
          }}
        >
          © {year} Sohom Chakraborty · Built with Next.js & Tailwind CSS
          <br />
          <span style={{ color: "#00e676" }}>✦</span> MCA Student · Christ University, Bangalore
        </p>
      </div>
    </footer>
  );
}

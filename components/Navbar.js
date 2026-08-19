"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/about", label: "About", icon: "👤" },
  { href: "/skills", label: "Skills", icon: "⚡" },
  { href: "/projects", label: "Projects", icon: "🚀" },
  { href: "/achievements", label: "Achievements", icon: "🏆" },
  { href: "/resume", label: "Resume", icon: "📄" },
  { href: "/contact", label: "Contact", icon: "📬" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? "rgba(13,17,23,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #30363d" : "none",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            className="mono"
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#00e676",
              letterSpacing: "1px",
            }}
          >
            &lt;SC /&gt;
          </span>
          <span
            style={{
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "#c9d1d9",
            }}
          >
            Sohom Chakraborty
          </span>
        </div>
      </Link>

      {/* Desktop Links */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          alignItems: "center",
        }}
        className="hidden-mobile"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: pathname === link.href ? "#00e676" : "#8b949e",
              background:
                pathname === link.href
                  ? "rgba(0,230,118,0.1)"
                  : "transparent",
              border:
                pathname === link.href
                  ? "1px solid rgba(0,230,118,0.3)"
                  : "1px solid transparent",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "none",
          flexDirection: "column",
          gap: "5px",
          padding: "4px",
        }}
        className="show-mobile"
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "#00e676",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              transform:
                menuOpen && i === 0
                  ? "translateY(7px) rotate(45deg)"
                  : menuOpen && i === 1
                  ? "opacity: 0"
                  : menuOpen && i === 2
                  ? "translateY(-7px) rotate(-45deg)"
                  : "none",
              opacity: menuOpen && i === 1 ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "64px",
            left: 0,
            right: 0,
            background: "rgba(13,17,23,0.97)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid #30363d",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 500,
                color: pathname === link.href ? "#00e676" : "#e6edf3",
                background:
                  pathname === link.href
                    ? "rgba(0,230,118,0.1)"
                    : "transparent",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

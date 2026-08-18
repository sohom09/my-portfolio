"use client";
import { useState } from "react";

const contactLinks = [
  {
    label: "Email",
    value: "sohomchakraborty.tigps.2005@gmail.com",
    href: "mailto:sohomchakraborty.tigps.2005@gmail.com",
    icon: "✉️",
    color: "#ea4335",
  },
  {
    label: "Phone",
    value: "+91 8910778791",
    href: "tel:+918910778791",
    icon: "📞",
    color: "#00e676",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sohom-chakraborty-a3a855281",
    href: "https://www.linkedin.com/in/sohom-chakraborty-a3a855281",
    icon: "💼",
    color: "#0077b5",
  },
  {
    label: "GitHub",
    value: "github.com/sohom09",
    href: "https://github.com/sohom09",
    icon: "🐙",
    color: "#e6edf3",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) errs.subject = "Subject is required.";
    if (!form.message.trim()) {
      errs.message = "Message is required.";
    } else if (form.message.trim().length < 20) {
      errs.message = "Message must be at least 20 characters.";
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const inputStyle = (field) => ({
    background: "#1c2128",
    border: `1px solid ${errors[field] ? "#f85149" : "#30363d"}`,
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#e6edf3",
    fontSize: "0.9rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s ease",
    fontFamily: "Inter, sans-serif",
  });

  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "48px" }}>
        <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
          // get in touch
        </p>
        <h1 className="section-title gradient-text">Contact Me</h1>
        <p style={{ color: "#8b949e", maxWidth: "520px", lineHeight: "1.7", marginTop: "12px" }}>
          Have an opportunity, collaboration, or just want to say hi? I&apos;d love to hear from you!
        </p>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }}
        className="contact-grid"
      >
        {/* Left — Contact Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "8px" }}>
            📬 Direct Contact
          </h2>
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass-card"
              style={{
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                textDecoration: "none",
                color: "#e6edf3",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: `${link.color}18`,
                  border: `1px solid ${link.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                  flexShrink: 0,
                }}
              >
                {link.icon}
              </div>
              <div>
                <p style={{ fontSize: "0.75rem", color: "#484f58", marginBottom: "2px" }}>
                  {link.label}
                </p>
                <p style={{ fontSize: "0.85rem", color: "#c9d1d9", fontWeight: 500 }}>
                  {link.value}
                </p>
              </div>
            </a>
          ))}

          {/* Quick Note */}
          <div
            className="glass-card"
            style={{ padding: "20px", marginTop: "8px" }}
          >
            <p style={{ fontSize: "0.85rem", color: "#8b949e", lineHeight: "1.7" }}>
              💡 <strong style={{ color: "#c9d1d9" }}>Response Time:</strong> I typically respond
              within 24–48 hours. Feel free to connect on LinkedIn for faster responses!
            </p>
          </div>
        </div>

        {/* Right — Contact Form */}
        <div>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "20px" }}>
            📝 Send a Message
          </h2>

          {submitted ? (
            <div
              className="glass-card animate-fade-in-up"
              style={{
                padding: "48px 32px",
                textAlign: "center",
                borderColor: "rgba(0,230,118,0.4)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>✅</div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#00e676", marginBottom: "8px" }}>
                Message Sent!
              </h3>
              <p style={{ color: "#8b949e", fontSize: "0.875rem" }}>
                Thank you for reaching out, {form.name || "there"}! I&apos;ll get back to you soon.
              </p>
              <button
                className="btn-outline"
                style={{ marginTop: "20px" }}
                onClick={() => setSubmitted(false)}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Name */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#8b949e", marginBottom: "6px" }}>
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  style={inputStyle("name")}
                  onFocus={(e) => (e.target.style.borderColor = errors.name ? "#f85149" : "#00e676")}
                  onBlur={(e) => (e.target.style.borderColor = errors.name ? "#f85149" : "#30363d")}
                />
                {errors.name && (
                  <p style={{ color: "#f85149", fontSize: "0.75rem", marginTop: "4px" }}>⚠ {errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#8b949e", marginBottom: "6px" }}>
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={inputStyle("email")}
                  onFocus={(e) => (e.target.style.borderColor = errors.email ? "#f85149" : "#00e676")}
                  onBlur={(e) => (e.target.style.borderColor = errors.email ? "#f85149" : "#30363d")}
                />
                {errors.email && (
                  <p style={{ color: "#f85149", fontSize: "0.75rem", marginTop: "4px" }}>⚠ {errors.email}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#8b949e", marginBottom: "6px" }}>
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  style={inputStyle("subject")}
                  onFocus={(e) => (e.target.style.borderColor = errors.subject ? "#f85149" : "#00e676")}
                  onBlur={(e) => (e.target.style.borderColor = errors.subject ? "#f85149" : "#30363d")}
                />
                {errors.subject && (
                  <p style={{ color: "#f85149", fontSize: "0.75rem", marginTop: "4px" }}>⚠ {errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", color: "#8b949e", marginBottom: "6px" }}>
                  Message * (min. 20 characters)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me more about your idea or opportunity..."
                  rows={5}
                  style={{ ...inputStyle("message"), resize: "vertical" }}
                  onFocus={(e) => (e.target.style.borderColor = errors.message ? "#f85149" : "#00e676")}
                  onBlur={(e) => (e.target.style.borderColor = errors.message ? "#f85149" : "#30363d")}
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                  {errors.message ? (
                    <p style={{ color: "#f85149", fontSize: "0.75rem" }}>⚠ {errors.message}</p>
                  ) : (
                    <span />
                  )}
                  <span className="mono" style={{ fontSize: "0.7rem", color: "#484f58" }}>
                    {form.message.length} chars
                  </span>
                </div>
              </div>

              <button
                id="contact-submit"
                type="submit"
                className="btn-accent"
                disabled={submitting}
                style={{ opacity: submitting ? 0.7 : 1, justifyContent: "center", padding: "14px" }}
              >
                {submitting ? "⏳ Sending..." : "🚀 Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .contact-grid { grid-template-columns: 1fr 1.4fr !important; }
        }
      `}</style>
    </div>
  );
}


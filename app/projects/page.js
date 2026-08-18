// Server Component — demonstrates SSR / Server-Side Rendering
import ProjectFilter from "../../components/ProjectFilter";

export const metadata = {
  title: "Projects | Sohom Chakraborty",
  description: "Projects built by Sohom Chakraborty — Web Dev, AI, Cybersecurity.",
};

// SSR: fetch data from external API on the server
async function getApiPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=4", {
      cache: "no-store", // ensures fresh data on every request (SSR)
    });
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch {
    return [];
  }
}

export default async function ProjectsPage() {
  // This runs on the SERVER — demonstrates SSR
  const apiPosts = await getApiPosts();

  return (
    <div className="page-container">
      {/* Header */}
      <div className="animate-fade-in-up" style={{ marginBottom: "48px" }}>
        <p className="mono" style={{ color: "#00e676", marginBottom: "8px", fontSize: "0.85rem" }}>
          // what i&apos;ve built
        </p>
        <h1 className="section-title gradient-text">My Projects</h1>
        <p style={{ color: "#8b949e", maxWidth: "560px", lineHeight: "1.7", marginTop: "12px" }}>
          A collection of projects showcasing my skills in web development, AI, and cybersecurity.
          Use the filter to explore by category.
        </p>

        {/* SSR badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "16px",
            background: "rgba(0, 188, 212, 0.1)",
            border: "1px solid rgba(0, 188, 212, 0.3)",
            borderRadius: "8px",
            padding: "6px 14px",
          }}
        >
          <span style={{ fontSize: "0.75rem", color: "#00bcd4", fontFamily: "JetBrains Mono, monospace" }}>
            ⚡ Server Component — Data fetched via fetch() on the server (SSR)
          </span>
        </div>
      </div>

      {/* SSR Data Section */}
      {apiPosts.length > 0 && (
        <div style={{ marginBottom: "48px" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#e6edf3", marginBottom: "16px" }}>
            📡 Latest API Data{" "}
            <span style={{ fontSize: "0.75rem", color: "#8b949e", fontWeight: 400 }}>
              (fetched server-side from jsonplaceholder.typicode.com)
            </span>
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(1, 1fr)",
              gap: "12px",
            }}
            className="api-grid"
          >
            {apiPosts.slice(0, 4).map((post) => (
              <div
                key={post.id}
                style={{
                  background: "#1c2128",
                  border: "1px solid #30363d",
                  borderRadius: "10px",
                  padding: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span
                    className="mono"
                    style={{ fontSize: "0.7rem", color: "#00e676" }}
                  >
                    #{post.id}
                  </span>
                </div>
                <p style={{ fontSize: "0.85rem", color: "#c9d1d9", fontWeight: 600, marginBottom: "4px", textTransform: "capitalize" }}>
                  {post.title.slice(0, 55)}...
                </p>
                <p style={{ fontSize: "0.78rem", color: "#484f58" }}>
                  {post.body.slice(0, 80)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Divider */}
      <div style={{ borderTop: "1px solid #30363d", marginBottom: "40px", position: "relative" }}>
        <span
          style={{
            position: "absolute",
            top: "-12px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#0d1117",
            padding: "0 16px",
            fontSize: "0.78rem",
            color: "#8b949e",
            fontFamily: "JetBrains Mono, monospace",
          }}
        >
          CLIENT COMPONENT BELOW (useState + filtering)
        </span>
      </div>

      {/* Client Component — CSR with useState */}
      <ProjectFilter />

      <style>{`
        @media (min-width: 640px) {
          .api-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}


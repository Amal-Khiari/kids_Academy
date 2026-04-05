// NOT-FOUND: Must return simple content only.
// No <html> or <body> — root layout owns those.
export default function NotFound() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", textAlign: "center", padding: "24px" }}>
      <h1 style={{ fontSize: "4rem", fontWeight: "bold", color: "#E59A9A", marginBottom: "1rem" }}>404</h1>
      <p style={{ fontSize: "1.25rem", color: "#64748b", marginBottom: "2rem" }}>Page not found</p>
      <a href="/en" style={{ padding: "12px 24px", background: "#E59A9A", color: "white", borderRadius: "9999px", fontWeight: "600", textDecoration: "none" }}>
        Go Home
      </a>
    </div>
  );
}

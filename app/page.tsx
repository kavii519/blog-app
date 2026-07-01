import Link from "next/link"

const Home = () => {
  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Blog App</h1>
      <p style={subtitleStyle}>
        A simple Next.js application for browsing and sharing blog posts.
      </p>
      <Link href="/blogs" style={buttonStyle}>
        View Blogs →
      </Link>
    </div>
  )
}

const containerStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "4rem 1rem",
}

const titleStyle: React.CSSProperties = {
  fontSize: "2.5rem",
  fontWeight: 700,
  marginBottom: "0.75rem",
  color: "#1e293b",
}

const subtitleStyle: React.CSSProperties = {
  fontSize: "1.1rem",
  color: "#64748b",
  marginBottom: "2rem",
}

const buttonStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "0.75rem 1.5rem",
  backgroundColor: "#1e293b",
  color: "#f8fafc",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: 500,
}

export default Home
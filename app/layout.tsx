import Link from "next/link"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav style={navStyle}>
  <Link href="/" style={linkStyle}>Home</Link>
  <Link href="/blogs" style={linkStyle}>Blogs</Link>
  <Link href="/blogs/new" style={linkStyle}>
    New Blog
  </Link>
</nav>
        <main style={mainStyle}>{children}</main>
      </body>
    </html>
  )
}

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: "1.5rem",
  padding: "1rem 2rem",
  backgroundColor: "#1e293b",
  alignItems: "center",
}

const linkStyle: React.CSSProperties = {
  color: "#f8fafc",
  textDecoration: "none",
  fontWeight: 500,
  fontSize: "1rem",
}

const mainStyle: React.CSSProperties = {
  maxWidth: "800px",
  margin: "0 auto",
  padding: "2rem",
}
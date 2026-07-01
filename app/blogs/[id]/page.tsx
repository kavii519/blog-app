import Link from "next/link"
import { getBlogById } from "../../services/blogs"
import { likeBlogAction } from "../../actions/blogs"

type Props = {
  params: Promise<{ id: string }>
}

export default async function BlogPage({ params }: Props) {
  const { id } = await params
  const blog = getBlogById(Number(id))

  if (!blog) {
    return (
      <div style={notFoundStyle}>
        <p style={notFoundTextStyle}>Blog not found</p>
        <Link href="/blogs" style={backLinkStyle}>
          ← Back to blogs
        </Link>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <Link href="/blogs" style={backLinkStyle}>
        ← Back to blogs
      </Link>
      <h2 style={titleStyle}>{blog.title}</h2>
      <p style={metaStyle}>by {blog.author}</p>
      <a href={blog.url} style={linkStyle}>
        {blog.url}
      </a>
      <div style={likesRowStyle}>
        <span style={likesStyle}>❤ {blog.likes} likes</span>
        <form action={likeBlogAction}>
          <input type="hidden" name="id" value={blog.id} />
          <button type="submit" style={likeButtonStyle}>
            Like
          </button>
        </form>
      </div>
    </div>
  )
}

const containerStyle: React.CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  padding: "2rem 1rem",
}

const titleStyle: React.CSSProperties = {
  fontSize: "1.75rem",
  marginTop: "1rem",
  marginBottom: "0.5rem",
  color: "#1e293b",
}

const metaStyle: React.CSSProperties = {
  color: "#64748b",
  marginBottom: "1rem",
}

const linkStyle: React.CSSProperties = {
  color: "#2563eb",
  textDecoration: "none",
  wordBreak: "break-all",
}

const likesRowStyle: React.CSSProperties = {
  marginTop: "1rem",
  display: "flex",
  alignItems: "center",
  gap: "1rem",
}

const likesStyle: React.CSSProperties = {
  fontWeight: 500,
  color: "#1e293b",
}

const likeButtonStyle: React.CSSProperties = {
  padding: "0.4rem 0.9rem",
  backgroundColor: "#1e293b",
  color: "#f8fafc",
  border: "none",
  borderRadius: "6px",
  fontWeight: 500,
  cursor: "pointer",
}

const notFoundStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "3rem 1rem",
}

const notFoundTextStyle: React.CSSProperties = {
  color: "#64748b",
  marginBottom: "1rem",
}

const backLinkStyle: React.CSSProperties = {
  display: "inline-block",
  marginBottom: "1rem",
  color: "#2563eb",
  textDecoration: "none",
  fontSize: "0.9rem",
}
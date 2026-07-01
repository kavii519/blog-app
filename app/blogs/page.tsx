import { getBlogs } from "../services/blogs";
import Link from "next/link";

export default async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter = "" } = await searchParams;

  const blogs = getBlogs(filter);

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Blogs</h2>

      <form method="GET" style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="filter"
          defaultValue={filter}
          placeholder="Search by title..."
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>
          Search
        </button>
      </form>

      <ul style={listStyle}>
        {blogs.map((blog) => (
          <li key={blog.id} style={cardStyle}>
            <h3 style={titleStyle}>
              <Link
                href={`/blogs/${blog.id}`}
                style={{ textDecoration: "none", color: "#1e293b" }}
              >
                {blog.title}
              </Link>
            </h3>

            <p style={metaStyle}>by {blog.author}</p>

            <a
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              {blog.url}
            </a>

            <div style={likesStyle}>❤ {blog.likes} likes</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  maxWidth: "700px",
  margin: "0 auto",
  padding: "2rem 1rem",
};

const headingStyle: React.CSSProperties = {
  fontSize: "2rem",
  marginBottom: "1.5rem",
  color: "#1e293b",
};

const inputStyle: React.CSSProperties = {
  padding: "8px",
  marginRight: "10px",
  width: "250px",
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 14px",
  cursor: "pointer",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const cardStyle: React.CSSProperties = {
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  padding: "1.25rem",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const titleStyle: React.CSSProperties = {
  margin: "0 0 0.25rem",
  fontSize: "1.25rem",
};

const metaStyle: React.CSSProperties = {
  margin: "0 0 0.5rem",
  color: "#64748b",
  fontSize: "0.9rem",
};

const linkStyle: React.CSSProperties = {
  color: "#2563eb",
  textDecoration: "none",
  fontSize: "0.9rem",
  wordBreak: "break-all",
};

const likesStyle: React.CSSProperties = {
  marginTop: "0.75rem",
  fontWeight: 500,
  color: "#1e293b",
};
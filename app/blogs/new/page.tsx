import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Create New Blog</h2>

      <form action={createBlog} style={formStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>
            Title
            <input type="text" name="title" required style={inputStyle} />
          </label>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>
            Author
            <input type="text" name="author" required style={inputStyle} />
          </label>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>
            URL
            <input type="url" name="url" required style={inputStyle} />
          </label>
        </div>

        <button type="submit" style={buttonStyle}>
          Create
        </button>
      </form>
    </div>
  )
}

const containerStyle: React.CSSProperties = {
  maxWidth: "500px",
  margin: "0 auto",
  padding: "2rem 1rem",
}

const headingStyle: React.CSSProperties = {
  fontSize: "1.75rem",
  marginBottom: "1.5rem",
  color: "#1e293b",
}

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
}

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
}

const labelStyle: React.CSSProperties = {
  fontWeight: 500,
  marginBottom: "0.25rem",
  color: "#1e293b",
}

const inputStyle: React.CSSProperties = {
  padding: "0.5rem",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  marginTop: "0.25rem",
  fontSize: "1rem",
}

const buttonStyle: React.CSSProperties = {
  padding: "0.75rem",
  backgroundColor: "#1e293b",
  color: "#f8fafc",
  border: "none",
  borderRadius: "6px",
  fontWeight: 500,
  cursor: "pointer",
}

export default NewBlog
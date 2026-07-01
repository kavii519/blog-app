const blogs = [
  {
    id: 1,
    title: "Learning Next.js",
    author: "John Doe",
    url: "https://nextjs.org",
    likes: 120,
  },
  {
    id: 2,
    title: "React Basics",
    author: "Jane Smith",
    url: "https://react.dev",
    likes: 98,
  },
  {
    id: 3,
    title: "Full Stack Open",
    author: "University of Helsinki",
    url: "https://fullstackopen.com",
    likes: 250,
  },
]

let nextId = 4

export const getBlogs = (filter?: string) => {
  const sorted = [...blogs].sort((a, b) => b.likes - a.likes)
  if (!filter) return sorted
  return sorted.filter(blog =>
    blog.title.toLowerCase().includes(filter.toLowerCase())
  )
}

export const getBlogById = (id: number) => {
  return blogs.find(blog => blog.id === id)
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 })
}

export const likeBlog = (id: number) => {
  const blog = blogs.find(blog => blog.id === id)
  if (blog) {
    blog.likes += 1
  }
}
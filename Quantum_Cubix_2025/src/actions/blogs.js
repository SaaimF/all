const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
console.log(BASE_URL)

// Utility to format a single blog object from the real API
function formatBlog(blog) {
  return {
    id: blog.id,
    title: blog.name,
    description: blog.excerpt || blog.description || "",
    category: blog.category?.name || "General",
    author: blog.emails?.split("@")[0] || "Unknown Author",
    image: blog.imagePath?.startsWith("http")
      ? blog.imagePath
      : `${process.env.NEXT_PUBLIC_BASE_URL}/${blog.imagePath}`, // or use BASE_URL to make it dynamic
    date: blog.createdAt || new Date().toISOString(),
    reactions: blog.reactions || Math.floor(Math.random() * 100), // fallback
    views: blog.views || Math.floor(Math.random() * 500), // fallback
  };
}

// Fetch all blogs (paginated) from your real API
export async function fetchBlogs(category, search) {
  const res = await fetch(`${BASE_URL}/api/blogs`, { cache: "no-store" });
  const data = await res.json();

  let blogs = data.blogs.map(formatBlog);

  // Apply frontend category filter (by name)
  if (category) {
    blogs = blogs.filter(
      (blog) => blog.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Apply frontend search filter (title + description)
  if (search) {
    const searchLower = search.toLowerCase();
    blogs = blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(searchLower) ||
        blog.description.toLowerCase().includes(searchLower)
    );
  }

  return {
    blogs,
  };
}
// Fetch a single blog by ID from your real API
export async function getBlogById(id) {
  const res = await fetch(`${BASE_URL}/api/blog/${id}`);
  const blog = await res.json();
  console.log(blog)
  return blog.blog;
}

// Get 3 suggested blogs from the same category, excluding current
export async function getBlogSuggestions(currentBlogId, category) {
  const { blogs } = await fetchBlogs();

  return blogs
    .filter(
      (blog) => blog.id !== Number(currentBlogId) && blog.category === category
    )
    .slice(0, 3);
}

export async function getBlogCategories() {
  const res = await fetch(`${BASE_URL}/api/blog-categories`);
  const categories = await res.json();
  return categories.categories;
}

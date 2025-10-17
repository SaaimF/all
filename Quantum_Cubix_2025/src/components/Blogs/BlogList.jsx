import React from 'react';
import BlogCard from './BlogCard';

const BlogList = ({ blogs }) => {
  console.log(blogs)
  console.log(process.env.NEXT_PUBLIC_BASE_URL)
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id='blog-list-section'>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} {...blog} />
      ))}
    </div>
  );
};

export default BlogList;

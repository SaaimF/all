// import React, { Suspense, lazy } from "react";

// // Lazy load the inner component
// const BlogDetailPageInner = lazy(() => import("./BlogDetailPageInner"));

// const BlogDetailPage = () => {
//   return (
//     <Suspense fallback={<div className="p-4">Loading blog...</div>}>
//       <BlogDetailPageInner />
//     </Suspense>
//   );
// };

// export default BlogDetailPage;


import React from "react";
import { useParams, Link } from "react-router-dom";
import { our_blogs_data } from "../../Utils/DummyData";

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = our_blogs_data.find((b) => b.id === Number(slug));

  if (!blog) {
    return (
      <div className="text-center py-20 text-white">
        <h2 className="text-2xl font-bold">Blog not found</h2>
        <Link to="/" className="text-primary underline mt-4 block">
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 py-12 px-4 text-white">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center lg:items-start gap-10 max-w-6xl">
        
        {/* Left Content */}
        <div className="flex-1">
          {/* Category Tag */}
          <span className="bg-gray-700 text-white px-4 py-1 rounded-full text-sm font-medium shadow-md">
            {blog.category || "Web Development"}
          </span>

          {/* Title */}
          <h1 className="text-4xl font-extrabold mt-4 mb-6 leading-snug text-red-500">
            {blog.title}
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mb-8">
            {blog.details ||
              "Web development is the comprehensive process of building, creating, and maintaining websites and web applications for the internet."}
          </p>

          {/* Meta Info */}
          <div className="flex items-center gap-8 text-gray-400 text-sm">
           
            <div className="flex items-center gap-2">
              {/* <User className="w-4 h-4" /> */}
              <span>{blog.author || "DEV DESIGN STUDIO HUB"}</span>
            </div>
          </div>

          {/* Back Link */}
          <Link
            to="/"
            className="inline-block mt-8 text-primary font-semibold hover:underline"
          >
            ← Back to Blogs
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;


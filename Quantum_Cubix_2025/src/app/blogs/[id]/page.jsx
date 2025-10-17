// app/blog/[id]/page.jsx
import React from "react";
import { format } from "date-fns";
import { getBlogById, getBlogSuggestions } from "@/actions/blogs";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import BlogCard from "@/components/Blogs/BlogCard";
import Image from "next/image";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);
  
  return {
    title: blog.meta_title || blog.name,
    description: blog.meta_desc || blog.excerpt,
    keywords: blog.focus_keys,
    openGraph: {
      title: blog.meta_title || blog.name,
      description: blog.meta_desc || blog.excerpt,
      images: [
        {
          url: blog.imagePath,
          width: 800,
          height: 400,
          alt: blog.alt_text || blog.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.meta_title || blog.name,
      description: blog.meta_desc || blog.excerpt,
      images: [blog.imagePath],
    },
  };
}

export default async function BlogPage({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);
  const suggestions = await getBlogSuggestions(id, blog.category);
  const formattedDate = format(new Date(blog.createdAt), "MMMM dd, yyyy");
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary to-secondary text-white py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/globe_anim.png"
            alt="Background"
            fill
            style={{ 
              objectFit: 'cover',
              opacity: 0.1,
              scale: 1.5
            }}
            className="object-cover"
            priority
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/90 z-10" />
        
        {/* Content */}
        <div className="relative z-20 max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Category Badge */}
              <div className="mb-6">
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-semibold border border-white/30">
                  {blog.category?.name || 'Uncategorized'}
                </span>
              </div>

              {/* Blog Title */}
              <h1 className="font-tunnels text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-8 text-secondary">
                {blog.name}
              </h1>

              {/* Excerpt */}
              {blog.excerpt && (
                <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
                  {blog.excerpt}
                </p>
              )}

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-8 text-white/90">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-justify">Published</p>
                    <p className="text-lg font-semibold text-justify">{formattedDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-justify">Author</p>
                    <p className="text-lg font-semibold text-justify">Quantum Cubix Team</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Featured Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-sm">
                {blog.imagePath ? (
                  <Image
                    src={blog.imagePath}
                    alt={blog.alt_text || blog.name}
                    width={600}
                    height={400}
                    className="w-full h-[400px] object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-[400px] bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <div className="text-center text-white">
                      <svg className="w-20 h-20 mx-auto mb-4 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                      <p className="text-lg font-medium text-justify">Blog Image</p>
                      <p className="text-sm opacity-80 text-justify">No image available</p>
                    </div>
                  </div>
                )}
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">

        {/* Blog Content */}
        <div className="p-8 md:p-12">
          <div
            className="prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-tunnels prose-headings:mb-4 prose-headings:mt-8 prose-a:text-secondary prose-a:no-underline hover:prose-a:underline prose-strong:text-primary prose-ul:text-gray-700 prose-ol:text-gray-700 prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4 prose-li:mb-2 prose-blockquote:border-l-4 prose-blockquote:border-secondary prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-gray-600"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />
        </div>

        {/* Tags and Keywords Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Focus Keywords */}
          {blog.focus_keys && (
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-6 border border-secondary/20">
              <h3 className="font-tunnels text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.243 3.03a1 1 0 01.727 1.213L9.53 6h2.94l.56-2.243a1 1 0 111.94.486L14.53 6H17a1 1 0 110 2h-2.97l-1 4H15a1 1 0 110 2h-2.47l-.56 2.242a1 1 0 11-1.94-.485L10.47 14H7.53l-.56 2.242a1 1 0 11-1.94-.485L5.47 14H3a1 1 0 110-2h2.97l1-4H5a1 1 0 110-2h2.47l.56-2.243a1 1 0 011.213-.727zM9.03 8l-1 4h2.94l1-4H9.03z" clipRule="evenodd" />
                </svg>
                Focus Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {blog.focus_keys.split(',').map((keyword, index) => (
                  <span
                    key={index}
                    className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-secondary/90 transition-colors duration-200"
                  >
                    {keyword.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Social Tags */}
          {blog.soc_tags && (
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20">
              <h3 className="font-tunnels text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                Social Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {blog.soc_tags.split(',').map((tag, index) => (
                  <span
                    key={index}
                    className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
                  >
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Suggestion Section */}
      {suggestions.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="heading2 mb-6">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((blog) => (
              <BlogCard key={blog.id} {...blog} />
            ))}
          </div>
        </div>
      )}

      <BookAnAppointment />
    </div>
  );
}

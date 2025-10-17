import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import parse from "html-react-parser";

const BlogDetailPageInner = () => {
    const location = useLocation();
    const params = useParams();
    const slug = params?.slug;

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;

        const fetchBlog = async () => {
            try {
                const res = await fetch(`https://api.devdesignstudiohub.com/api/blog/${slug}`);
                if (!res.ok) {
                    setBlog(null);
                } else {
                    const result = await res.json();
                    setBlog(result.blog || result);
                }
            } catch (error) {
                console.error("Failed to load blog:", error);
                setBlog(null);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [slug]);

    if (!slug) return (
        <div className="p-4 text-center text-white font-bold h-[50vh] flex items-center justify-center text-[50px]">
            Slug not provided
        </div>
    );

    if (loading) return (
        <div className="p-4 text-center text-white font-bold h-[50vh] flex items-center justify-center text-[50px]">
            Loading blog...
        </div>
    );

    if (!blog) return (
        <div className="p-4 text-center text-white font-bold h-[50vh] flex items-center justify-center text-[50px]">
            Blog not found
        </div>
    );

    return (
        <section className="bg-dark_color text-white_color min-h-screen py-12 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="w-full h-72 md:h-96 overflow-hidden rounded-md shadow-md mb-6">
                    <img
                        src={blog.imagePath}
                        alt={blog.alt_text}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="mb-4 text-sm text-text_color flex items-center gap-2">
                    <span className="bg-dark_gray_color text-light_gray_color px-3 py-1 rounded-full text-xs font-medium">
                        Category: {blog.category?.name || "Uncategorized"}
                    </span>
                    <span className="text-gray_color">|</span>
                    <span className="text-light_gray_color">
                        Published on: {new Date(blog.createdAt).toLocaleDateString()}
                    </span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-white_color mb-4">
                    {blog.name}
                </h1>

                <span>{parse(blog?.description)}</span>

                <article
                    className="prose prose-invert max-w-none prose-headings:text-white_color prose-p:text-text_color prose-a:text-blue_color prose-img:rounded-md prose-img:shadow-md prose-li:marker:text-cyan_color"
                    dangerouslySetInnerHTML={{
                        __html:
                            typeof blog.excerpt === "string"
                                ? blog.excerpt
                                : `<p>${blog.description || "No content available."}</p>`,
                    }}
                />

                <div className="mt-10 text-sm text-gray_color">
                    <p>
                        Original article:
                        <a
                            href={blog.can_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 text-blue_color hover:underline"
                        >
                            {blog.can_url}
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default BlogDetailPageInner;

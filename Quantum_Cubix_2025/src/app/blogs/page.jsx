import { fetchBlogs, getBlogCategories } from "@/actions/blogs";
import BlogCard from "@/components/Blogs/BlogCard";
import FeaturedBlogCard from "@/components/Blogs/FeaturedBlogCard";
import TrendingTopics from "@/components/Blogs/TrendingTopics";
import HeroSection from "@/components/common/HeroSection";
import BookAnAppointment from "@/components/Services/BookAnAppointment";
import Image from "next/image";
import React from "react";

export const metadata = {
  title: "Quantum Cubix Blog | Digital Marketing & Tech Insights",
  description: "Dive into the Quantum Cubix blog for the latest insights, expert tips, and trends in digital marketing, web development, and design. Stay ahead with our articles.",
};

const BlogsPage = async ({ searchParams }) => {
  const { category, search } = await searchParams;
  const [blogs, categories] = await Promise.all([
    fetchBlogs(category, search),
    getBlogCategories()
  ]);

  return (
    <div>
      <HeroSection
        title="Insights That Inspire"
        highlight1="Growth"
        highlight2=""
        description="Stay ahead in the digital world with expert insights, trends, and strategies from Quantum Cubix. Our blog delivers valuable content on app development, tech innovation, design, and scalable digital solutions."
        ctaText="GET STARTED"
        ctaLink="/contact"
        backgroundGif={"/images/globe_anim.png"}
        floatingImageURL={"/images/blog-hero.png"}
        isBlack
        position="center"
      />
      <div className="container mx-auto px-4 py-16 sm:py-20">
        <h1 className="heading1 !text-secondary !mb-6 text-center sm:text-left">
          Latest Blogs
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.blogs.slice(0, 3).map((blog) => (
            <BlogCard {...blog} key={blog.id} />
          ))}
        </div>
      </div>
      <FeaturedBlogCard
        title="How We Are Using Our Business as a Force For Good"
        date="2025-02-07"
        comments="No Comments"
        excerpt="Maecenas dignissim urna vitae aliquet ullamcorper. Vivamus non purus aliquet, ornare metus ut, finibus turpis..."
        image="/images/innovative-business-technology.png"
        slug="how-we-use-business-for-good"
      />
      <TrendingTopics blogs={blogs.blogs} categories={categories} />
      <BookAnAppointment />
    </div>
  );
};

export default BlogsPage;

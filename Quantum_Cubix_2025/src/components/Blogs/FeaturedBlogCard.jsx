import Image from "next/image";
import Link from "next/link";
import React from "react";
import { format } from "date-fns";

const FeaturedBlogCard = ({
  title,
  date,
  comments = "No Comments",
  excerpt,
  image,
  slug,
}) => {
  return (
    <section className="bg-card text-white py-14 px-6 md:px-16 relative z-10">
      <Image
        fill
        src={"/images/blogs-2-bg.png"}
        alt={"/images/blogs-2-bg.png"}
        priority
      />
      <div className="container mx-auto grid md:grid-cols-2 items-center gap-10 z-10 relative">
        {/* Text Content */}
        <div>
          <h2 className="heading2 !text-white !text-left">{title}</h2>
          <p className="text-secondary/80 mb-4 text-sm font-medium text-justify">
            {format(new Date(date), "MMMM d, yyyy")} • {comments}
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6 text-justify">
            {excerpt}
          </p>
        </div>

        {/* Image Content */}
        <div className="w-full">
          <Image
            src={image}
            alt={title}
            width={600}
            height={400}
            className="w-full h-auto object-cover rounded-xl shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedBlogCard;

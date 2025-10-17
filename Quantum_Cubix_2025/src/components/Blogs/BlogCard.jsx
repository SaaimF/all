import Image from "next/image";
import React from "react";
import { format } from "date-fns";
import Link from "next/link";

const BlogCard = ({ id, title, category, date, image }) => {
  const formattedDate = format(new Date(date), "MMMM d, yyyy"); // → February 7, 2025

  return (
    <Link href={"/blogs/" + id} className="mb-6">
      <Image
        src={image}
        alt={title}
        width={504}
        height={200}
        className="w-full max-h-[27vh] rounded-lg shadow-lg"
      />
      <h2 className="text-[40px] font-tunnels font-bold mt-2 text-primary line-clamp-1">
        {title}
      </h2>
      <div className="text-sm text-primary mt-1">
        <span className="text-secondary">{category}</span> •{" "}
        <span className="text-secondary">{formattedDate}</span>
      </div>
    </Link>
  );
};

export default BlogCard;

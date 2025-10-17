import React from "react";

const BlogsBanner = () => {
  return (
    <>
      <section className="bg-blogPattern w-full min-h-[50vh] bg-no-repeat bg-cover bg-center">
        <div className="max-w-3xl mx-auto px-4 py-10 sm:py-12 md:py-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl md:py-6 py-4 font-semibold rounded bg-[#3e3d3d86] text-white text-center">
            Blogs
          </h2>
        </div>
      </section>
    </>
  );
};

export default BlogsBanner;

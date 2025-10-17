import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import parse from "html-react-parser";
import Container from "../../../Components/Container";
import { IMAGES } from "../../../Utils/images";

const BlogsCard = () => {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const fetchBlogs = async (page = 1) => {
    try {
      setError(null);
      const res = await fetch(`https://api.devdesignstudiohub.com/api/blogs?page=${page}`);
      if (!res.ok) throw new Error("Failed to load blogs");
      const data = await res.json();
      setBlogs(data.blogs);
      setPagination(data.pagination);
    } catch (err) {
      console.error("Blog fetch error:", err);
      setError("Something went wrong while loading blogs. Please try again.");
    }
  };

  useEffect(() => {
    fetchBlogs(currentPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div className="container mx-auto md:p-6 p-3">
      {error ? (
        <div className="text-center text-red-500 my-8">
          <p>{error}</p>
          <button
            onClick={() => fetchBlogs(currentPage)}
            className="mt-4 px-4 py-2 bg-secondary text-white rounded hover:bg-secondary/90"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {/* Blog Grid */}
          <section className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 items-start gap-4 md:py-6 py-2">
            {blogs.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/blogs-detail/${item.url}`)}
                className="text-white_color bg-[#343434] rounded shadow cursor-pointer hover:scale-[1.02] transition-all duration-300"
              >
                <img
                  src={item.imagePath}
                  alt={item.alt_text || item.name}
                  className="w-full h-48 object-cover rounded-t"
                />
                <div className="flex flex-col gap-2 py-2 px-3">
                  <span className="text-sm text-gray-300">
                    Posted Date:{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                  <h4 className="text-base font-semibold">{item.name}</h4>
                  <div className="flex justify-between items-end">
                    <span>
                      {parse(item?.description?.slice(0, 30))} ...
                    </span>
                    <img src={IMAGES.ARROWRIGHT} alt="arrow" className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-6 flex-wrap text-white">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={!pagination.hasPrevPage}
              className="px-2 py-1 text-lg rounded disabled:opacity-50 hover:bg-gray-700"
            >
              &lt;
            </button>

            {Array.from({ length: pagination.totalPages || 1 }).map((_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded ${
                    currentPage === page
                      ? "bg-green-100 text-green-700 font-semibold"
                      : "hover:bg-gray-700"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={!pagination.hasNextPage}
              className="px-2 py-1 text-lg rounded disabled:opacity-50 hover:bg-gray-700"
            >
              &gt;
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BlogsCard;

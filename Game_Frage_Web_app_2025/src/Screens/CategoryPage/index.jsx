import React, { useEffect, useState } from "react";
import { PlusCircle } from "lucide-react";
import Container from "../../Components/Container";
import api from "../../api/AxiosInterceptor";
import ENDPOINTS from "../../Utils/Endpoints";
import { showToast } from "../../Components/ShowToast";

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [error, setError] = useState("");

  // ✅ Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // ✅ Fetch categories
  const getCategories = async () => {
    try {
      const response = await api.get({ url: ENDPOINTS.GETCATEGORIES.GET });
      setCategories(response || []); // ✅ safe fallback
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // ✅ Add category with validation
  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      setError("Category name cannot be empty.");
      return;
    }

    if (newCategory.length < 3) {
      setError("Category name must be at least 3 characters.");
      return;
    }

    try {
      const response = await api.post({
        url: ENDPOINTS.GETCATEGORIES.GET,
        data: { name: newCategory.trim() },
      });
      console.log("response", response);
      showToast({message:response?.message,isError:false})
      setNewCategory("");
      setError("");
      getCategories(); // ✅ refresh list
    } catch (err) {
      console.error("Error adding category:", err);
      setError("Failed to add category. Please try again.");
    }
  };

  // ✅ Pagination logic
  const totalPages = Math.ceil(categories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCategories = categories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <Container className="min-h-screen text-white px-6 py-10">
      <h1 className="main-heading text-white font-font-dmSans mb-6">
        Category Management
      </h1>

      {/* Input Section */}
      <div className="flex items-center gap-4 mb-2">
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Enter category name..."
          className="px-4 py-2 rounded border border-white text-white bg-transparent w-80 placeholder-gray-400"
        />
        <button
          onClick={handleAddCategory}
          className="flex items-center gap-2 bg-Moderate text-black border border-white px-4 py-2 rounded-2xl hover:bg-[--color-goldenrod]"
        >
          <PlusCircle size={18} /> Add
        </button>
      </div>

      {/* ✅ Validation Error */}
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {/* Categories Table */}
      <div className="bg-darkblues p-6 rounded-2xl shadow-lg">
        <table className="w-full text-left">
          <thead className="border-b border-[--color-lightGray] text-white">
            <tr>
              <th className="py-3 px-2">#</th>
              <th className="py-3 px-2">Category Name</th>
              <th className="py-3 px-2">Created At</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {paginatedCategories.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-4 text-[--color-boulder]"
                >
                  No categories found.
                </td>
              </tr>
            ) : (
              paginatedCategories.map((cat, index) => (
                <tr
                  key={cat.id}
                  className="border-b border-[--color-lightGray] hover:bg-[--color-balticSea]"
                >
                  <td className="py-3 px-2">{startIndex + index + 1}</td>
                  <td className="py-3 px-2">
                    {cat.name || <span className="text-gray-400">Unnamed</span>}
                  </td>
                  <td className="py-3 px-2">
                    {new Date(cat.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* ✅ Pagination Controls */}
        {categories.length > itemsPerPage && (
          <div className="flex justify-between items-center mt-4">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === 1
                  ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                  : "bg-Moderate text-black hover:bg-[--color-goldenrod]"
              }`}
            >
              Previous
            </button>

            <span className="text-white">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === totalPages
                  ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                  : "bg-Moderate text-black hover:bg-[--color-goldenrod]"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Container>
  );
}

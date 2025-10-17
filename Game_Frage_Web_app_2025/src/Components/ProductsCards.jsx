import React, { useState } from "react";
import { IMAGES } from "../Utils/images";
import { useNavigate } from "react-router-dom";
import GradientSpinner from "./GradientSpinner";

const ProductsCards = ({ activeTab, cardData }) => {
  const navigate = useNavigate();
  const imgpath = import.meta.env.VITE_APP_BASE_URL;

  const itemsPerPage = 12;

  const filteredItems = cardData.filter((item) => {
    if (activeTab === "All") return true;
    return item.status === activeTab?.toLowerCase();
  });

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPagination = () => {
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pages.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`px-3 py-1 border rounded-md ${
              i === currentPage
                ? "bg-white text-black"
                : "text-white border-white"
            }`}
          >
            {i}
          </button>
        );
      } else if (
        (i === currentPage - 2 && i > 1) ||
        (i === currentPage + 2 && i < totalPages)
      ) {
        pages.push(
          <span key={`ellipsis-${i}`} className="px-2 text-white">
            ...
          </span>
        );
      }
    }

    return (
      <div className="flex gap-2 justify-start mt-6">
        {/* Previous Button */}
        {currentPage > 1 && (
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-3 py-1 border rounded-md text-white border-white"
          >
            &lsaquo; PREV
          </button>
        )}

        {pages}

        {/* Next Button */}
        {currentPage < totalPages && (
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-3 py-1 border rounded-md text-white border-white"
          >
            NEXT &rsaquo;
          </button>
        )}
      </div>
    );
  };

  const handleNavigate = (item) => {
    const formate_name = item.title;
    navigate(`/products?type=${formate_name}`);
  };

  return (
    <>
      {cardData.length > 0 ? (
        <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 md:gap-4 gap-2 text-lightGray">
          {paginatedItems.map((item, ind) => (
            <div key={ind} className="md:p-4 p-2 rounded-xl bg-darkblues py-4">
              <div className="flex items-start justify-between">
                <div className="flex md:gap-4 gap-2">
                  <span>
                    <img
                      src={`${imgpath}${item?.images[0]}`}
                      alt={item?.images[0]}
                      className="md:min-w-[50px] rounded max-w-[50px] object-contain"
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-semibold font-openSans line-clamp-1 break-all ">
                      {item?.title}
                    </span>
                    <span className="font-semibold text-ceramic">
                      {item?.category ? item?.category : "Any"}
                    </span>
                    <span className="font-semibold font-rubik">
                      $ {item?.price}
                    </span>
                  </div>
                </div>
                <button
                  disabled={item?.status === "active"}
                  onClick={() => handleNavigate(item)}
                  className={`rounded-sm ${item?.status === "active"?"cursor-default bg-[#dbdbdb00]":"cursor-pointer bg-[#DBDBDB0D] "}    px-0.5`}
                >
                  <img
                    src={IMAGES.MENUICON}
                    alt={IMAGES.MENUICON}
                    className={`max-w-[30px] object-contain rotate-90`}
                  />
                </button>
              </div>

              <div className="flex flex-col mt-4">
                <span className="text1 font-semibold font-openSans">
                  Summary
                </span>
                <span className="text2 font-medium text-ceramic font-openSans line-clamp-2">
                  {item.description}
                </span>
              </div>
            </div>
          ))}
          <div>
            {/* Pagination Controls */}
            {totalPages > 1 && renderPagination()}
          </div>
        </div>
      ) : (
        <GradientSpinner />
      )}
    </>
  );
};

export default ProductsCards;

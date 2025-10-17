// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom"; // Or use <a href=""> if router is not used
// import { IMAGES } from "../../Utils/images"; // Adjust the path as needed

// const OurBlogs = () => {
//   const [blogs, setBlogs] = useState([]);

//   const fetchBlogs = async (page = 1) => {
//     try {
//       const res = await fetch(
//         `https://api.devdesignstudiohub.com/api/blogs?page=${page}&limit=3`
//       );
//       const data = await res.json();
//       setBlogs(data.blogs);
//     } catch (error) {
//       console.error("Failed to fetch blogs", error);
//     }
//   };

//   useEffect(() => {
//     fetchBlogs(1);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);

//   return (
//     <main className="relative pb-20">
//       <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 gap-4 py-6">
//         {blogs.map((item, index) => (
//           <div key={index} className="relative group">
//             <img
//               src={item.imagePath}
//               alt={item.title}
//               className="md:w-[470px] sm:w-[235px] w-full mx-auto object-cover"
//             />
//             <div className="absolute md:w-[470px] sm:w-[235px] w-full mx-auto inset-0 bg-black/50 bg-opacity-50 flex flex-col justify-end text-white_color md:p-4 p-2 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
//               <h3 className="text1 font-medium">{item.title}</h3>
//               <p className="text2">{item.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="absolute left-1/2 bottom-0 -translate-x-1/2">
//         <Link
//           to="/blogs"
//           className="group inline-block relative cursor-pointer mb-6 mx-auto"
//         >
//           {/* Border animation */}
//           <div className="h-[1px] bg-white absolute left-0 bottom-0 w-0 group-hover:w-full transition-all duration-300 ease-in-out"></div>

//           <div className="flex items-center justify-center gap-2 px-2 py-1">
//             <span className="inline-block w-5 overflow-hidden transition-all duration-300 ease-in-out group-hover:mr-2">
//               <img
//                 src={IMAGES.ARROWRIGHTICON}
//                 alt="arrow"
//                 className="translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
//               />
//             </span>

//             <span className="text-white">See More</span>
//           </div>
//         </Link>
//       </div>
//     </main>
//   );
// };

// export default OurBlogs;


import React from "react";
import { Link } from "react-router-dom"; // Or use <a href=""> if router is not used
import { IMAGES } from "../../Utils/images"; // Adjust the path as needed
import { our_blogs_data } from "../../Utils/DummyData"; // <-- aap yahan import karenge

const OurBlogs = () => {
  return (
    <main className="relative pb-20 container md:p-6 p-3 mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 gap-4 py-6">
        {our_blogs_data.map((item, index) => (
          <Link to={`/blogs-detail/${item.id}`} key={index} className="relative group">
            <img
              src={item.image}
              alt={item.title}
              className="md:w-[470px] sm:w-[235px] w-full mx-auto object-cover"
            />
            <div className="absolute md:w-[470px] sm:w-[235px] w-full mx-auto inset-0 bg-black/50 bg-opacity-50 flex flex-col justify-end text-white_color md:p-4 p-2 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
              <h3 className="text1 font-medium">{item.title}</h3>
              <p className="text2">{item.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="absolute left-1/2 bottom-0 -translate-x-1/2">
        <Link
          to="/blogs"
          className="group inline-block relative cursor-pointer mb-6 mx-auto"
        >
          {/* Border animation */}
          <div className="h-[1px] bg-white absolute left-0 bottom-0 w-0 group-hover:w-full transition-all duration-300 ease-in-out"></div>

          {/* <div className="flex items-center justify-center gap-2 px-2 py-1">
            <span className="inline-block w-5 overflow-hidden transition-all duration-300 ease-in-out group-hover:mr-2">
              <img
                src={IMAGES.ARROWRIGHTICON}
                alt="arrow"
                className="translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out"
              />
            </span>

            <span className="text-white">See More</span>
          </div> */}
        </Link>
      </div>
    </main>
  );
};

export default OurBlogs;

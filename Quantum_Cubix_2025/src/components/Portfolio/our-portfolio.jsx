import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImagePanZoomViewer from "./ImagePanZoomViewer";

const portfolioItems = [
  // Web Development (6 items)
  {
    id: 1,
    image: "/images/portfolio1.png",
    imageLarge: "/images/portfolio1-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Aroma King",
    subtitle: "Luxury in Every Breath",
  },
  {
    id: 2,
    image: "/images/portfolio2.png",
    imageLarge: "/images/portfolio2-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "D-S-R",
    subtitle: "Coaching Champions in Golf",
  },
  {
    id: 3,
    image: "/images/portfolio3.png",
    imageLarge: "/images/portfolio3-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "No Limits. We Coach Golf",
    subtitle: "Precision. Focus. Excellence.",
  },
  {
    id: 4,
    image: "/images/portfolio4.png",
    imageLarge: "/images/portfolio4-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Bid-Drive",
    subtitle: "Where Bids Meet the Road",
  },
  {
    id: 5,
    image: "/images/portfolio5.png",
    imageLarge: "/images/portfolio5-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Dev Design Studio Hub",
    subtitle: "Crafting Smart Designs Web & Apps",
  },
  {
    id: 6,
    image: "/images/portfolio6.png",
    imageLarge: "/images/portfolio6-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "SaaS platform site",
    subtitle: "Workforce Management",
  },
  {
    id: 7,
    image: "/images/portfolio7.png",
    imageLarge: "/images/portfolio7-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Rivo",
    subtitle: "Where Comfort Meets Class",
  },
  {
    id: 8,
    image: "/images/portfolio8.png",
    imageLarge: "/images/portfolio8-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Dial Boxx",
    subtitle: "Ai E-Commerce Builder",
  },
  {
    id: 9,
    image: "/images/portfolio9.png",
    imageLarge: "/images/portfolio9-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Mar Kiza",
    subtitle: "Touch in Winter, Effortlessly",
  },
  {
    id: 10,
    image: "/images/portfolio10.png",
    imageLarge: "/images/portfolio10-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Federal Insurance Ombudsman",
    subtitle: "Independent. Fair. Accessible.",
  },
  {
    id: 11,
    image: "/images/portfolio11.png",
    imageLarge: "/images/portfolio11-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Brothers Air Conditioning",
    subtitle: "Where Comfort Meets Care",
  },
  {
    id: 12,
    image: "/images/portfolio12.png",
    imageLarge: "/images/portfolio12-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Astral Developers",
    subtitle: "Innovative Code, Stellar Solutions",
  },
  {
    id: 13,
    image: "/images/portfolio13.png",
    imageLarge: "/images/portfolio13-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Astero",
    subtitle: "Smart Solutions. Stellar Results",
  },
  {
    id: 14,
    image: "/images/portfolio14.png",
    imageLarge: "/images/portfolio14-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Deep Saloon",
    subtitle: "Where Style Meets Convenience",
  },
  {
    id: 15,
    image: "/images/portfolio15.png",
    imageLarge: "/images/portfolio15-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "Papa Raazi",
    subtitle: "CMS Website",
  },
  {
    id: 16,
    image: "/images/portfolio16.png",
    imageLarge: "/images/portfolio16-large.png",
    tags: ["Web Development", "UI/UX Designing"],
    title: "E-commerce site for vaping products",
    subtitle: "Vape Smarter. Vape Better",
  },
  // App Development (4 items)
  {
    id: 17,
    image: "/images/portfolio17.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Seen Live Streaming App",
    subtitle: "Stream, Chat, Gift, Connect",
  },
  {
    id: 22,
    image: "/images/portfolio22.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Prawko App",
    subtitle: "Rent. Ride. Relax. Repeat",
  },
  {
    id: 18,
    image: "/images/portfolio18.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Retrend App",
    subtitle: "Style. Try. Buy. Smile.",
  },
  {
    id: 20,
    image: "/images/portfolio20.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Bubber App",
    subtitle: "Connect, Chat, Stay Safe",
  },
  {
    id: 19,
    image: "/images/portfolio19.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Artistcase App",
    subtitle: "Endless Beats, Anytime Anywhere",
  },
  {
    id: 21,
    image: "/images/portfolio21.png",
    tags: ["App Development", "UI/UX Designing"],
    title: "Fce App",
    subtitle: "Delivering Trust with Every Mile",
  },

  // Graphic Designing (3 items)
  {
    id: 23,
    image: "/images/portfolio23.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 24,
    image: "/images/portfolio24.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 25,
    image: "/images/portfolio25.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 26,
    image: "/images/portfolio26.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 27,
    image: "/images/portfolio27.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 28,
    image: "/images/portfolio28.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 29,
    image: "/images/portfolio29.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
  {
    id: 30,
    image: "/images/portfolio30.png",
    tags: ["Graphic Designing"],
    title: "Marketing & Advertising Design",
    subtitle: "Social media posts",
  },
];

const filterCategories = [
  "All",
  "Web Development",
  "App Development",
  "Graphic Designing",
  "UI/UX Designing",
  // "2D/3D Animation",
];

export default function OurPortfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = portfolioItems.filter((item) => {
    if (activeFilter === "All") return true;
    return item.tags.some((tag) => tag === activeFilter);
  });

  const openModal = (item) => {
    setSelectedItem(item);
    console.log(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  // Block page scrolling when modal is open
  useEffect(() => {
    if (selectedItem) {
      // Store the current scroll position
      const scrollY = window.scrollY;

      // Apply styles to prevent scrolling
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "0px"; // Prevent layout shift

      // Also prevent scrolling on the html element
      document.documentElement.style.overflow = "hidden";

      return () => {
        // Restore scrolling when modal closes
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
        document.documentElement.style.overflow = "";

        // Restore scroll position
        window.scrollTo(0, scrollY);
      };
    }
  }, [selectedItem]);

  return (
    <div className="py-20 px-4 bg-gradient-to-br from-secondary/10 to-secondary/20">
      <div className="container mx-auto">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterCategories.map((category, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 uppercase ${
                activeFilter === category
                  ? "bg-secondary text-white shadow-lg"
                  : "bg-white text-primary border-2 border-gray-200 hover:border-secondary hover:text-secondary"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, idx) => (
              <div
                onClick={() => openModal(item)}
                key={idx}
                className="bg-white cursor-pointer rounded-2xl shadow-md p-4 relative overflow-hidden "
              >
                <div className="rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="object-contain w-full h-full shadow-[0px_5.2px_25.49px_0px_#00000040_inset]"
                  />
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-secondary text-white text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold uppercase mt-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm font-medium text-justify">
                  {item.subtitle}
                </p>

                <div className="absolute bottom-4 right-4">
                  <button className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/80 transition-colors">
                    <Eye />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Results Counter */}
        {/* <div className="text-center mt-12">
          <p className="text-gray-600">
            Showing {filteredItems.length} of {portfolioItems.length} projects
          </p>
        </div> */}
      </div>

      {/* Image Viewer Modal */}
      <AnimatePresence mode="wait">
        {selectedItem && (
          <ImagePanZoomViewer
            image={selectedItem.imageLarge || selectedItem.image}
            alt={selectedItem.title}
            title={selectedItem.title}
            subtitle={selectedItem.subtitle}
            tags={selectedItem.tags}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

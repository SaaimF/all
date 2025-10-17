"use client";

import { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ReviewsCarousel = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  const [isMobile, setIsMobile] = useState(false);
  const maxReviews = 30;

  // Responsive reviews per page
  const reviewsPerPage = isMobile ? 1 : 2;

  // Real client reviews data
  const allReviews = [
    // First set of reviews
    {
      id: 1,
      project: "After Effects Video Editing",
      amount: "$40 USD",
      review:
        "A good specialist in working with After Effects. Open to suggestions and changes. Cultured in communication and focused on precise implementation of the goal.",
      technologies: ["After Effects", "Video Editing"],
      client: "Ukasz P. @LukaszPytlak",
      location: "Żyrówek 17P, Poland",
      timeAgo: "4 months ago",
      rating: 5,
    },
    {
      id: 2,
      project: "Data Processing & Virtual Assistant",
      amount: "$1,267.42 USD",
      review: "Always a pleasure working with Aisha and team.",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 3,
      project: "Data Processing & Virtual Assistant",
      amount: "$1,001.49 USD",
      review: "Great work, as always, from Aisha and team!",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 4,
      project: "WordPress & WooCommerce Development",
      amount: "€240 EUR",
      review: "Good work and on time, really good communication as well.",
      technologies: ["Data Entry", "WordPress", "WooCommerce", "Data Scraping"],
      client: "Ekrem T. @TrendChefNL",
      location: "s-Hertogenbosch, Netherlands",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 5,
      project: "Data Processing & Virtual Assistant",
      amount: "$872.67 USD",
      review:
        "Excellent work from Aisha and team. Always a pleasure working with them.",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 6,
      project: "AI Chatbot Development",
      amount: "$3,370.49 USD",
      review:
        "Very pleased with the results, the chatbot they created works like a charm, very helpful. Very good team, fast communication and they set up our AI bot in no time, very professional.",
      technologies: [
        "Java",
        "JavaScript",
        "Mobile App Development",
        "iPhone",
        "Android",
      ],
      client: "Vittorio R. @vruffini",
      location: "Brescia, Italy",
      timeAgo: "6 days ago",
      rating: 5,
    },
    {
      id: 7,
      project: "3D Animation & Rendering",
      amount: "₹8,000 INR",
      review: "It's good experience to work with Faisal.",
      technologies: [
        "3D Rendering",
        "Animation",
        "After Effects",
        "3D Modelling",
        "3D Animation",
      ],
      client: "Nirjal R. @Nirjal060",
      location: "Morbi, India",
      timeAgo: "29 days ago",
      rating: 5,
    },
    {
      id: 8,
      project: "Visual Basic & Data Processing",
      amount: "$360 USD",
      review:
        "Aisha, and team, did an amazing job! Looking forward to working with again!",
      technologies: ["Visual Basic", "Data Processing", "Data Entry", "Excel"],
      client: "Steve C. @ignishun",
      location: "Urbandale, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 9,
      project: "Shopify Development",
      amount: "$55 USD",
      review:
        "Aisha is a professional 'can do' developer. With a team behind her and an impressive list of skills/project types, she can be an invaluable asset to any organization operating online.",
      technologies: ["Shopify Templates", "Shopify"],
      client: "Mark L. @Prof10019",
      location: "University Heights, United States",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 10,
      project: "Data Processing & Virtual Assistant",
      amount: "$80 USD",
      review:
        "Aisha was a pleasure to work with, She delivered the work quickly as promised and within budget. I definitely recommend her and am looking forward to working with her again.",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "Alfonso D. @admstudio",
      location: "Miami, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    // Second set of reviews
    {
      id: 11,
      project: "Mobile App for Environmental Sound Analysis",
      amount: "$2,944.17 USD",
      review:
        "Highly competent and reliable service at a very reasonable cost.",
      technologies: [
        "Mobile App Development",
        "iPhone",
        "Android",
        "Objective C",
        "iPad",
      ],
      client: "Robert L. @robertzolo",
      location: "Cary, United States",
      timeAgo: "1 month ago",
      rating: 5,
    },
    {
      id: 12,
      project: "Export Data from Adobe Portfolio Forms",
      amount: "$120 USD",
      review:
        "Aisha was most helpful with a project I had struggled with. She was prompt in communicating and delivered the product two days earlier than my deadline.",
      technologies: [
        "Visual Basic",
        "Data Processing",
        "Data Entry",
        "Excel",
        "PDF",
      ],
      client: "Kevin B. @kevinb258",
      location: "Edgewood, United States",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 13,
      project: "Mixed Data Entry into Excel",
      amount: "€150 EUR",
      review:
        "She is fast and efficient. I always go to her when it comes to data entry needs.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Word"],
      client: "Uccello D. @BeatrixUccello",
      location: "Athlone, Ireland",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 14,
      project: "Custom Sensor Monitoring Android App",
      amount: "$1,365 USD",
      review: "Thank you to your team for a job well done.",
      technologies: [
        "Java",
        "Graphic Design",
        "Mobile App Development",
        "Android",
        "User Interface / IA",
      ],
      client: "Jake B. @jakeb56",
      location: "Cape Town, South Africa",
      timeAgo: "9 days ago",
      rating: 5,
    },
    {
      id: 15,
      project: "YouTube Video Research",
      amount: "$270 USD",
      review:
        "This freelancer does Excellent, Accurate, and Fast Work! Thanks!",
      technologies: [
        "Internet Marketing",
        "Data Entry",
        "Research",
        "YouTube",
        "Internet Research",
      ],
      client: "Nicholas O. @valleyview",
      location: "Cordova, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 16,
      project: "Excel Spreadsheet Update",
      amount: "$200 USD",
      review:
        "Aisha was very professional and helpful. We will work with her again.",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "Onur A. @onur43",
      location: "Köln (Cologne), Germany",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 17,
      project: "WooCommerce Physical Goods Shop Setup",
      amount: "€405 EUR",
      review:
        "Great work, just took few days longer. HAppy to work with AISHA again in future!",
      technologies: [
        "Data Entry",
        "WordPress",
        "eCommerce",
        "Product Descriptions",
        "WooCommerce",
      ],
      client: "Roy V. @royZeroOne",
      location: "De Haan, Belgium",
      timeAgo: "3 months ago",
      rating: 5,
    },
    {
      id: 18,
      project: "Image Review and Annotation",
      amount: "$1,020.34 USD",
      review: "Always a pleasure working with Aisha and team!",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      timeAgo: "28 days ago",
      rating: 5,
    },
    {
      id: 19,
      project: "Live Streaming App Development",
      amount: "$100 USD",
      review: "Muhammad Faisal bhai very helpful person",
      technologies: [
        "Mobile App Development",
        "iPhone",
        "Android",
        "MySQL",
        "Software Development",
      ],
      client: "Rahi A. @rahi345",
      location: "Bogra, Bangladesh",
      timeAgo: "20 days ago",
      rating: 5,
    },
    {
      id: 20,
      project: "Data Accuracy Verification from PDF to Excel",
      amount: "$390 USD",
      review: "Very professional. Excellent accuracy and detail oriented.",
      technologies: ["Data Processing", "Data Entry", "Excel"],
      client: "Ivy M. @imunoko",
      location: "Jersey City, United States",
      timeAgo: "3 months ago",
      rating: 5,
    },
    // Third set of reviews
    {
      id: 21,
      project: "Real-Time Collaborative Web Application Development",
      amount: "₹10,000 INR",
      review:
        "I received my project on time, and I really appreciate that it was completed promptly and met all my requirements.",
      technologies: [
        "JavaScript",
        "NoSQL Couch & Mongo",
        "Node.js",
        "Express JS",
        "Tailwind CSS",
      ],
      client: "Aman Kumar S. @amankumars20",
      location: "Bhubaneswar, India",
      timeAgo: "1 month ago",
      rating: 5,
    },
    {
      id: 22,
      project: "Image Review and Annotation",
      amount: "$940.99 USD",
      review: "As always, great work from Aisha and team!",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      timeAgo: "16 days ago",
      rating: 5,
    },
    {
      id: 23,
      project: "AI-Driven Database of Australian Design Firms",
      amount: "$450 AUD",
      review: "Excellent work",
      technologies: [
        "Data Entry",
        "Email Marketing",
        "Database Development",
        "Data Extraction",
        "Google Search",
      ],
      client: "Phil J. @Brandindustry",
      location: "Welshpool, Australia",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 24,
      project: "Commission Data Conversion & Analysis",
      amount: "£280 GBP",
      review: "Great to deal with and good communication",
      technologies: [
        "Visual Basic",
        "Data Processing",
        "Data Entry",
        "Excel",
        "PDF",
      ],
      client: "Tennielle M. @tennielle",
      location: "Belfast, United Kingdom",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 25,
      project: "Image Review and Annotation",
      amount: "$916.77 USD",
      review: "Always a great experience working with Aisha and team!",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      timeAgo: "21 days ago",
      rating: 5,
    },
    {
      id: 26,
      project: "Project for B-X Technologies",
      amount: "$19,838.30 USD",
      review:
        "Was 100% the best choice when deciding to create my website, will be using them again for future projects and will be referring to my friends for their projects.",
      technologies: [
        "Java",
        "JavaScript",
        "Mobile App Development",
        "iPhone",
        "Android",
      ],
      client: "Richard A. @Vividora",
      location: "Miami, United States",
      timeAgo: "1 month ago",
      rating: 5,
    },
    {
      id: 27,
      project: "Image Review and Annotation",
      amount: "$956.43 USD",
      review: "Always great working with Aisha and team!",
      technologies: [
        "Data Processing",
        "Data Entry",
        "Excel",
        "Virtual Assistant",
        "Web Search",
      ],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      timeAgo: "3 days ago",
      rating: 5,
    },
    {
      id: 28,
      project: "Web Scraper for Vehicle Data Extraction",
      amount: "$500 NZD",
      review: "Excellent freelancer will definitely work with in the future.",
      technologies: [
        "PHP",
        "Data Entry",
        "Excel",
        "Web Scraping",
        "Data Mining",
      ],
      client: "Nyc W. @NYCWheels",
      location: "Auckland, New Zealand",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 29,
      project: "Pull List Project",
      amount: "$6,976.50 USD",
      review: "Great experience. Good communication.",
      technologies: [
        "JavaScript",
        "Python",
        "Android",
        "AWS Lambda",
        "Flutter",
      ],
      client: "Peter S. @peterqshelton",
      location: "Portland, United States",
      timeAgo: "2 months ago",
      rating: 5,
    },
    {
      id: 30,
      project: "TouchBase - Personalized Messaging App",
      amount: "$3,000 USD",
      review:
        "This team is very professional. They know how to build software and understand how to create a quality user interface with documented flows. Since this project required a strong understanding of Artificial Intelligence specifically with voice agents, I would have liked them to have had a deeper understanding of this as a lot of time was spent specifically on R&D (more R than D) as this was the core requirement in duplicating our current software with more features.",
      technologies: [
        "Mobile App Development",
        "Node.js",
        "PostgreSQL",
        "UX / User Experience",
        "UI / User Interface",
      ],
      client: "Michael K. @luciddream",
      location: "Las Vegas, United States",
      timeAgo: "2 months ago",
      rating: 4,
    },
  ];

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Limit reviews to maximum of 30
  const limitedReviews = allReviews.slice(0, maxReviews);
  const totalPages = Math.ceil(limitedReviews.length / reviewsPerPage);
  const currentReviews = limitedReviews.slice(
    currentPage * reviewsPerPage,
    (currentPage + 1) * reviewsPerPage
  );

  // Reset to first page when switching between mobile/desktop
  useEffect(() => {
    setCurrentPage(0);
  }, [isMobile]);

  const nextPage = () => {
    setDirection(1); // Forward direction
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setDirection(-1); // Backward direction
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goToPage = (page) => {
    setDirection(page > currentPage ? 1 : -1); // Determine direction based on page change
    setCurrentPage(page);
  };

  // Auto-advance every 8 seconds
  useEffect(() => {
    const interval = setInterval(nextPage, 8000);
    return () => clearInterval(interval);
  }, [currentPage]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-lg ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-tunnels text-4xl md:text-5xl lg:text-6xl font-bold text-secondary mb-4">
            Client Reviews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See what our clients say about our work. We're proud of the
            relationships we've built and the projects we've delivered.
          </p>
        </div>

        {/* Reviews Carousel */}
        <div className="relative max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              // initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              // animate={{ opacity: 1, x: 0 }}
              // exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              // transition={{
              //   duration: 0.6,
              //   ease: "easeInOut"
              // }}
              className={`grid gap-8 ${
                isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
              }`}
            >
              {currentReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  // initial={{ opacity: 0, y: 30 }}
                  // animate={{ opacity: 1, y: 0 }}
                  // transition={{
                  //   delay: index * 0.1,
                  //   duration: 0.5,
                  //   ease: "easeOut"
                  // }}
                  className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 border-l-4 border-secondary h-[350px] flex flex-col"
                >
                  {/* Project Header */}
                  <div className="mb-1">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-tunnels text-3xl font-bold text-primary leading-tight">
                        {review.client}
                      </h3>
                      <span className="text-lg font-bold text-secondary ml-4 whitespace-nowrap">
                        {renderStars(review.rating)}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mb-3"></div>
                  </div>

                  {/* Review Text */}
                  <blockquote className="text-gray-700 text-sm leading-relaxed mb-3 italic flex-1 overflow-y-auto">
                    "{review.review}"
                  </blockquote>

                  {/* Technologies */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {review.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary text-white text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Client Info */}
                  <div className="border-t pt-4 mt-auto">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-primary">
                          {review.project}
                        </p>
                        <p className="text-sm text-gray-500">
                          {review.location}
                        </p>
                      </div>
                      {/* <p className="text-sm text-gray-500">{review.timeAgo}</p> */}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            onClick={prevPage}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-secondary hover:text-white group"
            aria-label="Previous reviews"
          >
            <ChevronLeftIcon className="w-6 h-6 text-primary group-hover:text-white" />
          </motion.button>

          <motion.button
            onClick={nextPage}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-secondary hover:text-white group"
            aria-label="Next reviews"
          >
            <ChevronRightIcon className="w-6 h-6 text-primary group-hover:text-white" />
          </motion.button>
        </div>

        {/* Pagination Dots */}
        {/* Pagination Dots (Always max 5 on both desktop & mobile) */}
        <div className="flex justify-center mt-12 space-x-2">
          {(() => {
            const maxDots = 5; // ✅ sirf 5 dots max
            const startIndex = Math.max(
              0,
              Math.min(
                currentPage - Math.floor(maxDots / 2),
                totalPages - maxDots
              )
            );
            const endIndex = Math.min(startIndex + maxDots, totalPages);

            return (
              <>
                {Array.from({ length: endIndex - startIndex }, (_, i) => {
                  const pageIndex = startIndex + i;
                  return (
                    <motion.button
                      key={pageIndex}
                      onClick={() => goToPage(pageIndex)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        pageIndex === currentPage
                          ? "bg-secondary scale-125"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to page ${pageIndex + 1}`}
                    />
                  );
                })}
              </>
            );
          })()}
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;

import React, { useEffect, useState } from "react";
import { BiLocationPlus } from "react-icons/bi";
import { BsClock } from "react-icons/bs";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import Button from "../../../Components/Button";
import ApplyPopUp from "../../../Components/ApplyPopup";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
  exit: { opacity: 0, y: -10 },
};

const JobsCard = ({ selectedTabs }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://api.devdesignstudiohub.com/api/jobs");
        const filtered = res.data.jobs.filter(
          (job) => job.department === selectedTabs
        );
        setJobs(filtered);
      } catch (err) {
        console.error("Failed to fetch jobs", err);
      } finally {
        setLoading(false);
      }
    };

    if (selectedTabs) fetchJobs();
  }, [selectedTabs]);

  console.log("jobs", jobs);
  

  const handleApplyNow = (jobId) => {
    setSelectedJobId(jobId);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedJobId(null);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTabs}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="md:py-4 py-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-white"
        >
          {loading ? (
            <p className="text-gray-400">Loading jobs...</p>
          ) : jobs.length === 0 ? (
            <p className="text-gray-400 col-span-2">No jobs available.</p>
          ) : (
            jobs.map((item) => (
              <motion.div
                variants={cardVariants}
                key={item.id}
                className="flex items-center justify-between bg-[#323232] rounded-2xl md:p-6 p-4 gap-4"
              >
                <div className="flex flex-col gap-2">
                  <h5 className="text1 font-semibold">{item.title}</h5>
                  <p className="text3 text-gray-300/80">{item.description}</p>
                  <div className="flex items-center gap-2 py-2">
                    <span className="flex items-center gap-1 border border-gray-600 rounded-full w-fit px-2 py-1 text-sm">
                      <BiLocationPlus />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1 border border-gray-600 rounded-full w-fit px-2 py-1 text-sm">
                      <BsClock />
                      {item.type}
                    </span>
                  </div>
                </div>

                <Button
                  btnname="Apply"
                  btnStyle="bg-neutral-600 hover:bg-neutral-500 text-white md:px-4 px-2 py-2 rounded-lg cursor-pointer"
                  type={item.type}
                  onPress={() => handleApplyNow(item.id)}
                />
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {openModal && (
          <ApplyPopUp onClose={handleCloseModal} jobId={selectedJobId} />
        )}
      </AnimatePresence>
    </>
  );
};

export default JobsCard;

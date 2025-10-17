import React, { useEffect, useState, useCallback } from "react";
import { IMAGES } from "../../../Utils/images";
import DisputedModal from "./DisputedModal";
import ImagePreviewModal from "../../../Components/ImagePreviewModal";
import api from "../../../api/AxiosInterceptor";
import ENDPOINTS from "../../../Utils/Endpoints";

const DisputedChat = ({
  handleOpen,
  setUserType,
  isOpen,
  setIsOpen,
  userType,
  setIsConfirmed,
  selectedDisputeId,
  setUserId,
}) => {
  const [timeLeft, setTimeLeft] = useState(5 * 1); // 10 hours in seconds
  // const [timeLeft, setTimeLeft] = useState(10 * 60 * 60); // 10 hours in seconds
  const imgpath = import.meta.env.VITE_APP_BASE_URL;
  const [isExpired, setIsExpired] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewImage, setViewImage] = useState(
    "https://www.indiafantasy.com/wp-content/uploads/Webp.net-compress-image-12.jpg"
  );

  const handelPreview = (img) => {
    setIsModalOpen(true);
    setViewImage(imgpath + img);
  };

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsExpired(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (secs) => {
    const hours = String(Math.floor(secs / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const [disputeData, setDisputeData] = useState(null);

  const fetchDisputeData = useCallback(async () => {
    if (!selectedDisputeId) return;
    try {
      const response = await api.get({
        url: `${ENDPOINTS.GETDISPUTED.GET}0${selectedDisputeId}/chat`,
      });
      setDisputeData(response);
    } catch (error) {
      console.log("error", error);
    }
  }, [selectedDisputeId]);

  // Initial fetch
  useEffect(() => {
    fetchDisputeData();
  }, [fetchDisputeData]);

  // Auto refresh every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDisputeData();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchDisputeData]);

  // console.log("disputeData", selectedDisputeId);

  return (
    <div className="overflow-y-auto max-h-[500px]">
      {/* Timer Sticky */}
      <div className="sticky top-0 z-10 backdrop-blur-md">
        {isExpired ? (
          <p className="text-red-500 text-center py-4">The Dispute Is End !</p>
        ) : (
          <div className="flex items-center justify-center py-4">
            <p className="text-3xl md:text-5xl font-black font-doSis bg-gradient-to-r from-yellow via-goldenrod to-yellow text-transparent bg-clip-text">
              {selectedDisputeId && timeLeft > 0
                ? formatTime(timeLeft)
                : "00:00:00"}
            </p>
          </div>
        )}
      </div>

      {/* Chat Bubbles */}
      <div className="space-y-6 mb-8">
        {disputeData?.messages?.map((item, index) => {
          const isSeller = item.senderId === disputeData?.seller?.id;
          return (
            <div
              key={index}
              className={`flex items-start gap-2 ${
                isSeller ? "justify-end" : "justify-start"
              }`}
            >
              {/* Seller (Right side) */}
              {isSeller ? (
                <>
                  <div className="max-w-[80%] bg-talishBlue text-darkblues text3 md:p-4 p-2 rounded-lg font-inter">
                    {item?.message}
                  </div>
                  <img
                    src={`${imgpath}${item?.sender?.profile_image}`}
                    className="w-10 h-10 rounded-full object-cover"
                    alt="user"
                  />
                </>
              ) : (
                /* Buyer (Left side) */
                <>
                  <img
                    src={`${imgpath}${item?.sender?.profile_image}`}
                    className="w-10 h-10 rounded-full object-cover"
                    alt="user"
                  />
                  <div className="max-w-[80%] bg-talishBlue text-darkblues text3 md:p-4 p-2 rounded-lg font-inter">
                    {item?.message}
                  </div>
                </>
              )}
            </div>
          );
        })}

        {/* Uploaded Image (optional) */}
        {disputeData?.dispute?.image && (
          <div className="flex justify-center">
            <button
              onClick={() => {
                handelPreview(disputeData?.dispute?.image);
              }}
              className="border cursor-pointer border-talishBlue px-4 md:py-2 py-1 rounded-md text2"
            >
              VIEW UPLOAD &gt;
            </button>
          </div>
        )}
      </div>

      {/* Decision */}
      <div className="text-center border-t border-[#F4F4F47D] md:pt-6 pt-3 md:py-3 py-1.5">
        <p className="heading4 font-semibold font-rubik mb-1">
          Please Make your decision
        </p>
        <p className="text3 text-lightGray mb:mb-4 mb-2">
          Please Select your decision who is right and who should be payed the
          amount...
        </p>
        <div className="flex justify-center md:gap-4 gap-2">
          <button
            disabled={!isExpired || !selectedDisputeId}
            onClick={() => {
              handleOpen();
              setUserType("Buyer");
              setUserId({
                ...disputeData?.buyer,
                buyer: "Buyer",
                dispute: disputeData?.dispute,
              });
            }}
            className={`text2 bg-gradient-to-r from-yellow via-goldenrod to-yellow text-main md:w-[10%] w-[40%] md:h-[50px] h-[40px] rounded-md font-semibold transition-all 
                        ${
                          !isExpired
                            ? "opacity-50 cursor-not-allowed"
                            : "opacity-100 cursor-pointer"
                        }`}
          >
            BUYER
          </button>

          <button
            disabled={!isExpired || !selectedDisputeId}
            onClick={() => {
              handleOpen();
              setUserType("Seller");
              setUserId({
                ...disputeData?.seller,
                saller: "Saller",
                dispute: disputeData?.dispute,
              });
            }}
            className={`text2 bg-gradient-to-r from-yellow via-goldenrod to-yellow text-main md:w-[10%] w-[40%] md:h-[50px] h-[40px] rounded-md font-semibold transition-all 
                        ${
                          !isExpired
                            ? "opacity-50 cursor-not-allowed"
                            : "opacity-100 cursor-pointer"
                        }`}
          >
            SELLER
          </button>
        </div>

        <ImagePreviewModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageSrc={viewImage}
        />

        {isOpen && (
          <DisputedModal
            selectedDisputeId={selectedDisputeId}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            userType={userType}
            setIsConfirmed={setIsConfirmed}
          />
        )}
      </div>
    </div>
  );
};

export default DisputedChat;

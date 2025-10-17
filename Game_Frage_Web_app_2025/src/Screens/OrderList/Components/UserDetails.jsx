import React, { useEffect } from "react";
import { IMAGES } from "../../../Utils/images";
import Button from "../../../Components/Button";
import FileUploadModal from "./FileUploadModal";
import { showToast } from "../../../Components/ShowToast";
import { concateName } from "../../../Utils/generalfunctions";
import ENDPOINTS from "../../../Utils/Endpoints";
import api from "../../../api/AxiosInterceptor";

const UserDetails = ({ setCompletedOrder, setIsConfirmed, userId,selectedDisputeId }) => {
  const [isUpload, setIsUpload] = React.useState(false);
  const [bankDetails, setBankDetails] = React.useState(null);

  const handleUpload = () => {
    setIsUpload(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) console.log("File selected:", file.name);
  };

  const handleCopy = (text) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast({
          message: `Text copied to clipboard ${text}`,

          isError: false,
        });
      })
      .catch((err) => {
        showToast({
          message: `Error copying text: ${err.message} `,
          isError: true,
        });
        console.error("Error copying text: ", err);
      });
  };

  useEffect(() => {
    const getBankDetails = async () => {
      try {
        const response = await api.get({
          url: `${ENDPOINTS.GETBANKDETAILS.GET}${userId?.id}`,
        });
        setBankDetails(response?.kyc);
      } catch (error) {
        console.log(error);
      }
    };
    getBankDetails();
  }, []);


  // console.log("userId", userId.id);
  // console.log("selectedDisputeId", selectedDisputeId);
  


  return (
    <>
      <div className="md:w-[40%] w-[80%] mx-auto text-center ">
        <div className="flex justify-between items-center gap-2 py-2 p-4">
          <span className="text2 font-doSis text-[#BFBFBF]">
            {userId?.buyer ? userId?.buyer : userId?.saller} Name
          </span>
          <span className="text2 font-doSis text-lightGray">
            {concateName(userId?.first_name, userId?.last_name)}
          </span>
        </div>

        <div className="">
          <div className="border-2 rounded-md border-dashed border-[#717171] md:p-4 p-2 md:py-4 py-2 flex flex-col md:gap-4 gap-1">
            <p className="text-start  px-2 w-fit rounded-full bg-frenchGray  text-darkblues ">
              1
            </p>
            <p className="text-start text1 font-doSis md:py-2 py-1">
              Leave the app and make the transfer to the details listed above.
              Transfer the funds to the seller account
            </p>
          </div>
        </div>

        <div className="border-b-2 border-dashed border-[#717171] md:py-2 py-1 flex flex-col gap-4">
          <p className="text-start text2  font-doSis">Payment Details</p>
        </div>

        <div className={`text-start md:py-4 py-2 flex flex-col gap-4`}>
          <div className="flex justify-between items-center gap-2 text2 font-doSis text-[#BFBFBF]">
            <span>Account Name</span>
            <div className="flex justify-between items-center gap-2">
              <span className="text-lightGray">{bankDetails?.accountName}</span>
              <span
                onClick={() => handleCopy(bankDetails?.accountName)}
                className="cursor-pointer"
              >
                <img
                  src={IMAGES.CLIPBOARD}
                  alt={IMAGES.CLIPBOARD}
                  className="md:w-[16px] md:h-[16px] w-[12px] h-[12px] cursor-pointer"
                />
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2 text2 font-doSis text-[#BFBFBF]">
            <span className="">Account Number</span>
            <div className="flex justify-between items-center gap-2">
              <span className="text-lightGray">
                {bankDetails?.accountNumber}
              </span>
              <span
                onClick={() => handleCopy(bankDetails?.accountNumber)}
                className="cursor-pointer"
              >
                <img
                  src={IMAGES.CLIPBOARD}
                  alt={IMAGES.CLIPBOARD}
                  className="md:w-[16px] md:h-[16px] w-[12px] h-[12px] cursor-pointer"
                />
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2 text2 font-doSis text-[#BFBFBF]">
            <span>Bank</span>

            <span className="text-lightGray">{bankDetails?.bankName}</span>
          </div>

          <Button
            onPress={handleUpload}
            btnname={`Transfered`}
            btnStyle={`bg-gradient-to-r from-yellow via-goldenrod to-yellow md:py-2 py-1 text-blackColor rounded-md font-doSis text1 font-semibold cursor-pointer`}
          />
        </div>
      </div>

      {isUpload && (
        <FileUploadModal
        userId={userId.id}
        selectedDisputeId={selectedDisputeId}
          setCompletedOrder={setCompletedOrder}
          setIsConfirmed={setIsConfirmed}
          isOpen={isUpload}
          setIsOpen={setIsUpload}
          onFileChange={(e) => {
            handleFileUpload(e);
          }}
        />
      )}
    </>
  );
};

export default UserDetails;

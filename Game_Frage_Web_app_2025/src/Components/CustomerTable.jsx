import React, { useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import TopRightModal from './TopRightModal';
import Button from './Button';
import AddressModal from './AddressModal';
import BankDetailsModal from './BankDetailsModal';
import { concateName, downloadExcel } from '../Utils/generalfunctions';
import { IMAGES } from '../Utils/images';
import Modal from './Modal';
import api from '../api/AxiosInterceptor';
import ENDPOINTS from '../Utils/Endpoints';
import { showToast } from './ShowToast';



const CustomerTable = () => {
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');
    const [filterDate, setFilterDate] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [isIdCardBack, setIsIdCardBack] = useState(false)
    const [isProfile, setIsProfile] = useState(false)
    const [isAddress, setIsaddress] = useState(false)
    const [isBankDetails, setBankDetails] = useState(false)
    const [addressData, setAddressData] = useState(null);
    const [bankDetail, setBankDetail] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isActivated, setIsActivated] = useState(false)
    const [imageData, setImageData] = useState(null)
    const [approvedId, setApprovedId] = useState(null)
    const handleOpen = () => setIsModalOpen(true);

    const [approvedData, setApprovedData] = useState([])
    const [loading, setLoading] = useState(false)

    const getApprovedKyc = async () => {
        setLoading(true);
        try {
            const response = await api.get({ url: ENDPOINTS.KYCPENDING.GET });
            setApprovedData(response?.kycs);
        } catch (error) {
            console.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getApprovedKyc();
    }, []);

    const filteredData = approvedData.filter(d => {
        const fullName = `${d?.user?.first_name || ""} ${d?.user?.last_name || ""}`.toLowerCase();

        const matchesName = search
            ? fullName.includes(search.toLowerCase())
            : true;

        const matchesDate = filterDate
            ? new Date(d.createdAt).toISOString().split("T")[0] === filterDate
            : true;

        return matchesName && matchesDate;
    });


    const totalPages = Math.ceil(filteredData.length / entriesPerPage);
    const paginatedData = filteredData.slice((currentPage - 1) * entriesPerPage, currentPage * entriesPerPage);

    const [kycRejectionMessage, setKycRejectionMessage] = useState("");

    const rejectionKyc = async () => {
        if (!kycRejectionMessage) {
            console.log("KYC DATSAA");
            return
        } else {
            try {
                const response = await api.put({
                    url: `${ENDPOINTS.KYCUPDATE.PUT}/${imageData?.id}`, data: {
                        status: "rejected",
                        rejectionReason: kycRejectionMessage
                    }
                })

                if (response) {
                    showToast({ isError: false, message: response?.message })
                    setIsOpen(false)
                    setIsIdCardBack(false)
                    setIsProfile(false)
                    getApprovedKyc();
                }

            } catch (error) {
                console.log(error.message);
            }


            console.log("kycRejectionMessage", imageData?.id);

        }




    }



    const kycApproved = async () => {
        try {
            const response = await api.put({
                url: `${ENDPOINTS.KYCUPDATE.PUT}/${approvedId}`, data: {
                    status: "approved",
                    rejectionReason: ""
                }
            })

            if (response) {
                showToast({ isError: false, message: response?.message })
                getApprovedKyc();
                setBankDetails(false)
            }

        } catch (error) {
            console.log(error.message);
        }
        // console.log("kycRejectionMessage", approvedId);
    }



    return (
        <>

            <div className="md:p-4 p-2 text-white min-h-screen">

                <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 md:gap-4 bg-darkblues rounded md:py-3 py-2 px-3 md:px-5 mb-4">

                    {/* Left Section */}
                    <div className="flex flex-wrap lg:flex-nowrap gap-2 w-full">
                        {/* Search Input */}
                        <input
                            type="text"
                            placeholder="Search by customer name"
                            className="flex-1 min-w-[150px] lg:min-w-[200px] px-3 py-1.5 text-sm rounded-md border border-lightGray bg-transparent text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow"
                            onChange={e => setSearch(e.target.value)}
                        />

                        {/* Date Filter */}
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="flex-1 min-w-[150px] px-3 py-1.5 rounded-md border border-gray-400 text-sm bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-yellow"
                        />
                    </div>

                    {/* Right Section */}
                    <div className="flex flex-wrap lg:flex-nowrap gap-2 w-full lg:w-auto">
                        {/* Entries Per Page */}
                        <select
                            value={entriesPerPage}
                            onChange={e => setEntriesPerPage(Number(e.target.value))}
                            className="flex-1 lg:w-24 min-w-[80px] md:px-2 px-1 md:py-1.5 py-1 rounded-md text-sm text-darkblues bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow"
                        >
                            {[5, 10, 20, 50, 100].map((num) => (
                                <option key={num} value={num}>
                                    {num}
                                </option>
                            ))}
                        </select>

                        {/* Clear Date Button */}
                        <button
                            onClick={() => setFilterDate('')}
                            className="flex-1 lg:flex-none text2 border cursor-pointer border-gray-400 text-white rounded-md hover:bg-gray-600 transition min-w-[90px]"
                        >
                            Clear Date
                        </button>

                        {/* Export Button */}
                        <button
                            onClick={() => { downloadExcel(approvedData) }}
                            className="flex-1 lg:flex-none text-sm cursor-pointer md:px-4 px-2 md:py-2 py-1 rounded-md bg-gradient-to-r from-yellow via-goldenrod to-yellow text-black font-semibold hover:brightness-110 transition min-w-[110px]"
                        >
                            Export Report
                        </button>
                    </div>
                </div>


                <div className="w-full overflow-x-auto bg-darkblues md:py-4 py-3 px-4 md:px-6 rounded">
                    <table className="min-w-[800px] w-full text-sm text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-600">
                                <th className="md:py-4 py-3 px-4 text-center text2">Customer Name</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Identity Card Front</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Identity Card Back</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Photo</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Address</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Bank Details</th>
                                <th className="md:py-4 py-3 px-4 text-center text2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-6 text-white">
                                        Loading...
                                    </td>
                                </tr>
                            ) : paginatedData.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-6 text-gray-400">
                                        No approved KYC found
                                    </td>
                                </tr>
                            ) : (
                                paginatedData.map((item, idx) => (
                                    <tr key={idx} className="border-b border-gray-700 hover:bg-darkblues/50 text2">
                                        <td className="md:py-4 py-3 px-4 text-center">{item?.user ? concateName(item?.user?.first_name, item?.user?.last_name) : "-"}</td>

                                        <td
                                            onClick={() => { !item.verified && setIsOpen(true); setImageData(item) }}
                                            className="cursor-pointer md:py-4 py-3 px-4 text-center"
                                        >
                                            View file{" "}
                                            {item.status === "pending" ? (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            ) : (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            )}
                                        </td>

                                        <td
                                            onClick={() => { !item.verified && setIsIdCardBack(true); setImageData(item) }}
                                            className="cursor-pointer md:py-4 py-3 px-4 text-center"
                                        >
                                            View file{" "}
                                            {item.status === "pending" ? (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            ) : (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            )}
                                        </td>

                                        <td
                                            onClick={() => { !item.verified && setIsProfile(true); setImageData(item) }}
                                            className="cursor-pointer md:py-4 py-3 px-4 text-center"
                                        >
                                            View file{" "}
                                            {item.status === "pending" ? (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            ) : (
                                                <FaCheckCircle className="inline text-gray-500 ml-1" />
                                            )}
                                        </td>

                                        <td
                                            onClick={() => {
                                                item.status && setIsaddress(true);
                                                setAddressData(item);
                                                setImageData(item)

                                            }}
                                            className="cursor-pointer md:py-4 py-3 px-4 text-center"
                                        >
                                            {item.address?.slice(0, 6)}...
                                        </td>

                                        <td
                                            onClick={() => {
                                                item.status && setBankDetails(true);
                                                setBankDetail(item);
                                                setApprovedId(item?.id)
                                            }}
                                            className="cursor-pointer md:py-4 py-3 px-4 text-center"
                                        >
                                            {item.accountNumber?.slice(0, 6)}...
                                        </td>

                                        <td className="md:py-4 py-3 px-4 text-center">
                                            <span className="bg-gradient-to-r to-yellow via-goldenrod from-yellow text-black px-2 py-1 rounded text-xs font-semibold">
                                                {item.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="mt-4 flex gap-2 items-center">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-white text-black' : 'bg-[#2c314b] text-white'}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        className="bg-[#2c314b] px-3 py-1 rounded text-white"
                    >
                        Next
                    </button>
                </div>

            </div>



            {
                isOpen && (
                    <TopRightModal isOpen={isOpen} setIsOpen={setIsOpen} modalTitle={`Darlene Robertson: Idenity Card Front`}>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto '>Upload:</span>
                            <span className='md:mt-4 mt-2'>
                                <img
                                    src={`http://${imageData?.frontImage}`}
                                    alt={IMAGES.IDCARD}
                                    className='md:w-[238px] w-[119px] object-contain'
                                />
                            </span>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto'>Guideline for document verification</span>

                            <div className='flex items-center md:gap-2 md:flex-row flex-col md:justify-start justify-center'>
                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.IDCARD}
                                        alt={IMAGES.IDCARD}
                                        className='md:w-[90px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CHECKCIRCAL}
                                            alt={IMAGES.CHECKCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.IDCARDBLUR}
                                        alt={IMAGES.IDCARDBLUR}
                                        className='md:w-[90px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.ICARDCUT}
                                        alt={IMAGES.ICARDCUT}
                                        className='md:w-[70px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>
                            </div>

                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Government Issued
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Original full-size, unedited
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Place document against a single-coloured background
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Readable, well-lit and coloured
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No black or white images
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No blurred or cut images
                                </span>
                            </p>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <textarea
                                onChange={(e) => { setKycRejectionMessage(e.target.value) }}
                                placeholder='Reason for rejecting'
                                className='border md:px-2 text1 font-normal font-roboto placeholder:text-[#ECECEC40] rounded md:w-[80%] w-full outline-none border-[#D9D9D9]' rows={2}>
                            </textarea>
                        </div>

                        <div className='md:py-6 py-3'>
                            <div className='h-0.5 bg-lightGray' />
                        </div>

                        <div className='md:mt-6 md:p-4 p-2 mt-2 flex md:gap-4 gap-2 items-center justify-between'>
                            <Button
                                onPress={() => {
                                    rejectionKyc();
                                }}
                                btnname={`Reject`}
                                btnStyle={`cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                            <Button
                                onPress={() => {
                                    handleOpen();
                                    setIsActivated(true);
                                }}
                                btnname={`Approve`}
                                btnStyle={`cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                        </div>
                    </TopRightModal>
                )
            }



            {
                isIdCardBack && (
                    <TopRightModal isOpen={isIdCardBack} setIsOpen={setIsIdCardBack} modalTitle={`Darlene Robertson: Idenity Card Back`}>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto '>Upload:</span>
                            <span className='md:mt-4 mt-2'>
                                <img
                                    src={`http://${imageData?.backImage}`}
                                    alt={IMAGES.IDCARD}
                                    className='md:w-[238px] w-[119px] object-contain'
                                />
                            </span>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto'>Guideline for document verification</span>

                            <div className='flex items-center md:gap-2 md:flex-row flex-col md:justify-start justify-center'>
                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.IDCARD}
                                        alt={IMAGES.IDCARD}
                                        className='md:w-[90px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CHECKCIRCAL}
                                            alt={IMAGES.CHECKCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.IDCARDBLUR}
                                        alt={IMAGES.IDCARDBLUR}
                                        className='md:w-[90px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.ICARDCUT}
                                        alt={IMAGES.ICARDCUT}
                                        className='md:w-[70px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>
                            </div>

                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Government Issued
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Original full-size, unedited
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Place document against a single-coloured background
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Readable, well-lit and coloured
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No black or white images
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No blurred or cut images
                                </span>
                            </p>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <textarea
                                onChange={(e) => { setKycRejectionMessage(e.target.value) }}
                                placeholder='Reason for rejecting'
                                className='border md:px-2 text1 font-normal font-roboto placeholder:text-[#ECECEC40] rounded md:w-[80%] w-full outline-none border-[#D9D9D9]' rows={2}>
                            </textarea>
                        </div>

                        <div className='md:py-6 py-3'>
                            <div className='h-0.5 bg-lightGray' />
                        </div>

                        <div className='md:mt-6 md:p-4 p-2 mt-2 flex md:gap-4 gap-2 items-center justify-between'>
                            <Button
                                onPress={() => {
                                    rejectionKyc();
                                }}
                                btnname={`Reject`}
                                btnStyle={`cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                            <Button
                                onPress={() => {
                                    handleOpen();
                                    setIsActivated(true);
                                }}
                                btnname={`Approve`}
                                btnStyle={`cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                        </div>

                    </TopRightModal>
                )
            }

            {
                isProfile && (
                    <TopRightModal isOpen={isProfile} setIsOpen={setIsProfile} modalTitle={`Darlene Robertson: Profile`}>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto '>Upload:</span>
                            <span className='md:mt-4 mt-2'>
                                <img
                                    src={`http://${imageData?.cardImage}`}
                                    alt={IMAGES.BESTSALERSAVATAR}
                                    className='md:w-[238px] w-[119px] object-contain'
                                />
                            </span>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <span className='text1 font-medium font-roboto'>Guideline for document verification</span>

                            <div className='flex items-center md:gap-2 md:flex-row flex-col md:justify-start justify-center'>
                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.CR}
                                        alt={IMAGES.CR}
                                        className='md:w-[60px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CHECKCIRCAL}
                                            alt={IMAGES.CHECKCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.CR}
                                        alt={IMAGES.CR}
                                        className='md:w-[60px] w-[45px] mx-auto object-contain filter blur-md'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>

                                <div className='bg-lightGray relative w-[20%] h-[60px] rounded flex items-center justify-center'>
                                    <img
                                        src={IMAGES.CUT}
                                        alt={IMAGES.CUT}
                                        className='md:w-[70px] w-[45px] mx-auto object-contain'
                                    />
                                    <span className='absolute '>
                                        <img
                                            src={IMAGES.CANCELCIRCAL}
                                            alt={IMAGES.CANCELCIRCAL}
                                            className='md:w-[20px] w-[12px] object-contain translate-y-8'
                                        />
                                    </span>
                                </div>
                            </div>

                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Government Issued
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Original full-size, unedited
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Place document against a single-coloured background
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CHACKICON}
                                        alt={IMAGES.CHACKICON}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    Readable, well-lit and coloured
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No black or white images
                                </span>
                            </p>

                            <p className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.CROSS}
                                        alt={IMAGES.CROSS}
                                        className='md:w-[14px] w-[7px] object-contain'
                                    />
                                </span>
                                <span className='text2 font-normal font-roboto'>
                                    No blurred or cut images
                                </span>
                            </p>
                        </div>

                        <div className='md:p-4 p-2 text-lightGray'>
                            <textarea
                                onChange={(e) => { setKycRejectionMessage(e.target.value) }}
                                placeholder='Reason for rejecting'
                                className='border md:px-2 text1 font-normal font-roboto placeholder:text-[#ECECEC40] rounded md:w-[80%] w-full outline-none border-[#D9D9D9]' rows={2}>
                            </textarea>
                        </div>

                        <div className='md:py-6 py-3'>
                            <div className='h-0.5 bg-lightGray' />
                        </div>

                        <div className='md:mt-6 md:p-4 p-2 mt-2 flex md:gap-4 gap-2 items-center justify-between'>
                            <Button
                                onPress={() => {
                                    rejectionKyc();

                                }}
                                btnname={`Reject`}
                                btnStyle={`cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                            <Button
                                onPress={() => {
                                    handleOpen();
                                    setIsActivated(true);
                                }}
                                btnname={`Approve`}
                                btnStyle={`cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik`}
                                divstyle={`w-full`}
                            />
                        </div>

                    </TopRightModal>
                )
            }

            {
                isAddress && (
                    <AddressModal
                        btn
                        addressData={addressData}
                        getApprovedKyc={getApprovedKyc}
                        isOpen={isAddress}
                        onClose={() => { setIsaddress(false) }}
                        onApprove={() => {
                            alert("Approved!");
                            setIsaddress(false);
                        }}
                        onReject={() => {
                            alert("Rejected!");
                            setIsaddress(false);
                        }}
                    />
                )
            }

            {
                isBankDetails && (
                    <BankDetailsModal
                        getApprovedKyc={getApprovedKyc}
                        btn
                        setBankDetails={setBankDetails}
                        bankDetail={bankDetail}
                        isOpen={isBankDetails}
                        kycApproved={kycApproved}
                        onClose={() => setBankDetails(false)}
                        onApprove={() => {
                            alert("Approved");
                            setBankDetails(false);
                        }}
                        onReject={() => {
                            alert("Rejected");
                            setBankDetails(false);
                        }}
                    />
                )
            }


            {/* Modal  */}
            <div className=''>
                {
                    isModalOpen && (
                        <Modal
                            isOpen={isModalOpen}
                            setIsOpen={setIsModalOpen}
                            aproved={isActivated}
                        />


                    )
                }
            </div>
        </>
    );
};

export default CustomerTable;

import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../../Components/Button';
import Modal from '../../../Components/Modal';
import api from '../../../api/AxiosInterceptor';
import ENDPOINTS from '../../../Utils/Endpoints';
import { showToast } from '../../../Components/ShowToast';

const ProductDetail = ({ cardData, getProductsData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, SetLoading] = useState(false);
    const [isActivated, setIsActivated] = useState(false);
    const [imageChanger, setImageChanger] = useState(null);
    const location = useLocation();
    const navigate = useNavigate()
    const queryParams = new URLSearchParams(location.search);
    const type = queryParams.get("type");
    const get_name = cardData.find((item) => item?.title === type);
    const imgpath = import.meta.env.VITE_APP_BASE_URL;

    console.log(imgpath);


    const handleOpen = () => setIsOpen(true);

    const handeleAction = async (status, rejectionMessage) => {
        SetLoading(true);
        try {
            const response = await api.put({
                url: `${ENDPOINTS.UPDATEPRODUCTS.PUT}/${get_name?.id}`,
                data: {
                    status: status,
                    rejection_reason: rejectionMessage ? rejectionMessage : null
                }
            });

            if (response && status) {
                handleOpen();
                setIsActivated(status === "active");
                showToast({ isError: false, message: response?.message });
                getProductsData();
            }

            SetLoading(false);
        } catch (error) {
            console.log(error);
            SetLoading(false);
        }
    }

    return (
        <>
            <main className='borer  md:p-5 p-3 rounded-lg bg-darkblues flex xl:flex-row flex-col items-strat justify-between'>
                <div className='xl:w-[60%] w-full'>
                    <div className='flex flex-col gap-2'>
                        <div className='flex gap-2'>
                            <Link to={'/products'}>
                                <button className="heading4 font-inter text-whiteSmoke font-medium cursor-pointer ">&larr;</button>
                            </Link>
                            <h2 className='text-lightGray heading4 font-rubik font-semibold'>Product Name</h2>
                        </div>
                        <h4 className='text-lightGray heading3 font-rubik font-semibold'>{get_name?.title}</h4>
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <h2 className='text-lightGray heading4 font-rubik font-semibold'>Product Description</h2>
                        <p className='text-lightGray font-openSans text1'>{get_name?.description}</p>
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <p className='text-lightGray heading4 font-rubik font-semibold'>Game Type</p>
                        <p className='text-lightGray text1 font-openSans'>{get_name?.category || "-"}</p>
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <p className='text-lightGray heading4 font-rubik font-semibold'>Price</p>
                        <p className='text-lightGray heading3 font-rubik font-semibold'>$ {get_name?.price}</p>
                    </div>

                    <div className='flex flex-col gap-2 mt-4'>
                        <p className='text-lightGray heading4 font-rubik font-semibold'>Sale Price</p>
                        <p className='text-lightGray heading3 font-rubik font-semibold'>{get_name?.sale_price}</p>
                    </div>
                </div>

                <div className='mt-4 md:w-fit w-full'>
                    <div className='md:py-2 py-1'>
                        <img
                            src={imageChanger ? imageChanger : `${imgpath}${get_name.images[0]}`}
                            alt={get_name.image}
                            className='object-contain rounded w-[457px] h-[259px]'
                        />
                    </div>

                    <div className='w-full'>
                        {get_name.images.map((img, ind) => (
                            <div onClick={() => setImageChanger(`${imgpath}${img}`)} key={ind} className='cursor-pointer flex md:gap-4 gap-2 md:mt-2 mt-1 items-center bg-[#00000033] shadow-sm xl:w-[457px] h-[80px] p-0.5 rounded-md'>
                                <span className='p-2 bg-[#00000033] rounded-lg'>
                                    <img
                                        src={`${imgpath}${img}`}
                                        alt={get_name.image}
                                        className='md:w-[40px] w-[30px] object-contain'
                                    />
                                </span>
                                <span className='text-lightGray text1 font-openSans'>Product thumbnail.png</span>
                            </div>
                        ))}
                    </div>

                    <div className='md:mt-6 mt-2 flex md:gap-4 gap-2 items-center justify-between'>
                        <Button
                            onPress={() => {
                                handleOpen();
                                setIsActivated(false);
                            }}
                            handeleAction={handeleAction}
                            btnname="Reject"
                            btnStyle="cursor-pointer text-lightGray bg-jasper md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik"
                            divstyle="w-full"
                        />
                        <Button
                            onPress={() => handeleAction("active")}
                            btnname="Approve"
                            btnStyle="cursor-pointer bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor md:w-full w-full md:py-2 py-1 rounded-sm text2 font-rubik"
                            divstyle="w-full"
                        />
                    </div>
                </div>
            </main>

            {/* ✅ Pass handeleAction here */}
            {isOpen && (
                <Modal
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    aproved={isActivated}
                    handeleAction={handeleAction}
                />
            )}
        </>
    );
};

export default ProductDetail;

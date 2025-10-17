import React from 'react'
import { bestSallers } from '../../../Utils/DummyData';
import { IMAGES } from '../../../Utils/images';
import Divider from '../../../Components/Divider';
import Button from '../../../Components/Button';

const BestSallers = () => {
    console.log("BestSallers", bestSallers);

    return (
        <div className='bg-darkblues  md:mt-10 mt-4 md:p-6 p-3 rounded-xl'>

            <div className='flex items-center justify-between'>
                <p className='heading4 font-semibold font-rubik text-lightGray'>
                    Best Sellers
                </p>
                <span>
                    <img
                        src={IMAGES.MENUICON}
                        alt={IMAGES.MENUICON}
                        className='w-[40px]'
                    />
                </span>
            </div>

            <div className='md:py-4 py-2'>
                <Divider borderStyle={`border-t border-gray-300`} />
            </div>

            <div className='flex flex-col md:gap-6 gap-4'>
                {
                    bestSallers.map((item, index) => (
                        <div key={index} className='flex items-center justify-between'>
                            <div className='flex items-center gap-4'>
                                <div className=''>
                                    <img
                                        src={item.icon}
                                        alt={item.icon}
                                        className='md:w-[64px] w-[32px] object-cover'
                                    />
                                </div>
                                <p className='text-1 font-semibold font-openSans text-lightGray'>{item.name}</p>
                            </div>
                            <div className='text-lightGray'>
                                <p className='text-1  font-semibold font-rubik'>{item.price}</p>
                                <p className='text-1  font-semibold font-rubik text-lightGray'>{item.sales}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

            <div>
                <Button
                    btnname={`SEE MORE`}
                    btnStyle={`bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor font-semibold font-inter text1 md:py-2 py-1 md:px-6 px-4 rounded-lg md:mt-[30%] mt-4`}
                />
            </div>





        </div>
    )
}

export default BestSallers
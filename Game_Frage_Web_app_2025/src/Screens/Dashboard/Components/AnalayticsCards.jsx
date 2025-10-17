import React from 'react'
import { ordersAnalaticsCards } from '../../../Utils/DummyData';
import { IMAGES } from '../../../Utils/images';

const AnalayticsCards = () => {

    return (
        <div className='grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 items-center'>


            {
                ordersAnalaticsCards.map((item, index) => (
                    <div key={index} className='rounded-2xl text-whiteColor p-6 flex flex-col gap-6 bg-darkblues'>
                        <div className='flex items-center justify-between '>
                            <span className='text1 font-semibold font-rubik'>{item.title}</span>
                            <span className=''>
                                <img
                                    src={IMAGES.MENUICON}
                                    alt={IMAGES.MENUICON}
                                    className='w-[30px] object-contain cursor-pointer'
                                />
                            </span>
                        </div>
                        <div className='flex items-center justify-between'>

                            <div className='flex items-center gap-4'>
                                <div className='flex items-center gap-6'>
                                    <span className='p-2 rounded-xl bg-gradient-to-r from-yellow via-goldenrod to-yellow'>
                                        <img
                                            src={item.icon}
                                            alt={item.icon}
                                            className="w-8 h-8 md:w-10 md:h-10 object-contain  p-1"
                                        />

                                    </span>
                                </div>

                                <span className='text1 font-semibold font-rubik'>
                                    {item.price}
                                </span>
                            </div>

                            <span className='flex items-center md:gap-2 gap-1'>
                                <span>
                                    <img
                                        src={IMAGES.ARROWUP}
                                        alt={IMAGES.ARROWUP}
                                        className='w-[20px] object-contain'
                                    />
                                </span>
                                <p className='text1 font-semibold font-rubik'>{item.percentage}</p>
                            </span>

                        </div>
                    </div>
                ))
            }


        </div>
    )
}

export default AnalayticsCards
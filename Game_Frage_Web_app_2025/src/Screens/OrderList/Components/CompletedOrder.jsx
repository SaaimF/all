import React from 'react'
import { IMAGES } from '../../../Utils/images'
import Button from '../../../Components/Button'

const CompletedOrder = () => {


    const handleReload = () => {
        window.location.reload();
    };



    return (
        <div>

            <div className='text-center md:mt-4 mt-2'>
                <p>Transaction Completed!</p>
            </div>

            <div className='md:mt-4 mt-2'>
                <img
                    src={IMAGES.APROVED}
                    alt={IMAGES.APROVED}
                    className='md:w-[200px] w-[110px] mx-auto'
                />
            </div>

            <div className='md:mt-6 mt-3 '>
                <Button
                    onPress={handleReload}
                    btnname={`Completed`}
                    btnStyle={`heading4 font-doSis font-semibold bg-gradient-to-r md:w-[30%] w-[20%] md:h-[40px] h-[20px] rounded-md flex items-center justify-center mx-auto to-yellow via-goldenrod from-yellow text-blackColor cursor-pointer `}
                    divstyle={`w-full`}
                />
            </div>



        </div>
    )
}

export default CompletedOrder
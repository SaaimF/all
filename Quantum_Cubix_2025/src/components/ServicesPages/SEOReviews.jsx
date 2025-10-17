import Image from 'next/image'
import React from 'react'

const SEOReviews = () => {
    return (
        <section className="bg-[url('/images/seosecbg.png')] bg-no-repeat bg-cover py-6 px-4 md:px-10 bg-white ">
            <div className='container mx-auto flex flex-col lg:flex-row-reverse items-center md:gap-3'>
                {/* Left Side Image */}
                <div className='w-full lg:w-1/2 flex justify-center relative'>

                    {/* SEO Image */}
                    <Image
                        src={'/images/seosec.png'}
                        alt='SEO'
                        width={400}
                        height={400}
                        className='w-full h-auto max-w-sm md:max-w-md lg:max-w-[80%]'
                    />

                    {/* Globe Positioned Bottom Right Over SEO Image */}
                    <Image
                        src={'/images/seoglob.png'}
                        alt='Globe'
                        width={150}
                        height={150}
                        className='absolute -bottom-56 -right-48 w-full h-auto max-w-sm md:max-w-md lg:max-w-[60%]'
                    />

                </div>


                {/* Right Side Content */}
                <div className='w-full lg:w-1/2 text-black'>
                    <h3 className='text-secondary font-tunnels font-bold text-[30px] md:text-[60px] lg:text-[80px] xl:text-[100px] md:mb-4 mb-2'>
                        Reviews
                    </h3>

                    <p className='font-poppins text-[12px] md:text-[16px] lg:text-[18px] leading-relaxed md:mb-6 mb-4 text-justify'>
                        Score with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load.Score with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load technology for landing pagesScore with quick load.
                    </p>

                    <div className='grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-3'>
                        <div>
                            <h6 className='text-[16px] md:text-[20px] lg:text-[26px] xl:text-[30px] font-bold font-tunnels mb-2'>
                                Custom Software Architecture Models
                            </h6>
                            <p className='text-[12px] md:text-[14px] leading-relaxed text-justify'>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.
                            </p>
                        </div>

                        <div>
                            <h6 className='text-[16px] md:text-[20px] lg:text-[26px] xl:text-[30px] font-bold font-tunnels mb-2'>
                                Custom Software Architecture Models
                            </h6>
                            <p className='text-[12px] md:text-[14px] leading-relaxed text-justify'>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SEOReviews
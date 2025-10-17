// "use client"
// import { HiOutlineArrowRight } from 'react-icons/hi'
// import AnimatedButton from '@/components/common/AnimatedButton'
// import { our_Process_Data } from '@/utils/dummyData'
// import Image from 'next/image'

// const Process = () => {

//     return (
//         <section
//             className='bg-secondary bg-cover bg-center bg-no-repeat bg-blend-lighten py-12 md:py-24 text-white'
//             style={{
//                 backgroundImage: "url('/images/homepage/reviewbg.png')",
//             }}
//         >
//             <div className='container mx-auto p-4 md:p-6'>

//                 <div className='flex sm:flex-row flex-col'>

//                     <div className=' py-10'>
//                         {/* Header Start */}
//                         <div className='relative'>
//                             <h3 className='sub-heading text-white font-bold'>
//                                 Our product <br /> development process
//                             </h3>
//                             <AnimatedButton
//                                 text="View More"
//                                 icon={HiOutlineArrowRight}
//                                 textColor="#fff"
//                                 hoverColor="#00f4c5"
//                                 fontSize="text-lg"
//                                 iconSize={28}
//                                 className=" mt-10 rounded-md cursor-pointer"
//                                 onClick={() => console.log("Button clicked!")}
//                             />
//                         </div>
//                         {/* Header End */}

//                         <div className='flex gap-10 mt-18'>
//                             <div className=" w-[2px] bg-[#ffffff40] overflow-hidden">
//                                 <div
//                                     className="absolute top-0 left-0 w-full bg-[#00f4c5]"
//                                 />
//                             </div>


//                             <div className='flex flex-col items-center justify-end  mt-4 sm:w-[60%] space-y-120 pb-20' >
//                                 {our_Process_Data.map((item, ind) => (
//                                     <div
//                                         key={ind}
//                                         className='space-y-4 '
//                                     >
//                                         <p className='heading3'>{item.date}</p>
//                                         <h3 className='text-primary sub-heading font-bold'>
//                                             {item.title}
//                                         </h3>
//                                         <p className='heading3 font-light text-justify leading-relaxed'>
//                                             {item.dec}
//                                         </p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Image Section */}
//                     <div className="mt-30 flex flex-col gap-20 relative sticky top-30 bg-secondary border-2 border-secondary overflow-y-auto overflow-hidden h-[648px] rounded-full">

//                         {
//                             our_Process_Data.map((items, ind) => (
//                                 <Image
//                                     key={ind}
//                                     src={items.image}
//                                     width={800}
//                                     height={800}
//                                     alt={items.title}
//                                     className="object-cover sticky top-0"
//                                 />
//                             ))
//                         }
//                     </div>

//                 </div>

//             </div>
//         </section>)
// }

// export default Process



import React from 'react'
import StickyScrollRevealDemo from './demo'

const process = () => {
  return (
    <div>
      <StickyScrollRevealDemo/>
    </div>
  )
}

export default process
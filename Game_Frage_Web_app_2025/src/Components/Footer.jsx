import React from 'react'

const Footer = () => {
    return (
        <div className='text-lightGray flex items-center flex-wrap md:justify-between justify-center md:mt-10 mt-'>
            <span className='heading4'>© 2023 - pulstron Dashboard</span>
            <ul className='flex items-center md:gap-4 gap-2 heading4'>
                <li>About</li>
                <li>Careers</li>
                <li>Policy</li>
                <li>Contact</li>
            </ul>
        </div>
    )
}

export default Footer
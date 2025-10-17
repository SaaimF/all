import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGES } from '../Utils/images';

const PageHeader = ({ pageName, date, tab, setActiveTab, activeTab, tabcontent }) => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    const queryParams = new URLSearchParams(location.search);
    const type = queryParams.get("type");





    return (
        <div className="md:mb-6 mb-2">
            {/* Page Title */}
            <div className='flex lg:items-center items-start lg:flex-row flex-col justify-start md:justify-between'>

                <div>
                    <h4 className="capitalize text-lightGray heading3 font-semibold font-rubik">
                        {pageName}
                    </h4>

                    {/* Breadcrumbs */}
                    <nav className="text-sm text-gray-600 mt-2">
                        <ol className="flex items-center flex-wrap">
                            <li>
                                <Link to="/" className="text1 text-lightGray capitalize font-openSans font-medium">
                                    Dashboard
                                </Link>
                            </li>

                            {pathnames.map((name, index) => {
                                const routeTo = '/' + pathnames.slice(0, index + 1).join('/');
                                const isLastPath = index === pathnames.length - 1;
                                const decodedName = decodeURIComponent(name);

                                return (
                                    <li key={routeTo} className="flex items-center">
                                        <span className="mx-2 text1 text-lightGray">›</span>
                                        {isLastPath && !type ? (
                                            <span className="text1 text-lightGray capitalize font-openSans font-medium">
                                                {decodedName}
                                            </span>
                                        ) : (
                                            <Link to={routeTo} className="text1 text-lightGray capitalize font-openSans font-medium">
                                                {decodedName}
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}

                            {type && (
                                <li className="flex items-center">
                                    <span className="mx-2 text1 text-lightGray">›</span>
                                    <span className="text1 text-lightGray capitalize font-openSans font-medium">
                                        {decodeURIComponent(type)}
                                    </span>
                                </li>
                            )}
                        </ol>
                    </nav>
                </div>


                <div className={`${tab ? "flex items-start flex-col gap-2" : ""}`}>
                    {
                        date && (
                            <div className='flex items-center md:gap-4 gap-2'>
                                <span>
                                    <img
                                        src={IMAGES.CALENDAR}
                                        alt={IMAGES.CALENDAR}
                                        className='md:w-[24px] w-[12px] md:h-[24px] h-[12px] object-contain'
                                    />
                                </span>
                                <div className='flex items-center gap-1 text1 text-lightGray font-semibold'>
                                    <span>
                                        Oct 11,2023
                                    </span>
                                    <span>-</span>
                                    <span>
                                        Nov 11,2022
                                    </span>
                                </div>
                            </div>

                        )
                    }

                    {
                        tab && (
                            <div className="">
                                <div className="flex items-center md:gap-2 gap-1 bg-darkblues rounded-md md:p-1 p-0.5">
                                    {tabcontent.map((item, index) => (


                                        <button
                                            key={index}
                                            onClick={() => setActiveTab(item)}
                                            className={`cursor-pointer text1 font-inter md:text-base font-medium md:w-[138px] w-[69px] h-[48px] rounded-md transition-all duration-300 ${activeTab === item
                                                ? 'bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor'
                                                : 'bg-transparent text-lightGray '}`}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )
                    }
                </div>


            </div>
        </div>
    );
};

export default PageHeader;

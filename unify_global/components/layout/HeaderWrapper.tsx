// components/layout/HeaderWrapper.js
'use client';

import React from 'react';
import SubHeader from '../header/SubHeader';
import Header from '../header/Header';

const HeaderWrapper = () => {
  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* SubHeader */}
      <div className='sm:block hidden'>
      <SubHeader />
      </div>

      {/* Main Header */}
      <Header />
    </div>
  );
};

export default HeaderWrapper;

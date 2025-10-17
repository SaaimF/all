  import Image from 'next/image';
  import Link from 'next/link';
  import React from 'react';

  const IntroBanner = () => {
    return (
      <main className="container mx-auto px-4 md:px-12 py-20">
        <div className="flex flex-col md:flex-row items-center gap-8 md:min-h-[70vh]">
          {/* Text Content */}
          <div className="uppercase order-last md:order-first text-balance">
            <h1 className="font-tunnels font-bold leading-[0.9] text-[2.5rem] md:text-[5rem] lg:text-[8rem] mb-8">
              Enhance Your
              <span className="text-secondary"> Digital </span>
              Success
            </h1>
            
            {/* Action Buttons */}
            <div className="flex md:flex-row flex-col gap-4 sm:gap-6 mt-8 items-center">
              <Link href="/contact" className="group relative inline-block whitespace-nowrap">
                <button className="w-full group relative px-6 py-3 sm:px-8 sm:py-4 bg-secondary text-white font-semibold text-base sm:text-lg rounded-lg hover:bg-secondary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary to-secondary/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
              
              <Link href="/portfolio" className="group relative inline-block">
                <button className="w-full group relative px-6 py-3 sm:px-8.5 sm:py-3.5 bg-transparent border-2 border-white text-white font-semibold text-base sm:text-lg rounded-lg hover:bg-secondary hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Portfolio
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-secondary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-first md:order-last flex justify-center">
            <Image
              src="/images/introbanner.gif"
              alt="Digital Success Illustration"
              width={800}
              height={800}
              priority
              className="w-full max-w-[30rem] md:max-w-[35rem] lg:max-w-[40rem] h-auto"
              unoptimized
            />
          </div>
        </div>
      </main>
    );
  };

  export default IntroBanner;

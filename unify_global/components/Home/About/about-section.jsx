import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative bg-gray-900 text-white py-16 px-6 sm:px-10 lg:px-20 overflow-hidden h-screen flex justify-center items-center">
     <div className="container mx-auto">
       <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/images/homepage/AboutSecImage.png"
            alt="Unify Global Infotech Office"
            width={700}
            height={500}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        {/* Right Content */}
        <div className="relative flex flex-col h-full">
          <h2 className="sub-heading">
            About <span className="text-teal-400">Unify Global Infotech</span> -
          </h2>

          <p className="text-teal-400 mt-2 heading2">
            Leading Software Development Company in India
          </p>

          <p className="mt-4 text-gray-300 text1 text-justify w-full md:w-xl">
            Shaligram Infotech is a globally recognized Microsoft Partner and
            leading software development company in India that provides
            dedicated Microsoft Dynamics 365 development services. We also offer
            a wide range of IT development services including software development,
            web app development, mobile app development, and app migration & modernization
            services among others.
          </p>

          {/* Button */}
          <button className="mt-6 inline-flex w-fit items-center gap-2 bg-teal-400 hover:bg-teal-500 text-white font-semibold px-7 py-3 rounded-lg text-base shadow-lg transition">
            Know more <ArrowRight className="w-5 h-5" />
          </button>

          {/* Stats & Illustration */}
          <div className="flex flex-col sm:flex-row items-center gap-8 mt-10">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-teal-400">10<span className="text-2xl">+</span></p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">Years of Experience</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-teal-400">220<span className="text-2xl">+</span></p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">Team of Experts</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-teal-400">1,200<span className="text-2xl">+</span></p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">Projects Delivered Successfully</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-teal-400">720<span className="text-2xl">+</span></p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">Global Clients</p>
              </div>
            </div>
            {/* Illustration */}
            <div className="hidden sm:block ">
              <Image
                src="/images/homepage/AboutIllus.png" // Add your illustration image to public folder
                alt="Team Illustration"
                width={380}
                height={120}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
     </div>
      {/* Optional: Add a subtle background pattern if needed */}
      <div className="absolute inset-0 pointer-events-none">
        <Image src="/images/homepage/AboutSectionBG.png" alt="" fill className="object-cover opacity-2" />
      </div>
    </section>
  );
}
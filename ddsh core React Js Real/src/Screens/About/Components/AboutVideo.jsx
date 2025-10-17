import React from "react";

const AboutVideo = () => {
  return (
    <div className="bg-black py-10">
      <h5 className="text-white_color sm:pt-10 pt-5 text-center md:text-4xl text-2xl font-bold">
        About Us
      </h5>
      <section className="w-full md:h-[50vh] flex flex-col items-center justify-center  bg-black text-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left Text */}
          <div className="text-center md:text-left space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Get to Know About Us
            </h3>
            <p className="md:text-2xl text-md font-bold leading-snug">
              From wireframing to prototyping, our creative UI/UX designers
              combine strategic thinking and creative expertise to deliver
              visually captivating designs.
            </p>
          </div>

          {/* Video Center */}
          <div className="flex justify-center">
            <video
              width="640"
              height="360"
              autoPlay
              muted
              loop
              playsInline
              className="rounded-2xl shadow-lg w-full max-w-md"
            >
              <source src={"/video/about.mp4"} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Right Text */}
          <div className="text-center md:text-left space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Build up your web appearance
            </h3>
            <p className="text-base leading-relaxed text-gray-300">
              From wireframing to prototyping, our creative UI/UX designers
              combine strategic thinking and creative expertise to deliver
              visually captivating designs. From wireframing to prototyping, our
              creative UI/UX designers combine strategic thinking and creative
              expertise to deliver visually captivating designs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutVideo;

import Image from "next/image";
import React from "react";

const AboutDetail = () => {
  return (
    <section className="bg-card relative overflow-hidden text-white">
      <div className="px-4 sm:px-6 md:px-8 lg:px-10 max-w-screen-lg mx-auto text-center py-36 flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5">
        <h1 className="heading1 !text-secondary">
          Quantum Impact
        </h1>

        <p className="paragraph !text-white max-w-3xl mx-auto mb-4 text-justify">
          At Quantum Cubix, we blend creativity, technology, and strategy to
          engineer world-class digital products. From mobile apps to enterprise
          software, we turn ideas into impactful solutions that reshape how
          businesses connect with their customers – faster, smarter, and bolder.
        </p>

        <Image
          src="/images/about-detail.gif"
          alt="about-detail"
          width={800}
          height={0}
          className="object-contain h-auto rounded-md sm:rounded-lg "
        />
      </div>

      <Image
        src="/images/globe_anim.png"
        width={700}
        height={400}
        alt="globe_anim"
        className="absolute -right-[200px] -bottom-[100px] blur-[2px] opacity-60 scale-150"
      />
    </section>
  );
};

export default AboutDetail;

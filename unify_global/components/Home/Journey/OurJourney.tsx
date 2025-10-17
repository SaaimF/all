"use client";
import Counter from "@/components/common/Counter";
import React from "react";
import { motion } from "framer-motion";

const OurJourney = () => {
  return (
    <section
      className="bg-no-repeat bg-cover bg-center py-16 md:py-50"
      style={{
        backgroundImage: "url('/images/homepage/journybg.png')",
      }}
    >
      <div className="flex flex-col items-center p-1 md:w-2xl mx-auto">
        {/* Heading */}
        <motion.h2
          className="sub-heading font-merriweather font-bold text-secondary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our journey of building success
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          className="text-secondary mt-4 text-justify leading-relaxed heading4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          We are a full-cycle product development company that combines
          creative thinking with technical expertise to create user-centric
          products that solve real problems and drive business growth.
        </motion.p>

        {/* Counters */}
        <motion.div
          className="mt-12 flex flex-row items-center justify-around w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Counter
            start={0}
            end={1300}
            duration={2}
            delay={0.2}
            suffix="+"
            label="Completed Projects"
            className="text-secondary"
          />
          <Counter
            start={0}
            end={350}
            duration={2}
            delay={0.3}
            suffix="+"
            label="Talented Cubixians"
            className="text-secondary"
          />
          <Counter
            start={0}
            end={600}
            duration={2}
            delay={0.4}
            suffix="+"
            label="Satisfied Clients"
            className="text-secondary"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default OurJourney;

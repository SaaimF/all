'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ServiceBenefitsSection({
  heading,
  paragraphs,
  cards,
}) {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-white ">
      <div className="container mx-auto flex flex-col lg:flex-row gap-16 items-center justify-center ">
        {/* Left Content */}
        <div className="flex-1 space-y-6  relative flex justify-center items-start flex-col ">
          <h2 className="text-4xl !text-left md:text-5xl font-bold text-secondary font-tunnels">
            {heading}
          </h2>
          {paragraphs.map((para, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed text-justify">
              {para}
            </p>
          ))}
        </div>
    
        {/* Right Cards Grid */}
        <div className='flex-1'>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 w-full sticky top-4">
          {cards.map((card, index) =>
            card.isTextCard ? (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
              >
                <h3 className="text-black text-2xl font-tunnels">{card.title}</h3>
                <p className="text-sm  text-gray-500 text-poppins text-justify">{card.description}</p>
              </motion.div>
            ) : (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >
                <Image
                  src={card.image}
                  alt={card.title || 'Service Image'}
                  width={500}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </motion.div>
            )
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

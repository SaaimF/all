import React, { useEffect, useRef, useState } from "react";
import { IMAGES } from "../../Utils/images"; // Adjust if needed

const DesgineSection = ({ service }) => {
  const [stats, setStats] = useState({
    talent: 50,
    industries: 10,
    clients: 90,
  });

  // Display values that animate from 0 -> target
  const [displayStats, setDisplayStats] = useState({
    talent: 0,
    industries: 0,
    clients: 0,
  });

  const sectionRef = useRef(null);
  const rafRef = useRef(null);
  const [started, setStarted] = useState(false);

  // Observe when the section comes into view to start the animation once
  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        threshold: 0.3, // start when ~30% visible
      }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Animate numbers when started
  useEffect(() => {
    if (!started) return;

    const duration = 1200; // ms
    const startTime = performance.now();

    const startVals = { talent: 0, industries: 0, clients: 0 };
    const endVals = { ...stats };

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(t);

      setDisplayStats({
        talent: Math.floor(startVals.talent + (endVals.talent - startVals.talent) * eased),
        industries: Math.floor(startVals.industries + (endVals.industries - startVals.industries) * eased),
        clients: Math.floor(startVals.clients + (endVals.clients - startVals.clients) * eased),
      });

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [started, stats]);

  return (
    <main
      ref={sectionRef}
      className="text-white flex flex-col md:flex-row items-center justify-between gap-10 px-4 py-10 max-w-[1440px] mx-auto w-full"
    >
      {/* Text Section */}
      <div className="md:w-2/5 w-full text-center md:text-left">
        <h3 className="text-3xl md:text-5xl font-bold text-white">
          {service.head2}
        </h3>
        <p className="text-base md:text-lg mt-4 text-text_color">
          {service.description2}
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-[30vw]">
        {/* Card Group 1 */}
        <div className="flex flex-col gap-4 md:max-w-[50vw]">
          {/* Card 1 */}
          <div className="bg-gradient-to-t from-[#006489] to-[#00AEEF] p-6 rounded-2xl shadow-md">
            <div className="flex items-center justify-center gap-4">
              <img className="w-10 sm:w-12" src={IMAGES.GROUP} alt="Group" />
              <span className="heading1 font-bold">{displayStats.talent}+</span>
            </div>
            <p className="text1 text-white_color text-center py-4">In-House Talent</p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-t from-[#006489] to-[#00AEEF] p-6 rounded-2xl shadow-md">
            <div className="flex items-center justify-center gap-4">
              <img className="w-10 sm:w-12" src={IMAGES.INDUSTRY} alt="Industry" />
              <span className="heading1 font-bold text-center">{displayStats.industries}+</span>
            </div>
            <p className="text1 text-white_color py-4 text-center">Industries Served</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-gradient-to-t from-[#006489] to-[#00AEEF] p-6 rounded-2xl shadow-md flex flex-col items-center justify-center text-center">
          <img className="w-10 sm:w-12 mb-2" src={IMAGES.SMILE} alt="Smile" />
          <span className="heading1 font-bold text-center">{displayStats.clients}+</span>
          <p className="text1 text-white_color  text-center">Happy Clients</p>
        </div>
      </div>
    </main>
  );
};

export default DesgineSection;
"use client";
import Image from "next/image";
import React, { useState } from "react";
import PreRegistrationForm from "./ContactUsForm";
import { FaLocationCrosshairs } from "react-icons/fa6";

const ContactUs = () => {
  const [activeLocation, setActiveLocation] = useState("dubai");

  const locations = {
    dubai: {
      name: "Dubai",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.3611490653916!2d55.32624707608367!3d25.258433829216354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d007fcac493%3A0xc65ee9d6c97ce833!2sTanvi%20Hub%20Business%20Center!5e0!3m2!1sen!2s!4v1757450910827!5m2!1sen!2s",
    },
    usa: {
      name: "USA",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3546.5640910434818!2d-82.48630652386973!3d27.26419754489629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c341bf95fb7451%3A0x7a3cc3c4d0cf8b51!2sMy%20US!5e0!3m2!1sen!2s!4v1757452171477!5m2!1sen!2s",
    },
    uk: {
      name: "UK",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2469.9207727251173!2d-1.2593778230887516!3d51.75277229274828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876c6af98a211e9%3A0xf330fe939b5649b!2sCovered%20Market%2C%20Oxford%2C%20UK!5e0!3m2!1sen!2s!4v1760119969175!5m2!1sen!2s",
    },
    pk: {
      name: "PK",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.080046389206!2d67.06776067595234!3d24.861115545230142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f1fea6b5b7f%3A0x9e05cb297be067a6!2sDev%20Design%20Studio%20Hub!5e0!3m2!1sen!2s!4v1760120123405!5m2!1sen!2s",
    },
  };

  return (
    <div className="bg-[url('/images/contact-bg.png')] bg-no-repeat bg-cover py-36">
      <h1 className="heading1 mb-2 !text-secondary text-center">
        Our Team is Always Ready
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto md:px-12 px-4 justify-center place-items-center gap-8">
        {/* Left: Map + Locations */}
        <div className="flex flex-1 flex-col w-full">
          {/* Google Map */}
          <iframe
            src={locations[activeLocation].map}
            width="600"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-xl shadow-lg w-full"
          ></iframe>

          {/* Location Buttons */}
          <div className="flex gap-4 flex-wrap justify-center mt-5">
            {Object.entries(locations).map(([key, loc]) => (
              <button
                key={key}
                onClick={() => setActiveLocation(key)}
                className={`flex gap-2 items-center px-4 py-2 rounded-full cursor-pointer transition-all ${
                  activeLocation === key
                    ? "bg-secondary text-white shadow-lg scale-105"
                    : "bg-gray-200 text-gray-800 hover:bg-secondary hover:text-white"
                }`}
              >
                <FaLocationCrosshairs />
                <span>{loc.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="flex flex-1 ">
          <PreRegistrationForm />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

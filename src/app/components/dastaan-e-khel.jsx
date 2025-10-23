'use client'

import React, { useEffect, useState } from "react"
import Navbar from "../components/navbar" // ✅ Navbar import

export default function DastaanKhel() {
  const [isMobile, setIsMobile] = useState(false);
  const [fadeIn, setFadeIn] = useState(false); // ✅ For animation

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Trigger fade-in animation after short delay
    const timer = setTimeout(() => setFadeIn(true), 200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* ✅ Navbar */}
      <Navbar />

      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg - Copy.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content */}
      <div
        className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
          isMobile ? "pt-24" : ""
        }`}
      >
        {/* Title */}
        <div
          className={`relative mb-0 mt-15 md:mt-28 ${
            isMobile ? "mt-60" : ""
          }`}
        >
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider md:mt-22 whitespace-nowrap transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
          >
            DASTAAN-E-KHEL
          </h1>
        </div>

        {/* ✅ Three Static Frames in One Row with Fade-In Animation */}
          <div
            className={`w-full flex justify-center items-center gap-8 mt-20 flex-wrap ${
              isMobile ? "flex-col gap-8" : "flex-row"
            }`}
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`relative transition-opacity duration-1000 ease-out ${
                  fadeIn ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${i * 200}ms` }} // ✅ slight stagger for elegance
              >
                <img
                  src="/images/khel_frame.png"
                  alt={`frame ${i}`}
                  className={`object-contain rounded-2xl shadow-2xl ${
                    isMobile
                      ? "w-[280px] h-[380px]"
                      : "w-[400px] h-[520px] md:w-[460px] md:h-[560px]"
                  }`}
                />
              </div>
            ))}
          </div>

      </div>
    </div>
  );
}

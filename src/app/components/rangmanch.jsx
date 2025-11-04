'use client'

import React, { useEffect, useState } from "react"

export default function Raunak() {
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ✅ new frame list
  const frames = [
    "/images/dastaan-e-rangmanch-1-frame.png",
    "/images/dastaan-e-rangmanch-2-frame.png",
    "/images/dastaan-e-rangmanch-3-frame.png",
    "/images/dastaan-e-rangmanch-4-frame.png",
    "/images/dastaan-e-rangmanch-5-frame.png",
  ];

  return (
    <div className="relative w-full bg-black overflow-visible">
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
        } h-auto min-h-screen`}  
      >
        {/* Title */}
        <div
          className={`relative mb-0 mt-15 md:mt-28 ${
            isMobile ? "mt-60" : ""
          }`}
        >
          <div className="flex items-center justify-center gap-4">
            <h1
              className={`font-rye text-[#8B0000] text-center tracking-wider md:mt-28 ${
                isMobile ? "text-5xl" : "text-4xl md:text-[87px]"
              }`}
            >
              DASTAAN-E-RANGMANCH
            </h1>
          </div>
        </div>

        {/* Animated frames */}
        <div
          className={`w-full pb-16 mt-8 ${
            isMobile ? "mt-8 pb-[90px]" : ""
          }`}
        >
          <div
            className={`flex gap-0 w-max animate-marquee ${
              isPaused ? "paused" : ""
            }`}
          >
            {/* ✅ first set */}
            {frames.map((frame, i) => (
              <div
                key={i}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <img
                  src={frame}
                  alt={`frame ${i + 1}`}
                  className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700"
                  >
                    Register Now
                  </a>
                </div>
              </div>
            ))}

            {/* ✅ duplicate set for infinite loop */}
            {frames.map((frame, i) => (
              <div
                key={`dup-${i}`}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <img
                  src={frame}
                  alt={`frame duplicate ${i + 1}`}
                  className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700"
                  >
                    Register Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

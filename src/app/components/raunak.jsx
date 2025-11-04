'use client'

import React, { useEffect, useState } from "react"

export default function Raunak() {
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false); // Added for hover pause

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
              DASTAAN-E-RAUNAQ
            </h1>
          </div>
        </div>

        {/* Animated frames container */}
        <div
          className={`w-full pb-16 mt-8 ${
            isMobile ? "mt-8 pb-[90px]" : ""
          }`}
        >
          {/* Add pause logic via dynamic class */}
          <div className={`animate-marquee flex gap-0 w-max ${isPaused ? "paused" : ""}`}>
            {[1,2,3,4,5].map((i) => (
              <div
                key={i}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <img
                  src="/images/framefinal.png"
                  alt={`frame ${i}`}
                  className={`object-contain ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />
                {/* Hover button */}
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

            {[1,2,3,4,5].map((i) => (
              <div
                key={`dup-${i}`}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <img
                  src="/images/frame.png"
                  alt={`frame duplicate ${i}`}
                  className={`object-contain ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />
                {/* Hover button */}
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

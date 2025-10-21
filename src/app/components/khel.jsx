'use client'

import React, { useEffect, useState } from "react"

export default function Khel() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>


      {/* Main content */}
      <div className="relative z-20 w-full h-screen flex flex-col items-center justify-start pt-12">
        {/* Title */}
        <div className="relative mb-8">
          <h1 className="font-rye text-4xl md:text-[87px] text-[#8B0000] text-center tracking-wider mt-16">
            DASTAAN-E-KHEL
          </h1>

          {/* Rangrezz logo */}
          <img
            src="/images/chai.png"
            alt="rangrezz logo"
            className="absolute right-[-250px] top-[70px] transform -translate-y-1/2 w-16 h-16 md:w-60 md:h-60 animate-float"
          />
        </div>

        {/* Animated frames container */}
        <div className="w-full overflow-hidden">
          <div className="animate-marquee flex gap-12 w-max">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame ${i}`}
                  className="w-[240px] h-[340px] md:w-[520px] md:h-[620px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional frame content */}
                </div>
              </div>
            ))}

            {/* Duplicate for seamless loop */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={`duplicate-${i}`} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame duplicate ${i}`}
                  className="w-[240px] h-[340px] md:w-[520px] md:h-[620px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional content */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

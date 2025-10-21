'use client'

import React, { useEffect, useState } from "react"

export default function Rangmanch() {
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
    <div className="relative w-full bg-black overflow-visible"> {/* allow frames to overflow */}
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 w-full h-screen flex flex-col items-center justify-start pt-12"> {/* reduced pt-12 → pt-6 */}
        
        {/* Title */}
        <div className="relative mb-0 mt-20 md:mt-28"> 
          <h1 className="font-rye text-4xl md:text-[87px] text-[#8B0000] text-center tracking-wider">
            DASTAAN-E-RANGMANCH
          </h1>

          {/* Rangrezz logo */}
          <img
            src="/images/rangrezz logo.png"
            alt="rangrezz logo"
            className="absolute right-[-180px] top-1/3 transform -translate-y-1/2 w-16 h-16 md:w-60 md:h-60"
          />
        </div>

        {/* Animated frames container */}
        <div className="w-full pb-16 -mt-32"> {/* moved frames closer to title using -mt-6 */}
          <div className="animate-marquee flex gap-4 w-max"> {/* gap between frames */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame ${i}`}
                  className="w-[400px] h-[550px] md:w-[750px] md:h-[820px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional frame content */}
                </div>
              </div>
            ))}

            {[1, 2, 3, 4, 5].map((i) => (
              <div key={`duplicate-${i}`} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame duplicate ${i}`}
                  className="w-[400px] h-[550px] md:w-[750px] md:h-[820px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional frame content */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

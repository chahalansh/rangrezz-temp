'use client'

import React, { useEffect, useState } from "react"

export default function Team() {
  const [isMobile, setIsMobile] = useState(false);
  const [fadeIn, setFadeIn] = useState(false); 

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

   
    const timer = setTimeout(() => setFadeIn(true), 200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full bg-black overflow-visible">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/Background.png"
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
        {/* Title */}
        <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            THE FACES BEHIND RANGREZZ
          </h1>
         
        </div>

        {/* Image Section - Team Member */}
        <div className="relative w-full flex justify-center items-center mt-8 px-4">
          <img
            src="/images/Team/new_2025/neelam_mam_new.png"
            alt="Team Member"
            className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-4/5" : "w-3/5 md:w-1/2"} max-w-2xl`}
          />
        </div>
      </div>
    </div>
  );
}

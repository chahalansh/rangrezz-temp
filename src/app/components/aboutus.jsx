'use client'

import React, { useRef, useEffect, useState } from "react"

export default function AboutUs() {
  const [isMobile, setIsMobile] = useState(false);
  const [imgHeight, setImgHeight] = useState(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
      if (imgRef.current) {
        setImgHeight(imgRef.current.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div id ="about"
      className={`relative w-full bg-black overflow-hidden ${isMobile ? "mb-[-17px]" : ""}`}
    >
      {/* Background image */}
      <div className="flex justify-center items-start w-full z-0">
        <img
          ref={imgRef}
          src="/images/aboutusbg - Copy.png"
          alt="about background"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Mask element - hidden on mobile */}
      {!isMobile && (
        <img
          src="/images/mask element.png"
          alt="mask element"
          className="absolute left-[-220px] top-[15%] transform translate-y-0 z-20 animate-float hidden sm:block"
          style={{
            width: '72vw',
            maxWidth: '1100px',
            height: 'auto',
          }}
        />
      )}

      {/* Content wrapper */}
      <div
        className={`${
          isMobile ? "relative mt-[-260px]" : "absolute top-1/3 right-0 transform translate-y-0"
        } z-20 w-full flex justify-center sm:justify-end`}
      >
        <div className="relative w-[95vw] sm:w-[80vw] max-w-[870px] lg:-top-[25px]">
          {/* Content image */}
          <img
            src="/images/about us.png"
            alt="about us content element"
            className="w-full h-auto object-contain "
          />

          {/* Overlay text */}
          <div
            className={`absolute top-[20%] w-full flex justify-center px-4 sm:px-6 md:px-8 z-30 ${
              isMobile ? "translate-x-[4px]" : ""
            }`}
          >
            <div className="w-full max-w-[90%] sm:max-w-[700px] text-[#600001] text-center">
              <h2 className="font-rye leading-tight text-[32px] sm:text-[48px] md:text-[60px] lg:text-[69.1px]">
                ABOUT US
              </h2>

              <div className={`mt-3 sm:mt-4 px-2 sm:px-4 ${isMobile ? "mt-1" : ""}`}>
                <p className="font-rye text-[0.53rem] sm:text-[14px] md:text-lg leading-relaxed text-[#600001] font-extrabold">
                  <b>
                    Chitkara University takes pride in its rich legacy and vibrant culture, inviting you to dive into the enchanting experience of Rangrezz 2025. As India’s largest theatre festival, Rangrezz serves as a platform where memories transform into powerful performances. Here, emotions take center stage, and stories come to life, creating a unique tapestry of expression. Rangrezz 2025 embraces the theme <strong>Dastaan — Journey in Rhythm, Stories in Motion</strong> and encourages participants to remember, reflect, and voice their innermost thoughts.
                  </b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

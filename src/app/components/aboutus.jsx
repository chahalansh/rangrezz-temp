'use client'

import React, { useRef, useEffect, useState } from "react"

export default function AboutUs() {
  const [isMobile, setIsMobile] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      id="about"
      className={`relative w-full bg-black overflow-hidden ${isMobile ? "mb-[-17px]" : ""}`}
    >
      {/* Background container */}
      <div className="flex justify-center items-start w-full relative z-0">
        {/* Base background image (always visible) */}
        <img
          ref={imgRef}
          src="/images/aboutusbg - Copy.png"
          alt="about background base"
          className={`w-full object-cover ${
            isMobile ? "min-h-[100vh]" : "min-h-[120vh]"
          }`}
        />

        {/* Mobile overlay image on top of base background */}
        {isMobile && (
          <img
            src="/images/about_us_fm.png"
            alt="about mobile overlay"
            className="absolute top-30 mt-20 bottom-20 left-0 w-full min-h-[40vh] object-cover z-10"
          />
        )}
      </div>

      {/* Content (visible on both desktop and mobile, with differences) */}
      <div
        className={`absolute z-20 w-full flex justify-center ${
          isMobile
            ? "top-[34%] transform -translate-y-[20%] px-4" // shifted slightly upward
            : "top-1/3 right-0 transform translate-y-0 sm:justify-end"
        }`}
      >
        <div
          className={`relative w-[95vw] sm:w-[80vw] max-w-[870px] ${
            isMobile ? "" : "lg:-top-[25px]"
          }`}
        >
          {/* Desktop-only content image */}
          {!isMobile && (
            <img
              src="/images/about-us_final_lappy.png"
              alt="about us content element"
              className="w-full h-auto object-contain"
            />
          )}

          {/* Overlay text (shared between desktop & mobile) */}
          <div
            className={`absolute top-[20%] w-full flex justify-center px-4 sm:px-6 md:px-8 z-30 ${
              isMobile ? "relative top-0 mt-4" : ""
            }`}
          >
            <div className="w-full max-w-[90%] sm:max-w-[700px] text-[#600001] text-center">
              <h2 className="font-rye leading-tight text-[32px] sm:text-[48px] md:text-[60px] lg:text-[69.1px]">
                
              </h2>

              <div
                className={`mt-3 sm:mt-4 px-2 sm:px-4 ${
                  isMobile ? "mt-1" : ""
                }`}
              >
                <p
                  className={`font-rye ${
                    isMobile
                      ? "text-[0.88rem]" // increased font size for mobile
                      : "text-[0.53rem] sm:text-[14px] md:text-lg"
                  } leading-relaxed text-[#600001] font-extrabold`}
                >
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
{/* Hari OM */}
{/* Hari OM */}

      {/* Desktop-only mask */}
      {!isMobile && (
        <img
          src="/images/mask element.png"
          alt="mask element"
          className="absolute left-[-220px] top-[15%] transform translate-y-0 z-20 animate-float hidden sm:block"
          style={{
            width: "72vw",
            maxWidth: "1100px",
            height: "auto",
          }}
        />
      )}
    </div>
  );
}





'use client'

import React, { useRef, useEffect, useState } from "react"

export default function ContactUs() {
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
    <div className="relative w-full bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content container */}
      <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-8 min-h-screen">
        
{/* Scroll with Contact Info */}
<div className="relative w-full h-full mb-4 mt-20 sm:mt-24 md:mt-48">
  {/* Show different image based on screen size */}
  {/* Mobile image */}
  <img
    src="/images/pngwing.com.png"
    alt="scroll background mobile"
    className="block sm:hidden w-full h-full object-contain"
  />

  {/* Desktop & Tablet image */}
  <img
    src="/images/scrollfinal.png"
    alt="scroll background desktop"
    className="hidden sm:block w-full h-full object-contain"
  />

  {/* Contact Info Overlay */}
  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 md:px-20 
                  py-12 sm:py-12 md:py-12">
    <h1 className="font-rye text-2xl sm:text-4xl md:text-[87px] text-[#8B0000] text-center mb-4 sm:mb-6 
                  mt-[-205px] sm:mt-0 md:mt-[-160px]">
      CONTACT US
    </h1>

    <p className="text-xs sm:text-sm md:text-lg text-[#8B0000] text-center mb-3 sm:mb-40 font-semibold">
      Chitkara University, Rajpura, 140401, Patiala Punjab, India
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 sm:gap-10 md:gap-8 w-[90%] text-center mb-2 gap-y-6 sm:gap-y-0 mt-8 sm:mt-2">
      <div className="text-[#600001]">
        <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Faculty Coordinator</p>
        <p className="text-xs sm:text-sm md:text-base font-semibold">Dr. Neelam Verma</p>
        <p className="text-xs sm:text-sm md:text-base">Dean | Office Of Student Affairs</p>
      </div>

      <div className="text-[#600001]">
        <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Student Coordinator</p>
        <p className="text-xs sm:text-sm md:text-base font-semibold">Mr. Aashrish Arora</p>
        <p className="text-xs sm:text-sm md:text-base">+91 90505 20701</p>
      </div>

      <div className="text-[#600001]">
        <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Student Coordinator</p>
        <p className="text-xs sm:text-sm md:text-base font-semibold">Dr. Sakshum Sahni</p>
        <p className="text-xs sm:text-sm md:text-base">+91 99909 54909</p>
      </div>
    </div>

    <div className="text-[#600001] text-center mt-3 sm:mt-4 md:mt-5">
      <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Email</p>
      <p className="text-xs sm:text-sm md:text-base break-words">rangrezz25@chitkara.edu.in</p>
    </div>
  </div>
</div>

{/* Bottom Section - visible on md+ screens only */}
<div className="hidden md:flex relative w-full flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-2 -mt-80">
  
  {/* Left Logos */}
  <div className="flex items-center gap-2 sm:gap-3 md:gap-0">
    <img
      src="/images/camera.png"
      alt="camera decoration"
      className="w-32 h-32 sm:w-44 sm:h-44 md:w-72 md:h-72 object-contain"
    />
    <img
      src="/images/rangrezz black.png"
      alt="rangrezz logo"
      className="h-40 sm:h-56 md:h-96 w-auto object-contain"
    />
  </div>

  {/* Film Reel Center */}
  <div className="flex items-center flex-1 justify-center mt-4 md:mt-0">
    <img
      src="/images/film reel.png"
      alt="film reel"
      className="w-100 sm:w-100 md:w-100 h-auto object-contain"
    />
  </div>

  {/* Right Social Media (still hidden) */}
  {/* <div className="flex items-center mt-4 md:mt-0">
    <img
      src="/images/social media.png"
      alt="social media"
      className="w-40 sm:w-52 md:w-64 h-auto object-contain"
    />
  </div> */}
</div>

{/* Footer Section - visible on all screens */}
<div className="w-full py-6 font-sans">
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-black text-lg mb-4">
      © {new Date().getFullYear()} Rangrezz. All rights reserved.
    </p>
    <div className="flex justify-center space-x-6 mb-4">
      <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-300">
        <img src='/icons/black-instagram-icon.svg' className="w-8 pt-2 hover:-translate-y-2 transition duration-100" alt="Instagram" />
      </a>
      <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-300">
        <img src='/icons/icons8-facebook.svg' className="w-12 hover:-translate-y-2 transition duration-100" alt="Facebook" />
      </a>
      <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer" className="pt-2 text-black hover:text-gray-300">
        <img src='/icons/x.png' className="w-[35px] hover:-translate-y-2 transition duration-100" alt="X" />
      </a>
    </div>
    <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-black text-sm">
      <a href='https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64' target='_blank' rel='noopener noreferrer'>
        <p>Privacy Policy</p>
      </a>
      <a href='https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c' target='_blank' rel='noopener noreferrer'>
        <p>Terms of Service</p>
      </a>
    </div>
  </div>
</div>



</div>

</div>
  );
}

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
    // <div className="relative w-full bg-black overflow-hidden min-h-screen py-8">
    //   {/* background image */}
    //   <div className="absolute inset-0 z-0">
    //     <img
    //       ref={imgRef}
    //       src="/images/aboutusbg.png"
    //       alt="contact us background"
    //       className="w-full h-full object-cover"
    //     />
    //   </div>

    <div className="relative w-full bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Dark Overlay on Mobile */}
      {isMobile && (
        <div className="absolute inset-0 bg-black opacity-75 z-10"></div>
      )}

      {/* Main content container */}
      <div className="relative z-20 flex flex-col items-center justify-center px-8 min-h-screen">
        
        {/* Scroll with Contact Info - Moved Down */}
        <div className="relative w-full max-w-4xl mb-12 mt-40">
          {/* Scroll background */}
          <img
            src="/images/scroll.png"
            alt="scroll background"
            className="w-full h-auto object-contain"
          />
          
          {/* Contact Info Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 md:px-20 py-12">
            {/* Title */}
            <h1 className="font-rye text-5xl md:text-7xl text-[#600001] text-center mb-6 md:mb-8">
              CONTACT US
            </h1>
            
            {/* University Address */}
            <p className="text-base md:text-lg text-[#600001] text-center mb-6 md:mb-8 font-semibold">
              Chitkara University, Rajpura, 140401, Patiala Punjab, India
            </p>
            
            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full max-w-3xl text-center mb-6">
              {/* Faculty Coordinator */}
              <div className="text-[#600001]">
                <p className="font-bold text-base md:text-lg mb-2">Faculty Coordinator</p>
                <p className="text-sm md:text-base font-semibold">Dr. Neelam Verma</p>
                <p className="text-sm md:text-base">Dean | CDOE School of Performing Arts</p>
              </div>
              
              {/* Student Coordinator 1 */}
              <div className="text-[#600001]">
                <p className="font-bold text-base md:text-lg mb-2">Student Coordinator</p>
                <p className="text-sm md:text-base font-semibold">Mr. Aashrish Arora</p>
                <p className="text-sm md:text-base">+91 90505 20701</p>
              </div>
              
              {/* Student Coordinator 2 */}
              <div className="text-[#600001]">
                <p className="font-bold text-base md:text-lg mb-2">Student Coordinator</p>
                <p className="text-sm md:text-base font-semibold">Dr. Sakshum Sahni</p>
                <p className="text-sm md:text-base">+91 99909 54909</p>
              </div>
            </div>
            
            {/* Email */}
            <div className="text-[#600001] text-center">
              <p className="font-bold text-base md:text-lg mb-2">Email</p>
              <p className="text-sm md:text-base">rangrezz25@chitkara.edu.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Section with Camera, Rangrezz, Film Reel and Social Media */}
        <div className="relative w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-3 px-2">
          
          {/* Left: Camera and Rangrezz Logo */}
          <div className="flex items-center gap-8">
            <img
              src="/images/camera.png"
              alt="camera decoration"
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
            />
            <img
              src="/images/rangrezz black.png"
              alt="rangrezz logo"
              className="h-96 md:h-128 w-auto object-contain"
            />
          </div>

          {/* Center: Film Reel - Increased Size */}
          <div className="flex items-center flex-1 justify-center">
            <img
              src="/images/film reel.png"
              alt="film reel"
              className="w-full max-w-12xl h-auto object-contain"
            />
          </div>

          {/* Right: Social Media */}
          <div className="flex items-center">
            <img
              src="/images/social media.png"
              alt="social media"
              className="w-64 md:w-80 h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
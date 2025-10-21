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
    <div className="relative w-full bg-black overflow-hidden min-h-screen py-16">
      {/* background image */}
      <div className="absolute inset-0 z-0">
        <img
          ref={imgRef}
          src="/images/aboutusbg.png"
          alt="contact us background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay on Mobile */}
      {isMobile && (
        <div className="absolute inset-0 bg-black opacity-75 z-10"></div>
      )}

      {/* Camera decoration - Top Left */}
      <img
        src="/images/camera.png"
        alt="camera decoration"
        className="absolute left-8 top-12 w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
      />

      {/* Camera decoration - Top Right */}
      <img
        src="/images/camera.png"
        alt="camera decoration"
        className="absolute right-8 top-12 w-20 h-20 md:w-24 md:h-24 z-20 object-contain"
      />

      {/* Main content container */}
      <div className="relative z-20 flex flex-col items-center justify-center px-8">
        
        {/* Scroll with Contact Info */}
        <div className="relative w-full max-w-4xl mb-16">
          {/* Scroll background */}
          <img
            src="/images/scroll_old.png"
            alt="scroll background"
            className="w-full h-auto object-contain"
          />
          
          {/* Contact Info Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 md:px-16 py-8">
            {/* Title */}
            <h1 className="font-rye text-4xl md:text-6xl text-[#600001] text-center mb-4 md:mb-6">
              CONTACT US
            </h1>
            
            {/* University Address */}
            <p className="text-sm md:text-base text-[#600001] text-center mb-4 md:mb-6 font-semibold">
              Chitkara University, Rajpura, 140401, Patiala Punjab, India
            </p>
            
            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-3xl text-center mb-4">
              {/* Faculty Coordinator */}
              <div className="text-[#600001]">
                <p className="font-bold text-sm md:text-base mb-1">Faculty Coordinator</p>
                <p className="text-xs md:text-sm font-semibold">Dr. Neelam Verma</p>
                <p className="text-xs md:text-sm">Dean | CDOE School of Performing Arts</p>
              </div>
              
              {/* Student Coordinator 1 */}
              <div className="text-[#600001]">
                <p className="font-bold text-sm md:text-base mb-1">Student Coordinator</p>
                <p className="text-xs md:text-sm font-semibold">Mr. Aashrish Arora</p>
                <p className="text-xs md:text-sm">+91 90505 20701</p>
              </div>
              
              {/* Student Coordinator 2 */}
              <div className="text-[#600001]">
                <p className="font-bold text-sm md:text-base mb-1">Student Coordinator</p>
                <p className="text-xs md:text-sm font-semibold">Dr. Sakshum Sahni</p>
                <p className="text-xs md:text-sm">+91 99909 54909</p>
              </div>
            </div>
            
            {/* Email */}
            <div className="text-[#600001] text-center">
              <p className="font-bold text-sm md:text-base mb-1">Email</p>
              <p className="text-xs md:text-sm">rangrezz25@chitkara.edu.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Section with Film Reel and Social Media */}
        <div className="relative w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-8 px-4">
          
          {/* Left: Rangrezz Logo with Camera */}
          <div className="flex items-center gap-4">
            <img
              src="/images/camera.png"
              alt="camera decoration"
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
            />
            <img
              src="/images/rangrezz black.png"
              alt="rangrezz logo"
              className="h-16 md:h-24 w-auto object-contain"
            />
          </div>

          {/* Center: Film Reel */}
          <div className="flex-1 flex justify-center">
            <img
              src="/images/film reel.png"
              alt="film reel"
              className="w-full max-w-2xl h-auto object-contain"
            />
          </div>

          {/* Right: Social Media */}
          <div className="flex items-center">
            <img
              src="/images/social media.png"
              alt="social media"
              className="w-32 md:w-40 h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
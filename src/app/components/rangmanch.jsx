'use client'

import React, { useRef, useEffect, useState } from "react"

export default function Rangmanch() {
  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Calculate when user enters and exits the section
      const sectionStart = sectionTop - windowHeight / 2;
      const sectionEnd = sectionTop + sectionHeight - windowHeight / 2;

      if (scrollY >= sectionStart && scrollY <= sectionEnd) {
        // Calculate progress through the section (0 to 1)
        const progress = (scrollY - sectionStart) / (sectionEnd - sectionStart);
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
      } else if (scrollY < sectionStart) {
        setScrollProgress(0);
      } else {
        setScrollProgress(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate horizontal scroll offset based on scroll progress
  // Total frames: 5, we need to scroll through 3 additional frames
  const maxScroll = 1200; // Adjust this value to control scroll distance
  const horizontalOffset = scrollProgress * maxScroll;

  return (
    <div 
      ref={sectionRef}
      className="relative w-full bg-black overflow-hidden"
      style={{ height: '300vh' }} // Extended height for scroll effect
    >
      {/* Sticky container that holds the content */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* background image */}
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
        <div className="absolute inset-0 flex flex-col items-center justify-start pt-12 z-20">
          {/* Title Section */}
          <div className="relative mb-8">
            <h1 className="font-rye text-6xl md:text-7xl text-[#8B0000] text-center tracking-wider">
              DASTAAN-E-RANGMANCH
            </h1>
            
            {/* Rangrezz logo mask on the right of title */}
            <img
              src="/images/rangrezz logo.png"
              alt="rangrezz logo"
              className="absolute -right-20 top-1/2 transform -translate-y-1/2 w-16 h-16 md:w-20 md:h-20"
            />
          </div>

          {/* Frames Container with horizontal scroll */}
          <div className="relative w-full flex justify-center overflow-hidden">
            <div 
              ref={containerRef}
              className="flex gap-24 transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${horizontalOffset}px)`
              }}
            >
              {/* Frame 1 */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt="frame 1"
                  className="w-[380px] h-[480px] md:w-[320px] md:h-[420px] object-contain"
                />
                {/* You can add content inside frames here */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Frame content goes here */}
                </div>
              </div>

              {/* Frame 2 */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt="frame 2"
                  className="w-[280px] h-[380px] md:w-[320px] md:h-[420px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Frame content goes here */}
                </div>
              </div>

              {/* Frame 3 */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt="frame 3"
                  className="w-[280px] h-[380px] md:w-[320px] md:h-[420px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Frame content goes here */}
                </div>
              </div>

              {/* Frame 4 */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt="frame 4"
                  className="w-[280px] h-[380px] md:w-[320px] md:h-[420px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Frame content goes here */}
                </div>
              </div>

              {/* Frame 5 */}
              <div className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt="frame 5"
                  className="w-[280px] h-[380px] md:w-[320px] md:h-[420px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Frame content goes here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
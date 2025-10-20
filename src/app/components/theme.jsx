'use client'

import React, { useRef, useEffect, useState } from "react"

export default function Theme() {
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
    <div className="relative w-full bg-black overflow-hidden">
      {/* background image */}
      <div className="flex justify-center items-start w-full z-0">
        <img
          ref={imgRef}
          src="/images/aboutusbg.png"
          alt="theme background"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Dark Overlay on Mobile */}
      {isMobile && (
        <div className="absolute inset-0 bg-black opacity-75 z-10"></div>
      )}

      {/* Theme content image with text overlay - LEFT SIDE */}
      <div
        className="absolute left-0 top-1/3 transform translate-y-0 z-20"
        style={{
          width: '870px',
          height: '620px',
        }}
      >
        {/* Content image */}
        <img
          src="/images/about us.png"
          alt="theme content element"
          className="w-full h-full object-contain"
        />

        {/* Overlay text */}
        <div className="absolute top-[15%] w-full flex justify-center z-30">
          <div className="w-[80%] max-w-[700px] text-[#600001]">
            {/* Centered Heading */}
            <h2 className="font-rye text-[69.1px] text-center leading-tight">
              THEME
            </h2>

            {/* Left-Aligned Paragraph */}
            <div className="mt-4 pl-4 pr-2">
              <p className="text-lg leading-relaxed font-sans text-left text-[#600001]">
                Chitkara University takes pride in its rich legacy and vibrant culture, inviting you to dive into the enchanting experience of Rangrezz 2025. As India's largest theatre festival, Rangrezz serves as a platform where memories transform into powerful performances. Here, emotions take center stage, and stories come to life, creating a unique tapestry of expression. Rangrezz 2025 embraces the theme <strong>Dastaan – Journey in Rhythm, Stories in Motion</strong> and encourages participants to remember, reflect, and voice their innermost thoughts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Music notes GIF - RIGHT SIDE (positioned above) */}
      <img
        src="/images/music.gif"
        alt="musical notes"
        className="absolute z-20"
        style={{
          right: '150px',
          top: 'calc(33.333% + 50px)',
          width: '300px',
          height: 'auto',
        }}
      />

      {/* Peacock image - RIGHT SIDE (positioned below) */}
      <img
        src="/images/peacock.png"
        alt="peacock decoration"
        className="absolute z-20"
        style={{
            
          right: '-70px',
        //   left: '120px',
          top: 'calc(33.333% + 100px)',
          width: '700px',
          height: 'auto',
        }}
      />
    </div>
  );
}
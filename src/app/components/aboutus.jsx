'use client';

// export default function Aboutus() {
//     return(
//                <>
//             <div className="min-h-screen bg-black flex flex-col lg:flex-row justify-evenly gap-11 items-center" id="about">
//                 <span className="flex flex-col w-full lg:w-[40%] gap-4 lg:px-0">
//                     <h1 className="heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-serif text-red-600">
//                         About Us
//                     </h1>
//                     <p className="text-white text-justify text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
//                         Lights, Drama, Rangrezz!
//                         When the karvaan of memories unfurls, when every tale waits to be told… it is then you find yourself immersed in the theatre of moments, to celebrate, to remember, and to express.

//                         Welcome to Rangrezz 2024, the stage where voices echo, stories breathe, and memories are woven into acts of art. Join us as we step into Zikr: The Language of Memories, The Stage of Expressions, where every expression, every performance, and every soul finds its voice. Prepare for an experience that celebrates the depth of the theatre, the joy of artistry, and the power of stories told and retold.
//                     </p>
//                 </span>
//                 <div className="w-full lg:w-[40%] h-[80vh] sm:hidden md:block lg:block xl:block rounded-xl">
//                     <img src="/images/logos/mask.png" className="h-[30rem]"/>
//                 </div>
//             </div>
//         </>
//     );
    
// }

import React, { useState, useEffect } from 'react';

function AboutUs() {
  const [handPosition, setHandPosition] = useState(0);
  const [micPosition, setMicPosition] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const threshold = 2 * window.innerHeight;

      // Update rotation and zoom based on scroll position
      if (scrollPosition > threshold) {
        setRotation(scrollPosition * 0.025);
        setZoom(1 + scrollPosition * 0.00015);
      } else {
        setHandPosition(scrollPosition * 0.35);
        setMicPosition(scrollPosition * 0.35);
      }

      // Show content if scroll position exceeds 3 times the threshold
      if (scrollPosition > 3 * threshold) {
        setVisible(true);
      }
    };

    // Add scroll event listener only on larger screens
    const handleResize = () => {
      if (window.innerWidth > 768) {
        window.addEventListener('scroll', handleScroll);
      } else {
        // Reset states when resizing to smaller screens
        setHandPosition(0);
        setMicPosition(0);
        setRotation(0);
        setZoom(1);
        setVisible(false);
      }
    };

    // Initial event listener setup
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (window.innerWidth > 768) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <>
      {/* Display content when visible */}
      {visible && (
        <div className="fixed text-black z-50 flex items-center w-screen h-screen justify-center">
          Content about us :DDDD
        </div>
      )}

      {/* Animation section for larger screens */}
      <div className="hidden lg:block xl:block">
        <div className="aboutus h-[600vh] relative">
          <div className="sticky top-0 bg-black text-white h-screen">
            <div className="flex overflow-hidden items-center justify-center pt-20">
              <img
                src="./images/hand.png"
                alt="Hand Animation"
                style={{
                  transform: `translateX(${handPosition * 0.6}px) translateY(${micPosition * 0.2}px) rotate(${rotation * 0.2 - 10}deg) scale(${zoom - 0.2})`,
                }}
                className="hand z-10 pr-40"
              />
              <img
                src="./images/mic.png"
                alt="Microphone Animation"
                style={{
                  transform: `translateX(${-micPosition * 0.2}px) translateY(${micPosition * 0.2}px)`,
                }}
                className="mic -z-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator for smaller screens */}
      <div className="md:hidden lg:hidden xl:hidden sm:block flex justify-center items-center bg-black py-10 overflow-hidden w-screen">
        <img src="/images/scroll.png" alt="Scroll Indicator" />
      </div>
    </>
  );
}

export default AboutUs;

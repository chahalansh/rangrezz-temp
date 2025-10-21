// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import Timer from './Timer';

// export default function Hero() {
//     const [isMobile, setIsMobile] = useState(false);
//     const [imgHeight, setImgHeight] = useState(null);
//     const imgRef = useRef(null);

//     useEffect(() => {
//         const handleResize = () => {
//             setIsMobile(window.innerWidth <= 640);

//             if (imgRef.current) {
//                 setImgHeight(imgRef.current.clientHeight);
//             }
//         };

//         window.addEventListener('resize', handleResize);
//         handleResize();

//         return () => window.removeEventListener('resize', handleResize);
//     }, []);

//     return (
//         <div className="relative w-full bg-black overflow-hidden">
//             {/* Background Image */}
//             <div className="flex justify-center items-start w-full z-0">
//                 <img
//                     ref={imgRef}
//                     src="/images/stage_bg.png"
//                     alt="Stage Background"
//                     className="w-full h-auto object-contain"
//                 />
//             </div>

//             {/* Dark Overlay on Mobile */}
//             {isMobile && (
//                 <div className="absolute inset-0 bg-black opacity-75 z-10"></div>
//             )}

//             {/* Content aligned over the image height */}
//             <div
//                 className="absolute top-0 left-0 w-full z-20 flex flex-col justify-center items-center px-4 gap-6 text-center"
//                 style={{ height: imgHeight || '100vh' }}
//             >
//             <h1 className="title relative text-4xl sm:text-5xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-42 md:mt-40 lg:mt-48">
//             Rangrezz 25
//             <span
//                 aria-hidden="true"
//                 className="absolute top-0 left-1/2 -translate-x-1/2 w-[180%] h-[120%] pointer-events-none"
//                 style={{
//                 background:
//                     'radial-gradient(ellipse 100% 150% at 50% 0%, rgba(255, 235, 194, 0.7) 0%, transparent 80%)',
//                 filter: 'blur(80px)',
//                 zIndex: 1,
//                 }}
//             ></span>
//             </h1>


//                 <p className="mt-26 sm:text-[80px] w-[80%] md:w-[90%] lg:w-[90%] text-[#ffebc2] font-rye leading-relaxed">
//                     Dastaan: Journey in Rhythm, Stories in Motion
//                 </p>

//                 <div className="mt-2">
//                     <Timer />
//                 </div>

//                 <a
//                     href="https://paym.chitkara.edu.in/rangrezz-2025"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-1"
//                 >
//                     <img
//                         src="/images/register2.PNG"
//                         className="w-[9rem] sm:w-[11rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem] transition duration-300 hover:cursor-pointer hover:scale-110"
//                         alt="register"
//                     />
//                 </a>
//             </div>
//         </div>
//     );
// }


'use client';

import React, { useState, useEffect, useRef } from 'react';
import Timer from './Timer';

export default function Hero() {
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
      {/* Background Image */}
      <div className="flex justify-center items-start w-full z-0">
        <img
          ref={imgRef}
          src="/images/stage_bg.png"
          alt="Stage Background"
          className="w-full h-auto object-contain"
        />
      </div>


      {/* Content over the image */}
      <div
        className="absolute top-0 left-0 w-full z-20 flex flex-col justify-center items-center px-4 gap-4 text-center"
        style={{ height: imgHeight || '100vh' }}
      >
        {/* Title */}
        {/* title relative text-4xl sm:text-5xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-42 md:mt-40 lg:mt-48 */}
        <h1 className="title relative font-rye text-[2rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-32 sm:mt-36 md:mt-40 lg:mt-48">
          Rangrezz 25
          <span
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[180%] h-[120%] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 100% 150% at 50% 0%, rgba(255, 235, 194, 0.7) 0%, transparent 80%)',
              filter: 'blur(80px)',
              zIndex: 1,
            }}
          ></span>
        </h1>

        {/* Subtitle */}
        <p className="text-[0.8rem] sm:text-[1.2rem] md:text-[1.5rem] lg:text-[80px] font-rye leading-tight sm:leading-relaxed text-[#ffebc2] px-2 sm:px-6 md:px-8 max-w-[90%]">
          Dastaan: Journey in Rhythm, Stories in Motion
        </p>

        {/* Timer */}
        <div className="mt-0">
          <Timer />
        </div>

        {/* Register Button */}
        <a
          href="https://paym.chitkara.edu.in/rangrezz-2025"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[-22px]"
        >
          <img
            src="/images/register2.PNG"
            className="w-[9rem] sm:w-[11rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem] transition duration-300 hover:cursor-pointer hover:scale-110"
            alt="register"
          />
        </a>
      </div>
    </div>
  );
}

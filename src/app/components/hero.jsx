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
          src="/images/Rangrezz.png"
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
        <h1 className="title relative font-rye text-[2rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-28 sm:mt-28 md:mt-40 lg:mt-40">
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
      <div className="hidden lg:flex absolute top-3 right-2 sm:right-10 z-30 flex flex-col items-center">
  <div className="relative w-52 h-58 sm:w-44 sm:h-36 md:w-[540px] md:h-[540px]">
    <img
      src="/images/wooden planks.png"
      alt="wooden sign"
      className="w-full h-full object-contain"
    />

    {/* Texts over wooden plank */}
    <div className="absolute top-[25%] w-full flex flex-col items-center justify-center gap-8 text-center">
      <a
        href="/files/brochure.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
      >
        Brochure
      </a>
      <a
        href="/files/rules.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
      >
        Rules
      </a>
    </div>
  </div>
</div>
</div>
  );
}


// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import Timer from './Timer';

// export default function Hero() {
//   const [isMobile, setIsMobile] = useState(false);
//   const [imgHeight, setImgHeight] = useState(null);
//   const imgRef = useRef(null);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//       if (imgRef.current) {
//         setImgHeight(imgRef.current.clientHeight);
//       }
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-hidden">
//       {/* Background Image */}
//       <div className="flex justify-center items-start w-full z-0">
//         <img
//           ref={imgRef}
//           src="/images/Rangrezz.png"
//           alt="Stage Background"
//           className="w-full h-auto object-contain"
//         />
//       </div>

//       {/* Content over the image */}
//       <div
//         className="absolute top-0 left-0 w-full z-20 flex flex-col justify-center items-center px-4 gap-4 text-center"
//         style={{ height: imgHeight || '100vh' }}
//       >
//         {/* Title */}
//         <h1 className="title relative font-rye text-[2rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-32 sm:mt-30 md:mt-34 lg:mt-38">
//           Rangrezz 25
//           <span
//             aria-hidden="true"
//             className="absolute top-0 left-1/2 -translate-x-1/2 w-[180%] h-[120%] pointer-events-none"
//             style={{
//               background:
//                 'radial-gradient(ellipse 100% 150% at 50% 0%, rgba(255, 235, 194, 0.7) 0%, transparent 80%)',
//               filter: 'blur(80px)',
//               zIndex: 1,
//             }}
//           ></span>
//         </h1>

//         {/* Subtitle */}
//         <p className="text-[0.8rem] sm:text-[1.2rem] md:text-[1.5rem] lg:text-[80px] font-rye leading-tight sm:leading-relaxed text-[#ffebc2] px-2 sm:px-6 md:px-8 max-w-[90%]">
//           Dastaan: Journey in Rhythm, Stories in Motion
//         </p>

//         {/* Timer */}
//         <div className="mt-0">
//           <Timer />
//         </div>

//         {/* Register Button */}
//         <a
//           href="https://paym.chitkara.edu.in/rangrezz-2025"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="mt-[-22px]"
//         >
//           <img
//             src="/images/register2.PNG"
//             className="w-[9rem] sm:w-[11rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem] transition duration-300 hover:cursor-pointer hover:scale-110"
//             alt="register"
//           />
//         </a>
//       </div>

// {/* Wooden Plank with Links */}
// <div className="hidden lg:flex absolute top-3 right-2 sm:right-10 z-30 flex flex-col items-center">
//   <div className="relative w-52 h-58 sm:w-44 sm:h-36 md:w-[540px] md:h-[540px]">
//     <img
//       src="/images/wooden planks.png"
//       alt="wooden sign"
//       className="w-full h-full object-contain"
//     />

//     {/* Texts over wooden plank */}
//     <div className="absolute top-[25%] w-full flex flex-col items-center justify-center gap-8 text-center">
//       <a
//         href="/files/brochure.pdf"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
//       >
//         Brochure
//       </a>
//       <a
//         href="/files/rules.pdf"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
//       >
//         Rules
//       </a>
//     </div>
//   </div>
// </div>
// </div>
//   );
// }

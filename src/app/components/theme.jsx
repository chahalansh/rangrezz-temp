// 'use client'

// import React, { useRef, useEffect, useState } from "react"

// export default function Theme() {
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
//     <div
//       className={`relative w-full bg-black overflow-hidden ${
//         isMobile ? "mb-[-17px]" : ""
//       }`} // removes black gap before Rangmanch
//     >
//       {/* Background image */}
//       <div className="flex justify-center items-start w-full z-0">
//         <img
//           ref={imgRef}
//           src="/images/aboutusbg.png"
//           alt="theme background"
//           className="w-full h-auto object-contain"
//         />
//       </div>

//       {/* Content wrapper: responsive positioning */}
//       <div
//         className={`${
//           isMobile
//             ? "relative mt-[-260px]"
//             : "absolute top-1/3 left-0 transform translate-y-0"
//         } z-20 w-full flex justify-center sm:justify-start`}
//       >
//         <div className="relative w-[95vw] sm:w-[80vw] max-w-[870px]">
//           {/* Theme content image */}
//           <img
//             src="/images/about us.png"
//             alt="theme content element"
//             className="w-full h-auto object-contain"
//           />

//           {/* Overlay text */}
//           <div
//             className={`absolute top-[20%] w-full flex justify-center px-4 sm:px-6 md:px-8 z-30 ${
//               isMobile ? "translate-x-[4px]" : ""
//             }`} // slightly less right shift (more centered)
//           >
//             <div className="w-full max-w-[90%] sm:max-w-[700px] text-[#600001] text-center">
//               <h2 className="font-rye leading-tight text-[32px] sm:text-[48px] md:text-[60px] lg:text-[69.1px]">
//                 THEME
//               </h2>

//               <div
//                 className={`mt-3 sm:mt-4 px-2 sm:px-4 ${
//                   isMobile ? "mt-1" : ""
//                 }`} // reduced vertical gap on mobile
//               >
//                 <p className="font-rye text-[0.53rem] sm:text-[14px] md:text-lg leading-relaxed text-[#600001] font-extrabold">
//                   <b>
//                     Chitkara University takes pride in its rich legacy and
//                     vibrant culture, inviting you to dive into the enchanting
//                     experience of Rangrezz 2025. As India&apos;s largest theatre
//                     festival, Rangrezz serves as a platform where memories
//                     transform into powerful performances. Here, emotions take
//                     center stage, and stories come to life, creating a unique
//                     tapestry of expression. Rangrezz 2025 embraces the theme{" "}
//                     <strong>
//                       Dastaan - Journey in Rhythm, Stories in Motion
//                     </strong>{" "}
//                     and encourages participants to remember, reflect, and voice
//                     their innermost thoughts.
//                   </b>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Peacock image - hidden on mobile */}
//       {!isMobile && (
//         <img
//           src="/images/peacock.png"
//           alt="peacock decoration"
//           className="absolute z-20 hidden sm:block"
//           style={{
//             right: "calc(-20vw + 30px)",
//             top: "calc(20% + 5px)",
//             width: "1150px",
//             height: "auto",
//           }}
//         />
//       )}

//       {/* Music notes GIF - above peacock */}
//       {!isMobile && (
//         <img
//           src="/images/music.gif"
//           alt="musical notes"
//           className="absolute z-30 hidden sm:block"
//           style={{
//             right: "calc(-5vw + 270px)",
//             top: "calc(25% + 40px)",
//             width: "350px",
//             height: "auto",
//             pointerEvents: "none",
//           }}
//         />
//       )}
//     </div>
//   );
// }



'use client'

import React, { useRef, useEffect, useState } from "react"

export default function Theme() {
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
      className={`relative w-full bg-black overflow-hidden ${
        isMobile ? "mb-[-17px]" : ""
      }`}
    >
      {/* Background container */}
      <div className="flex justify-center items-start w-full relative z-0">
        {/* Base background image (always visible) */}
        <img
          ref={imgRef}
          src="/images/aboutusbg.png"
          alt="theme background base"
          className={`w-full object-cover ${
            isMobile ? "min-h-[100vh]" : "min-h-[120vh]"
          }`}
        />

        {/* Mobile overlay image */}
        {isMobile && (
          <img
            src="/images/about_us_mobile.png"
            alt="theme mobile overlay"
            className="absolute top-30 mt-20 bottom-20 left-0 w-full min-h-[40vh] object-cover z-10"
          />
        )}
      </div>

      {/* Content (visible on both desktop and mobile, with differences) */}
      <div
        className={`absolute z-20 w-full flex justify-center ${
          isMobile
            ? "top-[34%] transform -translate-y-[20%] px-4"
            : "top-1/3 left-0 transform translate-y-0 sm:justify-start"
        }`}
      >
        <div
          className={`relative w-[95vw] sm:w-[80vw] max-w-[870px] ${
            isMobile ? "" : ""
          }`}
        >
          {/* Desktop-only content image */}
          {!isMobile && (
            <img
              src="/images/about us.png"
              alt="theme content element"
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
                THEME
              </h2>

              <div
                className={`mt-3 sm:mt-4 px-2 sm:px-4 ${
                  isMobile ? "mt-1" : ""
                }`}
              >
                <p
                  className={`font-rye ${
                    isMobile
                      ? "text-[0.9rem]" // bigger font for mobile
                      : "text-[0.53rem] sm:text-[14px] md:text-lg"
                  } leading-relaxed text-[#600001] font-extrabold`}
                >
                  <b>
                    Chitkara University takes pride in its rich legacy and
                    vibrant culture, inviting you to dive into the enchanting
                    experience of Rangrezz 2025. As India&apos;s largest theatre
                    festival, Rangrezz serves as a platform where memories
                    transform into powerful performances. Here, emotions take
                    center stage, and stories come to life, creating a unique
                    tapestry of expression. Rangrezz 2025 embraces the theme{" "}
                    <strong>
                      Dastaan — Journey in Rhythm, Stories in Motion
                    </strong>{" "}
                    and encourages participants to remember, reflect, and voice
                    their innermost thoughts.
                  </b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop-only elements (untouched) */}
      {!isMobile && (
        <>
          <img
            src="/images/peacock.png"
            alt="peacock decoration"
            className="absolute z-20 hidden sm:block"
            style={{
              right: "calc(-20vw + 30px)",
              top: "calc(20% + 5px)",
              width: "1150px",
              height: "auto",
            }}
          />

          <img
            src="/images/music.gif"
            alt="musical notes"
            className="absolute z-30 hidden sm:block"
            style={{
              right: "calc(-5vw + 270px)",
              top: "calc(25% + 40px)",
              width: "350px",
              height: "auto",
              pointerEvents: "none",
            }}
          />
        </>
      )}
    </div>
  );
}


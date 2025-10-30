// 'use client'

// import React, { useEffect, useState } from "react"

// export default function Rangmanch() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-visible">
//       {/* Background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div
//         className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
//           isMobile ? "pt-24" : ""
//         } h-auto min-h-screen`}  
//       >
//         {/* Title */}
//         <div
//           className={`relative mb-0 mt-15 md:mt-28 ${
//             isMobile ? "mt-60" : ""
//           }`}
//         >
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider md:mt-28 ${
//               isMobile ? "text-5xl" : "text-4xl md:text-[87px]"
//             }`}
//           >
//             DASTAAN-E-HUNAR
//           </h1>

//           {/* Logo */}
//           {/* <img
//             src="/images/rangrezz logo.png"
//             alt="rangrezz logo"
//             className={`absolute right-[-180px] top-1/3 transform -translate-y-1/2 ${
//               isMobile ? "w-24 h-24" : "w-16 h-16 md:w-60 md:h-60"
//             }`}
//           /> */}
//         </div>

//         {/* Animated frames container */}
//         <div
//           className={`w-full pb-16 mt-8 ${  /* changed margin-top so it doesn’t push too high */
//             isMobile ? "mt‑8 pb‑[900px]" : ""
//           }`}
//         >
//           <div className="animate-marquee flex gap-0 w-max">
//             {[1,2,3,4,5].map((i) => (
//               <div key={i} className="flex-shrink-0 relative">
//                 <img
//                   src="/images/framefinal.png"
//                   alt={`frame ${i}`}
//                   className={`object-contain ${
//                     isMobile
//                       ? "w-[460px] h-[640px]"
//                       : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
//                   }`}
//                 />
//                 <div className="absolute inset-0 flex items-center justify-center p-8">
//                   {/* Optional frame content */}
//                 </div>
//               </div>
//             ))}
//             {[1,2,3,4,5].map((i) => (
//               <div key={`dup-${i}`} className="flex-shrink-0 relative">
//                 <img
//                   src="/images/frame.png"
//                   alt={`frame duplicate ${i}`}
//                   className={`object-contain ${
//                     isMobile
//                       ? "w-[460px] h-[640px]"
//                       : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
//                   }`}
//                 />
//                 <div className="absolute inset-0 flex items-center justify-center p-8">
//                   {/* Optional frame content */}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// 'use client'

// import React, { useEffect, useState } from "react"

// export default function Rangmanch() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-visible">
//       {/* Background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div
//         className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
//           isMobile ? "pt-24" : ""
//         } h-auto min-h-screen`}  
//       >
//         {/* Title */}
//         <div
//           className={`relative mb-0 mt-15 md:mt-28 ${
//             isMobile ? "mt-60" : ""
//           }`}
//         >
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider md:mt-28 ${
//               isMobile ? "text-5xl" : "text-4xl md:text-[87px]"
//             }`}
//           >
//             DASTAAN-E-HUNAR
//           </h1>

//           {/* Logo */}
//           {/* <img
//             src="/images/rangrezz logo.png"
//             alt="rangrezz logo"
//             className={`absolute right-[-180px] top-1/3 transform -translate-y-1/2 ${
//               isMobile ? "w-24 h-24" : "w-16 h-16 md:w-60 md:h-60"
//             }`}
//           /> */}
//         </div>

//         {/* Animated frames container */}
// {/* Animated frames container */}
// <div
//   className={`w-full pb-16 mt-8 ${
//     isMobile ? "mt-8 pb-[900px]" : ""
//   }`}
// >
//   <div className="animate-marquee flex gap-0 w-max">
//     {/* First set of framed posters */}
//     {[
//       "/images/MajorEvents/fringe.png",
//       "/images/MajorEvents/improv.png",
//       "/images/MajorEvents/Musical.png",
//       "/images/MajorEvents/openmike.png",
//       "/images/MajorEvents/standup.png",
//     ].map((poster, i) => (
//       <div key={i} className="flex-shrink-0 relative">
//         {/* Frame with poster inside */}
//         <div className="relative">
//           <img
//             src="/images/framefinal.png"
//             alt={`frame ${i + 1}`}
//             className={`object-contain ${
//               isMobile
//                 ? "w-[460px] h-[640px]"
//                 : "w-[400px] h-[550px] md:w-[960px] md:h-[580px]"
//             }`}
//           />
//           <div className="absolute inset-0 flex items-center justify-center">
//             <img
//               src={poster}
//               alt={`poster ${i + 1}`}
//               className={`object-contain rounded-md ${
//                 isMobile
//                   ? "w-[360px] h-[480px]"
//                   : "w-[300px] h-[430px] md:w-[400px] md:h-[440px]"
//               }`}
//             />
//           </div>
//         </div>
//       </div>
//     ))}

//     {/* Duplicate set for infinite scroll */}
//     {[
//       "/images/MajorEvents/fringe.png",
//       "/images/MajorEvents/improv.png",
//       "/images/MajorEvents/Musical.png",
//       "/images/MajorEvents/openmike.png",
//       "/images/MajorEvents/standup.png",
//     ].map((poster, i) => (
//       <div key={`dup-${i}`} className="flex-shrink-0 relative">
//         <div className="relative">
//           <img
//             src="/images/frame.png"
//             alt={`frame duplicate ${i + 1}`}
//             className={`object-contain ${
//               isMobile
//                 ? "w-[460px] h-[640px]"
//                 : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
//             }`}
//           />
//           <div className="absolute inset-0 flex items-center justify-center">
//             <img
//               src={poster}
//               alt={`poster duplicate ${i + 1}`}
//               className={`object-contain rounded-md ${
//                 isMobile
//                   ? "w-[360px] h-[480px]"
//                   : "w-[320px] h-[430px] md:w-[680px] md:h-[460px]"
//               }`}
//             />
//           </div>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>
//       </div>
//     </div>
//   );
// }


'use client'

import React, { useEffect, useState } from "react"

export default function Raunak() {
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full bg-black overflow-visible">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg - Copy.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content */}
      <div
        className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
          isMobile ? "pt-24" : ""
        } h-auto min-h-screen`}  
      >
        {/* Title */}
        <div
          className={`relative mb-0 mt-15 md:mt-28 ${
            isMobile ? "mt-60" : ""
          }`}
        >
          <div className="flex items-center justify-center gap-4">
            <h1
              className={`font-rye text-[#8B0000] text-center tracking-wider md:mt-28 ${
                isMobile ? "text-5xl" : "text-4xl md:text-[87px]"
              }`}
            >
              DASTAAN-E-TAMASHA
            </h1>
          </div>
        </div>

        {/* Animated frames */}
        <div
          className={`w-full pb-16 mt-8 ${
            isMobile ? "mt-8 pb-[900px]" : ""
          }`}
        >
          <div
            className={`flex gap-0 w-max animate-marquee ${
              isPaused ? "paused" : ""
            }`}
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {/* Frame Image */}
                <img
                  src="/images/framefinal.png"
                  alt={`frame ${i + 1}`}
                  className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />

                {/* Hover Overlay + Button */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700"
                  >
                    Register Now
                  </a>
                </div>
              </div>
            ))}

            {[...Array(5)].map((_, i) => (
              <div
                key={`dup-${i}`}
                className="flex-shrink-0 relative group cursor-pointer"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <img
                  src="/images/frame.png"
                  alt={`frame duplicate ${i + 1}`}
                  className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                    isMobile
                      ? "w-[460px] h-[640px]"
                      : "w-[400px] h-[550px] md:w-[860px] md:h-[580px]"
                  }`}
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700"
                  >
                    Register Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 'use client'

// import React, { useEffect, useState } from "react"
// import Navbar from "../components/navbar" 

// export default function DastaanKhel() {
//   const [isMobile, setIsMobile] = useState(false);
//   const [fadeIn, setFadeIn] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     // Trigger fade-in animation after short delay
//     const timer = setTimeout(() => setFadeIn(true), 200);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-hidden">
      
//       {/* ✅ Navbar */}
//       <Navbar />

//       {/* Background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-48" : "pt-12 pb-32"}`}>
//         {/* Title */}
//         <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
//             style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
//           >
//             DASTAAN-E-KHEL
//           </h1>
//         </div>

//         {/* ✅ Three Static Frames in One Row with Fade-In Animation */}
//           <div
//             className={`w-full flex justify-center items-center gap-8 mt-20 ${
//               isMobile ? "flex-col gap-8" : "flex-row"
//             }`}
//           >
//             {[1, 2, 3].map((i) => (
//               <div
//                 key={i}
//                 className={`relative transition-opacity duration-1000 ease-out ${
//                   fadeIn ? "opacity-100" : "opacity-0"
//                 }`}
//                 style={{ transitionDelay: `${i * 200}ms` }} // ✅ slight stagger for elegance
//               >
//                 <img
//                   src="/images/khel_frame.png"
//                   alt={`frame ${i}`}
//                   className={`object-contain rounded-2xl shadow-2xl ${
//                     isMobile
//                       ? "w-[280px] h-[380px]"
//                       : "w-[400px] h-[520px] md:w-[460px] md:h-[560px]"
//                   }`}
//                 />
//               </div>
//             ))}
//           </div>

//       </div>
//     </div>
//   );
// }

// 'use client'

// import React, { useEffect, useState } from "react"
// import Navbar from "../components/navbar" 

// export default function DastaanKhel() {
//   const [isMobile, setIsMobile] = useState(false);
//   const [fadeIn, setFadeIn] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     // Trigger fade-in animation after short delay
//     const timer = setTimeout(() => setFadeIn(true), 200);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-hidden">
      
//       {/* ✅ Navbar */}
//       <Navbar />

//       {/* Background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-48" : "pt-12 pb-32"}`}>
//         {/* Title */}
//         <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
//             style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
//           >
//             DASTAAN-E-KHEL
//           </h1>
//         </div>

//         {/* ✅ Three Static Frames in One Row with Fade-In Animation */}
//         <div
//   className={`w-full flex justify-center items-center gap-8 mt-20 ${
//     isMobile ? "flex-col gap-8" : "flex-row"
//   }`}
// >
//   {[1, 2, 3].map((i) => (
//     <div
//       key={i}
//       className={`relative group flex flex-col items-center transition-opacity duration-1000 ease-out ${
//         fadeIn ? "opacity-100" : "opacity-0"
//       }`}
//       style={{ transitionDelay: `${i * 200}ms` }}
//     >
//       <img
//         src="/images/khel_frame.png"
//         alt={`frame ${i}`}
//         className={`object-contain rounded-2xl shadow-2xl ${
//           isMobile
//             ? "w-[280px] h-[380px]"
//             : "w-[400px] h-[520px] md:w-[460px] md:h-[560px]"
//         }`}
//       />
//       {/* Hover Button */}
//       <a
//         href="https://paym.chitkara.edu.in/rangrezz-2025"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
//       >
//         Register Now
//       </a>
//     </div>
//   ))}
// </div>


//       </div>
//     </div>
//   );
// }

'use client'

import React, { useEffect, useState } from "react"
import DastaanEKhel from "../components/dastaan-e-khel"
import NamasteAnimation from "../components/NamasteAnimation"
import ComingSoon from "../components/comingsoon"
import Navbar from "../components/navbar"

export default function RaunakPage() {
  const [showAnimation, setShowAnimation] = useState(true)
  const [fadeInNext, setFadeInNext] = useState(false)
  useEffect(() => {
    // Start fading out Namaste and fading in new content smoothly
    const fadeStart = setTimeout(() => {
      setFadeInNext(true) // start fading in next section before removing animation
    }, 3000) // start fading in ~1s before Namaste fully disappears

    const hideAnimation = setTimeout(() => {
      setShowAnimation(false)
    }, 4000) // remove Namaste after fade-out

    return () => {
      clearTimeout(fadeStart)
      clearTimeout(hideAnimation)
    }
  }, [])

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      
      {/* Step 1: Show Namaste first */}
      {showAnimation && <NamasteAnimation />}

      {/* Step 2: Fade in next section */}
      <div
        className={`absolute overflow-y-auto inset-0 transition-opacity duration-[1500ms] ease-in-out ${
          fadeInNext ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navbar />
        <ComingSoon />
        {/* <DastaanEKhel /> */}
      </div>
    </main>
  )
}

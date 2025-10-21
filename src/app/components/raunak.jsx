// 'use client'

// import React, { useRef, useEffect, useState } from "react"

// export default function Raunak() {
//   const [isMobile, setIsMobile] = useState(false);
//   const imgRef = useRef(null);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };
    
//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-hidden min-h-screen">
//       {/* background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           ref={imgRef}
//           src="/images/aboutusbg.png"
//           alt="raunak background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Dark Overlay on Mobile */}
//       {isMobile && (
//         <div className="absolute inset-0 bg-black opacity-75 z-10"></div>
//       )}

//       {/* Main content container */}
//       <div className="relative z-20 flex flex-col items-center justify-start pt-12 pb-16">
//         {/* Title Section */}
//         <div className="relative mb-12">
//           <h1 className="font-rye text-7xl md:text-8xl text-[#8B0000] text-center tracking-wider">
//             DASTAAN-E-RAUNAK
//           </h1>
          
//           {/* Puppets image on the right of title */}
//           <img
//             src="/images/puppets.png"
//             alt="puppets decoration"
//             className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 object-contain"
//           />
//         </div>

//         {/* 4 Static Frames Container */}
//         <div className="relative w-full flex justify-center items-center px-8">
//           <div className="flex gap-12 items-center justify-center flex-wrap lg:flex-nowrap">
//             {/* Frame 1 */}
//             <div className="flex-shrink-0 relative">
//               <img
//                 src="/images/frame.png"
//                 alt="frame 1"
//                 className="w-[280px] h-[350px] md:w-[320px] md:h-[400px] lg:w-[350px] lg:h-[450px] object-contain"
//               />
//               {/* You can add content inside frames here */}
//               <div className="absolute inset-0 flex items-center justify-center p-12">
//                 {/* Frame content goes here */}
//               </div>
//             </div>

//             {/* Frame 2 */}
//             <div className="flex-shrink-0 relative">
//               <img
//                 src="/images/frame.png"
//                 alt="frame 2"
//                 className="w-[280px] h-[350px] md:w-[320px] md:h-[400px] lg:w-[350px] lg:h-[450px] object-contain"
//               />
//               <div className="absolute inset-0 flex items-center justify-center p-12">
//                 {/* Frame content goes here */}
//               </div>
//             </div>

//             {/* Frame 3 */}
//             <div className="flex-shrink-0 relative">
//               <img
//                 src="/images/frame.png"
//                 alt="frame 3"
//                 className="w-[280px] h-[350px] md:w-[320px] md:h-[400px] lg:w-[350px] lg:h-[450px] object-contain"
//               />
//               <div className="absolute inset-0 flex items-center justify-center p-12">
//                 {/* Frame content goes here */}
//               </div>
//             </div>

//             {/* Frame 4 */}
//             <div className="flex-shrink-0 relative">
//               <img
//                 src="/images/frame.png"
//                 alt="frame 4"
//                 className="w-[280px] h-[350px] md:w-[320px] md:h-[400px] lg:w-[350px] lg:h-[450px] object-contain"
//               />
//               <div className="absolute inset-0 flex items-center justify-center p-12">
//                 {/* Frame content goes here */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client'

import React, { useEffect, useState } from "react"

export default function Raunak() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>


      {/* Main content */}
      <div className="relative z-20 w-full h-screen flex flex-col items-center justify-start pt-12">
        {/* Title */}
        <div className="relative mb-8">
          <h1 className="font-rye text-4xl md:text-[87px] text-[#8B0000] text-center tracking-wider mt-16">
            DASTAAN-E-RAUNAK
          </h1>

          {/* Rangrezz logo */}
          <img
            src="/images/puppets.png"
            alt="rangrezz logo"
            className="absolute right-[-250px] top-1/2 transform -translate-y-1/2 w-16 h-16 md:w-60 md:h-60"
          />
        </div>

        {/* Animated frames container */}
        <div className="w-full overflow-hidden">
          <div className="animate-marquee flex gap-12 w-max">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame ${i}`}
                  className="w-[240px] h-[340px] md:w-[520px] md:h-[620px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional frame content */}
                </div>
              </div>
            ))}

            {/* Duplicate for seamless loop */}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={`duplicate-${i}`} className="flex-shrink-0 relative">
                <img
                  src="/images/frame.png"
                  alt={`frame duplicate ${i}`}
                  className="w-[240px] h-[340px] md:w-[520px] md:h-[620px] object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Optional content */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

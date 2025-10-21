// 'use client'

// import React, { useRef, useEffect, useState } from "react"

// export default function ContactUs() {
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
//     <div className="relative w-full bg-black overflow-hidden">
//       {/* Background image remains full height */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>


//       {/* Main content container */}
//       <div className="relative z-20 flex flex-col items-center justify-center px-8 h-screen pt-16">
        
//         {/* Scroll with Contact Info - shifted upward */}
//         <div className="relative w-full max-w-4xl mb-4 mt-24 md:mt-48">
//           {/* Scroll background */}
//           <img
//             src="/images/scroll.png"
//             alt="scroll background"
//             className="w-full h-auto object-contain"
//           />
          
//           {/* Contact Info Overlay */}
//           <div className="absolute inset-0 flex flex-col items-center justify-center px-6 md:px-20 py-8 md:py-12">
//             {/* Title */}
//             <h1 className="font-rye text-4xl md:text-[87px] text-[#8B0000] text-center tracking-wider mt-16">
//               CONTACT US
//             </h1>
            
//             {/* University Address */}
//             <p className="text-sm md:text-lg text-[#8B0000] text-center mt-4 tracking-wider font-bold">
//               Chitkara University, Rajpura, 140401, Patiala Punjab, India
//             </p>
            
//             {/* Contact Details Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-3xl text-center mb-2">
//               {/* Faculty Coordinator */}
//               <div className="text-[#8B0000]">
//                 <p className="font-bold text-base md:text-lg mt-12">Faculty Coordinator</p>
//                 <p className="text-sm md:text-base font-semibold">Dr. Neelam Verma</p>
//                 <p className="text-sm md:text-base">Dean | Offlice Of Student Affairs</p>
//               </div>
              
//               {/* Student Coordinator 1 */}
//               <div className="text-[#600001]">
//                 <p className="font-bold text-base md:text-lg mb-1">Student Coordinator</p>
//                 <p className="text-sm md:text-base font-semibold">Mr. Aashrish Arora</p>
//                 <p className="text-sm md:text-base">+91 90505 20701</p>
//               </div>
              
//               {/* Student Coordinator 2 */}
//               <div className="text-[#600001]">
//                 <p className="font-bold text-base md:text-lg mb-1">Student Coordinator</p>
//                 <p className="text-sm md:text-base font-semibold">Dr. Sakshum Sahni</p>
//                 <p className="text-sm md:text-base">+91 99909 54909</p>
//               </div>
//             </div>

//             {/* Email - remains inside scroll */}
//             <div className="text-[#600001] text-center mt-3 md:mt-5">
//               <p className="font-bold text-base md:text-lg mb-1">Email</p>
//               <p className="text-sm md:text-base">rangrezz25@chitkara.edu.in</p>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Section - positioned higher over background */}
//         <div className="relative w-full flex flex-col md:flex-row items-center justify-between gap-2 md:gap-2 mt-0 md:mt-0 px-2">
          
//           {/* Left: Camera and Rangrezz Logo */}
//           <div className="flex items-center gap-3 md:gap-0">
//             <img
//               src="/images/camera.png"
//               alt="camera decoration"
//               className="w-56 h-56 md:w-72 md:h-72 object-contain"
//             />
//             <img
//               src="/images/rangrezz black.png"
//               alt="rangrezz logo"
//               className="h-72 md:h-96 w-auto object-contain"
//             />
//           </div>

//           {/* Center: Film Reel */}
//           <div className="flex items-center flex-1 justify-center">
//             <img
//               src="/images/film reel.png"
//               alt="film reel"
//               className="w-full max-w-sm md:w-84 h-auto object-contain"
//             />
//           </div>

//           {/* Right: Social Media */}
//           <div className="flex items-center">
//             <img
//               src="/images/social media.png"
//               alt="social media"
//               className="w-48 md:w-64 h-auto object-contain"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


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
    <div className="relative w-full bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content container */}
      <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-8 min-h-screen">
        
        {/* Scroll with Contact Info */}
        <div className="relative w-full h-full mb-4 mt-20 sm:mt-24 md:mt-48">
          <img
            src="/images/scrollfinal.png"
            alt="scroll background"
            className="w-full h-full object-contain"
          />
          
          {/* Contact Info Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 md:px-20 py-6 sm:py-8 md:py-12">
            <h1 className="font-rye text-2xl sm:text-4xl md:text-[87px] text-[#8B0000] text-center mb-4 sm:mb-6 md:mt-[-160px]">
              CONTACT US
            </h1>
            
            <p className="text-xs sm:text-sm md:text-lg text-[#8B0000] text-center mb-3 sm:mb-40 font-semibold">
              Chitkara University, Rajpura, 140401, Patiala Punjab, India
            </p>
            
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 sm:gap-2 md:gap-8 w-[90%] text-center mb-2">
              <div className="text-[#600001]">
                <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Faculty Coordinator</p>
                <p className="text-xs sm:text-sm md:text-base font-semibold">Dr. Neelam Verma</p>
                <p className="text-xs sm:text-sm md:text-base">Dean | Office Of Student Affairs</p>
              </div>
              
              <div className="text-[#600001]">
                <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Student Coordinator</p>
                <p className="text-xs sm:text-sm md:text-base font-semibold">Mr. Aashrish Arora</p>
                <p className="text-xs sm:text-sm md:text-base">+91 90505 20701</p>
              </div>
              
              <div className="text-[#600001]">
                <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Student Coordinator</p>
                <p className="text-xs sm:text-sm md:text-base font-semibold">Dr. Sakshum Sahni</p>
                <p className="text-xs sm:text-sm md:text-base">+91 99909 54909</p>
              </div>
            </div>

            <div className="text-[#600001] text-center mt-3 sm:mt-4 md:mt-5">
              <p className="font-bold text-sm sm:text-base md:text-lg mb-1">Email</p>
              <p className="text-xs sm:text-sm md:text-base break-words">rangrezz25@chitkara.edu.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative w-full flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-2 mt-[10px] md:mt-0">
          
          {/* Left Logos */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-0">
            <img
              src="/images/camera.png"
              alt="camera decoration"
              className="w-32 h-32 sm:w-44 sm:h-44 md:w-72 md:h-72 object-contain"
            />
            <img
              src="/images/rangrezz black.png"
              alt="rangrezz logo"
              className="h-40 sm:h-56 md:h-96 w-auto object-contain"
            />
          </div>

          {/* Film Reel Center */}
          <div className="flex items-center flex-1 justify-center mt-4 md:mt-0">
            <img
              src="/images/film reel.png"
              alt="film reel"
              className="w-100 sm:w-100 md:w-100 h-auto object-contain"
            />
          </div>

          {/* Right Social Media
          <div className="flex items-center mt-4 md:mt-0">
            <img
              src="/images/social media.png"
              alt="social media"
              className="w-40 sm:w-52 md:w-64 h-auto object-contain"
            />
          </div> */}
        </div>
      </div>
    </div>
  );
}

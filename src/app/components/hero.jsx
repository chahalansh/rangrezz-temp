// // 'use client';

// // import React from 'react';
// // import Timer from './Timer';

// // export default function Hero() {
// //   return (
// //     <div className="relative w-full h-screen bg-black overflow-hidden">
// //       {/* Background Image */}
// //       <div className="flex justify-center items-start w-full h-full z-0">
// //         <img
// //           src="/images/Rangrezzhome.png"
// //           alt="Stage Background"
// //           className="w-full h-full sm:object-cover sm:object-contain"
// //         />
// //       </div>

// //       {/* Content over the image */}
// //       <div className="absolute top-0 left-0 w-full h-full z-20 flex flex-col justify-center items-center px-4 gap-4 text-center">
// //         {/* Title */}
// //         <h1 className="title relative font-rye text-[2rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl text-[#ffebc2] mt-28 sm:mt-28 md:mt-40 lg:mt-40">
// //           Rangrezz 25
// //           <span
// //             aria-hidden="true"
// //             className="absolute top-0 left-1/2 -translate-x-1/2 w-[180%] h-[120%] pointer-events-none"
// //             style={{
// //               background:
// //                 'radial-gradient(ellipse 100% 150% at 50% 0%, rgba(255, 235, 194, 0.7) 0%, transparent 80%)',
// //               filter: 'blur(80px)',
// //               zIndex: 1,
// //             }}
// //           ></span>
// //         </h1>

// //         {/* Subtitle */}
// //         <p className="text-[0.8rem] sm:text-[1.2rem] md:text-[1.5rem] lg:text-[68px] font-rye leading-tight sm:leading-relaxed text-[#ffebc2] px-2 sm:px-6 md:px-8 max-w-[90%] animate-fadeInUp">
// //           Dastaan: Journey in Rhythm, Stories in Motion
// //         </p>

// //         {/* Timer */}
// //         <div className="mt-0">
// //           <Timer />
// //         </div>

// //         {/* Register Button */}
// //         <a
// //           href="https://paym.chitkara.edu.in/rangrezz-2025"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //           className="mt-[-22px]"
// //         >
// //           <img
// //             src="/images/register2.PNG"
// //             className="w-[9rem] sm:w-[11rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem] transition duration-300 hover:cursor-pointer hover:scale-110"
// //             alt="register"
// //           />
// //         </a>
// //       </div>

// //       {/* Wooden Planks only on large screens */}
// //       <div className="hidden lg:flex absolute top-1 right-2 sm:-right-5 z-30 flex-col items-center">
// //         <div className="relative w-52 h-58 sm:w-44 sm:h-36 md:w-[540px] md:h-[540px]">
// //           <img
// //             src="/images/wooden planks.png"
// //             alt="wooden sign"
// //             className="w-full h-full object-contain"
// //           />
// //           <div className="absolute top-[25%] w-full flex flex-col items-center justify-center gap-8 text-center">
// //             <a
// //               href="/files/brouchure1.pdf"
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
// //             >
// //               Brochure
// //             </a>
// //             <a
// //               href="/files/rulebook.pdf"
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
// //             >
// //               RuleBook
// //             </a>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// 'use client';

// import React from 'react';
// import Timer from './Timer';

// export default function Hero() {
//   return (
//     <div className="relative w-full h-screen bg-black overflow-hidden">
//       {/* Background Image */}
//       <div className="flex justify-center items-start w-full h-full z-0">
//         <img
//           src="/images/Rangrezzhome.png"
//           alt="Stage Background"
//           className="w-full h-full sm:object-cover sm:object-contain"
//         />
//       </div>

//       {/* Content over the image */}
//       <div className="absolute top-0 left-0 w-full h-full z-20 flex flex-col justify-center items-center px-4 gap-4 text-center">
//         {/* Title */}
//         <h1
//           className="
//             title relative font-rye
//             text-[2.5rem] xs:text-[2.8rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl
//             text-[#ffebc2]
//             mt-20 xs:mt-24 sm:mt-28 md:mt-40 lg:mt-40
//           "
//         >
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
//         <p
//           className="
//             text-[1rem] sm:text-[1.2rem] md:text-[1.5rem] lg:text-[68px]
//             font-rye leading-tight sm:leading-relaxed text-[#ffebc2]
//             px-2 sm:px-6 md:px-8 max-w-[90%] animate-fadeInUp
//             mt-4 sm:mt-6 md:mt-8
//           "
//         >
//           Dastaan: Journey in Rhythm, Stories in Motion
//         </p>

//         {/* Timer */}
//         <div className="mt-4 sm:mt-6 md:mt-0 scale-[1.15] sm:scale-[1] md:scale-[1]">
//           <Timer />
//         </div>

//         {/* Register Button */}
//         <a
//           href="https://paym.chitkara.edu.in/rangrezz-2025"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="
//             mt-4 sm:mt-0
//           "
//         >
//           <img
//             src="/images/register2.PNG"
//             className="
//               w-[11rem] sm:w-[16rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem]
//               transition duration-300 hover:cursor-pointer hover:scale-110
//             "
//             alt="register"
//           />
//         </a>
//       </div>

//       {/* Wooden Planks only on large screens */}
//       <div className="hidden lg:flex absolute top-1 right-2 sm:-right-5 z-30 flex-col items-center">
//         <div className="relative w-52 h-58 sm:w-44 sm:h-36 md:w-[540px] md:h-[540px]">
//           <img
//             src="/images/wooden planks.png"
//             alt="wooden sign"
//             className="w-full h-full object-contain"
//           />
//           <div className="absolute top-[25%] w-full flex flex-col items-center justify-center gap-8 text-center">
//             <a
//               href="/files/brouchure1.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
//             >
//               Brochure
//             </a>
//             <a
//               href="/files/rulebook.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
//             >
//               RuleBook
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




'use client';

import React from 'react';
import Timer from './Timer';

export default function Hero() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div className="flex justify-center items-start w-full h-full z-0">
        <img
          src="/images/Rangrezzhome.png"
          alt="Stage Background"
          className="w-full h-full sm:object-cover sm:object-contain"
          style={{ contain: 'layout paint size', willChange: 'opacity, transform' }}
        />
      </div>

      {/* Content over the image */}
      <div className="absolute top-0 left-0 w-full h-full z-20 flex flex-col justify-center items-center px-4 gap-4 text-center">
        {/* Title */}
        <h1
          className="
            title relative font-rye
            text-[2.5rem] xs:text-[2.8rem] sm:text-4xl md:text-6xl lg:text-[90px] xl:text-8xl
            text-[#ffebc2]
            mt-20 xs:mt-24 sm:mt-28 md:mt-40 lg:mt-40
          "
        >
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
          />
        </h1>

        {/* Subtitle */}
        <p
          className="
            text-[1rem] sm:text-[1.2rem] md:text-[1.5rem] lg:text-[68px]
            font-rye leading-tight sm:leading-relaxed text-[#ffebc2]
            px-2 sm:px-6 md:px-8 max-w-[90%] animate-fadeInUp
            mt-4 sm:mt-6 md:mt-8
          "
        >
          Dastaan: Journey in Rhythm, Stories in Motion
        </p>

        {/* Timer */}
        <div className="mt-4 sm:mt-6 md:mt-0 scale-[1.15] sm:scale-[1] md:scale-[1]">
          <Timer />
        </div>

        {/* Register Button */}
        <a
          href="https://paym.chitkara.edu.in/rangrezz-2025"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 sm:mt-0"
        >
          <img
            src="/images/register2.PNG"
            className="
              w-[11rem] sm:w-[16rem] md:w-[12rem] lg:w-[14rem] xl:w-[25rem]
              transition duration-300 hover:cursor-pointer hover:scale-110
            "
            alt="register"
            style={{ willChange: 'transform' }}
          />
        </a>
      </div>

      {/* Wooden Planks only on large screens */}
      <div className="hidden lg:flex absolute top-1 right-2 sm:-right-5 z-30 flex-col items-center">
        <div className="relative w-52 h-58 sm:w-44 sm:h-36 md:w-[540px] md:h-[540px]">
          <img
            src="/images/wooden planks.png"
            alt="wooden sign"
            className="w-full h-full object-contain"
          />
          <div className="absolute top-[25%] w-full flex flex-col items-center justify-center gap-8 text-center">
            <a
              href="/files/brouchure1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="gentle-pulse glow-hover text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
            >
              Brochure
            </a>
            <a
              href="/files/rulebook.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="gentle-pulse glow-hover text-black font-rye text-xs sm:text-sm md:text-[25px] hover:underline"
            >
              RuleBook
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

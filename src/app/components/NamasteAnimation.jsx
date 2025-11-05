// // 'use client';

// // import React, { useEffect, useState } from 'react';

// // const NamasteAnimation = () => {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [fadeOut, setFadeOut] = useState(false);

// //   useEffect(() => {
// //     // Trigger hands to join after 1 second
// //     const timer = setTimeout(() => setIsOpen(true), 500);
// //     const fadeTimer = setTimeout(() => setFadeOut(true), 2000);
// //     return () =>{ 
// //       clearTimeout(timer);
// //       clearTimeout(fadeTimer);
// //     }
// //   }, []);

// //   return (
// //     <div 
// //     className="relative w-full h-screen flex justify-center items-center overflow-hidden bg-cover bg-center"
// //     style={{
// //       backgroundImage: "url('/images/Background.png')", // 👈 background image instead of black
// //     }}
// //   >
// //       {/* Left Hand */}
// //       <img
// //         src="/images/Hand 2.png"
// //         alt="Left Hand"
// //         className={`absolute transition-transform duration-[1500ms] ease-in-out
// //           ${
// //             isOpen
// //               ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]' // 👈 join center
// //               : '-translate-x-[100vw] rotate-[-5deg]' // 👈 start far left
// //           }
// //           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
// //           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
// //         style={{
// //           transformOrigin: 'center right',
// //           zIndex: 20,
// //         }}
// //       />

// //       {/* Right Hand */}
// //       <img
// //         src="/images/namaste_hand.png"
// //         alt="Right Hand"
// //         className={`absolute transition-transform duration-[1500ms] ease-in-out
// //           ${
// //             isOpen
// //               ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]' // 👈 join center
// //               : 'translate-x-[100vw] rotate-[5deg]' // 👈 start far right
// //           }
// //           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
// //           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
// //         style={{
// //           transformOrigin: 'center left',
// //           zIndex: 20,
// //         }}
// //       />
// //     </div>
// //   );
// // };

// // export default NamasteAnimation;


// // 'use client';

// // import React, { useEffect, useState } from 'react';

// // const NamasteAnimation = () => {
// //   const [phase, setPhase] = useState('apart'); // apart → join → open

// //   useEffect(() => {
// //     // Step 1: join hands after 1s
// //     const joinTimer = setTimeout(() => setPhase('join'), 1000);

// //     // Step 2: open hands again after 4.5s total
// //     const openTimer = setTimeout(() => setPhase('open'), 5000);

// //     return () => {
// //       clearTimeout(joinTimer);
// //       clearTimeout(openTimer);
// //     };
// //   }, []);

// //   return (
// //     <div
// //       className="relative w-full h-screen flex justify-center items-center overflow-hidden bg-cover bg-center"
// //       style={{
// //         backgroundImage: "url('/images/Background.png')", // 👈 background image
// //       }}
// //     >
// //       {/* Left Hand */}
// //       <img
// //         src="/images/Hand 2.png"
// //         alt="Left Hand"
// //         className={`absolute transition-transform duration-[3500ms] ease-in-out
// //           ${
// //             phase === 'apart'
// //               ? '-translate-x-[100vw] rotate-[-5deg]' // 👈 start far left
// //               : phase === 'join'
// //               ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]' // 👏 join at center
// //               : '-translate-x-[100vw] rotate-[-5deg]' // 👋 open again
// //           }
// //           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
// //           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
// //         style={{
// //           transformOrigin: 'center right',
// //           zIndex: 20,
// //         }}
// //       />

// //       {/* Right Hand */}
// //       <img
// //         src="/images/namaste_hand.png"
// //         alt="Right Hand"
// //         className={`absolute transition-transform duration-[3500ms] ease-in-out
// //           ${
// //             phase === 'apart'
// //               ? 'translate-x-[100vw] rotate-[5deg]' // 👈 start far right
// //               : phase === 'join'
// //               ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]' // 👏 join at center
// //               : 'translate-x-[100vw] rotate-[5deg]' // 👋 open again
// //           }
// //           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
// //           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
// //         style={{
// //           transformOrigin: 'center left',
// //           zIndex: 20,
// //         }}
// //       />
// //     </div>
// //   );
// // };

// // export default NamasteAnimation;


// 'use client';

// import React, { useEffect, useState } from 'react';

// const NamasteAnimation = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [fadeOut, setFadeOut] = useState(false);

//   useEffect(() => {
//     // Trigger hands to join after 0.5s
//     const timer = setTimeout(() => setIsOpen(true), 500);
//     // Trigger fade-out of hands after 2s
//     const fadeTimer = setTimeout(() => setFadeOut(true), 2000);

//     return () => {
//       clearTimeout(timer);
//       clearTimeout(fadeTimer);
//     };
//   }, []);

//   return (
//     <div
//       className="relative w-full h-screen flex justify-center items-center overflow-hidden bg-cover bg-center"
//       style={{
//         backgroundImage: "url('/images/Background.png')", // background always visible
//       }}
//     >
//       {/* Left Hand */}
//       <img
//         src="/images/Hand 2.png"
//         alt="Left Hand"
//         className={`absolute transition-all duration-[1500ms] ease-in-out
//           ${isOpen
//             ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]'
//             : '-translate-x-[100vw] rotate-[-5deg]'
//           }
//           ${fadeOut ? 'opacity-0' : 'opacity-100'}
//           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
//           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
//         style={{
//           transformOrigin: 'center right',
//           zIndex: 20,
//         }}
//       />

//       {/* Right Hand */}
//       <img
//         src="/images/namaste_hand.png"
//         alt="Right Hand"
//         className={`absolute transition-all duration-[1500ms] ease-in-out
//           ${isOpen
//             ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]'
//             : 'translate-x-[100vw] rotate-[5deg]'
//           }
//           ${fadeOut ? 'opacity-0' : 'opacity-100'}
//           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
//           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
//         style={{
//           transformOrigin: 'center left',
//           zIndex: 20,
//         }}
//       />
//     </div>
//   );
// };

// export default NamasteAnimation;




'use client';

import React, { useEffect, useState } from 'react';

const NamasteAnimation = ({ onFinished }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // ✅ Disable scrolling
    document.body.style.overflow = "hidden";

    const openTimer = setTimeout(() => setIsOpen(true), 500);
    const fadeTimer = setTimeout(() => setFadeOut(true), 2000);

    const endTimer = setTimeout(() => {
      // ✅ Re-enable scroll AFTER animation
      document.body.style.overflow = "";
      onFinished?.();
    }, 2800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="
        fixed inset-0
        z-[99999]
        flex justify-center items-center
        overflow-hidden
      "
      style={{
        backgroundImage: "url('/images/Background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* Left Hand */}
      <img
        src="/images/Hand 2.png"
        alt="Left Hand"
        className={`
          absolute transition-all duration-[1500ms] ease-in-out
          ${isOpen
            ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]'
            : '-translate-x-[100vw] rotate-[-5deg]'
          }
          ${fadeOut ? 'opacity-0' : 'opacity-100'}
          w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
          mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]
        `}
        style={{
          transformOrigin: 'center right',
          zIndex: 200,
        }}
      />

      {/* Right Hand */}
      <img
        src="/images/namaste_hand.png"
        alt="Right Hand"
        className={`
          absolute transition-all duration-[1500ms] ease-in-out
          ${isOpen
            ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]'
            : 'translate-x-[100vw] rotate-[5deg]'
          }
          ${fadeOut ? 'opacity-0' : 'opacity-100'}
          w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
          mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]
        `}
        style={{
          transformOrigin: 'center left',
          zIndex: 200,
        }}
      />
    </div>
  );
};

export default NamasteAnimation;

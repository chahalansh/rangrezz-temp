// 'use client';

// import React, { useEffect, useState } from 'react';

// const NamasteAnimation = ({ onFinished }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [fadeOut, setFadeOut] = useState(false);

//   useEffect(() => {
//     // ✅ Disable scrolling
//     document.body.style.overflow = "hidden";

//     const openTimer = setTimeout(() => setIsOpen(true), 500);
//     const fadeTimer = setTimeout(() => setFadeOut(true), 2000);

//     const endTimer = setTimeout(() => {
//       // ✅ Re-enable scroll AFTER animation
//       document.body.style.overflow = "";
//       onFinished?.();
//     }, 2800);

//     return () => {
//       clearTimeout(openTimer);
//       clearTimeout(fadeTimer);
//       clearTimeout(endTimer);
//       document.body.style.overflow = "";
//     };
//   }, []);

//   return (
//     <div
//       className="
//         fixed inset-0
//         z-[99999]
//         flex justify-center items-center
//         overflow-hidden
//       "
//       style={{
//         backgroundImage: "url('/images/Background.png')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >

//       {/* Left Hand */}
//       <img
//         src="/images/Hand 2.png"
//         alt="Left Hand"
//         className={`
//           absolute transition-all duration-[1500ms] ease-in-out
//           ${isOpen
//             ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]'
//             : '-translate-x-[100vw] rotate-[-5deg]'
//           }
//           ${fadeOut ? 'opacity-0' : 'opacity-100'}
//           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
//           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]
//         `}
//         style={{
//           transformOrigin: 'center right',
//           zIndex: 200,
//         }}
//       />

//       {/* Right Hand */}
//       <img
//         src="/images/namaste_hand.png"
//         alt="Right Hand"
//         className={`
//           absolute transition-all duration-[1500ms] ease-in-out
//           ${isOpen
//             ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]'
//             : 'translate-x-[100vw] rotate-[5deg]'
//           }
//           ${fadeOut ? 'opacity-0' : 'opacity-100'}
//           w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
//           mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]
//         `}
//         style={{
//           transformOrigin: 'center left',
//           zIndex: 200,
//         }}
//       />
//     </div>
//   );
// };

// export default NamasteAnimation;
'use client';

import React, { useEffect, useState } from 'react';

const NamasteAnimation = ({ onFinished }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Disable scroll
    document.body.style.overflow = "hidden";

    // Start fade at 4.4s
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 4400);

    // Force end at 5s
    const endTimer = setTimeout(() => {
      document.body.style.overflow = "";
      onFinished?.();
    }, 4500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
      document.body.style.overflow = "";
    };
  }, [onFinished]);

  return (
    <div
      className={`
        fixed inset-0 z-[99999]
        flex justify-center items-center
        overflow-hidden
        transition-opacity duration-[600ms] ease-out
        ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}
      `}
      style={{
        backgroundImage: "url('/images/Background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <img
        src="/images/namaste_animation.gif"
        alt="Namaste Animation"
        className="
          w-[70vw] sm:w-[75vw] md:w-[80vw] lg:w-[85vw] xl:w-[85vw]
        "
        style={{ zIndex: 200 }}
      />
    </div>
  );
};

export default NamasteAnimation;

// 'use client';

// import React, { useEffect, useState } from 'react';

// const NamasteAnimation = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsOpen(true), 1000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="relative w-full h-screen flex justify-center items-center bg-black overflow-hidden">
//       {/* Left Hand */}
//       <img
//         src="/images/Hand 2.png"
//         alt="Left Hand"
//         className={`absolute transition-transform duration-[3500ms] ease-in-out
//           ${
//             isOpen
//               ? '-translate-x-[100vw] rotate-[-5deg]'
//               : '-translate-x-[13vw] sm:-translate-x-[13w] md:-translate-x-[13vw] rotate-[-2deg]'
//           }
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
//         className={`absolute transition-transform duration-[3500ms] ease-in-out
//           ${
//             isOpen
//               ? 'translate-x-[100vw] rotate-[5deg]'
//               : 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[18vw] rotate-[2deg]'
//           }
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

const NamasteAnimation = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Trigger hands to join after 1 second
    const timer = setTimeout(() => setIsOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen flex justify-center items-center bg-black overflow-hidden">
      {/* Left Hand */}
      <img
        src="/images/Hand 2.png"
        alt="Left Hand"
        className={`absolute transition-transform duration-[3500ms] ease-in-out
          ${
            isOpen
              ? '-translate-x-[13vw] sm:-translate-x-[13vw] md:-translate-x-[13vw] rotate-[-2deg]' // 👈 join center
              : '-translate-x-[100vw] rotate-[-5deg]' // 👈 start far left
          }
          w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
          mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
        style={{
          transformOrigin: 'center right',
          zIndex: 20,
        }}
      />

      {/* Right Hand */}
      <img
        src="/images/namaste_hand.png"
        alt="Right Hand"
        className={`absolute transition-transform duration-[3500ms] ease-in-out
          ${
            isOpen
              ? 'translate-x-[13vw] sm:translate-x-[13vw] md:translate-x-[19vw] rotate-[2deg]' // 👈 join center
              : 'translate-x-[100vw] rotate-[5deg]' // 👈 start far right
          }
          w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
          mt-[80px] sm:mt-[120px] md:mt-[160px] lg:mt-[180px]`}
        style={{
          transformOrigin: 'center left',
          zIndex: 20,
        }}
      />
    </div>
  );
};

export default NamasteAnimation;

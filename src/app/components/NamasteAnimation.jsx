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
  src="/images/lh.png"
  alt="Left Hand"
  className={`
    absolute top-1/2 -translate-y-1/2
    transition-all duration-[1500ms] ease-in-out
    ${isOpen ? 'right-1/2' : 'right-[120%]'}
    ${fadeOut ? 'opacity-0' : 'opacity-100'}
    w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
  `}
  style={{ transformOrigin: 'center right', zIndex: 200 }}
/>

{/* Right Hand */}
<img
  src="/images/rh.png"
  alt="Right Hand"
  className={`
    absolute top-1/2 -translate-y-1/2
    transition-all duration-[1500ms] ease-in-out
    ${isOpen ? 'left-1/2' : 'left-[120%]'}
    ${fadeOut ? 'opacity-0' : 'opacity-100'}
    w-[120px] sm:w-[180px] md:w-[280px] lg:w-[440px] xl:w-[540px]
  `}
  style={{ transformOrigin: 'center left', zIndex: 200 }}
/>

    </div>
  );
};

export default NamasteAnimation;

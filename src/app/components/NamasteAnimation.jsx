'use client';

import React, { useEffect, useState } from 'react';

const NamasteAnimation = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen flex justify-center items-center bg-black overflow-hidden">
      {/* Left Hand */}
      <img
        src="/images/Hand 2.png"
        alt="Left Hand"
        className={`absolute transition-transform duration-[2500ms] ease-in-out
          ${isOpen ? '-translate-x-[600px] rotate-[-5deg]' : 'translate-x-[35px] rotate-[-2deg]'}
          w-[180px] sm:w-[220px] md:w-[280px]`}
        style={{
          transformOrigin: 'center right',
          zIndex: 20,
        }}
      />

      {/* Right Hand */}
      <img
        src="/images/namaste_hand.png"
        alt="Right Hand"
        className={`absolute transition-transform duration-[2500ms] ease-in-out
          ${isOpen ? 'translate-x-[600px] rotate-[5deg]' : '-translate-x-[35px] rotate-[2deg]'}
          w-[180px] sm:w-[220px] md:w-[280px]`}
        style={{
          transformOrigin: 'center left',
          zIndex: 20,
        }}
      />
    </div>
  );
};

export default NamasteAnimation;

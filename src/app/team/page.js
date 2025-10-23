// 'use client';
// import Navbar from '../components/navbar';
// import Team from '../components/team';
// import ScrollToTop from '../components/ScrollToTop';
// import Socials from '../components/Socials';
// import NamasteAnimation from '../components/NamasteAnimation'
// import { Imprima } from 'next/font/google';

// export default function TeamPage() {
//   return (
//     <>
//       <Navbar />
      
//       <main className="min-h-screen bg-black relative overflow-hidden">
//         <NamasteAnimation />
//         <Team />
//         <ScrollToTop />
//         <Socials />
//       </main>
//     </>
//   );
// }

'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import Team from '../components/team';
import ScrollToTop from '../components/ScrollToTop';
import Socials from '../components/Socials';
import NamasteAnimation from '../components/NamasteAnimation';

export default function TeamPage() {
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    // Wait for Namaste animation (~3.5s + buffer)
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 7000); // 4 seconds total

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* <Navbar /> */}

      <main className="min-h-screen bg-black relative overflow-hidden">
        {showAnimation ? (
          // 🎬 Step 1: Show Namaste Animation
          <NamasteAnimation />
        ) : (
          // 🌟 Step 2: Show the rest of the page after animation
          <div
            className="fade-in"
            style={{
              animation: 'fadeIn 1.5s ease-in forwards',
            }}
          >
            <Navbar />
            <Team />
            <ScrollToTop />
            <Socials />
          </div>
        )}
      </main>

      {/* Add CSS animation for fade-in
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style> */}
    </>
  );
}

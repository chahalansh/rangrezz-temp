// 'use client'

// import React from "react"
// import DastaanEKhel from "../components/dastaan-e-khel"

// export default function KhelPage() {
//   return (
//     <div className="bg-black min-h-screen">
//       <DastaanEKhel />
//     </div>
//   )
// }

'use client'

import React,{useEffect,useState} from "react"
import DastaanEKhel from "../components/dastaan-e-khel"
import NamasteAnimation from "../components/NamasteAnimation";

export default function RaunakPage() {
const [showAnimation, setShowAnimation] = useState(true);

useEffect(() => {
  // Wait for Namaste animation (~3.5s + buffer)
  const timer = setTimeout(() => {
    setShowAnimation(false);
  }, 3500); // 4 seconds total

  return () => clearTimeout(timer);
}, []);
  return (
    <>
      <main className="min-h-screen bg-black relative overflow-hidden">
        {showAnimation ? (
          // 🎬 Step 1: Show Namaste Animation
          <NamasteAnimation />
        ) : (
          // 🌟 Step 2: Show the rest of the page after animation
          <div
            className="fade-in"
            style={{
              animation: 'duration-[6000ms] ease-in-out',
            }}
          >
          < DastaanEKhel/>
          </div>
        )}
        </main>
        </>
      );
    }

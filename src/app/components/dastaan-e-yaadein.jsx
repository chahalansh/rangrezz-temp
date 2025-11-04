// 'use client'

// import React, { useEffect, useState } from "react"
// import Navbar from "../components/navbar"

// export default function DastaanEYaadein() {
//   const [isMobile, setIsMobile] = useState(false)
//   const [fadeIn, setFadeIn] = useState(false)

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 640)
//     window.addEventListener('resize', handleResize)
//     handleResize()

//     const timer = setTimeout(() => setFadeIn(true), 200)

//     return () => {
//       clearTimeout(timer)
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   const images = Array.from({ length: 12 }, (_, i) => `/images/yaadein/${i + 1}.png`)
//   const images17 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2017/${i + 1}.png`)
//   const images18 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2018/${i + 1}.png`)
//   const images19 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2019/${i + 1}.png`)
//   const images24 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2024/${i + 1}.png`)

//   return (
//     <div className="relative w-full overflow-hidden bg-black">
//       {/* Navbar */}
//       <Navbar />

//       {/* Background images */}
//       <div
//   className="absolute inset-0 z-0 bg-top bg-repeat-y"
//   style={{
//     backgroundImage: "url('/images/Background.png')",
//     backgroundSize: "100% auto",   // Keeps width fixed, height repeats naturally
//   }}
//       ></div>

//       {/* Main content */}
//       <div
//         className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
//           isMobile ? "pt-24" : ""
//         }`}
//       >
//         {/* Title */}
//         <div className={`relative mb-0 mt-40 ${isMobile ? "mt-48" : "mt-40"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider whitespace-wrap transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
//           >
//             DASTAAN-E-YAADEIN
//           </h1>
//         </div>

//         {/* --- IMAGE SLIDESHOW SECTIONS --- */}

//         {/* 1️⃣ Section */}
//         <div className="relative w-full mt-12 overflow-hidden slideshow">
//           <div className="flex animate-scroll-right w-max">
//             {images.concat(images).map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 alt={`yaadein ${i + 1}`}
//                 className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
//                 draggable="false"
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//     <h2 className="font-rye text-[#f8c564] text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
//       RANGREZZ 16
//     </h2>
//   </div>
//         </div>

//         {/* 2️⃣ Section */}
//         <div className="relative w-full mt-12 overflow-hidden slideshow">
//           <div className="flex animate-scroll-left w-max">
//             {images17.concat(images17).map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 alt={`yaadein17 ${i + 1}`}
//                 className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
//                 draggable="false"
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//     <h2 className="font-rye text-[#f8c564] text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
//       RANGREZZ 17
//     </h2>
//   </div>
//         </div>

//         {/* 3️⃣ Section */}
//         <div className="relative w-full mt-12 overflow-hidden slideshow">
//           <div className="flex animate-scroll-right w-max">
//             {images18.concat(images18).map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 alt={`yaadein18 ${i + 1}`}
//                 className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
//                 draggable="false"
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//     <h2 className="font-rye text-[#f8c564] text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
//       RANGREZZ 18
//     </h2>
//   </div>
//         </div>

//         {/* 4️⃣ Section */}
//         <div className="relative w-full mt-12 overflow-hidden slideshow">
//           <div className="flex animate-scroll-left w-max">
//             {images19.concat(images19).map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 alt={`yaadein19 ${i + 1}`}
//                 className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
//                 draggable="false"
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//     <h2 className="font-rye text-[#f8c564] text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
//       RANGREZZ 19
//     </h2>
//   </div>
//         </div>

//                 {/* 5 Section */}
//                 <div className="relative w-full mt-12 overflow-hidden slideshow">
//           <div className="flex animate-scroll-right w-max">
//             {images24.concat(images24).map((src, i) => (
//               <img
//                 key={i}
//                 src={src}
//                 alt={`yaadein19 ${i + 1}`}
//                 className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
//                 draggable="false"
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//     <h2 className="font-rye text-[#f8c564] text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
//       RANGREZZ 24
//     </h2>
//   </div>
//         </div>
//       </div>
//     </div>
//   )
// }


'use client'

import React, { useEffect, useState } from "react"
import Navbar from "../components/navbar"
import NamasteAnimation from "../components/NamasteAnimation"

export default function DastaanEYaadein() {
  const [isMobile, setIsMobile] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)
  const [showNamaste, setShowNamaste] = useState(true)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handleResize)
    handleResize()

    const timer = setTimeout(() => setFadeIn(true), 200)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const images = Array.from({ length: 12 }, (_, i) => `/images/yaadein/${i + 1}.png`)
  const images17 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2017/${i + 1}.png`)
  const images18 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2018/${i + 1}.png`)
  const images19 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2019/${i + 1}.png`)
  const images24 = Array.from({ length: 12 }, (_, i) => `/images/yaadein/2024/${i + 1}.png`)

  return (
    <div className="relative w-full overflow-hidden bg-black">
      
      {/* ✅ Namaste Animation Overlay */}
      {showNamaste && (
        <NamasteAnimation onFinished={() => setShowNamaste(false)} />
      )}

      {/* Navbar */}
      <Navbar />

      {/* Background images */}
      <div
        className="absolute inset-0 z-0 bg-top bg-repeat-y"
        style={{
          backgroundImage: "url('/images/Background.png')",
          backgroundSize: "100% auto",
        }}
      ></div>

      {/* Main content */}
      <div
        className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
          isMobile ? "pt-24" : ""
        }`}
      >
        {/* Title */}
        <div className={`relative mb-0 mt-10 ${isMobile ? "mt-10" : "mt-40"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider whitespace-wrap transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
          >
            DASTAAN-E-YAADEIN
          </h1>
        </div>

        {/* ---------- IMAGE SECTIONS ---------- */}

        {/* 1️⃣ Section */}
        <div className="relative w-full mt-12 overflow-hidden slideshow">
          <div className="flex animate-scroll-right w-max">
            {images.concat(images).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`yaadein ${i + 1}`}
                className="h-[30vh] md:h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
                draggable="false"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="font-rye text-[#f8c564] text-4xl md:text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
              RANGREZZ 16
            </h2>
          </div>
        </div>

        {/* 2️⃣ Section */}
        <div className="relative w-full mt-12 overflow-hidden slideshow">
          <div className="flex animate-scroll-left w-max">
            {images17.concat(images17).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`yaadein17 ${i + 1}`}
                className="h-[30vh] md:h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
                draggable="false"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="font-rye text-[#f8c564] text-4xl md:text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
          RANGREZZ 17
            </h2>
          </div>
        </div>

        {/* 3️⃣ Section */}
        <div className="relative w-full mt-12 overflow-hidden slideshow">
          <div className="flex animate-scroll-right w-max">
            {images18.concat(images18).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`yaadein18 ${i + 1}`}
                className="h-[30vh] md:h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
                draggable="false"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="font-rye text-[#f8c564] text-4xl md:text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
          RANGREZZ 18
            </h2>
          </div>
        </div>

        {/* 4️⃣ Section */}
        <div className="relative w-full mt-12 overflow-hidden slideshow">
          <div className="flex animate-scroll-left w-max">
            {images19.concat(images19).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`yaadein19 ${i + 1}`}
                className="h-[30vh] md:h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
                draggable="false"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="font-rye text-[#f8c564] text-4xl md:text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
          RANGREZZ 19
            </h2>
          </div>
        </div>

        {/* 5️⃣ Section */}
        <div className="relative w-full mt-12 overflow-hidden slideshow">
          <div className="flex animate-scroll-right w-max">
            {images24.concat(images24).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`yaadein24 ${i + 1}`}
                className="h-[30vh] md:h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
                draggable="false"
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="font-rye text-[#f8c564] text-4xl md:text-6xl drop-shadow-[2px_2px_6px_rgba(0,0,0,0.8)] tracking-wider">
          RANGREZZ 24
            </h2>
          </div>
        </div>
      </div>

{/* Footer / bottom links */}
<div className="w-full py-4 font-sans relative z-30">
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-black text-lg mb-4 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
      © {new Date().getFullYear()} Rangrezz. All rights reserved.
    </p>

    <div className="flex justify-center space-x-6 mb-4">
      <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/black-instagram-icon.svg"
          className="w-8 pt-2 hover:-translate-y-2 transition duration-100"
          alt="Instagram"
        />
      </a>
      <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/icons8-facebook.svg"
          className="w-12 hover:-translate-y-2 transition duration-100"
          alt="Facebook"
        />
      </a>
      <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/x.png"
          className="w-[35px] pt-2 hover:-translate-y-2 transition duration-100"
          alt="X"
        />
      </a>
    </div>

    <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-black text-sm drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
      <a href="https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64" target="_blank" rel="noopener noreferrer">
        <p>Privacy Policy</p>
      </a>
      <a href="https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c" target="_blank" rel="noopener noreferrer">
        <p>Terms of Service</p>
      </a>
    </div>
  </div>
</div>

    </div>
  )
}

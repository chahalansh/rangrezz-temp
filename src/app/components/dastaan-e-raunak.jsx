// 'use client'

// import React, { useEffect, useState } from "react"
// import Navbar from "../components/navbar"

// export default function DastaanERaunak() {
//   const [isMobile, setIsMobile] = useState(false)
//   const [fadeIn, setFadeIn] = useState(false)
//   const [currentFrame, setCurrentFrame] = useState(0)

//   const frames = [
//     "/images/raunak_frame.png",
//     "/images/raunak_frame.png",
//     "/images/raunak_frame.png"
//   ]

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 640)
//     window.addEventListener('resize', handleResize)
//     handleResize()

//     const timer = setTimeout(() => setFadeIn(true), 200)

//     const interval = setInterval(() => {
//       setCurrentFrame(prev => (prev + 1) % frames.length)
//     }, 6000)

//     return () => {
//       clearTimeout(timer)
//       clearInterval(interval)
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   return (
//     <div className="relative w-full bg-black overflow-hidden">
//       {/* Navbar */}
//       <Navbar />

//       {/* Background */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div
//         className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
//           isMobile ? "pt-24" : ""
//         }`}
//       >
//         {/* Title */}
//             <div className={`relative mb-0 mt-40 ${isMobile ? "mt-48" : "mt-40"}`}>
              
//             <h1
//                 className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//                 fadeIn ? "opacity-100" : "opacity-0"
//                 } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
//             >
//                 DASTAAN-E-RAUNAK
//             </h1>

//             {/* Scene Board GIF to the right */}
//             {/* <img
//                 src="/images/Scene_board.gif"
//                 alt="scene board"
//                 className={isMobile 
//                 ? "w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2 transform rotate-[-15deg]"
//                 : "w-[200px] h-[300px] absolute left-[110%] top-1/2 -translate-y-1/2 transform rotate-[-15deg]"
//                 }
//             /> */}
//                       <img
//       src="/images/puppets.png"
//       alt="puppets"
//       // className="hidden lg:block h-50 xl:h-52 animate-puppetDance mt-20 w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2"
//       className={isMobile 
//         ? "w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2 transform rotate-[-15deg] animate-puppetDance"
//         : "w-[350px] h-[300px] absolute left-[100%] -top-6 rotate-[-15deg] animate-puppetDance"
//         }
//     />
//                           <img
//       src="/images/puppets.png"
//       alt="puppets"
//       // className="hidden lg:block h-50 xl:h-52 animate-puppetDance mt-20 w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2"
//       className={isMobile 
//         ? "w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2 transform rotate-[-15deg] animate-puppetDance"
//         : "w-[350px] h-[300px] absolute right-[100%] -top-6 rotate-[-15deg] animate-puppetDance"
//         }
//     />
//             </div>


//         {/* Image Section */}
//         <div className="relative w-full flex justify-center items-center mt-8 h-[700px] overflow-visible">
//           {/* Scene Board - small left element
//           <img
//             src="/images/Scene_board.gif"
//             alt="scene board"
//             className={isMobile ? "w-[100px] h-[150px] absolute left-[25%] top-[30%]" : "w-[200px] h-[300px] absolute left-[5%] top-[2%]"}
//           /> */}

//           {/* Raunak Frame Carousel */}
//           {frames.map((frame, index) => (
//             <img
//               key={index}
//               src={frame}
//               alt={`frame ${index + 1}`}
//               className={`
//                 object-contain rounded-2xl absolute transition-opacity duration-2000
//                 ${isMobile ? "w-[360px] h-[480px]" : "w-[900px] h-[900px]"}
//                 ${index === currentFrame ? "opacity-100 z-20" : "opacity-0 z-10"}
//               `}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }



'use client'

import React, { useEffect, useState } from "react"
import Navbar from "../components/navbar"

export default function DastaanERaunak() {
  const [isMobile, setIsMobile] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)

  const frames = [
    "/images/1.webp",
    "/images/2.webp",
    "/images/3.webp",
    "/images/4.webp",
    "/images/5.webp"
  ]

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handleResize)
    handleResize()

    const timer = setTimeout(() => setFadeIn(true), 200)

    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % frames.length)
    }, 4000)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="relative w-full bg-black overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/aboutusbg - Copy.png"
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>  

      {/* Main content */}
      <div
        className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
          isMobile ? "pt-24" : ""
        }`}
      >
        {/* Title */}
        <div className={`relative mb-0 mt-40 ${isMobile ? "mt-48" : "mt-40"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
          >
            DASTAAN-E-RAUNAQ
          </h1>

          {/* Puppet Animation - Right Side */}
          <img
            src="/images/puppets.png"
            alt="puppets"
            className={isMobile 
              ? "w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2 transform rotate-[-15deg] animate-puppetDance"
              : "w-[350px] h-[300px] absolute left-[100%] -top-6 rotate-[-15deg] animate-puppetDance"
            }
          />
          
          {/* Puppet Animation - Left Side */}
          <img
            src="/images/puppets.png"
            alt="puppets"
            className={isMobile 
              ? "w-[100px] h-[150px] absolute right-[100%] top-1/2 -translate-y-1/2 transform rotate-[15deg] animate-puppetDance"
              : "w-[350px] h-[300px] absolute right-[100%] -top-6 rotate-[15deg] animate-puppetDance"
            }
          />
        </div>

        {/* Image Section */}
        <div
  className={`relative w-full flex justify-center items-center overflow-visible ${
    isMobile ? "-mt-40 h-[800px]" : "mt-8 h-[700px]"
  }`}
>

          {/* Raunak Frame Carousel with Slide Animation */}
          {frames.map((frame, index) => {
            const isActive = index === currentFrame
            const isPrev = index === (currentFrame - 1 + frames.length) % frames.length
            
            return (
              <img
                key={index}
                src={frame}
                alt={`frame ${index + 1}`}
                className={`
                  object-contain rounded-2xl absolute transition-all duration-1000 ease-in-out
                  ${isMobile ? "w-[360px] h-[600px]" : "w-[900px] h-[900px]"}
                  ${isActive ? "opacity-100 translate-x-0 z-20" : ""}
                  ${isPrev ? "opacity-0 translate-x-[150%] z-10" : ""}
                  ${!isActive && !isPrev ? "opacity-0 -translate-x-[150%] z-10" : ""}
                `}
              />
            )
          })}
        </div>

        {/* Desktop Register Button (static below carousel) */}
        {!isMobile && (
          <div className="relative z-30 mt-10 bottom-10">
            <a
              href="https://paym.chitkara.edu.in/rangrezz-2025"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#8B0000] text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:bg-red-700 transition-all duration-300"
            >
              Register Now
            </a>
          </div>
        )}
      </div>

      {/* Mobile Register Button (fixed below carousel) */}
      {isMobile && (
        <div className="relative -top-56 flex justify-center items-center z-50">
          <a
            href="https://paym.chitkara.edu.in/rangrezz-2025"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8B0000] text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700 transition-all duration-300"
          >
            Register Now
          </a>
        </div>
      )}

      {/* Footer / bottom links */}
<div className="w-full  -mt-44 sm:-mt-44 md:mt-0 py-4 font-sans relative z-30">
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

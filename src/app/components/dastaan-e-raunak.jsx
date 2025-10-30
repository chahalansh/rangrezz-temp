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
//     }, 4000)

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
//         <div className={`relative mb-0 mt-40 ${isMobile ? "mt-48" : "mt-40"}`}>
          
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
//           >
//             DASTAAN-E-RAUNAK
//           </h1>

//           {/* Puppet Animation - Right Side */}
//           <img
//             src="/images/puppets.png"
//             alt="puppets"
//             className={isMobile 
//               ? "w-[100px] h-[150px] absolute left-[100%] top-1/2 -translate-y-1/2 transform rotate-[-15deg] animate-puppetDance"
//               : "w-[350px] h-[300px] absolute left-[100%] -top-6 rotate-[-15deg] animate-puppetDance"
//             }
//           />
          
//           {/* Puppet Animation - Left Side */}
//           <img
//             src="/images/puppets.png"
//             alt="puppets"
//             className={isMobile 
//               ? "w-[100px] h-[150px] absolute right-[100%] top-1/2 -translate-y-1/2 transform rotate-[15deg] animate-puppetDance"
//               : "w-[350px] h-[300px] absolute right-[100%] -top-6 rotate-[15deg] animate-puppetDance"
//             }
//           />
//         </div>

//         {/* Image Section */}
//         <div className={`relative w-full flex justify-center items-center overflow-visible ${
//           isMobile ? "-mt-40 h-[800px]" : "mt-8 h-[700px]"
//         }`}>
//           {/* Raunak Frame Carousel with Slide Animation */}
//           {frames.map((frame, index) => {
//             const isActive = index === currentFrame
//             const isPrev = index === (currentFrame - 1 + frames.length) % frames.length
            
//             return (
//               <img
//                 key={index}
//                 src={frame}
//                 alt={`frame ${index + 1}`}
//                 className={`
//                   object-contain rounded-2xl absolute transition-all duration-1000 ease-in-out
//                   ${isMobile ? "w-[360px] h-[600px]" : "w-[900px] h-[900px]"}
//                   ${isActive ? "opacity-100 translate-x-0 z-20" : ""}
//                   ${isPrev ? "opacity-0 translate-x-[150%] z-10" : ""}
//                   ${!isActive && !isPrev ? "opacity-0 -translate-x-[150%] z-10" : ""}
//                 `}
//               />
//             )
//           })}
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
    "/images/raunak_frame.png",
    "/images/raunak_frame.png",
    "/images/raunak_frame.png",
    "/images/raunak_frame.png",
    "/images/raunak_frame.png"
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
            DASTAAN-E-RAUNAK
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
        <div className={`relative w-full flex justify-center items-center overflow-visible ${
          isMobile ? "-mt-40 h-[800px]" : "mt-8 h-[700px]"
        }`}>
          {/* Raunak Frame Carousel with Slide Animation */}
          {frames.map((frame, index) => {
            const isActive = index === currentFrame
            const isPrev = index === (currentFrame - 1 + frames.length) % frames.length
            
            return (
              <div
                key={index}
                className={`
                  group absolute transition-all duration-1000 ease-in-out
                  ${isMobile ? "w-[360px] h-[600px]" : "w-[900px] h-[900px]"}
                  ${isActive ? "opacity-100 translate-x-0 z-20" : ""}
                  ${isPrev ? "opacity-0 translate-x-[150%] z-10" : ""}
                  ${!isActive && !isPrev ? "opacity-0 -translate-x-[150%] z-10" : ""}
                `}
              >
                <div className="relative w-full h-full">
                  <img
                    src={frame}
                    alt={`frame ${index + 1}`}
                    className="w-full h-full object-contain rounded-2xl"
                  />
                  <div
                    className="absolute inset-0 flex items-end justify-start pb-8 pl-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"
                  >
                    <a
                      href="https://paym.chitkara.edu.in/rangrezz-2025"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700 transition-colors duration-200 pointer-events-auto"
                    >
                      Register Now
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
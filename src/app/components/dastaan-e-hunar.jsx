// 'use client'

// import React, { useEffect, useState, useRef } from "react"
// import HTMLFlipBook from "react-pageflip"
// import Navbar from "../components/navbar"

// // Event data with specific headings and images
// const eventPosters = [
//   { 
//     id: 1, 
//     title: "DASTAAN‑E-RANGMANCH", 
//     subtitle: "(Proscenium- Stage Play)",
//     image: "/images/MajorEvents/fringe.png",
//     description: "The grand tradition of proscenium theater comes alive in Dastaan-e-Rangmanch, where narratives unfold on the elevated stage. This classical form of theatrical expression combines elaborate set designs, professional lighting, and dramatic performances that transport audiences into different worlds. Our stage plays explore themes ranging from social commentary to historical epics, showcasing the depth of storytelling that only proscenium theater can deliver. Each production is meticulously crafted with attention to dialogue, character development, and visual spectacle, creating an immersive experience that resonates long after the curtains fall."
//   },
//   { 
//     id: 2, 
//     title: "RANGMANCH-E-AWAAM", 
//     subtitle: "(Nukkad Natak-Street Play)",
//     image: "/images/MajorEvents/improv.png",
//     description: "Taking theater to the streets, Rangmanch-e-Awaam embodies the spirit of grassroots activism and social awareness. Street plays break down the barriers between performers and spectators, creating an intimate connection with the common people. These performances tackle pressing social issues, from education and health to justice and equality, using humor, satire, and powerful messaging to spark conversation and inspire change. Without elaborate sets or costumes, our artists rely on raw talent, energy, and conviction to deliver impactful performances in public spaces, making theater accessible to all."
//   },
//   { 
//     id: 3, 
//     title: "DASTAAN‑E‑SUR", 
//     subtitle: "-MUSICAL THEATRE",
//     image: "/images/MajorEvents/Musical.png",
//     description: "Where melody meets drama, Dastaan-e-Sur presents the enchanting world of musical theater. This harmonious blend of acting, singing, and dancing creates a multi-sensory experience that captivates audiences of all ages. From contemporary musicals to classical adaptations, our productions feature original compositions and beloved classics, bringing stories to life through the power of music. Each performance showcases the versatility of our talented ensemble, as they seamlessly transition between dialogue and song, creating emotional peaks and valleys that define the musical theater experience."
//   },
//   { 
//     id: 4, 
//     title: "ROOH-E-DASTAAN", 
//     subtitle: "- The Monologue Act",
//     image: "/images/MajorEvents/openmike.png",
//     description: "In the intimate space of Rooh-e-Dastaan, a single performer holds the stage, bearing their soul through the art of monologue. This purest form of theatrical expression strips away all distractions, leaving only the raw power of words and emotion. Our monologue performances explore the depths of human experience—from joy and triumph to despair and redemption. Each piece is a journey into the psyche of a character, offering audiences a window into lives, thoughts, and feelings that reflect our shared humanity. The monologue act demands exceptional skill, as performers must captivate audiences through voice, expression, and presence alone."
//   },
//   { 
//     id: 5, 
//     title: "DASTAAN-E-ALFAAZ", 
//     subtitle: "- OPEN MIC",
//     image: "/images/MajorEvents/standup.png",
//     description: "Dastaan-e-Alfaaz opens the stage to all voices, celebrating the democratic spirit of open mic performances. This platform welcomes poets, storytellers, comedians, and performers from all walks of life to share their unique perspectives and talents. From spoken word poetry that moves hearts to stand-up comedy that brings laughter, from personal narratives to social commentary, the open mic creates a vibrant tapestry of expression. It's a space where emerging artists find their voice, where established performers experiment with new material, and where audiences discover fresh talent. Every session is unpredictable, authentic, and electric with creative energy."
//   },
// ]

// const Page = React.forwardRef(({ children, number, pageTitle }, ref) => {
//   return (
//     <div ref={ref} className="page bg-white shadow-2xl overflow-hidden relative">
//       <div className="w-full h-full p-8 flex flex-col">
//         {/* Page Header */}
//         {pageTitle && (
//           <div className="text-center mb-4 pb-2 border-b border-gray-300">
//             <h3 className="text-sm font-serif text-gray-600 tracking-wider uppercase">
//               {pageTitle}
//             </h3>
//           </div>
//         )}
//         {children}
//         {/* Page Number */}
//         {number && (
//           <div className="absolute bottom-6 right-8 text-gray-500 text-sm font-serif">
//             {number}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// })

// Page.displayName = 'Page'

// export default function DastaanEHunar() {
//   const [isMobile, setIsMobile] = useState(false)
//   const [fadeIn, setFadeIn] = useState(false)
//   const [currentPage, setCurrentPage] = useState(0)
//   const book = useRef()
//   const audioRef = useRef(null)

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 640)
//     window.addEventListener('resize', handleResize)
//     handleResize()

//     const timer = setTimeout(() => setFadeIn(true), 100)

//     // Create audio element for page flip sound
//     audioRef.current = new Audio('/files/book.mp3')
//     audioRef.current.volume = 0.3

//     return () => {
//       clearTimeout(timer)
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   const playFlipSound = () => {
//     if (audioRef.current) {
//       audioRef.current.currentTime = 0
//       audioRef.current.play().catch(e => console.log('Audio play failed:', e))
//     }
//   }

//   const onFlip = (e) => {
//     setCurrentPage(e.data)
//     playFlipSound()
//   }

//   const nextPage = () => {
//     book.current?.pageFlip()?.flipNext()
//   }

//   const prevPage = () => {
//     book.current?.pageFlip()?.flipPrev()
//   }

//   // Calculate dimensions based on screen size
//   // For mobile: single page view, for desktop: double page view
//   const bookWidth = isMobile ? 300 : 600
//   const bookHeight = isMobile ? 550 : 1000

//   return (
// <div
//   className="relative w-full min-h-screen overflow-x-hidden bg-cover bg-center bg-no-repeat"
//   style={{
//     backgroundImage: "url('/images/aboutusbg - Copy.png')",
//   }}
// >
//   {/* Navbar */}
//   <Navbar />

//       {/* Background */}
//       {/* <div className="absolute inset-0 z-0">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="background"
//           className="w-full h-full object-cover"
//         />
//       </div> */}

//       {/* Main content */}
//       <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-24" : "pt-12 pb-34"}`}>
        
//         {/* Title */}
//         <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
//             style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
//           >
//             DASTAAN-E-HUNAR
//           </h1>
         
//         </div>
//     <div
//         className="relative"
//         style={{
//             perspective: '2500px',
//             transform: isMobile ? 'scale(1)' : 'scale(1.4)',
//             transformOrigin: 'top center',
            
//         }}
//     >
//         {/* Book Container */}
//         <div className={`relative flex flex-col items-center justify-center  duration-1000 delay-500 ${fadeIn ? "opacity-100" : "opacity-0"} mb-12`}>
          
//           {/* FlipBook */}
//           <div className="relative" style={{ perspective: '2000px' }}>
//             <HTMLFlipBook
//               key={isMobile ? 'mobile' : 'desktop'}
//               ref={book}
//               width={bookWidth}
//               height={bookHeight}
//               size="stretch"
//               minWidth={300}
//               maxWidth={700}
//               minHeight={450}
//               maxHeight={1100}
//               showCover={true}
//               flippingTime={1200}
//               style={{ margin: '0 auto' }}
//               maxShadowOpacity={0.5}
//               mobileScrollSupport={true}
//               onFlip={onFlip}
//               className="shadow-xl"
//               drawShadow={true}
//               usePortrait={isMobile}
//               startPage={0}
//             >
//               {/* Cover Page */}
//               <Page number="" pageTitle="">
//                 <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200">
//                   <div className="text-center">
//                     <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">
                       
//                       DASTAAN-E-HUNAR
//                     </h2>
//                     <div className="w-24 h-1 bg-amber-900 mx-auto mb-4"></div>
//                     <p className="text-lg text-amber-800 italic">Event Chronicles</p>
//                     <div className="mt-8 text-amber-700">
//                       <p className="text-sm">Flip to explore</p>
//                       <p className="text-2xl mt-2">→</p>
//                     </div>
//                   </div>
//                 </div>
//               </Page>

//               {/* Event Pages */}
//               {isMobile
//   ? // 📱 MOBILE — poster + text together
//     eventPosters.map((event, index) => (
//       <Page key={event.id} number={index + 1} pageTitle="">
//         <div className="w-full h-full flex flex-col">
//           {/* Poster */}
//           <div className="flex-1 overflow-hidden mb-4 bg-white flex items-center justify-center">
//             <img 
//               src={event.image}
//               alt={event.title}
//               className="w-full h-full object-contain"
//             />
//           </div>

//           {/* Text */}
//           <div className="mt-2">
//             <h3 className="text-lg font-serif text-amber-900 font-bold text-center mb-1">
//               {event.title}
//             </h3>
//             <p className="text-sm font-serif text-amber-800 text-center mb-3 italic">
//               {event.subtitle}
//             </p>
//             <div className="text-xs text-gray-700 leading-relaxed text-justify">
//               <p>{event.description}</p>
//             </div>
//           </div>
//         </div>
//       </Page>
//     ))
//   : // 🖥️ DESKTOP — split poster and content on separate pages
//     eventPosters.flatMap((event, index) => [
//       <Page key={`${event.id}-poster`} number={index * 2 + 1} pageTitle="">
//         <div className="w-full h-full flex items-center justify-center bg-white">
//           <img
//             src={event.image}
//             alt={event.title}
//             className="w-full h-full object-contain"
//           />
//         </div>
//       </Page>,
//       <Page key={`${event.id}-text`} number={index * 2 + 2} pageTitle="">
//         <div className="w-full h-full flex flex-col justify-center p-6">
//           <h3 className="text-[20px] font-serif text-amber-900 font-bold text-center mt-4 whitespace-wrap px-4">
//             {event.title}
//           </h3>
//           <p className="text-sm font-serif text-amber-800 text-center mb-3 italic">
//             {event.subtitle}
//           </p>
//           <div className="text-xs text-gray-700 leading-relaxed text-justify">
//             <p>{event.description}</p>
//           </div>
//         </div>
//       </Page>,
//     ])
// }


//               {/* Back Cover */}
//               <Page number="" pageTitle="">
//                 <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-amber-100">
//                   <div className="text-center text-amber-900">
//                     <p className="text-2xl font-serif mb-2">Thank You</p>
//                     <p className="text-sm italic">End of Chronicle</p>
//                   </div>
//                 </div>
//               </Page>
//             </HTMLFlipBook>
//           </div>

//           {/* Navigation Buttons */}
//           <div className="flex gap-4 mt-8">
//             <button
//               onClick={prevPage}
//               disabled={currentPage === 0}
//               className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
//             >
//               ← Previous
//             </button>
//             <button
//               onClick={nextPage}
//               disabled={currentPage >= eventPosters.length + 1}
//               className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
//             >
//               Next →
//             </button>
//           </div>

//           {/* Page Counter */}
//           <div className="mt-4 text-[#8B0000]-400 text-sm">
//             Page {currentPage + 1} of {eventPosters.length + 2}
//           </div>
//         </div>
//     </div>
//     </div>
//     </div>
//   )
// }


// 'use client'

// import React, { useEffect, useState, useRef } from "react"
// import HTMLFlipBook from "react-pageflip"
// import Navbar from "../components/navbar"

// // Event data with specific headings and images
// const eventPosters = [
//   { 
//     id: 1, 
//     title: "DASTAAN‑E-RANGMANCH", 
//     subtitle: "(Proscenium- Stage Play)",
//     image: "/images/MajorEvents/fringe.png",
//     description: "The grand tradition of proscenium theater comes alive in Dastaan-e-Rangmanch, where narratives unfold on the elevated stage. This classical form of theatrical expression combines elaborate set designs, professional lighting, and dramatic performances that transport audiences into different worlds. Our stage plays explore themes ranging from social commentary to historical epics, showcasing the depth of storytelling that only proscenium theater can deliver. Each production is meticulously crafted with attention to dialogue, character development, and visual spectacle, creating an immersive experience that resonates long after the curtains fall."
//   },
//   { 
//     id: 2, 
//     title: "RANGMANCH-E-AWAAM", 
//     subtitle: "(Nukkad Natak-Street Play)",
//     image: "/images/MajorEvents/improv.png",
//     description: "Taking theater to the streets, Rangmanch-e-Awaam embodies the spirit of grassroots activism and social awareness. Street plays break down the barriers between performers and spectators, creating an intimate connection with the common people. These performances tackle pressing social issues, from education and health to justice and equality, using humor, satire, and powerful messaging to spark conversation and inspire change. Without elaborate sets or costumes, our artists rely on raw talent, energy, and conviction to deliver impactful performances in public spaces, making theater accessible to all."
//   },
//   { 
//     id: 3, 
//     title: "DASTAAN‑E‑SUR", 
//     subtitle: "-MUSICAL THEATRE",
//     image: "/images/MajorEvents/Musical.png",
//     description: "Where melody meets drama, Dastaan-e-Sur presents the enchanting world of musical theater. This harmonious blend of acting, singing, and dancing creates a multi-sensory experience that captivates audiences of all ages. From contemporary musicals to classical adaptations, our productions feature original compositions and beloved classics, bringing stories to life through the power of music. Each performance showcases the versatility of our talented ensemble, as they seamlessly transition between dialogue and song, creating emotional peaks and valleys that define the musical theater experience."
//   },
//   { 
//     id: 4, 
//     title: "ROOH-E-DASTAAN", 
//     subtitle: "- The Monologue Act",
//     image: "/images/MajorEvents/openmike.png",
//     description: "In the intimate space of Rooh-e-Dastaan, a single performer holds the stage, bearing their soul through the art of monologue. This purest form of theatrical expression strips away all distractions, leaving only the raw power of words and emotion. Our monologue performances explore the depths of human experience—from joy and triumph to despair and redemption. Each piece is a journey into the psyche of a character, offering audiences a window into lives, thoughts, and feelings that reflect our shared humanity. The monologue act demands exceptional skill, as performers must captivate audiences through voice, expression, and presence alone."
//   },
//   { 
//     id: 5, 
//     title: "DASTAAN-E-ALFAAZ", 
//     subtitle: "- OPEN MIC",
//     image: "/images/MajorEvents/standup.png",
//     description: "Dastaan-e-Alfaaz opens the stage to all voices, celebrating the democratic spirit of open mic performances. This platform welcomes poets, storytellers, comedians, and performers from all walks of life to share their unique perspectives and talents. From spoken word poetry that moves hearts to stand-up comedy that brings laughter, from personal narratives to social commentary, the open mic creates a vibrant tapestry of expression. It's a space where emerging artists find their voice, where established performers experiment with new material, and where audiences discover fresh talent. Every session is unpredictable, authentic, and electric with creative energy."
//   },
// ]

// // Page component with forwardRef for react-pageflip library
// const Page = React.forwardRef(({ children, number, pageTitle }, ref) => {
//   return (
//     <div ref={ref} className="page bg-white shadow-2xl overflow-hidden relative">
//       <div className="w-full h-full p-8 flex flex-col">
//         {/* Page Header */}
//         {pageTitle && (
//           <div className="text-center mb-4 pb-2 border-b border-gray-300">
//             <h3 className="text-sm font-serif text-gray-600 tracking-wider uppercase">
//               {pageTitle}
//             </h3>
//           </div>
//         )}
//         {children}
//         {/* Page Number */}
//         {number && (
//           <div className="absolute bottom-6 right-8 text-gray-500 text-sm font-serif">
//             {number}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// })

// Page.displayName = 'Page'

// export default function DastaanEHunar() {
//   const [isMobile, setIsMobile] = useState(false)
//   const [fadeIn, setFadeIn] = useState(false)
//   const [currentPage, setCurrentPage] = useState(0)
//   const [isLoading, setIsLoading] = useState(true)
//   const [startFadeOut, setStartFadeOut] = useState(false)
//   const book = useRef()
//   const audioRef = useRef(null)

//   useEffect(() => {
//     // Handle responsive design - detect mobile devices
//     const handleResize = () => setIsMobile(window.innerWidth <= 640)
//     window.addEventListener('resize', handleResize)
//     handleResize()

//     // Fade in animation timer
//     const timer = setTimeout(() => setFadeIn(true), 100)

//     // Create audio element for page flip sound effect
//     audioRef.current = new Audio('/files/book.mp3')
//     audioRef.current.volume = 0.3

//     // Timer to start the fade-out animation (adjust timing to match your GIF duration)
//     const fadeOutTimer = setTimeout(() => {
//       setStartFadeOut(true)
//     }, 2500) // Start fading out after 2.5 seconds (adjust based on your GIF length)

//     // Timer to completely remove the loading screen after fade-out completes
//     const loadingTimer = setTimeout(() => {
//       setIsLoading(false)
//     }, 4000) // Remove after 4 seconds (2.5s + 1.5s fade duration)

//     return () => {
//       clearTimeout(timer)
//       clearTimeout(fadeOutTimer)
//       clearTimeout(loadingTimer)
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   // Play page flip sound effect
//   const playFlipSound = () => {
//     if (audioRef.current) {
//       audioRef.current.currentTime = 0
//       audioRef.current.play().catch(e => console.log('Audio play failed:', e))
//     }
//   }

//   // Handle page flip event
//   const onFlip = (e) => {
//     setCurrentPage(e.data)
//     playFlipSound()
//   }

//   // Navigation functions for flipbook
//   const nextPage = () => {
//     book.current?.pageFlip()?.flipNext()
//   }

//   const prevPage = () => {
//     book.current?.pageFlip()?.flipPrev()
//   }

//   // Calculate dimensions based on screen size
//   // For mobile: single page view, for desktop: double page view
//   const bookWidth = isMobile ? 300 : 600
//   const bookHeight = isMobile ? 550 : 1000

//   return (
//     <div
//       className="relative w-full min-h-screen overflow-x-hidden bg-cover bg-center bg-no-repeat"
//       style={{
//         backgroundImage: "url('/images/aboutusbg - Copy.png')",
//       }}
//     >
//       {/* Loading Animation - GIF that plays once with fade-out effect */}
//       {isLoading && (
//         <div 
//           className={`fixed inset-0 bg-black flex items-center justify-center z-[100000] transition-opacity duration-[1500ms] ${
//             startFadeOut ? 'opacity-0' : 'opacity-100'
//           }`}
//         >
//           <img
//             src="/images/4.gif"
//             alt="Loading animation"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       )}

//       {/* Navbar */}
//       <Navbar />

//       {/* Main content */}
//       <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-24" : "pt-12 pb-34"}`}>
        
//         {/* Page Title */}
//         <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
//             style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
//           >
//             DASTAAN-E-TAMASHA
//           </h1>

//         </div>

//         {/* Book container with 3D perspective */}
//         <div
//           className="relative"
//           style={{
//             perspective: '2500px',
//             transform: isMobile ? 'scale(1)' : 'scale(1.4)',
//             transformOrigin: 'top center',
//           }}
//         >
//           {/* Flipbook wrapper with fade-in animation */}
//           <div className={`relative flex flex-col items-center justify-center duration-1000 delay-500 ${fadeIn ? "opacity-100" : "opacity-0"} mb-12`}>
            
//             {/* HTMLFlipBook component */}
//             <div className="relative" style={{ perspective: '2000px' }}>
//               <HTMLFlipBook
//                 key={isMobile ? 'mobile' : 'desktop'}
//                 ref={book}
//                 width={bookWidth}
//                 height={bookHeight}
//                 size="stretch"
//                 minWidth={300}
//                 maxWidth={700}
//                 minHeight={450}
//                 maxHeight={1100}
//                 showCover={true}
//                 flippingTime={1200}
//                 style={{ margin: '0 auto' }}
//                 maxShadowOpacity={0.5}
//                 mobileScrollSupport={true}
//                 onFlip={onFlip}
//                 className="shadow-xl"
//                 drawShadow={true}
//                 usePortrait={isMobile}
//                 startPage={0}
//               >
//                 {/* Cover Page */}
//                 <Page number="" pageTitle="">
//                   <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200">
//                     <div className="text-center">
//                       <h2 className="text-4xl md:text-4xl font-rye text-amber-900 mb-4">
//                         DASTAAN-E-TAMASHA
//                       </h2>
//                       <div className="w-24 h-1 bg-amber-900 mx-auto mb-4"></div>
//                       {/* <p className="text-lg text-amber-800 italic">Event Chronicles</p> */}
//                       <div className="mt-8 text-amber-700">
//                         <p className="text-sm">Flip to explore</p>
//                         <p className="text-2xl mt-2">→</p>
//                       </div>
//                     </div>
//                   </div>
//                 </Page>

//                 {/* Event Pages - Different layouts for mobile and desktop */}
//                 {isMobile
//                   ? // 📱 MOBILE — poster + text together on same page
//                     eventPosters.map((event, index) => (
//                       <Page key={event.id} number={index + 1} pageTitle="">
//                         <div className="w-full h-full flex flex-col">
//                           {/* Event Poster */}
//                           <div className="flex-1 overflow-hidden mb-4 bg-white flex items-center justify-center">
//                             <img 
//                               src={event.image}
//                               alt={event.title}
//                               className="w-full h-full object-contain"
//                             />
//                           </div>

//                           {/* Event Details */}
//                           <div className="mt-2">
//                             <h3 className="text-lg font-serif text-amber-900 font-bold text-center mb-1">
//                               {event.title}
//                             </h3>
//                             <p className="text-sm font-serif text-amber-800 text-center mb-3 italic">
//                               {event.subtitle}
//                             </p>
//                             <div className="text-xs text-gray-700 leading-relaxed text-justify">
//                               <p>{event.description}</p>
//                             </div>
//                           </div>
//                         </div>
//                       </Page>
//                     ))
//                   : // 🖥️ DESKTOP — split poster and content on separate pages (facing pages)
//                     eventPosters.flatMap((event, index) => [
//                       // Left page - Event poster
//                       <Page key={`${event.id}-poster`} number={index * 2 + 1} pageTitle="">
//                         <div className="w-full h-full flex items-center justify-center bg-white">
//                           <img
//                             src={event.image}
//                             alt={event.title}
//                             className="w-full h-full object-contain"
//                           />
                          
//                         </div>
//                       </Page>,
//                       // Right page - Event details
//                       <Page key={`${event.id}-text`} number={index * 2 + 2} pageTitle="">
//                         <div className="w-full h-full flex flex-col justify-center p-6">
//                           <h3 className="text-[20px] font-serif text-amber-900 font-bold text-center mt-4 whitespace-wrap px-4">
//                             {event.title}
//                           </h3>
//                           <p className="text-sm font-serif text-amber-800 text-center mb-3 italic">
//                             {event.subtitle}
//                           </p>
//                           <div className="text-xs text-gray-700 leading-relaxed text-justify">
//                             <p>{event.description}</p>
//                           </div>
//                         </div>
//                       </Page>,
//                     ])
//                 }

//                 {/* Back Cover */}
//                 <Page number="" pageTitle="">
//                   <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-amber-100">
//                     <div className="text-center text-amber-900">
//                       <p className="text-2xl font-serif mb-2">Thank You</p>
//                       <p className="text-sm italic">End of Chronicle</p>
//                     </div>
//                   </div>
//                 </Page>
//               </HTMLFlipBook>
//             </div>

//             {/* Navigation Buttons */}
//             <div className="flex gap-4 mt-8">
//               <button
//                 onClick={prevPage}
//                 disabled={currentPage === 0}
//                 className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
//               >
//                 ← Previous
//               </button>
//               <button
//                 onClick={nextPage}
//                 disabled={currentPage >= eventPosters.length + 1}
//                 className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
//               >
//                 Next →
//               </button>
//             </div>

//             {/* Page Counter */}
//             <div className="mt-4 text-[#8B0000] text-sm">
//               Page {currentPage + 1} of {eventPosters.length + 2}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



'use client'
import React, { useEffect, useState, useRef } from "react"
import HTMLFlipBook from "react-pageflip"
import Navbar from "../components/navbar"

const eventPosters = [
  { 
    id: 1, 
    title: "DASTAAN-E-RANGMANCH", 
    subtitle: "(Proscenium - Stage Play)",
    image: "/images/MajorEvents/fringe.png",
    descriptionHindi: "जहां रंगमंच सजता है, वहां दास्तां लिखी जाती है।",
    description: "The Proscenium is where tradition meets theatrical brilliance. Watch stories come alive as actors bring their characters to life with poise, precision, and power. Each play is a journey that transcends time and emotion.",
    registrationFee: "₹4,000",
    prizePool: "₹2.40 Lakhs",
    prizes: {
      first: "₹1,00,000",
      second: "₹70,000",
      third: "₹50,000",
      consolation: "₹20,000"
    }
  },
  { 
    id: 2, 
    title: "DASTAAN-E-RANGMANCH", 
    subtitle: "(Nukkad Natak - Street Play)",
    image: "/images/MajorEvents/improv.png",
    descriptionHindi: "जब आवाज सच बोलती है, तो दुनिया सुनने लगती है।",
    description: "Bold. Raw. Real. The Nukkad Natak captures the pulse of the people and the power of truth. It's theatre in its truest form - performed in the open, for the people, by the people - where every shout, gesture, and silence carries a message that moves hearts.",
    registrationFee: "₹3,500",
    prizePool: "₹1.85 Lakhs",
    prizes: {
      first: "₹85,000",
      second: "₹50,000",
      third: "₹30,000",
      consolation: "₹20,000"
    }
  },
  { 
    id: 3, 
    title: "DASTAAN-E-RANGMANCH", 
    subtitle: "(Musical Theatre)",
    image: "/images/MajorEvents/Musical.png",
    descriptionHindi: "जब शब्द कम पड़ जाते हैं, तो संगीत बोल उठता है।",
    description: "When words fall short, music takes over. Musical Theatre blends storytelling, rhythm, and movement into an unforgettable experience. Feel the harmony of emotion and melody as performers create a spectacle that moves both heart and soul.",
    registrationFee: "₹2,500",
    prizePool: "₹45,000",
    prizes: {
      first: "₹20,000",
      second: "₹15,000",
      third: "₹10,000"
    }
  },
  { 
    id: 4, 
    title: "DASTAAN-E-RANGMANCH", 
    subtitle: "(Monologue - One Soul, One Story)",
    image: "/images/MajorEvents/openmike.png",
    descriptionHindi: "जहां एक आवाज़ बन जाती है पूरी कहानी।",
    description: "For those who dare to hold the stage alone - where a single performer becomes the storyteller, the character, and the emotion. The Monologue event is a tribute to solo artistry, where one voice commands the silence and transforms it into a world of imagination.",
    registrationFee: "₹500",
    prizePool: "₹22,000",
    prizes: {
      first: "₹10,000",
      second: "₹7,000",
      third: "₹5,000"
    }
  },
  { 
    id: 5, 
    title: "DASTAAN-E-ALFAAZ", 
    subtitle: "(Open Mic)",
    image: "/images/MajorEvents/standup.png",
    descriptionHindi: "हर लफ़्ज़ का एक दिल होता है — और हर दिल की एक दास्तान।",
    description: "Every word has a heartbeat. Dastaan-e-Alfaaz, Rangrezz's Open Mic, celebrates the courage to express and the beauty of authenticity. Poetry, music, or story — whatever your medium, this is where every voice finds its echo and every story finds its listener.",
    registrationFee: "₹500",
    prizePool: "₹15,000 (Five Prizes of ₹3,000 each)",
    prizes: {
      note: "Five prizes of ₹3,000 each"
    }
  },
]

// Page component with forwardRef for react-pageflip library
const Page = React.forwardRef(({ children, number, pageTitle }, ref) => {
  return (
    <div ref={ref} className="page bg-white shadow-2xl overflow-hidden relative">
      <div className="w-full h-full p-8 flex flex-col">
        {/* Page Header */}
        {pageTitle && (
          <div className="text-center mb-4 pb-2 border-b border-gray-300">
            <h3 className="text-sm font-serif text-gray-600 tracking-wider uppercase">
              {pageTitle}
            </h3>
          </div>
        )}
        {children}
        {/* Page Number */}
        {number && (
          <div className="absolute bottom-6 right-8 text-gray-500 text-sm font-serif">
            {number}
          </div>
        )}
      </div>
    </div>
  )
})
Page.displayName = 'Page'

export default function DastaanEHunar() {
  const [isMobile, setIsMobile] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [startFadeOut, setStartFadeOut] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  const book = useRef()
  const audioRef = useRef(null)

  useEffect(() => {
    setHasMounted(true)
    const handleResize = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handleResize)
    handleResize()

    const timer = setTimeout(() => setFadeIn(true), 100)
    audioRef.current = new Audio('/files/book.mp3')
    audioRef.current.volume = 0.3

    const fadeOutTimer = setTimeout(() => setStartFadeOut(true), 2500)
    const loadingTimer = setTimeout(() => setIsLoading(false), 4000)

    return () => {
      clearTimeout(timer)
      clearTimeout(fadeOutTimer)
      clearTimeout(loadingTimer)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const playFlipSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }
  }

  const onFlip = (e) => {
    setCurrentPage(e.data)
    playFlipSound()
  }

  const nextPage = () => {
    book.current?.pageFlip()?.flipNext()
  }

  const prevPage = () => {
    book.current?.pageFlip()?.flipPrev()
  }

  const bookWidth = isMobile ? 300 : 600
  const bookHeight = isMobile ? 550 : 1000

  const totalPages = isMobile 
    ? eventPosters.length + 2
    : (eventPosters.length * 2) + 2

  return (
    <div
      className="relative w-full min-h-screen overflow-x-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/aboutusbg - Copy.png')" }}
    >
      {isLoading && (
        <div 
          className={`fixed inset-0 bg-black flex items-center justify-center z-[100000] transition-opacity duration-[1500ms] ${
            startFadeOut ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img src="/images/4.gif" alt="Loading animation" className="w-full h-full object-cover" />
        </div>
      )}

      <Navbar />

      <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-24" : "pt-12 pb-34"}`}>
        <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            DASTAAN-E-TAMASHA
          </h1>
        </div>

        <div
          className="relative"
          style={{
            perspective: '2500px',
            transform: isMobile ? 'scale(1)' : 'scale(1.4)',
            transformOrigin: 'top center',
          }}
        >
          <div className={`relative flex flex-col items-center justify-center duration-1000 delay-500 ${fadeIn ? "opacity-100" : "opacity-0"} mb-12`}>
            <div className="relative" style={{ perspective: '2000px' }}>
              <HTMLFlipBook
                key={isMobile ? 'mobile' : 'desktop'}
                ref={book}
                width={bookWidth}
                height={bookHeight}
                size="stretch"
                minWidth={300}
                maxWidth={700}
                minHeight={450}
                maxHeight={1100}
                showCover={true}
                flippingTime={1200}
                style={{ margin: '0 auto' }}
                maxShadowOpacity={0.5}
                mobileScrollSupport={true}
                onFlip={onFlip}
                className="shadow-xl"
                drawShadow={true}
                usePortrait={isMobile}
                startPage={0}
              >
                {/* Cover */}
                <Page number="">
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200 px-6">
                    <h2 className={`font-rye text-[#8B0000] text-center mb-2 ${isMobile ? 'text-2xl' : 'text-4xl'}`}>
                      DASTAAN-E-RANGMANCH -<br />The Talent Stage
                    </h2>
                    <div className="w-24 h-1 bg-amber-900 mx-auto mb-4"></div>
                    <div className={`text-justify ${isMobile ? 'text-[10px]' : 'text-sm'} text-gray-800 leading-relaxed`}>
                      <p className="mb-3">
                        Every great performance begins with a spark – and every spark deserves its stage. At the heart of{' '}
                        <span className="text-[#8B0000] font-bold">Rangrezz</span> lies{' '}
                        <span className="text-[#8B0000] font-bold">Dastaan-e-Rangmanch</span>, a celebration of creativity, competition, and craft.
                      </p>
                      {/* <p>
                        From timeless classics to bold contemporary acts, this is where passion meets performance and art finds its purest form.
                      </p> */}
                    </div>
                    <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-amber-700 mt-6`}>Flip to explore →</p>
                  </div>
                </Page>

                {/* Event Pages */}
                {isMobile
                  ? eventPosters.map((event, index) => (
                      <Page key={event.id} number={index + 1}>
                        <div className="w-full h-full flex flex-col">
                          {/* Reduced poster size from flex-[2] to flex-[1.3] */}
                          <div className="flex-[1.3] mb-2 flex items-center justify-center">
                            <img src={event.image} alt={event.title} className="w-full h-full object-contain" />
                          </div>
                          
                          {/* Content section with optimized spacing */}
                          <div className="flex-1 flex flex-col overflow-y-auto">
                            <h3 className="text-sm font-serif text-amber-900 font-bold text-center mb-1 leading-tight">{event.title}</h3>
                            <p className="text-[10px] font-serif text-amber-800 text-center mb-1 italic leading-tight">{event.subtitle}</p>
                            
                            {event.descriptionHindi && (
                              <p className="text-[9px] text-[#600001] text-center mb-1 font-bold leading-tight">{event.descriptionHindi}</p>
                            )}
                            
                            <p className="text-[9px] text-gray-700 text-justify mb-1 leading-tight">{event.description}</p>
                            
                            <div className="text-[9px] text-gray-800 mb-1 leading-tight">
                              <p className="mb-0.5"><b>Registration Fee:</b> {event.registrationFee}</p>
                              <p className="mb-0.5"><b>Prize Pool:</b> {event.prizePool}</p>
                              {event.prizes && (
                                <div className="mt-0.5">
                                  {event.prizes.note ? (
                                    <p>{event.prizes.note}</p>
                                  ) : (
                                    <>
                                      <p className="mb-0.5">🥇 {event.prizes.first}</p>
                                      <p className="mb-0.5">🥈 {event.prizes.second}</p>
                                      <p className="mb-0.5">🥉 {event.prizes.third}</p>
                                      {event.prizes.consolation && <p className="mb-0.5">🎖️ {event.prizes.consolation}</p>}
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                            
                            {/* Register button with better visibility */}
                            <div className="flex justify-center mt-1">
                              <a href="https://paym.chitkara.edu.in/rangrezz-2025" target="_blank" rel="noopener noreferrer"
                                className="bg-[#8B0000] text-white px-4 py-1.5 rounded-lg font-semibold shadow-lg hover:bg-red-700 text-[10px]">
                                Register Now
                              </a>
                            </div>
                          </div>
                        </div>
                      </Page>
                    ))
                  : eventPosters.flatMap((event, index) => [
                      <Page key={`${event.id}-poster`} number={index * 2 + 1}>
                        <div className="w-full h-full flex flex-col items-center justify-center">
                          <img src={event.image} alt={event.title} className="w-full h-full object-contain" />
                          <div className="flex justify-center pb-6">
                            <a href="https://paym.chitkara.edu.in/rangrezz-2025" target="_blank" rel="noopener noreferrer"
                              className="bg-[#8B0000] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-700 transition-colors">
                              Register Now
                            </a>
                          </div>
                        </div>
                      </Page>,
                      <Page key={`${event.id}-text`} number={index * 2 + 2}>
                        <div className="w-full h-full flex flex-col justify-center p-6">
                          <h3 className="text-[20px] font-serif text-amber-900 font-bold text-center mt-4 px-4">{event.title}</h3>
                          <p className="text-sm font-serif text-amber-800 text-center mb-2 italic">{event.subtitle}</p>
                          {event.descriptionHindi && (
                            <p className="text-sm text-[#600001] text-center mb-2 font-bold">{event.descriptionHindi}</p>
                          )}
                          <p className="text-xs text-gray-700 text-justify mb-2">{event.description}</p>
                          <div className="text-xs text-gray-800">
                            <p><b>Registration Fee:</b> {event.registrationFee}</p>
                            <p><b>Prize Pool:</b> {event.prizePool}</p>
                            {event.prizes && (
                              <div className="mt-1">
                                {event.prizes.note ? (
                                  <p>{event.prizes.note}</p>
                                ) : (
                                  <>
                                    <p>🥇 {event.prizes.first}</p>
                                    <p>🥈 {event.prizes.second}</p>
                                    <p>🥉 {event.prizes.third}</p>
                                    {event.prizes.consolation && <p>🎖️ {event.prizes.consolation}</p>}
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </Page>,
                    ])
                }

                {/* Back Cover */}
                <Page>
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-amber-100">
                    <p className="text-2xl font-serif text-amber-900">Thank You</p>
                  </div>
                </Page>
              </HTMLFlipBook>
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={prevPage} disabled={currentPage === 0}
                className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 disabled:opacity-50 shadow-lg font-serif">
                ← Previous
              </button>
              <button onClick={nextPage} disabled={currentPage >= totalPages - 1}
                className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 disabled:opacity-50 shadow-lg font-serif">
                Next →
              </button>
            </div>

            <div className="mt-4 text-[#8B0000] text-sm">Page {currentPage + 1} of {totalPages}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
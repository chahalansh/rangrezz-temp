'use client'
import React, { useEffect, useState, useRef } from "react"
import HTMLFlipBook from "react-pageflip"
import Navbar from "../components/navbar"
import NamasteAnimation from "../components/NamasteAnimation" 

const eventPosters = [
  { 
    id: 1, 
    title: "DASTAAN-E-RANGMANCH",
    subtitle: "Proscenium - Stage Play",
    image: "/images/MajorEvents/proscenium_new.webp",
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
    title: "DASTAAN-E-AWAAM",
    subtitle: "Nukkad Natak - Street Play",
    image: "/images/MajorEvents/nukkad_natak.webp",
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
    title: "DASTAAN-E-SUR",
    subtitle: "Musical Theatre",
    image: "/images/MajorEvents/musical_theatre.webp",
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
    title: "ROOH-E-DASTAAN",
    subtitle: "The Monologue Act",
    image: "/images/MajorEvents/monologue.webp",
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
    subtitle: "Open Mic",
    image: "/images/MajorEvents/alfaaz.webp",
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
  const [showNamaste, setShowNamaste] = useState(true);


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
          {/* <img src="/images/4.gif" alt="Loading animation" className="w-full h-full object-cover" /> */}
        </div>
      )}

      {showNamaste && (
        <NamasteAnimation onFinished={() => setShowNamaste(false)} />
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
            DASTAAN-E-RANGMANCH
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
                    <h2 className={`font-rye text-[#8B0000] text-center mb-2 ${isMobile ? 'text-2xl' : 'text-2xl mt-2'}`}>
                      DASTAAN-E-RANGMANCH <br /><br />The Talent Stage
                    </h2>
                    <div className="w-24 h-1 bg-amber-900 mx-auto mb-4"></div>
                    <div className={`text-justify ${isMobile ? 'text-[10px]' : 'text-sm'} text-gray-800 leading-relaxed`}>
                      <p className="mb-3 mt-3">
                        Every great performance begins with a spark – and every spark deserves its stage. At the heart of{' '}
                        <span className="text-[#8B0000] font-bold">Rangrezz</span> lies{' '}
                        <span className="text-[#8B0000] font-bold">Dastaan-e-Rangmanch</span>, a celebration of creativity, competition, and craft.
                      </p>
                    </div>
                    <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-amber-700 mt-4 mb-5`}>Flip to explore →</p>
                  </div>
                </Page>

                {/* Event Pages */}
                {isMobile
                  ? eventPosters.map((event, index) => (
                      <Page key={event.id} number={index + 1}>
                        <div className="w-full h-full flex flex-col p-4">
                          {/* Significantly reduced poster size for mobile - only 30% of page height */}
                          <div className="mb-5 flex items-center justify-center" style={{ height: '30%' }}>
                            <img src={event.image} alt={event.title} className="max-h-full w-auto object-contain" />
                          </div>
                          
                          {/* Content section without scroll - increased font sizes and line spacing */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h3 className="text-sm font-serif text-amber-900 font-bold text-center mb-1 leading-snug">{event.title}</h3>
                              <p className="text-[11px] font-serif text-amber-800 text-center mb-1  italic leading-relaxed">{event.subtitle}</p>
                              
                              {event.descriptionHindi && (
                                <p className="text-[10px] text-[#600001] text-center mb-1 font-bold leading-relaxed">{event.descriptionHindi}</p>
                              )}
                              
                              <p className="text-[10px] text-gray-700 text-justify mt-5 mb-2 leading-relaxed">{event.description}</p>
                              
                              <div className="text-[10px] text-gray-800 mb-2 leading-relaxed">
                                <p className="mb-1"><b>Fee:</b> {event.registrationFee} | <b>Prize:</b> {event.prizePool}</p>
                                {event.prizes && (
                                  <div className="mt-1">
                                    {event.prizes.note ? (
                                      <p className="text-[9px] leading-relaxed">{event.prizes.note}</p>
                                    ) : (
                                      <p className="text-[9px] leading-relaxed">
                                        🥇 {event.prizes.first} | 🥈 {event.prizes.second} | 🥉 {event.prizes.third}
                                        {event.prizes.consolation && ` | 🎖️ ${event.prizes.consolation}`}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Register button - always visible at bottom */}
                            <div className="flex justify-center">
                              <a href="https://paym.chitkara.edu.in/rangrezz-2025" target="_blank" rel="noopener noreferrer"
                                className="bg-[#8B0000] text-white px-5 py-2 rounded-lg font-semibold shadow-lg hover:bg-red-700 text-[11px]">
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
            {/* Footer / bottom links */}
<div className="w-full py-4 font-sans relative z-30">
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-black text-[10px] md:text-[14px] mb-4 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
      © {new Date().getFullYear()} Rangrezz. All rights reserved.
    </p>

    <div className="flex justify-center space-x-6 mb-4">
      <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/black-instagram-icon.svg"
          className="w-[25px] pt-2 hover:-translate-y-2 transition duration-100"
          alt="Instagram"
        />
      </a>
      <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/icons8-facebook.svg"
          className="w-[35px] hover:-translate-y-2 transition duration-100"
          alt="Facebook"
        />
      </a>
      <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/x.png"
          className="w-[25px] pt-2 hover:-translate-y-2 transition duration-100"
          alt="X"
        />
      </a>
    </div>

    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-2 text-black text-sm drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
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
        </div>
      </div>
      
    </div>
  )
}


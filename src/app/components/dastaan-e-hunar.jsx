'use client'

import React, { useEffect, useState, useRef } from "react"
import HTMLFlipBook from "react-pageflip"
import Navbar from "../components/navbar"

// Dummy event data - replace with your actual data later
const eventPosters = [
  { id: 1, title: "Cultural Night 2024", date: "March 15, 2024", description: "An evening of traditional performances" },
  { id: 2, title: "Art Exhibition", date: "April 22, 2024", description: "Showcasing student artwork" },
  { id: 3, title: "Music Festival", date: "May 10, 2024", description: "A celebration of diverse musical talents" },
  { id: 4, title: "Drama Competition", date: "June 5, 2024", description: "Inter-college theater performances" },
  { id: 5, title: "Poetry Slam", date: "July 18, 2024", description: "Voices of the new generation" },
  { id: 6, title: "Dance Extravaganza", date: "August 30, 2024", description: "Classical and contemporary fusion" },
]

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
  const book = useRef()
  const audioRef = useRef(null)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handleResize)
    handleResize()

    const timer = setTimeout(() => setFadeIn(true), 200)

    // Create audio element for page flip sound
    audioRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSyAzvLZiTYIG2m98OScTgwNUKbj8LdjHAU2jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGgU7k9n1xnMoBiiCzvLZiTcIG2m98OSbTgwNUKfi8bZjHAU3jtryz3oqBSh+zPLaizsKFlm48OF/MA4RVKzn8bFhGg==')
    audioRef.current.volume = 0.3

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const playFlipSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(e => console.log('Audio play failed:', e))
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

  // Calculate dimensions based on screen size
  // For mobile: single page view, for desktop: double page view
  const bookWidth = isMobile ? 300 : 550
  const bookHeight = isMobile ? 550 : 700

  return (
    <div className="relative w-full bg-black overflow-hidden min-h-screen">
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
      <div className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start ${isMobile ? "pt-24" : "pt-12"}`}>
        
        {/* Title */}
        <div className={`relative mb-8 ${isMobile ? "mt-16" : "mt-32"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            DASTAAN-E-HUNAR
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
        {/* Book Container */}
        <div className={`relative flex flex-col items-center justify-center  duration-1000 delay-500 ${fadeIn ? "opacity-100" : "opacity-0"} mb-12`}>
          
          {/* FlipBook */}
          <div className="relative" style={{ perspective: '2000px' }}>
            <HTMLFlipBook
              ref={book}
              width={bookWidth}
              height={bookHeight}
              size="stretch"
              minWidth={300}
              maxWidth={550}
              minHeight={450}
              maxHeight={1100}
              showCover={true}
              flippingTime={1200}
              style={{ margin: '0 auto' }}
              maxShadowOpacity={0.5}
              mobileScrollSupport={true}
              onFlip={onFlip}
              className="shadow-2xl"
              drawShadow={true}
              usePortrait={isMobile}
              startPage={0}
            >
              {/* Cover Page */}
              <Page number="" pageTitle="">
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200">
                  <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">
                       
                      DASTAAN-E-HUNAR
                    </h2>
                    <div className="w-24 h-1 bg-amber-900 mx-auto mb-4"></div>
                    <p className="text-lg text-amber-800 italic">Event Chronicles</p>
                    <div className="mt-8 text-amber-700">
                      <p className="text-sm">Flip to explore</p>
                      <p className="text-2xl mt-2">→</p>
                    </div>
                  </div>
                </div>
              </Page>

              {/* Event Pages */}
              {eventPosters.map((event, index) => (
                <Page key={event.id} number={index + 1} pageTitle={`PAGE HEADER - ${index + 1}`}>
                  <div className="w-full h-full flex flex-col">
                    {/* Placeholder for event poster image */}
                    <div className="flex-1 overflow-hidden mb-6 bg-gradient-to-br from-amber-200 via-orange-200 to-red-200 flex items-center justify-center">
                      <div className="text-center p-6">
                        <div className="w-20 h-20 mx-auto mb-4 bg-amber-900/20 rounded-full flex items-center justify-center">
                          <span className="text-4xl">🎭</span>
                        </div>
                        <h3 className="text-2xl font-serif text-amber-900 font-bold mb-2">
                          {event.title}
                        </h3>
                        <p className="text-amber-800 text-sm mb-3 font-semibold">
                          {event.date}
                        </p>
                        <p className="text-amber-700 text-sm italic">
                          {event.description}
                        </p>
                        <div className="mt-6 text-xs text-amber-600">
                          [Event Poster Image Will Go Here]
                        </div>
                      </div>
                    </div>
                    
                    {/* Lorem ipsum text below image */}
                    <div className="text-xs text-gray-700 leading-relaxed text-justify">
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. In cursus mollis nibh, non convallis ex 
                        convallis eu. Suspendisse potenti. Aenean vitae pellentesque est. Integer non tristique quam. 
                        Suspendisse rutrum, augue ac sollicitudin mollis, eros velit viverra metus, a venenatis tellus 
                        tellus id magna. Aliquam ac nulla rhoncus, accumsan egestas sed, viverra enim. Pellentesque 
                        non justo vel nibh sollicitudin pharetra suscipit ut ipsum. Lorem ipsum dolor sit amet, 
                        consectetur adipiscing elit. In cursus mollis nibh, non convallis ex convallis eu. Suspendisse 
                        potenti. Aenean vitae pellentesque est. Integer non tristique quam. Suspendisse rutrum, 
                        augue ac sollicitudin mollis, eros velit viverra metus a venenatis tellus tellus id magna.
                      </p>
                    </div>
                  </div>
                </Page>
              ))}

              {/* Back Cover */}
              <Page number="" pageTitle="">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-amber-100">
                  <div className="text-center text-amber-900">
                    <p className="text-2xl font-serif mb-2">Thank You</p>
                    <p className="text-sm italic">End of Chronicle</p>
                  </div>
                </div>
              </Page>
            </HTMLFlipBook>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
            >
              ← Previous
            </button>
            <button
              onClick={nextPage}
              disabled={currentPage >= eventPosters.length + 1}
              className="px-6 py-3 bg-amber-900 text-white rounded-lg hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg font-serif"
            >
              Next →
            </button>
          </div>

          {/* Page Counter */}
          <div className="mt-4 text-amber-400 text-sm">
            Page {currentPage + 1} of {eventPosters.length + 2}
          </div>
        </div>
    </div>
    </div>
    </div>
  )
}
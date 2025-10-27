'use client'

import React, { useEffect, useState } from "react"
import Navbar from "../components/navbar"

export default function DastaanEYaadein() {
  const [isMobile, setIsMobile] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)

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
            className={`font-rye text-[#8B0000] text-center tracking-wider whitespace-wrap transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
          >
            DASTAAN-E-YAADEIN
          </h1>
        </div>

{/* Image Slideshow Section */}
<div className="relative w-full mt-12 overflow-hidden slideshow">
  <div className="flex animate-scroll w-max">
    {images.map((src, i) => (
      <img
        key={i}
        src={src}
        alt={`yaadein ${i + 1}`}
        className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
        draggable="false"
      />
    ))}
    {images.map((src, i) => (
      <img
        key={`dup-${i}`}
        src={src}
        alt={`yaadein duplicate ${i + 1}`}
        className="h-[55vh] w-auto flex-shrink-0 object-fill m-0 p-0"
        draggable="false"
      />
    ))}
  </div>

  {/* Optional overlay fade on sides */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 pointer-events-none" />
</div>
      </div>
    </div>
  )
}

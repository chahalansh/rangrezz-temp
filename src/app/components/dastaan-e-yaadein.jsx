'use client'

import React, { useEffect, useState } from "react"
import Navbar from "../components/navbar"

export default function DastaanEYaadein() {
  const [isMobile, setIsMobile] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640)
    window.addEventListener('resize', handleResize)
    handleResize()

    const timer = setTimeout(() => setFadeIn(true), 200)

    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % frames.length)
    }, 6000)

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
                className={`font-rye text-[#8B0000] text-center tracking-wider whitespace-nowrap transition-opacity duration-1000 ease-out ${
                fadeIn ? "opacity-100" : "opacity-0"
                } ${isMobile ? "text-5xl" : "text-4xl md:text-[70px]"}`}
            >
                DASTAAN-E-YAADEIN
            </h1>
            </div>


        {/* Image Section */}
        <div className="relative w-full flex justify-center items-center mt-8 h-[700px] overflow-visible">

        </div>
      </div>
    </div>
  )
}

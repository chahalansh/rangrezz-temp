'use client'

import React, { useEffect, useState } from "react"
import DastaanEHunar from "../components/dastaan-e-hunar"
import NamasteAnimation from "../components/NamasteAnimation"

export default function HunarPage() {
  const [showAnimation, setShowAnimation] = useState(true)

  useEffect(() => {
    // Wait for Namaste animation (~3.5s + buffer)
    const timer = setTimeout(() => {
      setShowAnimation(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden">
      
      {/* ✅ Page Always Rendered */}
      <div className="relative z-0">
        <DastaanEHunar />
      </div>

      {/* ✅ Namaste overlay (fades away) */}
      {showAnimation && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          <NamasteAnimation />
        </div>
      )}

    </main>
  )
}

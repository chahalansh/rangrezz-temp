'use client';

import React from 'react';

export default function ComingSoon() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('/images/Backround.png')", 
      }}
    >
      {/* Optional: dark overlay to make text pop */}
      {/* <div className="absolute inset-0 bg-black/60"></div> */}

      {/* Main Content */}
      <div className="relative text-center px-6">
        {/* Rangrezz Logo/Title */}
        <div className="mb-8">
          <h1
            className="title text-6xl md:text-8xl lg:text-9xl text-yellow-400 mb-4"
            style={{ fontFamily: 'Samarkan' }}
          >
            RANGREZZ
          </h1>
          <p
            className="heading text-3xl md:text-4xl text-yellow-300"
            style={{ fontFamily: 'Tangerine' }}
          >
            India&apos;s Largest National Theatre Fest
          </p>
        </div>

        {/* Coming Soon Text */}
        <div className="mb-8">
          <h2
            className="text-4xl md:text-6xl text-white mb-4"
            style={{ fontFamily: 'Tangerine' }}
          >
            Coming Soon
          </h2>

          <p
            className="text-lg md:text-xl text-yellow-100 max-w-2xl mx-auto"
            style={{ fontFamily: 'Mooli' }}
          >
            The stage is set for an extraordinary journey into the world of theatre.
          </p>
        </div>

        {/* Chitkara University */}
        <p
          className="text-yellow-300 text-sm"
          style={{ fontFamily: 'Mooli' }}
        >
          Chitkara University, Punjab
        </p>
      </div>
    </div>
  );
}

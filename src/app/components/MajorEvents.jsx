'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useEffect } from 'react';

export default function EventCards2() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cardData = [
    { id: 1, title: 'Fringe Theatre', description: 'Description for Event 1', img: '/images/MajorEvents/FringeTheatre.png' },
    { id: 2, title: 'Improv', description: 'Description for Event 2', img: '/images/MajorEvents/improv.png' },
    { id: 3, title: 'Monologue', description: 'Description for Event 3', img: '/images/MajorEvents/monologue.png' },
    { id: 4, title: 'Open Mic', description: 'Description for Event 5', img: '/images/MajorEvents/openmic.png' },
    { id: 5, title: 'Stand Up', description: 'Description for Event 7', img: '/images/MajorEvents/StandUpComedy.png' },
  ];
  const cardData2 = [
    { id: 1, title: 'BGMI', description: 'Description for Event 2', img: '/images/Fun/BGMI.png' },
    { id: 2, title: 'Valorant', description: 'Description for Event 3', img: '/images/Fun/valorant.png' },
    { id: 3, title: 'Tug Of War', description: 'Description for Event 4', img: '/images/Fun/tugofwar.png' },
    { id: 4, title: 'Zorb Ball', description: 'Description for Event 5', img: '/images/Fun/zorbball.png' },
    { id: 5, title: 'Jenga', description: 'Description for Event 6', img: '/images/Fun/jenga.png' },

  ];

  return (
    <>
      <div
        className=" pt-16 relative bg-cover bg-center"
        id="major"
        style={{ backgroundImage: "url('/images/black.png')", backgroundAttachment: "fixed",}}
      >
        {/* <div className="absolute inset-0 bg-black opacity-75"></div> */}
        <div className="z-[10] relative">
          <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">Zikr-E-Hunar</h1>
          <div className="flex flex-col items-center gap-8 md:gap-12 mt-[4rem]">
            {/* Image Row */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
              <div className="relative w-full md:w-1/2 p-2 group">
                <img
                  src="/images/MajorEvents/proscenium.png"
                  alt="Proscenium"
                  className="w-full h-[450px] sm:h-[350px] md:h-[400px] lg:h-[450px] object-cover rounded-lg shadow-lg transition-transform transform border-yellow-400 border-4 border-double group-hover:scale-105"
                />
                <div className="absolute inset-[-6px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg">
                  <a href="https://paym.chitkara.edu.in/rangrezz-2024/" target="_blank">
                    <button className="text-black px-6 py-3 bg-white rounded-lg">Register Now</button>
                  </a>
                </div>
              </div>

              <div className="relative w-full md:w-1/2 p-2 group">
                <img
                  src="/images/MajorEvents/NukkadNatak.png"
                  alt="Proscenium"
                  className="w-full h-[450px] sm:h-[350px] md:h-[400px] lg:h-[450px] object-cover rounded-lg shadow-lg transition-transform transform border-yellow-400 border-4 border-double group-hover:scale-105"
                />
                <div className="absolute inset-[-5px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg">
                  <a href="https://paym.chitkara.edu.in/rangrezz-2024/" target="_blank">
                    <button className="text-black px-6 py-3 bg-white rounded-lg">Register Now</button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Card Section */}
          <div className="flex flex-row flex-wrap gap-1 justify-center items-center lg:px-[15rem] mt-[4rem]">
            {cardData.map((card) => (
              <div
                key={card.id}
                className="relative group cursor-pointer mb-[2rem] p-2 max-w-[300px] mx-auto border-2 border-yellow-400 rounded-lg"
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative w-full aspect-[3/4]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover rounded-lg shadow-lg transition-transform transform group-hover:scale-105"
                  />
                  <div className="absolute inset-[-10px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg">
                    <a href="https://paym.chitkara.edu.in/rangrezz-2024/" target="_blank" rel="noopener noreferrer">
                      <button className="text-black px-6 py-3 bg-white rounded-lg">Register Now</button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="fun" className="pt-16 z-[10] relative mt-10">
          <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">Zikr-E-Masti</h1>
          {/* <hr className="w-[30%] mx-auto border-t-2 border-[#ffebc2] mt-[-17px]" /> */}

          {/* Grid Layout for cards */}
          <div className="flex flex-row flex-wrap gap-1 justify-center items-center lg:px-[15rem] mt-[3rem]">
            {cardData2.map((card) => (
              <div
                key={card.id}
                className="relative group cursor-pointer mb-[2rem] p-1 max-w-[300px] mx-auto rounded-lg "
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative w-full aspect-[3/4]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover rounded-lg shadow-lg transition-transform transform group-hover:scale-105"
                  />
                  <div className="absolute inset-[-10px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg">
                    <a href='https://paym.chitkara.edu.in/rangrezz-2024/' target='_blank' rel="noopener noreferrer">
                      <button className="text-black px-6 py-3 bg-white rounded-lg">
                        Register Now
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>

  );
}
'use client';

import React, { useState } from 'react';

export default function EventCards() {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Array of card data
  const cardData = [
    { id: 1, title: 'VR', description: 'Description for Event 1', img: '/images/Fun/vrgame.png' },
    { id: 2, title: 'BGMI', description: 'Description for Event 2', img: '/images/Fun/BGMI.png' },
    { id: 3, title: 'Jenga', description: 'Description for Event 3', img: '/images/Fun/jenga.png' },
    { id: 4, title: 'Tug Of War', description: 'Description for Event 4', img: '/images/Fun/tugofwar.png' },
    { id: 5, title: 'Zorb Ball', description: 'Description for Event 5', img: '/images/Fun-Events/zorbball.png' },
    { id: 6, title: 'Valorant', description: 'Description for Event 6', img: '/images/Fun/valorant.png' },
    { id: 7, title: 'FIFA', description: 'Description for Event 6', img: '/images/Fun/FIFA.png' },
  ];

  return (
    <div className="bg-black min-h-screen py-16" id="funevents">
      <h1 className="heading text-center text-[3rem] md:text-[5rem] text-[#ffebc2] font-serif">Fun Events</h1>
      <hr className="w-[30%] mx-auto border-t-2 border-[#ffebc2] mt-[-17px]" />

      {/* Grid Layout for cards */}
      <div className="flex flex-row flex-wrap gap-1 justify-center items-center lg:px-[15rem] mt-[4rem]">
        {cardData.map((card) => (
          <div
            key={card.id}
            className="relative group cursor-pointer mb-[2rem] p-2 max-w-[300px] mx-auto border-2 border-slate-500 rounded-lg"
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
  );
}

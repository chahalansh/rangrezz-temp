'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function EventCards() {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Array of card data
  const cardData = [
    { id: 1, title: 'VR', description: 'Description for Event 1', img: '/images/Fun-Events/vrgame.png' },
    { id: 2, title: 'BGMI', description: 'Description for Event 2', img: '/images/Fun-Events/BGMI.png' },
    { id: 3, title: 'Jenga', description: 'Description for Event 3', img: '/images/Fun-Events/jenga.png' },
    { id: 4, title: 'Tug Of War', description: 'Description for Event 4', img: '/images/Fun-Events/tugofwar.png' },
    { id: 5, title: 'Zorb Ball', description: 'Description for Event 5', img: '/images/Fun-Events/zorbball.png' },
    { id: 6, title: 'Valorant', description: 'Description for Event 6', img: '/images/Fun-Events/valorant.png' },
  ];

  return (
    <div className="bg-black min-h-screen py-16" id='funevents'>
      <h1 className="heading text-center text-[3rem] md:text-[5rem] text-red-600 font-serif">Fun Events</h1>

      {/* Grid Layout - Center Aligned */}
      <div className="flex flex-row justify-center items-center flex-wrap justify-items-center gap-11">
        {cardData.map((card) => (
          <div
            key={card.id}
            className="relative group cursor-pointer w-full max-w-xs"
            onMouseEnter={() => setHoveredCard(card.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-[400px] object-cover rounded-lg shadow-lg transition-transform transform group-hover:scale-110"
            />
            <div
              className="absolute inset-[-20px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg"
            >
              <button className="text-black px-6 py-3 bg-white rounded-lg">
                Register Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

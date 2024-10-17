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
      <hr className="w-[30%] mx-auto border-t-2 border-red-500 mt-[-17px]" />

      {/* Grid Layout - Center Aligned */}
      <div className="flex flex-wrap justify-center items-center gap-8 mt-[4rem]">
          {cardData.map((card) => (
           <div
           key={card.id}
           className="relative group cursor-pointer w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 max-w-[250px] p-2"
           onMouseEnter={() => setHoveredCard(card.id)}
           onMouseLeave={() => setHoveredCard(null)}
         >
           <div className="relative w-full aspect-[3/4]">
             <img
               src={card.img}
               alt={card.title}
               className="w-full h-full object-cover rounded-lg shadow-lg transition-transform transform group-hover:scale-105"
             />
             <div
               className="absolute inset-[-10px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg"
             >
               <button className="text-black px-6 py-3 bg-white rounded-lg">
                 Register Now
               </button>
             </div>
           </div>
         </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
export default function EventCards2() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cardData = [
    { id: 1, title: 'Fringe Theatre', description: 'Description for Event 1', img: '/images/MajorEvents/FringeTheatre.png' },
    { id: 2, title: 'Improv', description: 'Description for Event 2', img: '/images/MajorEvents/improv.png' },
    { id: 3, title: 'Monologue', description: 'Description for Event 3', img: '/images/MajorEvents/monologue.png' },
    { id: 4, title: 'Open Mic', description: 'Description for Event 5', img: '/images/MajorEvents/openmic.png' },
    { id: 5, title: 'Stand Up', description: 'Description for Event 7', img: '/images/MajorEvents/StandUpComedy.png' },
  ];

  return (
    <div className="bg-black min-h-screen py-16 relative" id='major'>
      <h1 className="heading text-center text-[2.5rem] md:text-[4rem] lg:text-[5rem] text-red-600 font-serif">Major Events</h1>
      <div className="flex flex-col items-center gap-8 md:gap-12">
        {/* Image Row */}
        <div className="flex md:flex-row justify-center items-center gap-20">
          <div className="relative w-full md:w-1/2 p-2 group">
            <img
              src="/images/MajorEvents/proscenium.png"
              alt="Proscenium"
              className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px] object-cover rounded-lg shadow-lg transition-transform transform border border-yellow-400 border-4 border-double group-hover:scale-105"
            />
            <div
              className="absolute inset-[-6px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg"
            >
              <button className="text-black px-6 py-3 bg-white rounded-lg">
                Register Now
              </button>
            </div>
          </div>
          
          <div className="relative w-full md:w-1/2 p-2 group">
            <img
              src="/images/MajorEvents/NukkadNatak.png"
              alt="Proscenium"
              className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px] object-cover rounded-lg shadow-lg transition-transform transform border border-yellow-400 border-4 border-double group-hover:scale-105"
            />
            <div
              className="absolute inset-[-5px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg"
            >
              <button className="text-black px-6 py-3 bg-white rounded-lg">
                Register Now
              </button>
            </div>
          </div>
        </div>

        <hr className="w-[60%] border-dotted border-4 mx-auto border-t-2 border-red-500" />

        {/* Card Section */}
        <div className="flex flex-wrap justify-center items-center gap-8">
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
    </div>
  );
}
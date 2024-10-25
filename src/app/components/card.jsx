'use client';

import {useSpring, animated} from 'react-spring';
import React, {useState} from 'react';


  const cardData = [
    { id: 1, title: 'Fringe Theatre', description: 'Description for Event 1', img: '/images/MajorEvents/FringeTheatre.png' },
    { id: 2, title: 'Improv', description: 'Description for Event 2', img: '/images/MajorEvents/improv.png' },
    { id: 3, title: 'Monologue', description: 'Description for Event 3', img: '/images/MajorEvents/monologue.png' },
    { id: 4, title: 'Open Mic', description: 'Description for Event 5', img: '/images/MajorEvents/openmic.png' },
    { id: 5, title: 'Stand Up', description: 'Description for Event 7', img: '/images/MajorEvents/StandUpComedy.png' },
  ];


function Card(){
    const [shown, setShown] = useState(false);

    const pops3 = useSpring({
        transform: shown ? "scale(1.03)" : "scale(1)",
        boxShadow: shown
      ? "0 20px 25px rgb(0 0 0 / 25%)"
      : "0 2px 10px rgb(0 0 0 / 8%)"
    })
    return(
        <>
        <animated.div className="flex flex-row flex-wrap gap-1 justify-center items-center lg:px-[15rem] mt-[3rem]">
            {cardData2.map((card) => (
              <div
                key={card.id}
                className="relative group cursor-pointer mb-[2rem] p-1 max-w-[300px] mx-auto rounded-lg "
                onMouseEnter={() => {
                  setHoveredCard(card.id);
                  setShown(true);
                }}
                onMouseLeave={() => {setHoveredCard(null); setShown(false);}}
                style={pops3}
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
          </animated.div>
\        </>
    )
}

export default Card;
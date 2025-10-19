'use client';

import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';

export default function EventCards() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const cardData = [
    { id: 1,  img: 'https://utfs.io/f/oYdzg8Aqe3RyqKqJPZvEpzYdG3jAg5skSZycBKlt7DFRQN0P' },
    { id: 2,  img: 'https://utfs.io/f/oYdzg8Aqe3Ry7dVE42oPMr4R8XFULokDBEq2Aw1sHTS0Z7ed' },
    { id: 4,  img: 'https://utfs.io/f/oYdzg8Aqe3RyJ3r8OJtPWYGsihpBoc47HUzSVE0yJf1vRunw' },
    { id: 5,  img: 'https://utfs.io/f/oYdzg8Aqe3RyUR4b8ojvfOqsrn7cwNRKbo2PxuI0XGJ9aS1e' },
    { id: 3,  img: 'https://utfs.io/f/oYdzg8Aqe3RyUP7p1zDjvfOqsrn7cwNRKbo2PxuI0XGJ9aS1' },
    { id: 6,  img: 'https://utfs.io/f/oYdzg8Aqe3Ry4hEcrt5N1zLOGHkg4r7s6aK0WUhjy2qZfocV' },
    { id: 7,  img: 'https://utfs.io/f/oYdzg8Aqe3Ry9EDKEQOTO7JyZ1wpDojF3EBMeWbYctgAzIPi' },
    { id: 8,  img: 'https://utfs.io/f/oYdzg8Aqe3Ry48nIvn5N1zLOGHkg4r7s6aK0WUhjy2qZfocV' },
    { id: 9,  img: 'https://utfs.io/f/oYdzg8Aqe3Ry239m3oKpfYuans7RxkjeMqz345DLTt16omgG' },
  ];

  const settings = {
    autoplay: true,
    arrows: true,
    dotsClass: 'slick-dots',
    dots: true,
    infinite: true,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className='min-h-screen relative '>
      <div
        className="bg-cover transform"
        style={{ backgroundImage: "url('/images/black-upside.png')", backgroundAttachment: "fixed" }}
      >
        <div className="z-[10] relative">
          <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">Dastaan-E-Masti</h1>

          {/* Slider for cards */}
          <div className="relative text-center">
            <Slider {...settings} ref={sliderRef}>
              {cardData.map((card) => (
                <div
                  key={card.id}
                  className={`relative group cursor-pointer mb-[2rem] max-w-[325px] mx-auto rounded-lg card transition duration-300 p-4 m-6 $`}
                >
                  <div className="relative w-full h-full aspect-[4/3]"> 
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover rounded-lg shadow-lg transitio duration-300 hover:scale-110" 
                    />
                  </div>
                </div>
              ))}
            </Slider>
            {/* Custom Navigation Buttons */}
            <button 
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-3 ml-3 rounded-full shadow-lg z-10" 
              onClick={() => sliderRef.current.slickPrev()}
            >
              &#10094; {/* Left Arrow */}
            </button>
            <button 
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-3 mr-3 rounded-full shadow-lg z-10" 
              onClick={() => sliderRef.current.slickNext()}
            >
              &#10095; {/* Right Arrow */}
            </button>
            <div className='slick-dots'></div>
          </div>
        </div>
      </div>
    </div>
  );
}

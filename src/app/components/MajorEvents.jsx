"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function EventCards2() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const sliderRef = useRef(null);

  const cardData = [
    {
      id: 1,
      title: "Musical Theatre",
      description: "Description for Event 1",
      img: "/images/MajorEvents/Musical.png",
    },
    {
      id: 3,
      title: "Monologue",
      description: "Description for Event 3",
      img: "/images/MajorEvents/monologue.png",
    },
    {
      id: 4,
      title: "Open Mic",
      description: "Description for Event 5",
      img: "/images/MajorEvents/standup.png",
    },
  ];
  const cardData2 = [
    {
      id: 1,
      title: "BGMI",
      description: "Description for Event 2",
      img: "/images/Fun/BGMI.png",
    },
    {
      id: 2,
      title: "Valorant",
      description: "Description for Event 3",
      img: "/images/Fun/valorant.png",
    },
    {
      id: 3,
      title: "Tug Of War",
      description: "Description for Event 4",
      img: "/images/Fun/tugofwar.png",
    },
    {
      id: 4,
      title: "Zorb Ball",
      description: "Description for Event 5",
      img: "/images/Fun/zorbball.png",
    },
  ];
  const cardData3 = [
    {
      id: 1,
      img: "https://utfs.io/f/oYdzg8Aqe3RyqKqJPZvEpzYdG3jAg5skSZycBKlt7DFRQN0P",
    },
    {
      id: 2,
      img: "https://utfs.io/f/oYdzg8Aqe3Ry7dVE42oPMr4R8XFULokDBEq2Aw1sHTS0Z7ed",
    },
    {
      id: 4,
      img: "https://utfs.io/f/oYdzg8Aqe3RyJ3r8OJtPWYGsihpBoc47HUzSVE0yJf1vRunw",
    },
    {
      id: 5,
      img: "https://utfs.io/f/oYdzg8Aqe3RyUR4b8ojvfOqsrn7cwNRKbo2PxuI0XGJ9aS1e",
    },
    {
      id: 3,
      img: "https://utfs.io/f/oYdzg8Aqe3RyUP7p1zDjvfOqsrn7cwNRKbo2PxuI0XGJ9aS1",
    },
    {
      id: 6,
      img: "https://utfs.io/f/oYdzg8Aqe3Ry4hEcrt5N1zLOGHkg4r7s6aK0WUhjy2qZfocV",
    },
    {
      id: 7,
      img: "https://utfs.io/f/oYdzg8Aqe3Ry9EDKEQOTO7JyZ1wpDojF3EBMeWbYctgAzIPi",
    },
    {
      id: 8,
      img: "https://utfs.io/f/oYdzg8Aqe3Ry48nIvn5N1zLOGHkg4r7s6aK0WUhjy2qZfocV",
    },
    {
      id: 9,
      img: "https://utfs.io/f/oYdzg8Aqe3Ry239m3oKpfYuans7RxkjeMqz345DLTt16omgG",
    },
  ];

  const settings = {
    autoplay: true,
    arrows: true,
    dotsClass: "slick-dots",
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
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div
        className=" pt-16 relative bg-cover bg-center"
        id="major"
        style={{
          backgroundImage: "url('/images/black.png')",
          backgroundAttachment: "fixed",
        }}
      >
        {/* <div className="absolute inset-0 bg-black opacity-75"></div> */}
        <div className="z-[10] relative">
          <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">
            Dastaan-E-Rangmanch
          </h1>
          <div className="flex flex-col items-center gap-8 md:gap-12 mt-[4rem]">
            {/* Image Row */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
              <div className="relative w-full md:w-1/2 p-2 group">
                <img
                  src="/images/MajorEvents/procenium.png"
                  alt="Proscenium"
                  className="w-full h-[450px] sm:h-[350px] md:h-[400px] lg:h-[450px] object-cover rounded-lg shadow-lg transition-transform transform border-yellow-400 border-4 border-double group-hover:scale-105"
                />
                <div className="absolute inset-[-6px] bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg">
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                  >
                    <button className="text-black px-6 py-3 bg-white rounded-lg">
                      Register Now
                    </button>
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
                  <a
                    href="https://paym.chitkara.edu.in/rangrezz-2025"
                    target="_blank"
                  >
                    <button className="text-black px-6 py-3 bg-white rounded-lg">
                      Register Now
                    </button>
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
                className={`relative group cursor-pointer mb-[2rem] p-2 max-w-[300px] mx-auto ${
                  card.title === "Open Mic"
                    ? "border-red-500"
                    : "border-yellow-400"
                } border-2 rounded-lg`}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative w-full aspect-[3/4]">
                  <img
                    src={card.img}
                    alt={card.title}
                    className={`w-full h-full object-cover rounded-lg shadow-lg transition-transform transform ${
                      card.title === "Open Mic"
                        ? "group-hover:rotate-3"
                        : "group-hover:scale-105"
                    }`}
                  />
                  <div
                    className={`absolute inset-[-10px] bg-black ${
                      card.title === "Open Mic"
                        ? "bg-opacity-90"
                        : "bg-opacity-80"
                    } opacity-0 group-hover:opacity-100 transition-opacity flex justify-center items-center rounded-lg`}
                  >
                      <a
                        href="https://paym.chitkara.edu.in/rangrezz-2025"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button
                          className={`px-6 py-3 rounded-lg ${
                          
                              "bg-white text-black"
                          }`}
                        >
                          Register Now
                        </button>
                      </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="fun" className="pt-16 z-[10] relative mt-10">
          <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">
            Dastaan-E-Raunak
          </h1>
          {/* <hr className="w-[30%] mx-auto border-t-2 border-[#ffebc2] mt-[-17px]" /> */}

          {/* Grid Layout for cards */}
          <div className="flex flex-row flex-wrap gap-3 justify-center items-center lg:px-[8rem] mt-[3rem]">
            {cardData2.map((card) => (
              <div
                key={card.id}
                className="relative group cursor-pointer mb-[2rem] p-1 max-w-[250px] mx-auto rounded-lg "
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
                    <a
                      href="https://paym.chitkara.edu.in/rangrezz-2025"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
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

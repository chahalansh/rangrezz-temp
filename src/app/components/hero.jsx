'use client';

import React, { useState, useEffect } from 'react';
import Timer from './Timer';

export default function Hero() {
    const images = [
        "https://utfs.io/f/oYdzg8Aqe3RyGuh0u3YmVb0KH87MUzpjWZuOiYrdxCFl3hn6",
        "https://utfs.io/f/oYdzg8Aqe3Ry0x4TqdbkV9PuTtMcjqNDlrRsHfgdo7Czx86W",
        "https://utfs.io/f/oYdzg8Aqe3RybLjn1F4BuF7L4R8fOqskMvVnN51ZyWidTmcj",
        "https://utfs.io/f/oYdzg8Aqe3RydK9cjXiOto269qe7zflSbF8L3BdcQwaj5HDU",
        "https://utfs.io/f/oYdzg8Aqe3RyJdJqZltPWYGsihpBoc47HUzSVE0yJf1vRunw",
        "https://utfs.io/f/oYdzg8Aqe3Ry1rEJy9xV7yX5mfqUH6izEkQoMYSl2Kcha3bx"
    ];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fade, setFade] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 640);
        };

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
                setFade(true);
            }, 500);
        }, 5000);

        return () => clearInterval(interval);
    }, [images.length]);

    useEffect(() => {
        const spotlight = document.querySelector('.spotlight');

        if (!spotlight || window.innerWidth <= 640) return;

        let spotlightSize = 'transparent 160px, rgba(0, 0, 0, 0.85) 200px';

        const updateSpotlight = (e) => {
            const { pageX, pageY } = e;
            spotlight.style.backgroundImage = `radial-gradient(circle at ${pageX / window.innerWidth * 100}% ${pageY / window.innerHeight * 100}%, ${spotlightSize})`;
        };

        const handleMouseDown = () => {
            spotlightSize = 'transparent 130px, rgba(0, 0, 0, 0.95) 150px';
        };

        const handleMouseUp = () => {
            spotlightSize = 'transparent 160px, rgba(0, 0, 0, 0.85) 200px';
        };

        window.addEventListener('mousemove', updateSpotlight);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', updateSpotlight);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    return (
        <>
            <div className="bg-black min-h-screen min-w-screen flex justify-center items-center -mt-[4rem]">
                {/* Spotlight Effect - Visible Only on Larger Screens */}
                {!isMobile && (
                    <div
                        style={{
                            backgroundImage:
                                'radial-gradient(circle, transparent 160px, rgba(0, 0, 0, 0.85) 200px)',
                        }}
                        className="spotlight absolute h-[100%] w-[100%] z-10 opacity-100"
                    ></div>
                )}

                {/* Dark Gradient Overlay - Visible Only on Mobile */}
                {isMobile && (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent opacity-75 rounded-xl z-[1]"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75 rounded-xl z-[1]"></div>
                    </>
                )}

                <div className="w-[95vw] h-[90vh] absolute rounded-xl">
                    <img
                        src={images[currentIndex]}
                        alt="Slideshow"
                        className={`w-full h-full object-cover rounded-xl transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
                    />
                </div>
                
                <span className="flex flex-col justify-center h-screen w-[90vw] gap-4 z-20 items-center">
                    <h1 className="title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl text-[#ffebc2] mt-10">
                        Rangrezz 24
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl w-[60%] text-[#ffebc2] font-serif text-center">
                        Zikr: The Language of Memories, The Stage of Expressions
                    </p>
                    <span>
                        <Timer />
                    </span>
                    <a href='https://paym.chitkara.edu.in/rangrezz-2024/' target='_blank' >
                        <img
                            src="/images/register.png"
                            className="w-[7rem] sm:w-[9rem] md:w-[10rem] lg:w-[12rem] xl:w-[14rem] z-[20000] transition duration-300 hover:cursor-pointer hover:scale-110 "
                            alt="register"
                            rel="noopener noreferrer"
                        />
                    </a>
                </span>
            </div>
        </>
    );
}

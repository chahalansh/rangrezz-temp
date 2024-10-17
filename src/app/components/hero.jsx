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

    return (
        <>
        <div className="bg-black min-h-screen w-screen flex justify-center items-center">
            <div className="w-[95vw] h-[90vh] absolute rounded-xl z-[0]">
            <img
                src={images[currentIndex]}
                alt="Slideshow"
                className={`w-full h-full object-cover rounded-xl transition-opacity duration-500 ${fade ? 'opacity-25' : 'opacity-0'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-50 rounded-xl z-[1]"></div>
            </div>
                <span className="flex flex-col justify-center h-screen w-[90vw] gap-6 z-20">
                    <h1 className="title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl text-red-600">
                        Rangrezz
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl w-[55%] text-white font-serif">
                        Zikr: The Language of Memories, The Stage of Expressions
                    </p>
                    <span>
                    <Timer/>
                    </span>
                </span>
        </div>
        </>
    );
}
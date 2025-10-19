'use client';

import React, { useState, useEffect } from 'react';
import Timer from './Timer';

export default function Hero() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 640);
        };

        handleResize(); // Check on mount
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            <div className="bg-black min-h-screen min-w-screen flex justify-center items-center relative">
                {/* Dark Gradient Overlay - Visible Only on Mobile */}
                {isMobile && (
                    <div className="absolute inset-0 bg-black opacity-75 z-[1]"></div>
                )}

                <div className="w-full h-screen absolute top-0 left-0">
                    <img
                        src="/images/stage_bg.png"
                        alt="Stage Background"
                        className="w-full h-full object-cover object-center"
                    />
                </div>
                
                <span className="flex flex-col justify-center h-screen w-[90vw] gap-6 z-20 items-center">
                    <h1 className="title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-[#ffebc2] mt-32 md:mt-40 lg:mt-48">
                        Rangrezz 25
                    </h1>
                    {/* <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#ffebc2] font-serif -mt-2">
                        Canvas
                    </h2> */}
                    <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl w-[80%] md:w-[70%] lg:w-[60%] text-[#ffebc2] font-serif text-center leading-relaxed">
                        Dastaan: Journey in Rhythm, Stories in Motion
                    </p>
                    <span className="mt-2">
                        <Timer />
                    </span>
                    <a href='https://paym.chitkara.edu.in/rangrezz-2025' target='_blank' rel="noopener noreferrer" className="-mt-2">
                        <img
                            src="/images/register2.PNG"
                            className="w-[9rem] sm:w-[11rem] md:w-[12rem] lg:w-[14rem] xl:w-[16rem] z-[20000] transition duration-300 hover:cursor-pointer hover:scale-110"
                            alt="register"
                        />
                    </a>
                </span>
            </div>
        </>
    );
}
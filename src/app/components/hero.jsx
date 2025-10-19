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
            <div className="bg-black min-h-screen min-w-screen flex justify-center items-center -mt-[4rem]">
                {/* Dark Gradient Overlay - Visible Only on Mobile */}
                {isMobile && (
                    <div className="absolute inset-0 bg-black opacity-75 rounded-xl z-[1] mt-3"></div>
                )}

                <div className="w-[95vw] h-[90vh] absolute rounded-xl">
                    <img
                        src="/images/stage_bg.png"
                        alt="Stage Background"
                        className="w-full h-full object-cover rounded-xl"
                    />
                </div>
                
                <span className="flex flex-col justify-center h-screen w-[90vw] gap-4 z-20 items-center">
                    <h1 className="title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl text-[#ffebc2] mt-10">
                        Rangrezz 25
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl w-[60%] text-[#ffebc2] font-serif text-center">
                        Dastaan: Journey in Rhythm, Stories in Motion
                    </p>
                    <span>
                        <Timer />
                    </span>
                    <a href='https://paym.chitkara.edu.in/rangrezz-2025' target='_blank' rel="noopener noreferrer">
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
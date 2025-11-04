"use client";
import React from "react";

export default function Socials() {
    return (<>
        <div className='hidden md:block lg:block fixed bottom-2 right-4 flex flex-col items-end gap-7 p-4 z-[30]'>
            <div className="relative flex items-center justify-center">
                <div className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-n-8/40 to-yellow-500 opacity-5 animate-pulse shadow-[0_0_15px_5px_rgba(247,16,0,0.7)]"></div>
                <div className="absolute w-7 h-7 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-5 animate-pulse shadow-[0_0_25px_10px_rgba(247,16,0,0.6)]"></div>
                <div className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-yellow-200 to-yellow-100 opacity-5 animate-pulse shadow-[0_0_35px_15px_rgba(247,16,0,0.5)]"></div>
                <a href="https://www.instagram.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer">
                    <img src='/icons/black-instagram-icon.svg' className="w-8 invert" alt="Instagram" />
                </a>
            </div>

            {/* <div className="relative flex items-center justify-center"> */}
                {/* <div className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-n-8/40 to-yellow-500 opacity-5 animate-pulse shadow-[0_0_15px_5px_rgba(247,16,0,0.7)]"></div> */}
                {/* <div className="absolute w-7 h-7 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-5 animate-pulse shadow-[0_0_25px_10px_rgba(247,16,0,0.6)]"></div> */}
                {/* <div className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-yellow-200 to-yellow-100 opacity-5 animate-pulse shadow-[0_0_35px_15px_rgba(247,16,0,0.5)]"></div> */}
                {/* <a href="tel:+919854500096" target="_blank" rel="noopener noreferrer">
                    <img src="icons/icons8-phone-50.png" width={"45px"} className="invert w-8" style={{ display: 'block' }} />
                </a> */}
            {/* </div> */}
        </div>
    </>)
}

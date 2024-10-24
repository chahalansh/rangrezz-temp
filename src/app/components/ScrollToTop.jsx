"use client";

import React from "react";
import { useState, useEffect } from "react";

export default function ScrollToTop() {
    const [scrollTopVisible, setScrollTopVisible] = useState(false);

    const handleScroll = () => {
        if (window.scrollY > 100) {
            setScrollTopVisible(true);
        } else {
            setScrollTopVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (<>
        {scrollTopVisible && (
            <button
                onClick={scrollToTop}
                className="hidden md:block lg:block fixed bottom-4 left-4 z-50 bg-yellow-400 text-white p-3 rounded-full h-[3rem] w-[3rem] shadow-lg hover:bg-yellow-400 transition-all"
            >
                ↑
            </button>
        )}
    </>)
}
'use client';

import React, { useState } from 'react';
import classNames from 'classnames';

const HamburgerMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="relative">
            <button 
                className="absolute top-0 right-0 z-20 text-white focus:outline-none mt-3 mr-4"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                {/* Hamburger Icon */}
                <div className="flex flex-col items-center">
                    {/* Top Bar */}
                    <div className={classNames("w-[26px] h-[3px] bg-white mb-1 transition-transform duration-300", {
                        'rotate-45 translate-y-2': isOpen,
                        'translate-y-0': !isOpen,
                    })} />
                    
                    {/* Middle Bar */}
                    <div className={classNames("w-[26px] h-[3px] bg-white mb-1 transition-opacity duration-300", {
                        'opacity-0': isOpen,
                        'opacity-100': !isOpen,
                    })} />
                    
                    {/* Bottom Bar */}
                    <div className={classNames("w-[26px] h-[3px] bg-white transition-transform duration-300", {
                        '-rotate-45 -translate-y-[7.1px]': isOpen,
                        'translate-y-0': !isOpen,
                    })} />
                </div>
            </button>

            {/* Menu Panel */}
            <div className={classNames(
    'fixed top-0 right-0 h-full bg-black backdrop-blur-lg transition-transform transform z-10 opacity-100',
    { 'translate-x-0': isOpen, 'translate-x-full': !isOpen }
)} style={{ width: '75%', maxWidth: '300px' }}>
    <nav className="flex flex-col items-center justify-center h-full space-y-6">
        <a href="/" className="text-white text-xl" onClick={toggleMenu}>Home</a>
        <a href="/#major" className="text-white text-xl" onClick={toggleMenu}>Dastaan-E-Rangmanch</a>
        <a href="/#fun" className="text-white text-xl" onClick={toggleMenu}>Dastaan-E-Raunak</a>
        <a href="/#about" className="text-white text-xl" onClick={toggleMenu}>
            About Us
        </a>
        <a href="/gallery" className="text-white text-xl" onClick={toggleMenu}>Gallery</a>
        <a href="/team" className="text-white text-xl" onClick={toggleMenu}>Our Team</a>
        
        <a href="/#contact" className="text-white text-xl" onClick={toggleMenu}>Contact Us</a>
        {/* <a href="https://chitkara-navigation.vercel.app/" target='_blank' className="text-white text-xl" onClick={toggleMenu}>Navigation</a>
        <a className="bg-yellow-400 py-1 px-3 rounded-xl text-black"
            href="https://drive.google.com/file/d/1W7FzqSqu2-3P6XFZugVKQ11lpcpYHny0/view?usp=sharing"
            target='_blank' rel="noopener noreferrer">
            Download Brochure
        </a>
        <a className="bg-yellow-400 py-1 px-3 rounded-xl text-black"
        href="https://drive.google.com/file/d/1DHIkJ7E6IJ2L1gYYhj0G9YDzVDtQZ-Bh/view"
        target='_blank'
        rel='noopener noreferrer'>
            Download RuleBook
        </a> */}
    </nav>
</div>


            {/* Overlay for closing the menu when clicking outside */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-5"
                    onClick={toggleMenu}
                    aria-hidden="true"
                />
            )}
        </div>
    );
};

export default HamburgerMenu;

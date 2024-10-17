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
                    <div className={classNames("w-8 h-1 bg-white mb-1 transition-all duration-300", {
                        'rotate-45 translate-y-1.5': isOpen,
                        'translate-y-0': !isOpen,
                    })} />
                    
                    {/* Conditionally Render Middle Bar */}
                    {!isOpen && (
                        <div className="w-8 h-1 bg-white mb-1 transition-all duration-300" />
                    )}
                    
                    {/* Bottom Bar */}
                    <div className={classNames("w-8 h-1 bg-white transition-all duration-300", {
                        '-rotate-45 -translate-y-1.5': isOpen,
                        'translate-y-0': !isOpen,
                        'mt-1': isOpen
                    })} />
                </div>
            </button>

            {/* Menu Panel */}
            <div className={classNames(
                'fixed top-0 right-0 h-full bg-rangrezz-gradient transition-transform transform z-10',
                { 'translate-x-0': isOpen, 'translate-x-full': !isOpen }
            )} style={{ width: '30%' }}>
                <nav className="flex flex-col items-center justify-center h-full">
                    <a href="#majorEvents" className="text-white text-xl" onClick={toggleMenu}>Major Events</a>
                    <a href="#funEvents" className="text-white text-xl" onClick={toggleMenu}>Fun Events</a>
                    <a href="#aboutUs" className="text-white text-xl" onClick={toggleMenu}>About Us</a>
                    <a href="#contact" className="text-white text-xl" onClick={toggleMenu}>Contact</a>
                </nav>
            </div>
        </div>
    );
};

export default HamburgerMenu;

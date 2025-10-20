import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-4 right-4 z-[30] shadow-lg shadow-yellow-400 rounded-full px-6 py-3" style={{ fontFamily: "'Rye', serif", background: 'linear-gradient(90deg, #a70101 0%, #000000 90%)' }}>
      <div className="container mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between lg:gap-3 xl:gap-4 2xl:gap-6">
        {/* Left Logo Section */}
        <div className="flex items-center w-[50%] sm:w-auto lg:w-auto lg:gap-2">
          <div className="flex items-center md:hidden lg:hidden w-[30%] sm:w-auto">
            <img
              src="/images/logos/chitkara.png"
              alt="Chitkara Logo"
              className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36"
            />
          </div>
          <div className="flex items-center w-[60%] sm:w-auto lg:w-auto">
            <img
              src="/images/logos/rangrezz-virtical.png"
              alt="Rangrezz Logo"
              className="h-[2rem] sm:h-5 md:h-5 lg:h-10 xl:h-11 2xl:h-12"
            />
          </div>
        </div>

        {/* Center Navigation Links */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-center">
          <div className="navlinks flex flex-row justify-center gap-1 lg:gap-2 xl:gap-3 2xl:gap-4 text-lg lg:text-[0.8rem] xl:text-[0.85rem] 2xl:text-base whitespace-nowrap" style={{ color: '#feeebe' }}>
            <a
              href="/"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Home
            </a>
            <a
              href="/#about"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              About
            </a>
            <a
              href="/#major"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Dastaan-E-Rangmanch
            </a>
            <a
              href="/#fun"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Dastaan-E-Raunak
            </a>

            <a
              href="/#fun"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Dastaan-E-Khel
            </a>

            <a
              href="/gallery"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Dastaan-E-Yaadein
            </a>
            <a
              href="/team"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Our Team
            </a>
            <a
              href="/#contact"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Contact Us
            </a>
            <a
              href="https://chitkara-navigation.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
              style={{ color: '#feeebe' }}
            >
              Navigation
            </a>
          </div>
        </div>

        {/* Right Logo Section for large screens */}
        <div className="hidden md:flex items-center md:w-auto lg:w-auto lg:ml-2">
          <img
            src="/icons/chitkara.png"
            alt="Chitkara Logo"
            className="h-4 sm:h-4 md:h-4 lg:h-4 lg:w-28 xl:h-4 xl:w-32 2xl:h-11 2xl:w-36"
          />
        </div>

        {/* Hamburger menu for smaller screens */}
        <div className="ml-4 lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="focus:outline-none"
            style={{ color: '#feeebe' }}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden mt-4 pb-4 px-4">
          <div className="flex flex-col space-y-3" style={{ color: '#feeebe' }}>
            <a
              href="/"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="/#about"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="/#major"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Dastaan-E-Rangmanch
            </a>
            <a
              href="/#fun"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Dastaan-E-Raunak
            </a>
            <a
              href="/gallery"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Dastaan-E-Yaadein
            </a>
            <a
              href="/team"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Our Team
            </a>
            <a
              href="/#contact"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </a>
            <a
              href="https://chitkara-navigation.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition ease-in-out duration-300"
              style={{ color: '#feeebe' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Navigation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


// import React, { useState } from 'react';

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <nav className="fixed top-4 left-4 right-4 z-[60] shadow-lg shadow-yellow-400 rounded-full px-6 py-3" style={{ fontFamily: "'Rye', serif", background: 'linear-gradient(90deg, #a70101 0%, #000000 90%)' }}>
//       <div className="container mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between lg:gap-3 xl:gap-4 2xl:gap-6">
//         {/* Left Logo Section */}
//         <div className="flex items-center w-[50%] sm:w-auto lg:w-auto lg:gap-2">
//           <div className="flex items-center md:hidden lg:hidden w-[20%] sm:w-auto">
//             <img
//               src="images/logos/chitkara.png"
//               alt="Chitkara Logo debug"
//               className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36"
//             />
//           </div>
//           <div className="flex items-center w-[60%] sm:w-auto lg:w-auto">
//             <img
//               src="/images/logos/rangrezz-virtical.png"
//               alt="Rangrezz Logo"
//               className="h-[2rem] sm:h-5 md:h-5 lg:h-10 xl:h-11 2xl:h-12"
//             />
//           </div>
//         </div>

//         {/* Center Navigation Links */}
//         <div className="hidden lg:flex lg:flex-1 lg:justify-center">
//           <div className="navlinks flex flex-row justify-center gap-1 lg:gap-2 xl:gap-3 2xl:gap-4 text-lg lg:text-[0.8rem] xl:text-[0.85rem] 2xl:text-[0.98rem] whitespace-nowrap" style={{ color: '#feeebe' }}>
//             <a
//               href="/"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Home
//             </a>
//             <a
//               href="/#about"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               About
//             </a>
//             <a
//               href="/hunar"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Dastaan-E-Tamasha
//             </a>
//             <a
//               href="/raunak"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Dastaan-E-RaunaQ
//             </a>

//             {/* <a
//               href="/khel"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Dastaan-E-Khel
//             </a> */}

//             <a
//               href="/yaadein"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Dastaan-E-Yaadein
//             </a>

//             {/* <a
//               href="/gallery"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Daastan-E-Alfaaz
//             </a> */}

//             <a
//               href="/team"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Our Team
//             </a>
//             <a
//               href="/#contact"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Contact Us
//             </a>
//             <a
//               href="https://chitkara-navigation.vercel.app/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="font-rye transition ease-in-out duration-300 transform hover:scale-110"
//               style={{ color: '#feeebe' }}
//             >
//               Navigation
//             </a>
//           </div>
//         </div>

//         {/* Right Logo Section for large screens */}
//         <div className="hidden md:flex items-center md:w-auto lg:w-auto lg:ml-2">
//         <img
//           src="/icons/chitkara.png"
//           alt="Chitkara Logo"
//           className="h-6 sm:h-8 md:h-10 lg:h-12 xl:h-11 2xl:h-12 w-auto transition-all duration-300"
//         />
//         </div>

//         {/* Hamburger menu for smaller screens */}
//         <div className="ml-4 lg:hidden">
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="focus:outline-none"
//             style={{ color: '#feeebe' }}
//             aria-label="Toggle menu"
//           >
//             <svg
//               className="w-6 h-6"
//               fill="none"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               {isMenuOpen ? (
//                 <path d="M6 18L18 6M6 6l12 12" />
//               ) : (
//                 <path d="M4 6h16M4 12h16M4 18h16" />
//               )}
//             </svg>
//           </button>
//         </div>
//       </div>

//       {isMenuOpen && (
//   <div
//     className="lg:hidden mt-4 p-4 bg-black bg-opacity-70 rounded-lg shadow-lg"
//     style={{
//       color: '#feeebe',
//       width: '360px',
//       height: '390px',
//       position: 'absolute',
//       left: '50%',
//       transform: 'translateX(-50%)',
//       top: '60px',  // adjust based on navbar height
//       // right: '1rem',  // align to right with some margin
//       display: 'flex',
//       flexWrap: 'wrap',
//       justifyContent: 'center',
//       alignContent: 'center',
//       gap: '10px',
//       zIndex: 40,
//     }}
//   >
//     {/* Links as buttons or anchors styled to fit */}
//     <a href="/" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       Home
//     </a>
//     <a href="/#about" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       About
//     </a>
//     <a href="/hunar" onClick={() => setIsMenuOpen(false)} className="w-full text-center hover:underline">
//       Dastaan-E-Tamasha
//     </a>
//     <a href="/raunak" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       Dastaan-E-RaunaQ
//     </a>
//     {/* <a href="/khel" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       Dastaan-E-Khel
//     </a> */}
//     <a href="/yaadein" onClick={() => setIsMenuOpen(false)} className="w-full text-center hover:underline">
//       Dastaan-E-Yaadein
//     </a>
//     <a href="/team" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       Our Team
//     </a>
//     <a href="/#contact" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//       Contact Us
//     </a>
//     <a
//       href="https://chitkara-navigation.vercel.app/"
//       target="_blank"
//       rel="noopener noreferrer"
//       onClick={() => setIsMenuOpen(false)}
//       className="w-1/2 text-center hover:underline"
//     >
//       Navigation
//     </a>
//     <a href="/files/brouchure1.pdf"
//     target="_blank"
//     rel="noopener noreferrer"
//     onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//     Brochure
//     </a>
//     <a href="/files/rulebook.pdf"
//     target="_blank"
//     rel="noopener noreferrer"
//     onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
//     RuleBook
//     </a>

//   </div>
// )}

//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-4 left-4 right-4 z-[60] shadow-lg shadow-yellow-400 rounded-full px-6 py-3"
      style={{ fontFamily: "'Rye', serif", background: 'linear-gradient(90deg, #a70101 0%, #000000 90%)' }}
    >
      <div className="container mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between lg:gap-3 xl:gap-4 2xl:gap-6">
        {/* Left Logo Section (unchanged) */}
        <div className="flex items-center w-[50%] sm:w-auto lg:w-auto lg:gap-2">
          <div className="flex items-center md:hidden lg:hidden w-[20%] sm:w-auto">
            <img
              src="images/logos/chitkara.png"
              alt="Chitkara Logo debug"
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
          <div
            className="
              navlinks flex flex-row justify-center
              gap-2 lg:gap-3 xl:gap-4 2xl:gap-5
              text-lg
              lg:text-[0.9rem] xl:text-[1rem] 2xl:text-[1.1rem]
              whitespace-nowrap
            "
            style={{ color: '#feeebe' }}
          >
            <a href="/" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Home
            </a>
            <a href="/#about" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              About
            </a>
            <a href="/hunar" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Dastaan-E-Rangmanch
            </a>
            <a href="/raunak" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Dastaan-E-Raunaq
            </a>
            {/* <a href="/khel" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Dastaan-E-Khel
            </a> */}
            <a href="/yaadein" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Dastaan-E-Yaadein
            </a>
            {/* <a href="/gallery" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Daastan-E-Alfaaz
            </a> */}
            <a href="/team" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
              Our Team
            </a>
            <a href="/#contact" className="font-rye transition ease-in-out duration-300 transform hover:scale-110" style={{ color: '#feeebe' }}>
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

        {/* Right Logo Section (unchanged) */}
        <div className="hidden md:flex items-center md:w-auto lg:w-auto lg:ml-2">
          <img
            src="/icons/chitkara.png"
            alt="Chitkara Logo"
            className="h-6 sm:h-8 md:h-10 lg:h-12 xl:h-11 2xl:h-12 w-auto transition-all duration-300"
          />
        </div>

        {/* Hamburger menu for smaller screens (unchanged) */}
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
              {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="lg:hidden mt-4 p-4 bg-black bg-opacity-70 rounded-lg shadow-lg"
          style={{
            color: '#feeebe',
            width: '360px',
            height: '390px',
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            top: '60px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignContent: 'center',
            gap: '10px',
            zIndex: 40,
          }}
        >
          <a href="/" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">Home</a>
          <a href="/#about" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">About</a>
          <a href="/hunar" onClick={() => setIsMenuOpen(false)} className="w-full text-center hover:underline">Dastaan-E-Rangmanch</a>
          <a href="/raunak" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">Dastaan-E-Raunaq</a>
          {/* <a href="/khel" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">Dastaan-E-Khel</a> */}
          <a href="/yaadein" onClick={() => setIsMenuOpen(false)} className="w-full text-center hover:underline">Dastaan-E-Yaadein</a>
          <a href="/team" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">Our Team</a>
          <a href="/#contact" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">Contact Us</a>
          <a
            href="https://chitkara-navigation.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="w-1/2 text-center hover:underline"
          >
            Navigation
          </a>
          <a href="/files/brouchure1.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
            Brochure
          </a>
          <a href="/files/rulebook.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="w-1/2 text-center hover:underline">
            RuleBook
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

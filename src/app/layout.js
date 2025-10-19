// 'use client';

import localFont from "next/font/local";
import "./globals.css";
import HamburgerMenu from "./components/Hamburger";
import Dropdown from "./components/dropdown";
// import { useRouter } from "next/router";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});


export default function RootLayout({ children }) {
  // const router = useRouter();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="sticky top-0 z-[30] w-full p-4 lg:py-4 lg:px-4 xl:px-6 2xl:px-8 bg-black shadow-md shadow-yellow-400">
          <div className="container mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between lg:gap-3 xl:gap-4 2xl:gap-6">
            {/* Left Logo Section */}
            <div className="flex items-center w-[50%] sm:w-auto lg:w-auto lg:gap-2">
            <div className="flex items-center md:hidden lg:hidden w-[30%] sm:w-auto">
              <img
                src="/images/logos/chitkara.png"
                alt="Rangrezz Logo"
                className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36"
              />
            </div>
            <div className="flex items-center w-[60%] sm:w-auto lg:w-auto">
              <img
                src="/images/logos/rangrezz-virtical.png"
                alt="Chitkara Logo"
                className="h-[2rem] sm:h-5 md:h-5 lg:h-10 xl:h-11 2xl:h-12"
              />
            </div>
            </div>

            {/* Center Navigation Links */}
            <div className="hidden lg:flex lg:flex-1 lg:justify-center">
              <div className="navlinks flex flex-row justify-center gap-[2rem] lg:gap-4 xl:gap-6 2xl:gap-8 text-lg lg:text-[0.9rem] xl:text-[0.95rem] 2xl:text-base text-white">
                <a
                  href="/"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Home
                </a>
                <a
                  href="/#about"      
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  About     
                </a>
                <a
                  href="/#major"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Dastaan-E-Rangmanch
                </a>
                <a
                  href="/#fun"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Dastaan-E-Raunak
                </a>
                <a
                  href="/gallery"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Dastaan-E-Yaadein
                </a>
                <a
                  href="/team"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Our Team
                </a>
                <a
                  href="/#contact"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Contact Us
                </a>
                <a
                  href="https://chitkara-navigation.vercel.app/"
                  target="_blank"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Navigation
                </a>
                {/* <Dropdown /> */}
              </div>
            </div>

            {/* Right Logo Section for large screens, Left for small screens */}
            <div className="hidden md:flex items-center md:w-auto lg:w-auto lg:ml-2">
              <img
                src="/icons/chitkara.png"
                alt="Rangrezz Logo"
                className="h-6 sm:h-8 md:h-10 lg:h-9 lg:w-28 xl:h-10 xl:w-32 2xl:h-11 2xl:w-36"
              />
              {/* Hamburger menu for smaller screens */}
            </div>
            <div className="ml-4 -mt-9 lg:hidden right-4 top-4">
                <HamburgerMenu />
              </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
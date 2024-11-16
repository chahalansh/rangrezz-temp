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
        <nav className="sticky top-0 z-[30] w-full p-4 bg-black shadow-md shadow-yellow-400">
          <div className="container mx-auto flex flex-wrap items-center justify-between">
            {/* Left Logo Section */}
            <div className="flex items-center w-[50%] sm:w-auto">
            <div className="flex items-center md:hidden lg:hidden w-[30%] sm:w-auto">
              <img
                src="/images/logos/chitkara.png"
                alt="Rangrezz Logo"
                className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36"
              />
            </div>
            <div className="flex items-center w-[60%] sm:w-auto">
              <img
                src="/images/logos/rangrezz-virtical.png"
                alt="Chitkara Logo"
                className="h-[2rem] sm:h-5 md:h-5 lg:h-11 "
              />
            </div>
            </div>

            {/* Center Navigation Links */}
            <div className="flex-1 flex justify-center hidden lg:block">
              <div className="navlinks flex flex-row justify-center gap-[2rem] text-lg text-white">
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
                  Zikr-E-Hunar
                </a>
                <a
                  href="/#fun"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Zikr-E-Masti
                </a>
                <a
                  href="/gallery"
                  className="transition ease-in-out duration-300 transform hover:scale-110"
                >
                  Zikr-E-Yaadein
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
                <Dropdown />
              </div>
            </div>

            {/* Right Logo Section for large screens, Left for small screens */}
            <div className="md:flex lg:flex items-center hidden w-[30%] sm:w-auto">
              <img
                src="/icons/chitkara.png"
                alt="Rangrezz Logo"
                className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36"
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
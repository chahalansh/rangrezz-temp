import localFont from "next/font/local";
import "./globals.css";
import HamburgerMenu from "./components/Hamburger";
import Dropdown from "./components/dropdown";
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

export const metadata = {
  title: "Rangrezz",
  description: " Zikr: The Language of Memories, The Stage of Expressions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="sticky top-0 z-[30] w-full p-4 bg-black shadow-md shadow-yellow-400">
          <div className="container mx-auto flex flex-wrap justify-between items-center">
            {/* Logo and Branding Section */}
            <span className="flex flex-row items-center w-full md:w-[20%] justify-start !sm:mt-2 !md:mt-4 !lg:mt-4 !xl:mt-4">
              {/* First Logo */}
              <img
                src="/images/logos/chitkara.png"
                alt="Chitkara Logo"
                className="h-[1.5rem] sm:h-4 md:h-4 lg:h-10 sm:mt-[-0.5rem] lg:mt-[-0.75rem]"
              />
              {/* Vertical Divider */}
              <svg
                width="2"
                height="40"
                viewBox="0 0 2 61"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden md:block sm:mx-2 mb-2"
              >
                <line
                  x1="1.09722"
                  y1="59.7638"
                  x2="1.09722"
                  y2="0.902737"
                  stroke="white"
                  strokeWidth="1.80556"
                  strokeLinecap="round"
                />
              </svg>
              {/* Second Logo */}
              <img
                src="/images/logos/rangrezz-virtical.png"
                alt="Rangrezz Logo"
                className="h-6 sm:h-8 md:h-10 lg:h-12 lg:w-36 mt-[-0.25rem] sm:mt-[-0.5rem] lg:mt-[-0.75rem]"
              />
            </span>

            {/* Navigation Links and Hamburger */}
            <span className="flex w-full md:w-[80%] justify-end items-center">
              {/* Hamburger menu for smaller screens */}
              <div className="absolute right-4 top-0 lg:hidden mt-[0.7rem]">
                <HamburgerMenu />
              </div>
              {/* Navigation links for larger screens */}
              <div className="navlinks hidden lg:flex flex-row justify-evenly gap-5 mr-6 mt-4 cursor-pointer text-lg text-yellow-400">
              <a href="" className="transition ease-in-out duration-300 transform hover:scale-110">
                Home
              </a>
              <a href="#about" className="transition ease-in-out duration-300 transform hover:scale-110">
                About
              </a>
              <a href="#major" className="transition ease-in-out duration-300 transform hover:scale-110">
                Major Events
              </a>
              <a href="#funevents" className="transition ease-in-out duration-300 transform hover:scale-110">
                Fun Events
              </a>
              <a href="#contact" className="transition ease-in-out duration-300 transform hover:scale-110">
                Contact Us
              </a>

                {/* <a className="bg-yellow-400 py-1 px-3 rounded-xl text-black">
                  Download RuleBook
                </a> */}
                <Dropdown />
              </div>
            </span>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}

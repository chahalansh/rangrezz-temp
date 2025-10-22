// 'use client'

// import React, { useEffect, useState } from "react"

// export default function ContactUs() {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-visible">
//       {/* Background image with top cropped */}
//       <div className="absolute inset-0 z-0 overflow-hidden">
//         <img
//           src="/images/aboutusbg - Copy.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//           style={{ objectPosition: 'center 20%' }} // crop top 20%
//         />
//       </div>

//       {/* Main content container */}
//       <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-8 min-h-screen">
        
//         {/* Scroll / Contact Info Section */}
//         <div className="relative w-full h-full mb-4 mt-20 sm:mt-24 md:mt-48">

//           {/* Desktop & Tablet - Scroll background */}
//           {!isMobile && (
//             <img
//               src="/images/scrollfinal.png"
//               alt="scroll background desktop"
//               className="w-full h-full object-contain"
//             />
//           )}

//           {/* Contact Info Overlay - only for desktop */}
//           {!isMobile && (
//             <div className="absolute inset-0 flex flex-col items-center justify-end px-4 sm:px-6 md:px-20 pb-12">
//               <h1 className="font-rye text-2xl sm:text-4xl md:text-[87px] text-[#8B0000] text-center mb-4 sm:mb-6">
//                 CONTACT US
//               </h1>

//               {/* Desktop Footer Image directly under overlay */}
//               <div className="w-full mt-0">
//                 <img
//                   src="/images/contact_footer.png"
//                   alt="contact footer"
//                   className="w-full object-contain"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Mobile view - show contactmobile.png with embedded text */}
//           {isMobile && (
//             <div className="w-full flex justify-center mt-4 sm:mt-8">
//               <img
//                 src="/images/contactmobile.png"
//                 alt="contact mobile"
//                 className="w-full max-w-[900px] object-contain"
//               />
//             </div>
//           )}

//         </div>

//         {/* Bottom Links - visible on all screens */}
//         <div className="w-full py-6 font-sans">
//           <div className="max-w-6xl mx-auto text-center">
//             <p className="text-black text-lg mb-4">
//               © {new Date().getFullYear()} Rangrezz. All rights reserved.
//             </p>
//             <div className="flex justify-center space-x-6 mb-4">
//               <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-300">
//                 <img src='/icons/black-instagram-icon.svg' className="w-8 pt-2 hover:-translate-y-2 transition duration-100" alt="Instagram" />
//               </a>
//               <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-300">
//                 <img src='/icons/icons8-facebook.svg' className="w-12 hover:-translate-y-2 transition duration-100" alt="Facebook" />
//               </a>
//               <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer" className="pt-2 text-black hover:text-gray-300">
//                 <img src='/icons/x.png' className="w-[35px] hover:-translate-y-2 transition duration-100" alt="X" />
//               </a>
//             </div>
//             <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-black text-sm">
//               <a href='https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64' target='_blank' rel='noopener noreferrer'>
//                 <p>Privacy Policy</p>
//               </a>
//               <a href='https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c' target='_blank' rel='noopener noreferrer'>
//                 <p>Terms of Service</p>
//               </a>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }


'use client'

import React, { useEffect, useState } from "react"

export default function ContactUs() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full bg-black overflow-visible">
      {/* Background image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/aboutusbg - Copy.png"
          alt="contact background"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 20%' }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-8 min-h-screen">

        {/* Contact section */}
        <div className="relative w-full h-full mb-4 mt-20 sm:mt-24 md:mt-48">

          {/* Desktop scroll background + overlay */}
          {!isMobile && (
            <>
              <img
                src="/images/contactfinallap.png"
                alt="scroll background desktop"
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end px-4 sm:px-6 md:px-20 pb-0">
                <h1 className="font-rye text-2xl sm:text-4xl md:text-[87px] text-[#8B0000] text-center mb-4 sm:mb-6">
                  CONTACT US
                </h1>
                <div className="w-full mt-0">
                  <img
                    src="/images/contact_footer.png"
                    alt="contact footer"
                    className="w-full object-contain"
                  />
                </div>
              </div>
            </>
          )}

          {/* Mobile view with enlarged contact image and heading */}
          {/* {isMobile && (
            <div className="w-full flex flex-col items-center justify-center mt-8 space-y-4">
              <h1 className="font-rye text-4xl text-[#8B0000] text-center">
                CONTACT US
              </h1>
              <img
                src="/images/contactmobile - Copy.png"
                alt="contact mobile"
                className="w-full max-w-[95%] h-auto object-cover"
              />
            </div>
          )}
        </div> */}

        {/* Mobile view - show contactmobile.png with embedded text */}
        {isMobile && (
            <div className="w-full flex flex-col items-center justify-center mt-14 sm:mt-8">
              <h1 className="font-rye text-4xl text-[#8B0000] text-center">
                CONTACT US
              </h1>
              <img
                src="/images/contactmobile_new.png"
                alt="contact mobile"
                className="object-contain"
                style={{ width: '250vw', maxWidth: 'none' }}
              />
            </div>
          )}
          </div>

        {/* Footer / bottom links */}
        <div className="w-full py-6 font-sans">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-black text-lg mb-4">
              © {new Date().getFullYear()} Rangrezz. All rights reserved.
            </p>
            <div className="flex justify-center space-x-6 mb-4">
              <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer">
                <img src='/icons/black-instagram-icon.svg' className="w-8 pt-2 hover:-translate-y-2 transition duration-100" alt="Instagram" />
              </a>
              <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer">
                <img src='/icons/icons8-facebook.svg' className="w-12 hover:-translate-y-2 transition duration-100" alt="Facebook" />
              </a>
              <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer">
                <img src='/icons/x.png' className="w-[35px] pt-2 hover:-translate-y-2 transition duration-100" alt="X" />
              </a>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-black text-sm">
              <a href='https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64' target='_blank' rel='noopener noreferrer'>
                <p>Privacy Policy</p>
              </a>
              <a href='https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c' target='_blank' rel='noopener noreferrer'>
                <p>Terms of Service</p>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

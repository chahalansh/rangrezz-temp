// 'use client'

// import React, { useEffect, useState } from "react"

// export default function Team() {
//   const [isMobile, setIsMobile] = useState(false);
//   const [fadeIn, setFadeIn] = useState(false); 

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

   
//     const timer = setTimeout(() => setFadeIn(true), 200);

//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, []);

//   return (
//     <div className="relative w-full bg-black overflow-visible">
//       {/* Background image */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/images/Background.png"
//           alt="rangmanch background"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Main content */}
//       <div
//         className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
//           isMobile ? "pt-24" : ""
//         } h-auto min-h-screen`}
//       >
//         {/* Title */}
//         <div className={`relative mb-8 ${isMobile ? "mt-8" : "mt-16"}`}>
//           <h1
//             className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
//               fadeIn ? "opacity-100" : "opacity-0"
//             } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
//             style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
//           >
//             THE FACES BEHIND RANGREZZ
//           </h1>
//         </div>

//         {/* Image Section - Team Member */}
//         {/* <div className="relative w-full flex justify-center items-center mt-8 px-4">
//           <img
//             src="/images/Team/new_2025/neelam_mam_new.png"
//             alt="Team Member"
//             className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-4/5" : "w-3/5 md:w-1/2"} max-w-2xl`}
//           />
//         </div> */}

//         {/* Image Section - Team Member with Details */}
//         <div className={`relative w-full flex ${isMobile ? "flex-col" : "flex-row"} justify-center items-center mt-3 px-4 gap-8`}>
//           <img
//             src="/images/Team/new_2025/neelam_mam_new.png"
//             alt="Team Member"
//             className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-3/5" : "w-1/4"} max-w-md`}
//           />
          
//           {/* Text and Social Links */}
//           <div className={`flex flex-col items-center ${isMobile ? "text-center" : "items-start"} gap-4 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//             Chancellor, Chitkara University
//             </h2>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//               Dr. Ashok K Chitkara
//             </h2>
            
            
//             {/* Social Media Icons */}
//             <div className="flex gap-6 mt-3">
//               <a href="https://www.instagram.com/neelamverma_11/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
//                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
//                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
//                 </svg>
//               </a>
//               <a href="https://www.linkedin.com/in/dr-neelam-verma-43581a79/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
//                   <rect x="2" y="9" width="4" height="12"></rect>
//                   <circle cx="4" cy="4" r="2"></circle>
//                 </svg>
//               </a>
//             </div>
//           </div>

          
//         </div>

//         <div className={`relative w-full flex ${isMobile ? "flex-col" : "flex-row"} justify-center items-center mt-3 px-4 gap-8`}>
//           <img
//             src="/images/Team/new_2025/neelam_mam_new.png"
//             alt="Team Member"
//             className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-3/5" : "w-1/4"} max-w-md`}
//           />
          
//           {/* Text and Social Links */}
//           <div className={`flex flex-col items-center ${isMobile ? "text-center" : "items-start"} gap-4 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//             Pro-Chancellor, Chitkara University
//             </h2>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//             Dr. Madhu Chitkara
//             </h2>
            
            
//             {/* Social Media Icons */}
//             <div className="flex gap-6 mt-3">
//               <a href="https://www.instagram.com/neelamverma_11/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
//                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
//                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
//                 </svg>
//               </a>
//               <a href="https://www.linkedin.com/in/dr-neelam-verma-43581a79/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
//                   <rect x="2" y="9" width="4" height="12"></rect>
//                   <circle cx="4" cy="4" r="2"></circle>
//                 </svg>
//               </a>
//             </div>
//           </div>

          
//         </div>

//         <div className={`relative w-full flex ${isMobile ? "flex-col" : "flex-row"} justify-center items-center mt-3 px-4 gap-8`}>
//           <img
//             src="/images/Team/new_2025/neelam_mam_new.png"
//             alt="Team Member"
//             className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-3/5" : "w-1/4"} max-w-md`}
//           />
          
//           {/* Text and Social Links */}
//           <div className={`flex flex-col items-center ${isMobile ? "text-center" : "items-start"} gap-4 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//               Vice President
//             </h2>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//               Mohit Chitkara
//             </h2>
            
            
//             {/* Social Media Icons */}
//             <div className="flex gap-6 mt-3">
//               <a href="https://www.instagram.com/neelamverma_11/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
//                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
//                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
//                 </svg>
//               </a>
//               <a href="https://www.linkedin.com/in/dr-neelam-verma-43581a79/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
//                   <rect x="2" y="9" width="4" height="12"></rect>
//                   <circle cx="4" cy="4" r="2"></circle>
//                 </svg>
//               </a>
//             </div>
//           </div>

          
//         </div>

//         <div className={`relative w-full flex ${isMobile ? "flex-col" : "flex-row"} justify-center items-center mt-3 px-4 gap-8`}>
//           <img
//             src="/images/Team/new_2025/neelam_mam_new.png"
//             alt="Team Member"
//             className={`transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"} ${isMobile ? "w-3/5" : "w-1/4"} max-w-md`}
//           />
          
//           {/* Text and Social Links */}
//           <div className={`flex flex-col items-center ${isMobile ? "text-center" : "items-start"} gap-4 transition-opacity duration-1000 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//               Organizing Chairperson
//             </h2>
//             <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)', wordSpacing: '0.1em' }}>
//               Dr. Neelam Verma
//             </h2>
            
            
//             {/* Social Media Icons */}
//             <div className="flex gap-6 mt-3">
//               <a href="https://www.instagram.com/neelamverma_11/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
//                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
//                   <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
//                 </svg>
//               </a>
//               <a href="https://www.linkedin.com/in/dr-neelam-verma-43581a79/" target="_blank" rel="noopener noreferrer" className="text-[#00000] hover:text-red-700 transition-colors">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
//                   <rect x="2" y="9" width="4" height="12"></rect>
//                   <circle cx="4" cy="4" r="2"></circle>
//                 </svg>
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

export default function Team() {
  const [isMobile, setIsMobile] = useState(false);
  const [fadeIn, setFadeIn] = useState(false); 

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const timer = setTimeout(() => setFadeIn(true), 200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Team data for reuse
  const teamMembers = [
    {
      title: "Chancellor, Chitkara University",
      name: "Dr. Ashok K Chitkara",
      img: "/images/Team/new_2025/neelam_mam_new.png",
      instagram: "https://www.instagram.com/neelamverma_11/",
      linkedin: "https://www.linkedin.com/in/dr-neelam-verma-43581a79/",
    },
    {
      title: "Pro-Chancellor, Chitkara University",
      name: "Dr. Madhu Chitkara",
      img: "/images/Team/new_2025/neelam_mam_new.png",
      instagram: "https://www.instagram.com/neelamverma_11/",
      linkedin: "https://www.linkedin.com/in/dr-neelam-verma-43581a79/",
    },
    {
      title: "Vice President",
      name: "Mohit Chitkara",
      img: "/images/Team/new_2025/neelam_mam_new.png",
      instagram: "https://www.instagram.com/neelamverma_11/",
      linkedin: "https://www.linkedin.com/in/dr-neelam-verma-43581a79/",
    },
    {
      title: "Organizing Chairperson",
      name: "Dr. Neelam Verma",
      img: "/images/Team/new_2025/neelam_mam_new.png",
      instagram: "https://www.instagram.com/neelamverma_11/",
      linkedin: "https://www.linkedin.com/in/dr-neelam-verma-43581a79/",
    },
  ];

  return (
    <div className="relative w-full bg-black overflow-visible">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/Background.png"
          alt="rangmanch background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main content */}
      <div
        className={`relative z-20 w-full min-h-screen flex flex-col items-center justify-start pt-12 ${
          isMobile ? "pt-24" : ""
        } h-auto min-h-screen`}
      >
        {/* Title */}
        <div className={`relative mb-8 ${isMobile ? "mt-8" : "mt-16"}`}>
          <h1
            className={`font-rye text-[#8B0000] text-center tracking-wider transition-opacity duration-1000 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px] whitespace-nowrap"}`}
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            THE FACES BEHIND RANGREZZ
          </h1>
        </div>

        {/* Team Members */}
        <div className="w-full flex flex-col items-center gap-10 pb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`relative w-full grid ${
                isMobile ? "grid-cols-1" : "grid-cols-[auto_1fr]"
              } justify-center items-center mt-3 px-4 gap-8`}
            >
              {/* Image Column */}
              <div className="flex justify-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className={`transition-opacity duration-1000 ${
                    fadeIn ? "opacity-100" : "opacity-0"
                  } ${
                    isMobile
                      ? "w-4/5"   // same as old mobile size
                      : "w-3/5 md:w-1/2 lg:w-1/2" // same as original desktop scaling
                  } max-w-2xl`}
                />
              </div>

              {/* Text Column */}
              <div
                className={`flex flex-col ${
                  isMobile ? "items-center text-center" : "items-start"
                } gap-4 transition-opacity duration-1000 ${
                  fadeIn ? "opacity-100" : "opacity-0"
                }`}
              >
                <h2
                  className="font-rye text-[#8B0000] text-3xl md:text-4xl"
                  style={{
                    textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                    wordSpacing: "0.1em",
                  }}
                >
                  {member.title}
                </h2>
                <h2
                  className="font-rye text-[#8B0000] text-3xl md:text-4xl"
                  style={{
                    textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                    wordSpacing: "0.1em",
                  }}
                >
                  {member.name}
                </h2>

                {/* Social Media Icons */}
                <div className="flex gap-6 mt-3">
                  {/* Instagram */}
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00000] hover:text-red-700 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00000] hover:text-red-700 transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

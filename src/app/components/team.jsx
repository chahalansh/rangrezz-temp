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

  // Core team data
  const teamMembers = [
    {
      title: "Chancellor, Chitkara University",
      name: "Dr. Ashok K Chitkara",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      title: "Pro-Chancellor, Chitkara University",
      name: "Dr. Madhu Chitkara",
      img: "/images/Team/new_2025/madhumam.jpeg",
    },
    {
      title: "Vice President, Chitkara University",
      name: "Mr. Mohit Chitkara",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      title: "Vice President, Chitkara University",
      name: "Dr. Sandeep Sharma",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      title: "Vice President, Chitkara University",
      name: "Dr. Rakesh Sharma",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      title: "Organizing Chairperson",
      name: "Dr. Neelam Verma",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
  ];

  const facultyCo = [
    {
      name: "Mr. Sunil",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      name: "Dr. Saksham Sahni",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      name: "Ms. Simran",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      name: "Mr. Kundan",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      name: "Mr. Manav",
      img: "/images/Team/amisha.png",
    },
    {
      name: "Mr. Parikshit",
      img: "/images/Team/amisha.png",
    },    {
      name: "Mr. Madhav",
      img: "/images/Team/amisha.png",
    },    {
      name: "Mr. Aadarsh",
      img: "/images/Team/amisha.png",
    },
    {
      name: "Mr. Vikram",
      img: "/images/Team/amisha.png",
    },
    {
      name: "Mr. Khyat",
      img: "/images/Team/amisha.png",
    },
    {
      name: "Ms. Gurleen",
      img: "/images/Team/amisha.png",
    },
    
  ];

  const stLeads = [
    {
      name: "Ansh Chahal",
      title: "Fest Head",
      img: "/images/team_members_svg/teammembers/ansh_fh.svg",
      linkedin: "https://www.linkedin.com/in/aarav-sharma",
    },
    {
      name: "Ms. Manya Rajput",
      title: "Fest Head",
      img: "/images/team_members_svg/teammembers/manya_fh.svg",
      linkedin: "https://www.linkedin.com/in/priya-verma",
    },

  ];

  const pres = [
    {
      name: "Mukul Garg",
      title: "C2S2 President",
      img: "/images/team_members_svg/teammembers/mukul.svg",
      linkedin: "https://www.linkedin.com/in/rohan-singh",
    },
  ];


  const strMan = [
    {
      name: "Aman",
      img: "/images/team_members_svg/teammembers/aman_str.svg",
    },
    {
      name: "Khushi",
      img: "/images/team_members_svg/teammembers/khushi_str.svg",
    },
    {
      name: "Ms. Parneet Kaur",
      img: "/images/team_members_svg/teammembers/parneet_str.svg",
    },
    {
      name: "Parth Mehta",
      img: "/images/team_members_svg/teammembers/parth_str.svg",
    },



  ];


  // Media team data
  const promoTeam = [
    {
      name: "Dishant Singla",
      img: "/images/team_members_svg/teammembers/dishant_promo.svg",
    },
    {
      name: "Divyanshu Mehta",
      img: "/images/team_members_svg/teammembers/diyanshu_promo.svg",
    },
    {
      name: "Harshil Mahajan",
      img: "/images/team_members_svg/teammembers/harshil_promo.svg",
    },
    {
      name: "Ishika Chopra",
      img: "/images/team_members_svg/teammembers/ishika_promo.svg",
    },
    {
      name: "Kaavy Gambhir",
      img: "/images/team_members_svg/teammembers/kaavy_promo.svg",
    },
    {
      name: "Kunwarpreet Singh",
      img: "/images/team_members_svg/teammembers/kunwarpreet_promo.svg",
    },
    {
      name: "Lakshay",
      img: "/images/Team/amisha.png",
    },
    {
      name: "Nida Gulzar",
      img: "/images/team_members_svg/teammembers/nida_promo.svg",
    },
    {
      name: "Sajal Khan",
      img: "/images/team_members_svg/teammembers/sajal_promo.svg",
    },
    
    
    
  ];

  const inVal = [
    {
      name: "Aavishka",
      img: "/images/team_members_svg/teammembers/aavishka_iv.svg",
    },
    {
      name: "Jaskirat",
      img: "/images/team_members_svg/teammembers/kirat_iv.svg",
    },
  ];

  const graph = [
    {
      name: "Aditi Saini",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      name: "Arshia Sharma",
      img: "/images/team_members_svg/teammembers/arshia_gd.svg",
    },
    {
      name: "Deetya Rupani",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      name: "Jai Rohila",
      img: "/images/team_members_svg/teammembers/jai_gd.svg",
    },
    {
      name: "Kashvi Kalra",
      img: "/images/Team/new_2025/neelam_mam_new.png",
    },
    {
      name: "Mudit Singla",
      img: "/images/team_members_svg/teammembers/mudit_gd.svg",
    },
    
  ];

  const web = [
    {
      name: "Goyam Jain",
      img: "/images/team_members_svg/teammembers/goyam_web.svg",
    },
    {
      name: "Poorvika Grover",
      img: "/images/team_members_svg/teammembers/poorvika_web.svg",
    },
    {
      name: "Rachit Goyal",
      img: "/images/team_members_svg/teammembers/rachit_web.svg",
    },
    
  ];

  const media = [
    {
      name: "Aagnya",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      name: "Abhinav",
      img: "/images/team_members_svg/teammembers/abhinav_media.svg",
    },
    {
      name: "Dilshan singh Virk",
      img: "/images/team_members_svg/teammembers/dilshan_media.svg",
    },
    {
      name: "Dushyant",
      img: "/images/team_members_svg/teammembers/dushyant_medi.svg",
    },
    {
      name: "Jagjot Singh",
      img: "/images/team_members_svg/teammembers/jagjot_media.svg",
    },
    {
      name: "Kanan",
      img: "/images/team_members_svg/teammembers/kanan_media.svg",
    },
    {
      name: "Yuvraj",
      img: "/images/team_members_svg/teammembers/yuvraj_media.svg",
    },
    
  ];


  const hosp = [
    {
      name: "Amisha Pundir",
      img: "/images/team_members_svg/teammembers/amisha_hosp.svg",
    },
    {
      name: "Arsh Sharma",
      img: "/images/team_members_svg/teammembers/arsh_hosp.svg",
    },
    {
      name: "Deepanshu Garg",
      img: "/images/team_members_svg/teammembers/deepnshu_hosp.svg",
    },

    {
      name: "Divyedeep Bishnoi",
      img: "/images/team_members_svg/teammembers/divyedeep_hosp.svg",
    },
    {
      name: "Diya Ghai",
      img: "/images/team_members_svg/teammembers/diya_hosp.svg",
    },
    {
      name: "Harshita Singla",
      img: "/images/team_members_svg/teammembers/harshita_hosp.svg",
    },
    {
      name: "Lavleen Sahoo",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      name: "Nitin Kumar",
      img: "/images/team_members_svg/teammembers/nitin_hosp.svg",
    },
    {
      name: "Pragya Paliwal",
      img: "/images/Team/new_2025/ashoksir.jpeg",
    },
    {
      name: "Shefali Sachdeva",
      img: "/images/team_members_svg/teammembers/shefali_hosp.svg",
    },
    {
      name: "Tansihque Maini",
      img: "/images/team_members_svg/teammembers/Tanishque_hosp.svg",
    },
    
  ];

  const cat = [
    {
      name: "Pranjan Gupta",
      img: "/images/team_members_svg/teammembers/pranjan_cat.svg",
    },
  ];


  const log = [
    {
      name: "Aaryan Verma",
      img: "/images/team_members_svg/teammembers/aaryan_logistics.svg",
    },
    {
      name: "Mitansh Kaushal",
      img: "/images/team_members_svg/teammembers/mtansh_log.svg",
    },
    {
      name: "Rudraksh Khurana",
      img: "/images/team_members_svg/teammembers/rudraksh_log.svg",
    },
    {
      name: "Vaibhav Kochar",
      img: "/images/team_members_svg/teammembers/vaibhav_log.svg",
    },
    
  ];

  return (
    <div className="relative w-full bg-black overflow-visible">
      {/* Background image */}
      <div
  className="absolute inset-0 z-0 bg-top bg-repeat-y"
  style={{
    backgroundImage: "url('/images/Background.png')",
    backgroundSize: "100% auto",   // Keeps width fixed, height repeats naturally
  }}
></div>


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
            } ${isMobile ? "text-4xl px-4" : "text-5xl md:text-[70px]"}`}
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
                    fadeIn ? "opacity-100 rounded-full" : "opacity-0"
                  } ${
                    isMobile
                      ? "w-4/5"
                      : "w-3/5 md:w-1/2 lg:w-1/2"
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
                <h2 className="font-rye text-[#8B0000] text-3xl md:text-4xl">
                  {member.name}
                </h2>
                <h2 className="font-serif text-[#8B0000] text-3xl md:text-4xl">
                  {member.title}
                </h2>

                {/* LinkedIn */}
                <div className="flex gap-4 mt-3">
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty cooridinators SECTION */}
        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            FACULTY COORDINATORS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {facultyCo.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[320px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-80 h-80 rounded-full object-cover border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>
                {/* <p className="text-[#8B0000] text-sm mb-2">{member.title}</p> */}

              </div>
            ))}
          </div>
        </div>

                {/* Student leads  SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            FEST HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {stLeads.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[320px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-80 h-80 object-contain bg-[#F2F0EF] rounded-full border-4 border-[#8B0000] mb-4"
                  style={{ display: 'block' }}
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>
                {/* <p className="text-[#8B0000] text-sm mb-2">{member.title}</p> */}

              </div>
            ))}
          </div>
        </div>

                        {/* Student leads  SECTION */}
                        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            C2S2 PRESIDENT / TECHNICAL ADVISOR
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {pres.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 object-cover bg-[#F2F0EF] rounded-full border-4 border-[#8B0000] mb-4"
                  style={{ display: 'block' }}
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>
                {/* <p className="text-[#8B0000] text-sm mb-2">{member.title}</p> */}

              </div>
            ))}
          </div>
        </div>

                        {/* STrategy Manager  SECTION */}
                        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            STRATEGY MANAGERS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {strMan.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full bg-[#F2F0EF] object-contain border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>


                {/* promo TEAM SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            PROMOTIONS HEAD
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {promoTeam.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                {/* inaugraral TEAM SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            INAUGRAL AND VALEDICTORY HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {inVal.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                        {/* Graphics TEAM SECTION */}
                        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            GRAPHICS HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {graph.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                                {/* web TEAM SECTION */}
                                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            WEB DEVELOPERS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {web.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>


                {/* MEDIA TEAM SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            MEDIA HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {media.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                {/* Hospitality TEAM SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            HOSPITALITY HEADS 
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {hosp.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                {/* catalogue TEAM SECTION */}
                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            CATALOGUE HEAD
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {cat.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>

                        {/* logistics TEAM SECTION */}
                        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            LOGISTICS HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {log.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[220px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-64 h-64 rounded-full object-contain bg-[#F2F0EF] bg-[#F2F0EF] border-4 border-[#8B0000] mb-4"
                />
                <h3 className="font-rye text-[#8B0000] text-xl">{member.name}</h3>

              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
}

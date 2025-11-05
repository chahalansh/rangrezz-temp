'use client'

import { Bokor } from "next/font/google";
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
      img: "/images/Team/new_2025/mohit.png",
    },
    {
      title: "Vice Chancellor, Chitkara University",
      name: "Dr. Sandhir Sharma",
      img: "/images/Team/new_2025/sandhir.png",
    },
    {
      title: "Registrar, Chitkara University",
      name: "Lt Col (Dr) Rakesh Sharma (Retd)",
      img: "/images/Team/new_2025/rakesh.jpg",
    },
    {
      title: "Organising Chairperson\n Dean, OSA & Programme Coordinator, NSS, Chitkara University, Punjab",
      name: "Dr. Neelam Verma",
      img: "/images/Team/new_2025/neelam.png",
    },
  ];

  const facultyCo = [
    {
      name: "Mr. Sunil Madaan",
      img: "/images/osastaff/sunil.png",
    },
    {
      name: "Dr. Saksham Sahni",
      img: "/images/osastaff/saksham.png",
    },
    {
      name: "Ms. Gursimran Chauhan",
      img: "/images/osastaff/gursimran.png",
    },
    {
      name: "Mr. Kundan",
      img: "/images/Team/avatar.png",
    },
    {
      name: "Mr. Manav Bhagat",
      img: "/images/osastaff/manav.png",
    },
    {
      name: "Mr. Parikshit",
      img: "/images/osastaff/Parikshit_.png",
    },    {
      name: "Mr. Madhav Panchal",
      img: "/images/osastaff/madhav.png",
    },    {
      name: "Mr. Aadarsh Kumar",
      img: "/images/osastaff/aadarsh.png",
    },
    {
      name: "Mr. Vikram Sharma",
      img: "/images/osastaff/vikram.png",
    },
    {
      name: "Mr. Khayat Sharma",
      img: "/images/Team/avatar.png",
    },
    {
      name: "Ms. Gurleen Kaur",
      img: "/images/Team/avatar.png",
    },
    {
      name: "Mr. Llywellyn Sana Thaoroijam",
      img: "/images/osastaff/sana.png",
    },
    
  ];

  const stLeads = [
    {
      name: "Ansh Chahal",
      title: "Fest Head",
      img: "/images/team_members_svg/webph/ansh_fh.webp",
      linkedin: "https://www.linkedin.com/in/aarav-sharma",
    },
    {
      name: "Manya Rajput",
      title: "Fest Head",
      img: "/images/team_members_svg/webph/manya_fh.webp",
      linkedin: "https://www.linkedin.com/in/priya-verma",
    },

  ];

  const pres = [
    {
      name: "Mukul Garg",
      title: "C2S2 President",
      img: "/images/team_members_svg/webph/mukul.webp",
      linkedin: "https://www.linkedin.com/in/rohan-singh",
    },
  ];


  const strMan = [
    {
      name: "Aman Vashishtha",
      img: "/images/team_members_svg/webph/aman_str.webp",
    },
    {
      name: "Khushi",
      img: "/images/team_members_svg/webph/khushi_str.webp",
    },
    {
      name: "Parneet Kaur",
      img: "/images/team_members_svg/webph/parneet_str.webp",
    },
    {
      name: "Parth Mehta",
      img: "/images/team_members_svg/webph/parth_str.webp",
    },



  ];


  // Media team data
  const promoTeam = [
    {
      name: "Dishant Singla",
      img: "/images/team_members_svg/webph/dishant_promo.webp",
    },
    {
      name: "Divyanshu Mehta",
      img: "/images/team_members_svg/webph/divyanshu_promo.webp",
    },
    {
      name: "Harshil Mahajan",
      img: "/images/team_members_svg/webph/harshil_promo.webp",
    },
    {
      name: "Ishika Chopra",
      img: "/images/team_members_svg/webph/ishika_promo.webp",
    },
    {
      name: "Kaavy Gambhir",
      img: "/images/team_members_svg/webph/kaavy_promo.webp",
    },
    {
      name: "Kunwarpreet Singh",
      img: "/images/team_members_svg/webph/kunwarpreet_promo.webp",
    },
    {
      name: "Lakshay Sharma",
      img: "/images/team_members_svg/webph/lakshay_promo.webp",
    },
    {
      name: "Nida Gulzar",
      img: "/images/team_members_svg/webph/nida_promo.webp",
    },
    {
      name: "Sajal Khan",
      img: "/images/team_members_svg/webph/sajal_promo.webp",
    },
    
    
    
  ];

  const inVal = [
    {
      name: "Aavishka",
      img: "/images/team_members_svg/webph/aavishka_iv.webp",
    },
    {
      name: "Jaskirat Kaur",
      img: "/images/team_members_svg/webph/kirat_iv.webp",
    },
  ];

  const graph = [
    {
      name: "Aditi Saini",
      img: "/images/team_members_svg/webph/aditi_gd.webp",
    },
    {
      name: "Arshia Sharma",
      img: "/images/team_members_svg/webph/arshia_gd.webp",
    },
    {
      name: "Deetya Rupani",
      img: "/images/team_members_svg/webph/deetya_gd.webp",
    },
    {
      name: "Jai Rohilla",
      img: "/images/team_members_svg/webph/jai_gd.webp",
    },
    {
      name: "Kashvi Kalra",
      img: "/images/Team/avatar.png",
    },
    {
      name: "Mudit Singla",
      img: "/images/team_members_svg/webph/mudit_gd.webp",
    },
    
  ];

  const web = [
    {
      name: "Goyam Jain",
      img: "/images/team_members_svg/webph/goyam_web.webp",
    },
    {
      name: "Poorvika Grover",
      img: "/images/team_members_svg/webph/poorvika_web.webp",
    },
    {
      name: "Rachit Goyal",
      img: "/images/team_members_svg/webph/rachit_web.webp",
    },
    
  ];

  const media = [
    {
      name: "Aagnya",
      img: "/images/team_members_svg/webph/aagnya_media.webp",
    },
    {
      name: "Abhinav",
      img: "/images/team_members_svg/webph/abhinav_media.webp",
    },
    {
      name: "Dilshan singh Virk",
      img: "/images/team_members_svg/webph/dilshan_media.webp",
    },
    {
      name: "Dushyant",
      img: "/images/team_members_svg/webph/dushyant_medi.webp",
    },
    {
      name: "Jagjot Singh",
      img: "/images/team_members_svg/webph/jagjot_media.webp",
    },
    {
      name: "Kanan",
      img: "/images/team_members_svg/webph/kanan_media.webp",
    },
    {
      name: "Yuvraj",
      img: "/images/team_members_svg/webph/yuvraj_media.webp",
    },
    
  ];


  const hosp = [
    {
      name: "Amisha Pundir",
      img: "/images/team_members_svg/webph/amisha_hosp.webp",
    },
    {
      name: "Arsh Sharma",
      img: "/images/team_members_svg/webph/arsh_hosp.webp",
    },
    {
      name: "Deepanshu Garg",
      img: "/images/team_members_svg/webph/deepnshu_hosp.webp",
    },

    {
      name: "Divyedeep Bishnoi",
      img: "/images/team_members_svg/webph/divyedeep_hosp.webp",
    },
    {
      name: "Diya Ghai",
      img: "/images/team_members_svg/webph/diya_hosp.webp",
    },
    {
      name: "Harshita Singla",
      img: "/images/team_members_svg/webph/harshita_hosp.webp",
    },
    {
      name: "Lavleen Sahoo",
      img: "/images/Team/lavellen_hosp.png",
    },
    {
      name: "Nitin Kumar",
      img: "/images/team_members_svg/webph/nitin_hosp.webp",
    },
    {
      name: "Pragya Paliwal",
      img: "/images/Team/pragya_hosp.png",
    },
    {
      name: "Shefali Sachdeva",
      img: "/images/team_members_svg/webph/shefali_hosp.webp",
    },
    {
      name: "Tansihque Maini",
      img: "/images/team_members_svg/webph/Tanishque_hosp.webp",
    },
    
  ];

  const cat = [
    {
      name: "Pranjan Gupta",
      img: "/images/team_members_svg/webph/pranjan_cat.webp",
    },
  ];


  const log = [
    {
      name: "Aaryan Verma",
      img: "/images/team_members_svg/webph/aaryan_logistics.webp",
    },
    {
      name: "Mitansh Kaushal",
      img: "/images/team_members_svg/webph/mtansh_log.webp",
    },
    {
      name: "Rudraksh Khurana",
      img: "/images/team_members_svg/webph/rudraksh_log.webp",
    },
    {
      name: "Vaibhav Kochar",
      img: "/images/team_members_svg/webph/vaibhav_log.webp",
    },
    
  ];

  const stlead = [
    {
      name: "Bhavya Singla",
      img: "/images/team_members_svg/webph/bhavya_sh.webp",
    },
    {
      name: "Harshit Sharma",
      img: "/images/team_members_svg/webph/harshil_sh.webp",
    },
  ];

  const enh = [
    {
      name: "Tarnnum Soni",
      img: "/images/team_members_svg/webph/tarnum.webp",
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
                <h2 className="font-serif text-[#8B0000] text-3xl md:text-4xl whitespace-pre-line">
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
                className="flex flex-col items-center text-center w-[360px] sm:w-[240px] md:w-[320px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-80 h-80 rounded-full bg-[#F2F0EF] object-cover border-4 border-[#8B0000] mb-4"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[320px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"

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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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

                                {/* Stage TEAM SECTION */}
                                <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            STAGE HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {stlead.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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

                                        {/* Stage TEAM SECTION */}
                                        <div className="w-full flex flex-col items-center pb-16 mt-8">
          <h2
            className="font-rye text-[#8B0000] text-center text-4xl md:text-5xl mb-10"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
          >
            ENGAGEMENT HEADS
          </h2>

          <div className="flex flex-wrap justify-center gap-10 px-6">
            {enh.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center w-[320px] sm:w-[240px] md:w-[260px] transition-transform duration-300 hover:scale-105"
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

      {/* Footer / bottom links */}
<div className="w-full py-4 font-sans relative z-30">
  <div className="max-w-6xl mx-auto text-center">
    <p className="text-black text-lg mb-4 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
      © {new Date().getFullYear()} Rangrezz. All rights reserved.
    </p>

    <div className="flex justify-center space-x-6 mb-4">
      <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/black-instagram-icon.svg"
          className="w-8 pt-2 hover:-translate-y-2 transition duration-100"
          alt="Instagram"
        />
      </a>
      <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/icons8-facebook.svg"
          className="w-12 hover:-translate-y-2 transition duration-100"
          alt="Facebook"
        />
      </a>
      <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer">
        <img
          src="/icons/x.png"
          className="w-[35px] pt-2 hover:-translate-y-2 transition duration-100"
          alt="X"
        />
      </a>
    </div>

    <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-black text-sm drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
      <a href="https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64" target="_blank" rel="noopener noreferrer">
        <p>Privacy Policy</p>
      </a>
      <a href="https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c" target="_blank" rel="noopener noreferrer">
        <p>Terms of Service</p>
      </a>
    </div>
  </div>
</div>
    </div>
  );
}



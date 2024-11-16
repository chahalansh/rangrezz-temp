import React from "react";

const Team = () => {
  const PromotionHeads = [
    {
      id: 1,
      Name: "Aditya Dubey",
      Position: "Promotion Head",
      image: "/images/Team/aditya.png",
      linkedin:
        "https://www.linkedin.com/in/aditya-dubey-145665246?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 17,
      Name: "Manav Puri",
      Position: "Promotion Head",
      image: "/images/Team/Manav.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 9,
      Name: "Tamanna Aneja",
      Position: "Promotion Head",
      image: "/images/Team/Tamanna.png",
      linkedin:
        "https://www.linkedin.com/in/tamanna-aneja-6629b329a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
    {
      id: 2,
      Name: "Noor Khanna",
      Position: "Promotion Head",
      image: "/images/Team/Noor.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 4,
      Name: "Prachi Sharma",
      Position: "Promotion Head",
      image: "/images/Team/Prachi.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 19,
      Name: "Mohit Chitkara",
      Position: "Promotion Head",
      image: "/images/Team/Mohit.png",
      linkedin:
        "https://www.linkedin.com/in/mohit-chitkara-241017282?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 29,
      Name: "Khushi",
      Position: "Promotion Head",
      image: "/images/Team/Khushi.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const DisciplineHeads = [
    {
      id: 3,
      Name: "Prateek Sharma",
      Position: "Discipline Head",
      image: "/images/Team/Prateek.png",
      linkedin:
        "https://www.linkedin.com/in/parteek-sharma-04709821b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
    {
      id: 4,
      Name: "Aryan Nandan",
      Position: "Discipline Head",
      image: "/images/Team/profile.png",
      linkedin: "https://www.linkedin.com/in/aryan-nadaan-b4013a2b2/",
      instagram: "",
    },
  ];

  const GraphicsHeads = [
    {
      id: 5,
      Name: "Pratham",
      Position: "Graphics Head",
      image: "/images/Team/Pratham.png",
      linkedin:
        "https://www.linkedin.com/in/prathamui?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 6,
      Name: "Samridhi",
      Position: "Graphics Head",
      image: "/images/Team/Samridhi_GD.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 15,
      Name: "Aryan Mahajan",
      Position: "Graphics Head",
      image: "/images/Team/Aryan.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const LogisticsHeads = [
    {
      id: 8,
      Name: "Sujal",
      Position: "Logistics Head",
      image: "/images/Team/Sujal.png",
      linkedin:
        "https://www.linkedin.com/in/sujal-goel-10282026b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 9,
      Name: "Abhishake Rana",
      Position: "Logistics Head",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/abhishek-rana-3467b7308?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
  ];

  const StrategyManagers = [
    {
      id: 10,
      Name: "Tejas Bansal",
      Position: "Strategy Manager",
      image: "/images/Team/Tejas.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 14,
      Name: "Ansh Chahal",
      Position: "Strategy Manager",
      image: "/images/Team/Ansh.png",
      linkedin: "https://www.linkedin.com/in/anshchahal/",
      instagram: "",
    },
    {
      id: 20,
      Name: "Shinepreet",
      Position: "Strategy Manager",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/shinepreet-kaur-9ab11b224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
  ];

  const WebDesigners = [
    {
      id: 7,
      Name: "Llywellyn Sana",
      Position: "Technical Head",
      image: "/images/Team/Sana.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 11,
      Name: "Vedansh Sharma",
      Position: "Web Development",
      image: "/images/Team/Vedansh.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 12,
      Name: "Adish Garg",
      Position: "Web Development",
      image: "/images/Team/Adish.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const MediaHeads = [
    {
      id: 13,
      Name: "Aganya",
      Position: "Media Head",
      image: "/images/Team/Aganya.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 14,
      Name: "Arsh",
      Position: "Media Head",
      image: "/images/Team/Arsh.png",
      linkedin:
        "https://www.linkedin.com/in/arsh-jain-3983b324a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
    {
      id: 15,
      Name: "Saksham",
      Position: "Media Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 16,
      Name: "Kanan",
      Position: "Media Head",
      image: "/images/Team/kanan.png",
      linkedin: "https://www.linkedin.com/in/kanan-1a105a2a7?trk=contact-info",
      instagram: "",
    },
  ];

  const CatalogueHeads = [
    {
      id: 16,
      Name: "Guransh Doel",
      Position: "Catalogue Head",
      image: "/images/Team/Guransh.png",
      linkedin: "https://www.linkedin.com/in/guranshdeol/",
      instagram: "",
    },
  ];

  const ContentWriters = [
    {
      id: 17,
      Name: "Jatin",
      Position: "Content Writer",
      image: "/images/Team/Jatin.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 18,
      Name: "Anterpreet",
      Position: "Content Writer",
      image: "/images/Team/Anterpreet.png",
      linkedin: "https://www.linkedin.com/in/anterpreetkaur09/",
      instagram: "",
    },
    {
      id: 19,
      Name: "Anushka",
      Position: "Content Writer",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/anushka-bhatnagar-a44bb1285?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      instagram: "",
    },
  ];

  const HospitalityHead = [
    {
      id: 1,
      Name: "Amisha",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/amisha-rawal-0b2988211?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 1,
      Name: "Ayush Tomar",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/ayush-tomar-5a613728b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
    {
      id: 1,
      Name: "Arsh Beri",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/arsh-beri-1a7938291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      instagram: "",
    },
  ];

  const InaugralHead = [
    {
      id: 1,
      Name: "Khayat Sharma",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
    {
      id: 2,
      Name: "Khushi",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const StageCoordinators = [
    {
      id: 1,
      Name: "Parth Mehta",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
      linkedin:
        "https://www.linkedin.com/in/parth-mehta-42370a2b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    },
    {
      id: 2,
      Name: "Tushar",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    },
    {
      id: 3,
      Name: "Toran",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
      linkedin: "http://www.linkedin.com/in/toran-arora-0ba376291",
    },
    {
      id: 2,
      Name: "Vanshika",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    },
  ];
  return (
    <>
      <section class="bg-black">
        <div class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
          <div class="mx-auto mb-8 max-w-screen-sm lg:mb-16">
            <h2 class="mb-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight font-bold text-gray-900 dark:text-white">
              The faces Behind Rangrezz
            </h2>
            {/* <p class="font-light text-gray-500 text-xl sm:text-2xl md:text-3xl lg:text-4xl dark:text-gray-400">
              The faces Behind Rangrezz
            </p> */}
          </div>
          <div className="">
            <div class="text-gray-500 dark:text-gray-400 flex flex-row justify-center items center gap-9 flex-wrap">
              <img
                className="mb-4 w-[20rem] h-[20rem] sm:w-[25rem] sm:h-[25rem] md:w-[30rem] md:h-[30rem] lg:w-[35rem] lg:h-[35rem] rounded-full object-cover"
                src="/images/Team/Neelam-Maam.png"
                alt="Dr. Neelam Verma"
              />
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Dr. Neelam Verma</a>
                </h3>
                <p className="text-2xl">Dean, OSA</p>
                {/* <p className="text-xl">Quote here</p> */}
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href="#"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-gray-900 hover:text-gray-900 dark:hover:text-white dark:text-gray-300"
                    ></a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-[#ea4c89] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/instgram.svg"
                        alt=""
                        className="h-6 w-6"
                      />
                    </a>
                  </li>
                </ul>
              </span>
            </div>
            <div class="text-center text-gray-500 dark:text-gray-400 mt-14 flex flex-row items-center justify-center gap-9 flex-wrap">
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Dr. Saksham Sahni</a>
                </h3>
                <p className="text-2xl">Faculty Coordinator</p>
                {/* <p className="text-xl">Quote here</p> */}
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href="#"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-gray-900 hover:text-gray-900 dark:hover:text-white dark:text-gray-300"
                    ></a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-[#ea4c89] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/instgram.svg"
                        alt=""
                        className="h-6 w-6"
                      />
                    </a>
                  </li>
                </ul>
              </span>
              <img
                className="mb-4 w-[17rem] h-[17rem] sm:w-[22rem] sm:h-[22rem] md:w-[27rem] md:h-[27rem] lg:w-[32rem] lg:h-[32rem] rounded-full object-cover"
                src="/images/Team/profile.png"
                alt="Bonnie Avatar"
              />
            </div>
          </div>
          <div className="fest-heads flex flex-row justify-center items-center gap-20 mt-14 flex-wrap">
            <div class="text-gray-500 dark:text-gray-400 flex flex-row justify-center items center gap-9 flex-wrap">
              <img
                className="mb-4 w-[20rem] h-[20rem] rounded-full object-cover"
                src="/images/Team/Aadarsh.png"
                alt="Bonnie Avatar"
              />
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Agyat Aadarsh</a>
                </h3>
                <p className="text-xl">Fest Head</p>
                <p className="text-lg"></p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href="#"
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-gray-900 hover:text-gray-900 dark:hover:text-white dark:text-gray-300"
                    ></a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-[#ea4c89] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/instgram.svg"
                        alt=""
                        className="h-6 w-6"
                      />
                    </a>
                  </li>
                </ul>
              </span>
            </div>
            <div class="text-gray-500 dark:text-gray-400 flex flex-row justify-center items center gap-9 flex-wrap">
              <img
                className="mb-4 w-[20rem] h-[20rem] rounded-full object-cover"
                src="/images/Team/Samridhi.png"
                alt="Samridhi"
              />
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Samridhi</a>
                </h3>
                <p className="text-xl">Feast Head</p>
                {/* <p className="text-lg">Quote here</p> */}
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/samridhi-kohli"
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-gray-900 hover:text-gray-900 dark:hover:text-white dark:text-gray-300"
                    ></a>
                  </li>
                  <li>
                    <a
                      href="#"
                      class="text-[#ea4c89] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/instgram.svg"
                        alt=""
                        className="h-6 w-6"
                      />
                    </a>
                  </li>
                </ul>
              </span>
            </div>
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {StrategyManagers.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul className="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      className="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {PromotionHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {WebDesigners.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {MediaHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {GraphicsHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {ContentWriters.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {LogisticsHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {DisciplineHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {CatalogueHeads.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {HospitalityHead.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {InaugralHead.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {StageCoordinators.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-[15rem] h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
                <ul class="flex justify-center mt-4 space-x-4">
                  <li>
                    <a
                      href={team.linkedin}
                      target="_blank"
                      class="text-[#39569c] hover:text-gray-900 dark:hover:text-white"
                    >
                      <img
                        src="/icons/linkedin.svg"
                        alt=""
                        className="w-5 h-5 hover:text-gray-900 dark:hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;

import React from "react";

const Team = () => {
  const PromotionHeads = [
    {
      id: 17,
      Name: "Manav Puri",
      Position: "Promotion Head",
      image: "/images/Team/Manav.png",
      linkedin: "",
      instagram: "",
    },{
      id: 9,
      Name: "Tamanna Aneja",
      Position: "Promotion Head",
      image: "/images/Team/Tamanna.png",
      linkedin: "",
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
    },{
      id: 19,
      Name: "Mohit Chitkara",
      Position: "Promotion Head",
      image: "/images/Team/Mohit.png",
      linkedin: "",
      instagram: "",
    },{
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
      linkedin: "",
      instagram: "",
    },
    {
      id: 4,
      Name: "Aryan Nandan",
      Position: "Discipline Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const GraphicsHeads = [
    {
      id: 5,
      Name: "Pratham",
      Position: "Graphics Head",
      image: "/images/Team/Pratham.png",
      linkedin: "",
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
      linkedin: "",
      instagram: "",
    }, {
      id: 9,
      Name: "Abhishake Rana",
      Position: "Logistics Head",
      image: "/images/Team/profile.png",
      linkedin: "",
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
      linkedin: "",
      instagram: "",
    },
    {
      id: 20,
      Name: "Shinepreet",
      Position: "Strategy Manager",
      image: "/images/Team/profile.png",
      linkedin: "",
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
      linkedin: "",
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
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const CatalogueHeads = [
    {
      id: 16,
      Name: "Guransh Doel",
      Position: "Catalogue Head",
      image: "/images/Team/Guransh.png",
      linkedin: "",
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
      linkedin: "",
      instagram: "",
    },
    {
      id: 19,
      Name: "Anushka",
      Position: "Content Writer",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    },
  ];

  const HospitalityHead = [
    {
      id: 1,
      Name: "Amisha",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    }, {
      id: 1,
      Name: "Ayush Tomar",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    }, {
      id: 1,
      Name: "Arsh Beri",
      Position: "Hospitality Head",
      image: "/images/Team/profile.png",
      linkedin: "",
      instagram: "",
    }
  ]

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
    }
  ]

  const StageCoordinators = [
    {
      id: 1,
      Name: "Parth Mehta",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    },
    {
      id: 2,
      Name: "Tushar",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    }, {
      id: 3,
      Name: "Toran",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    }, {
      id: 2,
      Name: "Vanshika",
      Position: "Stage Coordinator",
      image: "/images/Team/profile.png",
    },
  ]
  return (
    <>
      <section class="bg-black">
        <div class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
          <div class="mx-auto mb-8 max-w-screen-sm lg:mb-16">
            <h2 class="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
              Zikr-E-Pehchaan
            </h2>
            <p class="font-light text-gray-500 sm:text-xl dark:text-gray-400">
              The faces Behind Rangrezz
            </p>
          </div>
          <div className="">
            <div class="text-gray-500 dark:text-gray-400 flex flex-row justify-center items center gap-9 flex-wrap">
              <img
                className="mb-4 w-full h-full sm:w-[20rem] sm:h-[20rem] md:w-[25rem] md:h-[25rem] lg:w-[30rem] lg:h-[30rem] rounded-full"
                src="/images/Team/profile.png"
                alt="Dr. Neelam Verma"
              />
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Dr. Neelam Verma</a>
                </h3>
                <p className="text-2xl">Dean, OSA</p>
                <p className="text-xl">Quote here</p>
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
                <p className="text-xl">Quote here</p>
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
                className="mb-4 w-full h-full sm:w-[15rem] sm:h-[15rem] md:w-[20rem] md:h-[20rem] lg:w-[25rem] lg:h-[25rem] rounded-full"
                src="/images/Team/profile.png"
                alt="Bonnie Avatar"
              />
            </div>
          </div>
          <div className="fest-heads flex flex-row justify-center items-center gap-20 mt-14 flex-wrap">
            <div class="text-gray-500 dark:text-gray-400 flex flex-row justify-center items center gap-9 flex-wrap">
              <img
                className="mb-4 w-full h-full sm:w-[10rem] sm:h-[10rem] md:w-[15rem] md:h-[15rem] lg:w-[20rem] lg:h-[20rem] rounded-full"
                src="/images/aadarsh.png"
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
                className="mb-4 w-full h-full sm:w-[10rem] sm:h-[10rem] md:w-[15rem] md:h-[15rem] lg:w-[20rem] lg:h-[20rem] rounded-full object-cover"
                src="/images/Team/Samridhi.png"
                alt="Samridhi"
              />
              <span className="flex flex-col items-center justify-center">
                <h3 class="mb-1 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">Samridhi</a>
                </h3>
                <p className="text-xl">Feast Head</p>
                <p className="text-lg">Quote here</p>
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
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {StrategyManagers.map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-row flex-wrap items-center justify-center gap-10 mt-14">
            {LogisticsHeads .map((team) => (
              <div
                key={team.Name}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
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
                  className="mx-auto mb-4 sm:w-[5rem] sm:h-[5rem] md:w-[10rem] md:h-[10rem] lg:w-[15rem] lg:h-[15rem] rounded-full object-cover"
                  src={team.image}
                  alt={team.Name}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a href="#">{team.Name}</a>
                </h3>
                <p>{team.Position}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
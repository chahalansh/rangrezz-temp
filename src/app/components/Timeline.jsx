import React from "react";
import Link from "next/link";

const timelineData = [
    { year: "Rangrezz'16 →", content: "Let's take you to the vibrant journey of Rangrezz 2016 National theatre fest.", link: "/gallery/2016" },
    { year: "Rangrezz'17 →", content: "Experience the captivating highlights of Rangrezz 2017, a grand celebration of theatre arts.", link: "/gallery/2017" },
    { year: "Rangrezz'18 →", content: "Relive the unforgettable moments of Rangrezz 2018, a showcase of exceptional theatrical talent.", link: "/gallery/2018" },
    { year: "Rangrezz'19 →", content: "Join us in reminiscing Rangrezz 2019, a spectacular finale to an era of dramatic brilliance.", link: "/gallery/2019" },
     { year: "Rangrezz'24 →", content: "Join us in reminiscing Rangrezz 2024, Embracing the theme Zikr: The Language of Memories, The stage of Expressions.", link: "/gallery/2024" },
];

export default function Timeline() {
    return (
        <div className="timeline-container flex flex-col items-center">
            <div className="relative w-full md:w-1/2">
                {/* Timeline Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-yellow-500"></div>

                {/* Timeline Items */}
                {timelineData.map((item, index) => (
                    <Link href={item.link} key={index} className="w-full">
                        <div className="timeline-item mb-10 flex flex-col items-center md:items-start cursor-pointer">
                            <div
                                className={`timeline-content p-4 bg-yellow-500 shadow-lg rounded-lg w-11/12 md:w-1/2 hover:bg-yellow-400 transition duration-200 ${
                                    index % 2 === 0 ? "ml-0 md:ml-auto" : "ml-auto md:ml-0"
                                }`}
                            >
                                <h3 className="text-lg font-semibold text-black">{item.year}</h3>
                                <p className="text-black">{item.content}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

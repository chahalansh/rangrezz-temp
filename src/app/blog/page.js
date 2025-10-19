'use client';

import React, { useState } from 'react';

// Sample data array
const data = [
    {
        id: 1,
        title: "Rangrezz",
        description: "Dastaan: The Language of Memories, The Stage of Expressions",
        image: "/images/gallery/2k16-4.jpg",
        modalContent:
            "Chitkara University takes pride in its rich legacy and vibrant culture, inviting you to dive into the enchanting experience of Rangrezz 2024. As India's largest theatre festival, Rangrezz serves as a platform where memories transform into powerful performances. Here, emotions take center stage, and stories come to life, creating a unique tapestry of expression.",
        link: "",
        linkName: "",
    },
    {
        id: 2,
        title: "Gecko",
        description: "A type of lizard known for its adhesive toe pads.",
        image: "/images/gallery/2k16-3.jpg",
        modalContent:
            "Geckos are small, nocturnal reptiles that can climb smooth surfaces.",
        link: "https://rangrezz.chitkara.edu.in",
        linkName: "Learn More",
    },
    {
        id: 3,
        title: "Iguana",
        description: "A large, herbivorous lizard native to Central and South America.",
        image: "/images/gallery/2k16-1.jpg",
        modalContent:
            "Iguanas are popular as exotic pets but require special care and diet.",
        link: "",
        linkName: "",
    },
];

export default function Blog() {
    const [openModalId, setOpenModalId] = useState(null);

    const handleOpen = (id) => {
        setOpenModalId(id);
    };

    const handleClose = () => {
        setOpenModalId(null);
    };

    return (
        <div className="bg-black min-h-screen py-10">
            {/* Title */}
            <h2 className="text-center text-5xl font-extrabold text-white mb-12">
                Blog
            </h2>
            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className="bg-gray-800 shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
                        onClick={() => handleOpen(item.id)}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-40 object-cover"
                        />
                        <div className="p-6">
                            <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                            <p className="text-gray-300 mt-2">{item.description}</p>
                            <button
                                onClick={() => handleOpen(item.id)}
                                className="mt-4 inline-block text-indigo-400 font-semibold"
                            >
                                Read More
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {data.map((item) => (
                <div
                    key={item.id}
                    className={`fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center transition-all duration-300 ${
                        openModalId === item.id ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                >
                    <div className="bg-gray-900 w-11/12 max-w-lg rounded-lg shadow-xl overflow-hidden relative text-white">
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 z-10"
                        >
                            ✕
                        </button>

                        {/* Modal Heading */}
                        <div className="p-6">
                            <h3 className="text-2xl font-bold text-left">{item.title}</h3>
                        </div>

                        {/* Modal Image */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-60 object-cover"
                        />

                        {/* Modal Content */}
                        <div className="p-6">
                            <p className="mt-4">{item.modalContent}</p>
                            {item.link && item.linkName && (
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-4 text-indigo-400 font-semibold"
                                >
                                    {item.linkName}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

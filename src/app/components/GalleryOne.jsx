'use client';
import React, { useEffect, Suspense } from "react";
import { motion, useAnimation } from "framer-motion";

const images = [
    "/images/gallery/2k16-1.jpg",
    "/images/gallery/2k16-2.jpg",
    "/images/gallery/2k16-3.jpg",
    "/images/gallery/2k16-4.jpg",
    "/images/gallery/2k16-5.jpg",
    "/images/gallery/2k16-6.jpg",
    "/images/gallery/2k16-7.jpg",
    "/images/gallery/2k16-8.jpg",
    "/images/gallery/2k16-9.jpg",
    "/images/gallery/2k16-10.jpg",
    "/images/gallery/2k16-11.jpg",
    "/images/gallery/2k16-12.jpg",
];

export default function GalleryOne() {
    const controls = useAnimation();

    useEffect(() => {
        // Start the fade-in animation
        controls.start({
            opacity: 1,
            transition: { duration: 2 },
        });

        // Auto-scroll after the text fades in
        const timeout = setTimeout(() => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: "smooth",
            });
        }, 2000); // 1 second fade-in + 1 second delay

        return () => clearTimeout(timeout);
    }, [controls]);

    return (
        <>
            {/* Hero Section */}
            <section
                className="2016 h-[100vh] flex flex-col justify-center items-center"
                style={{
                    backgroundImage: "url('/images/black.png')",
                    backgroundAttachment: "fixed",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }}
            >
                <motion.h1
                    className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif"
                    initial={{ opacity: 0 }}
                    animate={controls}
                >
                    Rangrezz&apos;16
                </motion.h1>
            </section>

            {/* Gallery Section */}
            <section className="gallery-container p-4 md:p-8 bg-black">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((src, index) => (
                        <div key={index} className="gallery-item overflow-hidden rounded-lg shadow-lg">
                            <img
                                src={src}
                                alt={`Rangrezz 2016 - Image ${index + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

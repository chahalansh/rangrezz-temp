import React from "react";
import Timeline from "../components/Timeline";

export default function Gallery() {
    return (<>
        <section className="gallery" style={{ backgroundImage: "url('/images/black.png')", backgroundAttachment: "fixed",backgroundPosition: "center",backgroundSize: "cover"}}>
        <h1 className="heading text-center text-[4rem] md:text-[5rem] lg:text-[6rem] text-[#FFD700] font-serif">Dastaan-E-Yaadein</h1>
        <Timeline />
        </section>
    </>)
}
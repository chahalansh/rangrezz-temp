export default function Aboutus() {
    return(
               <>
            <div className="min-h-screen bg-black flex flex-col lg:flex-row justify-evenly gap-11 items-center" id="about">
                <span className="flex flex-col w-full lg:w-[40%] gap-4 lg:px-0">
                    <h1 className="heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-serif text-red-600">
                        About Us
                    </h1>
                    <p className="text-white text-justify text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
                        Lights, Drama, Rangrezz!
                        When the karvaan of memories unfurls, when every tale waits to be told… it is then you find yourself immersed in the theatre of moments, to celebrate, to remember, and to express.

                        Welcome to Rangrezz 2024, the stage where voices echo, stories breathe, and memories are woven into acts of art. Join us as we step into Zikr: The Language of Memories, The Stage of Expressions, where every expression, every performance, and every soul finds its voice. Prepare for an experience that celebrates the depth of the theatre, the joy of artistry, and the power of stories told and retold.
                    </p>
                </span>
                <div className="w-full lg:w-[40%] h-[80vh] sm:hidden md:block lg:block xl:block rounded-xl">
                    <img src="/images/logos/mask.png" className="h-[30rem]"/>
                </div>
            </div>
        </>
    );
    
}
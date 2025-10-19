// "use client";
// import { useEffect, useRef } from "react";

export default function Map() {
  // const mapRef = useRef(null);

  // useEffect(() => {
  //   const googleMapScript = document.createElement("script");
  //   googleMapScript.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY`;
  //   googleMapScript.async = true;
  //   window.document.body.appendChild(googleMapScript);

  //   googleMapScript.addEventListener("load", () => {
  //     const map = new window.google.maps.Map(mapRef.current, {
  //       center: { lat: 28.7041, lng: 77.1025 }, // Default location (can be changed)
  //       zoom: 14,
  //     });

  //     // Optional: Add a marker at the center
  //     new window.google.maps.Marker({
  //       position: { lat: 28.7041, lng: 77.1025 },
  //       map,
  //       title: "Your Location",
  //     });
  //   });
  // }, []);

  return (
    <section id='contact' className="flex flex-col flex-wrap md:flex-row justify-center items-center p-6 md:p-12 bg-black text-white space-y-6 md:space-y-0 gap-3">
      <div className="w-full md:w-1/2 h-[550px] ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3437.1749718000124!2d76.65720287524752!3d30.516091096070944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fc32344a6e2d7%3A0x81b346dee91799ca!2sChitkara%20University!5e0!3m2!1sen!2sin!4v1729224335912!5m2!1sen!2sin"
          className="w-full h-full rounded-lg shadow-md"
          loading="lazy"
          allowFullScreen=""
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Address on the right */}
      <div className="w-full md:w-1/4 py-7 px-4 md:pl-12 text-center md:text-left border border-gray-300 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Chitkara University</h2>
        <p className="text-lg">
          Rajpura, 140401, Patiala, Punjab
          <br />
          India
        </p>
        <div className="mt-4 text-lg">
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2 underline">Organising Chairperson</h2>
            <strong className="text-lg">Dr. Neelam Verma</strong>
            <p >Dean | Office of Student Affairs</p>
          </div>
          {/* <h2 className="text-xl font-semibold mb-2 underline">Fest Head</h2> */}

          {/* <div className="mb-4">
            <strong className="text-lg">Samridhi:</strong>
            <span className="text-white ml-2">+91 8872535528</span>
          </div> */}

          {/* <div className="mb-4">
            <strong className="text-lg">Aadarsh:</strong>
            <span className="text-white ml-2">+91 7050132006</span>
          </div> */}
          <h2 className="text-xl font-semibold mb-2 underline">Faculty Coordinator</h2>
          <div className="mb-4">
            <strong className="text-lg">Dr. Saksham Sahni:</strong>
            <br />
            <span className="text-white mb-4">+91 7221050003</span>
          </div>
          <div>
            <strong className="text-xl">Email:</strong>
            <span className="text-white ml-2 text-wrap break-words">rangrezz@chitkara.edu.in</span>
          </div>
        </div>

      </div>
    </section>
  );
}

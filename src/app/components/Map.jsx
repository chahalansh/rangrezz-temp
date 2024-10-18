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
    <section className="flex flex-col md:flex-row justify-between items-center p-6 md:p-12 bg-black text-white space-y-6 md:space-y-0">
      {/* Google Map on the left */}
      {/* <div
        ref={mapRef}
        className="w-full md:w-1/2 h-64 md:h-96 bg-gray-300"
        style={{ minHeight: "400px" }}
      ></div> */}
      <div className="w-full md:w-1/2 h-80 ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3437.1749718000124!2d76.65720287524752!3d30.516091096070944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fc32344a6e2d7%3A0x81b346dee91799ca!2sChitkara%20University!5e0!3m2!1sen!2sin!4v1729224335912!5m2!1sen!2sin"
          className="w-full h-full rounded-lg shadow-md"
          loading="lazy"
          allowFullScreen=""
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Address on the right */}
      <div className="w-full md:w-1/2 p-4 md:pl-12 text-center md:text-left">
        <h2 className="text-2xl font-bold mb-4">Our Office</h2>
        <p className="text-lg">
          Punjab, Patiala
          <br />
          Rajpura, Chitkara University, 140401
          <br />
          India
        </p>
        <p className="text-lg mt-4">
          <strong>Phone:</strong> +91 7050132006
          <br />
          <strong>Email:</strong> rangrezz@gmail.com
        </p>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";

export default function Map() {
  const mapRef = useRef(null);

  useEffect(() => {
    const googleMapScript = document.createElement("script");
    googleMapScript.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY`;
    googleMapScript.async = true;
    window.document.body.appendChild(googleMapScript);

    googleMapScript.addEventListener("load", () => {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 28.7041, lng: 77.1025 }, // Default location (can be changed)
        zoom: 14,
      });

      // Optional: Add a marker at the center
      new window.google.maps.Marker({
        position: { lat: 28.7041, lng: 77.1025 },
        map,
        title: "Your Location",
      });
    });
  }, []);

  return (
    <section className="flex flex-col md:flex-row justify-between items-center py-12">
      {/* Google Map on the left */}
      <div
        ref={mapRef}
        className="w-full md:w-1/2 h-64 md:h-96 bg-gray-300"
        style={{ minHeight: "400px" }}
      ></div>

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

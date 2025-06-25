import React, { useState, useEffect } from "react";
import { FaRocket } from "react-icons/fa6";
import { Link } from "react-router";

const heroImages = [
  "https://i.ibb.co/TqMXRvBy/courier-driver-4886839-1280.jpg",
  "https://i.ibb.co/rKdmx9pY/photo-1497493292307-31c376b6e479.jpg",
  "https://i.ibb.co/21fnT3HV/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
];

export default function CreativeHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Background slider with zoom effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden flex items-center justify-center text-center text-white py-10 md:py-30 rounded-2xl mt-5 md:mt-15">
      {/* Background slider */}
      {heroImages.map((image, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-center bg-cover transition-opacity duration-[2000ms] ease-in-out transform ${
            i === currentIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
          style={{ backgroundImage: `url(${image})` }}
          aria-hidden="true"
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-black/40 to-black/90" />
      <ParticlesOverlay />
      <div className="relative z-20 max-w-4xl px-6">

        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-textGradient">
          Share Skills Get Help Build Together
        </h1>
        <p className="mt-4 sm:mt-6 mb-6 sm:mb-10 max-w-xl mx-auto text-sm sm:text-lg md:text-xl text-gray-200 drop-shadow-lg">
          Discover skilled providers or share your services with a community that trusts you.
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link
              to="/allServices"
              className="relative inline-flex items-center gap-3 px-3 md:px-12 py-2 md:py-4 md:font-semibold tracking-widest text-white
                bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                rounded-full
                shadow-lg shadow-indigo-900/50
                focus:outline-none focus:ring-4 focus:ring-indigo-500
                overflow-hidden
                transition duration-300 ease-in-out
                hover:brightness-110 hover:scale-105"
            >
              {/* Skewed background accent */}
              <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
              Book Service
            </Link>
            <Link
              to="/addService"
              className="relative inline-flex items-center gap-3 px-3 md:px-12 py-2 md:py-4 md:font-semibold tracking-widest text-white
                bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                rounded-full
                shadow-lg shadow-indigo-900/50
                focus:outline-none focus:ring-4 focus:ring-indigo-500
                overflow-hidden
                transition duration-300 ease-in-out
                hover:brightness-110 hover:scale-105"
            >
              {/* Skewed background accent */}
              <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
              Add Service
            </Link>
        </div>

      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes textGradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-textGradient {
          background-size: 200% 200%;
          animation: textGradient 4s ease infinite;
        }
      `}</style>
    </section>
  );
}


function ParticlesOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{ mixBlendMode: "screen" }}
    >
      {[...Array(30)].map((_, i) => (
        <span
          key={i}
          className="absolute bg-white rounded-full opacity-20 animate-pulse"
          style={{
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${(Math.random() * 3 + 2).toFixed(2)}s`,
            animationDelay: `${(Math.random() * 5).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}

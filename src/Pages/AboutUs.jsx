import React from "react";
import { FiUsers, FiTarget, FiShield } from "react-icons/fi";

export default function AboutUs() {
  return (
    <section className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6 md:px-12">
      {/* Container */}
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            About <span className="text-blue-600">Dakpion</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We’re building a better way to connect service providers with the people who need them — quickly, safely, and locally.
          </p>
        </div>

        {/* Three Columns */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Mission */}
          <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl text-blue-600 mb-4 flex justify-center">
              <FiTarget />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              Empower individuals by creating a platform where services can be offered, found, and booked with confidence.
            </p>
          </div>

          {/* Community */}
          <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl text-blue-600 mb-4 flex justify-center">
              <FiUsers />
            </div>
            <h3 className="text-xl font-semibold mb-2">Our Community</h3>
            <p className="text-gray-600">
              We believe in local connections. Dakpion brings together service providers and users in a secure, reliable environment.
            </p>
          </div>

          {/* Trust */}
          <div className="bg-white p-8 shadow-lg rounded-xl text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl text-blue-600 mb-4 flex justify-center">
              <FiShield />
            </div>
            <h3 className="text-xl font-semibold mb-2">Trust & Security</h3>
            <p className="text-gray-600">
              With verified users and role-based access, we ensure your experience on Dakpion is safe, transparent, and trustworthy.
            </p>
          </div>
        </div>

        {/* Extra section */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold mb-3">Why Choose Dakpion?</h3>
          <p className="text-gray-700">
            Whether you're offering a service or searching for one, Dakpion provides the tools and trust you need. From booking to communication — it's all in one place.
          </p>
        </div>
      </div>
    </section>
  );
}

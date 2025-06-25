import React, { useContext, useEffect, useState } from "react";
import {  useParams } from "react-router";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { FiUser, FiMapPin, FiX, FiCalendar, FiCreditCard, FiHash, FiImage, FiMail } from "react-icons/fi";
import axios from "axios";


const ServiceDetails = () => {
  // const service = useLoaderData();
  const [service, setService] = useState({});
  const { user } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const params = useParams();

  useEffect(() => {
    axios.get(`https://dakpion-server.vercel.app/services/${params.id}`,{headers:{
      authorization: `Bearer ${user.accessToken}`,
      email: `${user.email}`
    }})
    .then(res => {
      setService(res.data);
    })
    .catch(error => {
      Swal.fire("Error","can not get the service", error);
    })
  },[params])


  const handleBooking = (e) => {
    e.preventDefault();
    const form = e.target;
    const bookedService = {
      serviceId: service._id,
      serviceName: service.name,
      serviceImage: service.image,
      customerImage: user.photoURL,
      providerEmail: service.providerEmail,
      providerName: service.providerName,
      userEmail: user?.email,
      userName: user?.displayName,
      date: form.date.value,
      instruction: form.instruction.value,
      price: service.price,
      serviceStatus: "pending",
    };

        // send service to db
    fetch("https://dakpion-server.vercel.app/bookedService", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(bookedService),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId || data.success) {
          Swal.fire({
            title: 'Booked!',
            text: 'Your service is pending confirmation.',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500,
        }
          );
          setShowModal(false);
        }
      });
  };

    const formFields = [
    ["Service ID", "serviceId", service._id, <FiHash key="hash" />],
    ["Service Name", "serviceName", service.name, <FiUser key="name" />],
    ["Service Image", "serviceImage", service.image, <FiImage key="img" />],
    ["Provider Email", "providerEmail", service.providerEmail, <FiMail key="pemail" />],
    ["Provider Name", "providerName", service.providerName, <FiUser key="pname" />],
    ["Your Email", "userEmail", user?.email, <FiMail key="uemail" />],
    ["Your Name", "userName", user?.displayName, <FiUser key="uname" />],
  ];

  return (
    <div className="relative font-sans">
      {/* service Image */}
      <div className="w-full h-[320px] md:h-[400px] relative overflow-hidden rounded-b-3xl shadow-xl group">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover object-center transform transition duration-700 ease-in-out group-hover:scale-110 group-hover:brightness-75 group-hover:scale"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-all">
          <h1 className="text-3xl md:text-5xl text-white font-bold drop-shadow-lg text-center px-4">
            {service.name}
          </h1>
        </div>
      </div>

      {/*  Provider Card */}
      <div className="max-w-md mx-auto -mt-20 bg-white rounded-2xl shadow-xl p-6 flex items-center gap-4 relative z-20 transition duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(139,92,246,0.3)] hover:bg-gradient-to-r from-purple-50 to-white">
        <img
          src={service.providerImage || "/default-user.png"}
          alt={service.providerName}
          className="w-16 h-16 rounded-full border-2 border-purple-500 object-cover shadow-md"
        />
        <div>
          <h3 className="text-lg font-semibold text-purple-800 flex items-center gap-1">
            <FiUser /> {service.providerName}
          </h3>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <FiMapPin /> {service.area}
          </p>
        </div>
      </div>

      {/* details Section */}
      <div className="max-w-5xl mx-auto mt-12 bg-white rounded-3xl p-8 md:p-12 shadow-xl transition-all duration-300 hover:shadow-2xl group">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">About This Service</h2>
          <p className="text-gray-600 text-md leading-relaxed transform transition duration-500 group-hover:translate-x-1">
            {service.description}
          </p>
        </div>

        {/* Price + Book Button */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
          <span className="text-xl font-bold text-purple-700 bg-purple-100 px-5 py-2 rounded-full shadow transform transition duration-300 hover:scale-110 hover:shadow-purple-300">
            ৳ {service.price}
          </span>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-full shadow-md transition-transform duration-300 hover:scale-110 hover:shadow-xl hover:from-purple-700 hover:to-indigo-700"
          >
            <FiCalendar className="text-lg" />
            Book Now
          </button>
        </div>
      </div>

      {/*  Modal */}
      {showModal && (
  <div className="fixed max-h-screen inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">
    <div className="relative max-h-screen my-5 overflow-y-scroll w-full max-w-3xl bg-black/40 backdrop-blur-2xl text-white rounded-3xl p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-white/30 transition-all duration-300 transform scale-95 animate-[fadeIn_0.4s_ease-out_forwards]">

      {/* Close Button */}
      <button
        onClick={() => setShowModal(false)}
        className="absolute top-4 right-4 text-white hover:text-red-400 text-2xl"
      >
        <FiX />
      </button>

      {/* 📝 Modal Title */}
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <FiCalendar className="text-purple-300" /> Book This Service
      </h2>

      {/* 📄 Form */}
      <form onSubmit={handleBooking} className="grid md:grid-cols-2 gap-6 text-sm">

        {formFields.map(([label, name, value, icon]) => (
          <div key={name}>
            <label className="block mb-1 font-medium">{label}</label>
            <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg border border-white/30">
              <span className="mr-2 text-white/80">{icon}</span>
              <input
                name={name}
                value={value}
                readOnly
                className="w-full bg-transparent focus:outline-none text-white placeholder-white"
              />
            </div>
          </div>
        ))}

        {/*  Booking Date */}
        <div>
          <label className="block mb-1 font-medium">Booking Date</label>
          <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg border border-white/30">
            <input
              type="date"
              name="date"
              required
              className="w-full bg-transparent text-white focus:outline-none"
            />
          </div>
        </div>

        {/*  Special Instructions */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Special Instructions</label>
          <textarea
            name="instruction"
            rows="3"
            placeholder="Add any notes..."
            className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white focus:outline-none"
          />
        </div>

        {/*  Price */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Total Price</label>
          <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg border border-white/30">
            <FiCreditCard className="mr-2 text-white/80" />
            <input
              name="price"
              value={`BDT ${service.price}`}
              readOnly
              className="w-full bg-transparent focus:outline-none text-white font-semibold"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition-all flex items-center justify-center gap-2">
           Confirm Booking
        </button>
      </form>
    </div>
  </div>
)}
    </div>


  );
};

export default ServiceDetails;

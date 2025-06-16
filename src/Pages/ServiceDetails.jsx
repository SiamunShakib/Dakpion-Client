import React, { useContext, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../AuthContext';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';

const ServiceDetails = () => {
  const service = useLoaderData();
  const { user } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();
    const form = e.target;
    const booking = {
      serviceId: service._id,
      serviceName: service.name,
      serviceImage: service.image,
      providerEmail: service.providerEmail,
      providerName: service.providerName,
      userEmail: user?.email,
      userName: user?.displayName,
      date: form.date.value,
      instruction: form.instruction.value,
      price: service.price,
      serviceStatus: 'pending'
    };

    fetch('http://localhost:3000/bookings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(booking),
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId || data.success) {
          Swal.fire('Booked!', 'Your service is pending confirmation.', 'success');
          setShowModal(false);
        }
      });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 my-10 bg-white shadow-lg rounded-xl">
      <Helmet>
        <title>Service Details - {service.name}</title>
      </Helmet>

      {/* Provider Info */}
      <div className="flex items-center mb-6 gap-4">
        <img
          src={service.providerImage}
          alt={service.providerName}
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <h2 className="text-lg font-bold">{service.providerName}</h2>
          <p className="text-sm text-gray-500">{service.area}</p>
        </div>
      </div>

      {/* Service Content */}
      <img src={service.image} alt={service.name} className="w-full h-64 object-cover rounded-lg mb-4" />
      <h1 className="text-3xl font-bold mb-2">{service.name}</h1>
      <p className="text-gray-700 mb-4">{service.description}</p>

      <div className="flex justify-between items-center">
        <p className="text-xl font-bold text-purple-700">BDT {service.price}</p>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          Book Now
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl relative">
            <button
              className="absolute top-2 right-2 text-xl"
              onClick={() => setShowModal(false)}
            >
              ✖
            </button>
            <h3 className="text-2xl font-semibold mb-4">Book This Service</h3>

            <form onSubmit={handleBooking} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" readOnly name="serviceId" value={service._id} className="input input-bordered" />
                <input type="text" readOnly name="serviceName" value={service.name} className="input input-bordered" />
                <input type="text" readOnly name="serviceImage" value={service.image} className="input input-bordered" />
                <input type="text" readOnly name="providerEmail" value={service.providerEmail} className="input input-bordered" />
                <input type="text" readOnly name="providerName" value={service.providerName} className="input input-bordered" />
                <input type="text" readOnly name="userEmail" value={user?.email} className="input input-bordered" />
                <input type="text" readOnly name="userName" value={user?.displayName} className="input input-bordered" />
                <input type="date" name="date" className="input input-bordered" required />
              </div>
              <textarea
                name="instruction"
                rows="3"
                className="textarea textarea-bordered w-full"
                placeholder="Special instructions"
              ></textarea>
              <input
                type="text"
                readOnly
                name="price"
                value={`BDT ${service.price}`}
                className="input input-bordered w-full"
              />
              <button type="submit" className="btn btn-success w-full">Purchase</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;

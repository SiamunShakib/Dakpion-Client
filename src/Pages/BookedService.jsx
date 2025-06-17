import React, { use } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../AuthContext";

const BookedService = () => {
  const bookedService = useLoaderData();
  const {user} = use(AuthContext);

  const userBooking = bookedService?.filter((booking)=> booking.userEmail === user?.email);


  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Booked Services</h1>

      {
        userBooking.length === 0 ? (
            <p className="text-3xl font-bold m-6">You haven't booked any service yet.</p>
        ):(
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userBooking?.map((booking, index) => (
          <div key={index} className="bg-white p-4 shadow-md rounded-lg">
            <img
              src={booking.serviceImage}
              alt={booking.serviceName}
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">
              {booking.serviceName}
            </h2>
            <p> BDT {booking.price}</p>
            <p>{booking.serviceStatus}</p>
            <p>Booking for: {booking.date}</p>
            <div className="flex items-center gap-3">
              <img
                src={
                  booking.providerImage
                }
                alt={booking.providerName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <p className="text-gray-700">{booking.providerName}</p>
            </div>
          </div>
        ))}
      </div>
        )
      }

      
    </div>
  );
};

export default BookedService;

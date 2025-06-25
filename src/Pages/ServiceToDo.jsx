import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../AuthContext';
import { SlCalender } from 'react-icons/sl';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router';
import axios from 'axios';

const ServiceToDo = () => {

    const [toDoServices, setToDoService] = useState([]);
    const {user} = use(AuthContext);
    const providerBooking = toDoServices?.filter((booking)=> booking.providerEmail === user?.email);
    const params = useParams();
    
      useEffect(() => {
        axios.get('https://dakpion-server.vercel.app/bookedService',{headers:{
          authorization: `Bearer ${user.accessToken}`,
          email: `${user.email}`
        }})
        .then(res => {
          setToDoService(res.data)
        })
        .catch(error => {
          Swal.fire("Error","can not get the service", error);
        })
      },[params])

    const handleStatusChange = (id, newStatus) => {
      fetch(`https://dakpion-server.vercel.app/bookedService/${id}/status`, {
        method: 'PATCH',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({status: newStatus})
      })
      .then((res) => res.json())
      .then(data => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            icon: 'success',
            title: 'Status Updated!',
            text: `Service marked as "${newStatus}"`,
            timer: 1500,
            showConfirmButton: false,
          });
        }
      })
      .catch(() => {
        Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: 'Failed to update status.',
        });
    });
    }

    return (
         <div className=" mx-auto my-10 md:my-20">
          <Helmet>
            <title>Dakpion | Service To Do</title>
          </Helmet>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                Service <span className="text-indigo-600">To Do</span>
              </h2>
            </div>

      {
        providerBooking.length === 0 ? (
            <p className="text-3xl font-bold m-6 text-center mt-30">No One booked your service.</p>
        ):(
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
  {providerBooking?.map((booking, index) => (
    <div
      key={index}
      className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e1e2f] to-[#1b1b27] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      {/* Background Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={booking.serviceImage}
          alt={booking.serviceName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 bg-gray-300"
        />

        {/* Floating Info Panel */}
        <div className="absolute bottom-0 left-0 w-full bg-black/20 backdrop-blur-xs text-white px-6 py-4 rounded-tr-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold tracking-tight text-white">
              {booking.serviceName}
            </h2>
            <div className="text-sm font-semibold bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-1 rounded-full shadow-md text-white">
              ৳ {booking.price}
            </div>
          </div>
        </div>

        
      </div>

      {/* Card Content */}
      <div className="px-6 py-6 text-white space-y-5 relative z-10">
        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <SlCalender />
          <span>
            {new Date(booking.date).toLocaleDateString("en-US", {
              weekday: "short",
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        {/* Customer Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={
                booking.customerImage ||
                "https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png"
              }
              className="w-12 h-12 object-cover rounded-full border-2 border-pink-500 shadow-md"
              alt={booking.userName}
            />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-400 animate-ping" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Booked by</p>
            <p className="text-sm font-bold text-white">{booking.userName}</p>
          </div>
        </div>

        {/* Status Selector */}
        <div className="mt-4">
          <label className="text-sm text-gray-400 block mb-1">Update Service Status</label>
          <select
            value={booking.serviceStatus}
            onChange={(e) => handleStatusChange(booking._id, e.target.value)}
            className="w-full bg-white/10 text-pink-500 border border-white/30 backdrop-blur-md px-4 py-2 rounded-md shadow focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          >
            <option value="pending">Pending</option>
            <option value="working">Working</option>
            <option value='complete'>Completed</option>
          </select>
        </div>
      </div>

      

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-glow" />
    </div>
  ))}
</div>

        )
      }

      
    </div>
    );
};

export default ServiceToDo;
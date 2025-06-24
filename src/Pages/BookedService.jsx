import React, { use, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { AuthContext } from "../../AuthContext";
import { SlCalender } from "react-icons/sl";
import { IoLogOutOutline } from "react-icons/io5";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import { FaRocket } from "react-icons/fa6";
import axios from "axios";

const BookedService = () => {
  const [bookedService, setBookedService] = useState();
  const {user} = use(AuthContext);
  const params = useParams();
  const userBooking = bookedService ? bookedService.filter((booking)=> booking.userEmail === user?.email) : [];

  useEffect(() => {
    axios.get('https://dakpion-server.vercel.app/bookedService',{headers:{
      authorization: `Bearer ${user.accessToken}`,
      email: `${user.email}`
    }})
    .then(res => {
      setBookedService(res.data)
    })
    .catch(error => {
      console.log(error)
    })
  },[params])

  const handleReview = e => {
    e.preventDefault();
    const form = e.target;
    const reviewText = form.review.value;
    const userName = user.displayName;
    const userEmail = user.email;
    const userPhoto = user.photoURL;
    const review = ({reviewText, userName, userEmail, userPhoto})

    // send review to database
    fetch('https://dakpion-server.vercel.app/reviews', {
      method: 'POST',
      headers: {'content-Type':'application/json'},
      body: JSON.stringify(review)
    })
    .then(res => res.json())
        .then(() =>{
            Swal.fire({
                title: 'Success!',
                text: 'Review Posted successfully!',
                icon: 'success',
                showConfirmButton: false,
                timer: 1500,
            });
            form.reset(); 
          }
        )
  }



  return (
    <div className=" mx-auto my-10 md:my-15">
        <Helmet>
          <title>Dakpion | Booked Service</title>
        </Helmet>
        {/* Section Heading  */}
            <div className="flex items-center gap-4 ml-5 mb-5">
              <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                Your Booked <span className="text-indigo-600">Services</span>
              </h2>
            </div>

      {
        userBooking.length === 0 ? (
            <div className="text-center">
              <p className="text-3xl font-bold m-6 text-center mt-30">You haven't booked any service yet.</p>
               <Link
                    to="/allServices"
                    className="relative inline-flex mx-auto items-center gap-3 px-12 py-4 font-bold uppercase tracking-widest text-white
                    bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                    rounded-lg
                    shadow-lg shadow-indigo-900/50
                    focus:outline-none focus:ring-4 focus:ring-indigo-500
                    overflow-hidden
                    transition duration-300 ease-in-out
                    hover:brightness-110 hover:scale-105">
                    {/* Skewed background accent */}
                    <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
                     Book A Services
                    <FaRocket className="relative text-xl text-white drop-shadow-md" />
                </Link>
            </div>
        ):(

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
            {userBooking?.map((booking, index) => (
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

                  {/* service status */}
                  <span
                    className={`absolute top-4 right-4 px-4 py-1 text-md font-bold rounded-full border shadow-xl ${
                      booking.serviceStatus === "confirmed"
                        ? "border-green-400 text-green-500 bg-green-400/10"
                        : booking.serviceStatus === "pending"
                        ? "border-yellow-400 text-yellow-600 bg-yellow-400/30"
                        : booking.serviceStatus === "delivered"
                        ? "border-white text-white bg-white/50"
                        : "border-red-400 text-red-500 bg-red-400/20"
                    }`}
                  >
                    {booking.serviceStatus.toUpperCase()}
                  </span>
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

                  {/* Provider Info */}
                 
                    <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={
                          booking.providerImage ||
                          "https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png"
                        }
                        className="w-12 h-12 object-cover rounded-full border-2 border-purple-500 shadow-md"
                        alt={booking.providerName}
                      />
                      <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-green-400 animate-ping" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Provided by</p>
                      <p className="text-sm font-bold text-white">{booking.providerName}</p>
                    </div>
                  </div>


                  {/* review section */}
                  {
                    booking.serviceStatus === "delivered" && (
                      <form onSubmit={handleReview} className="join w-full bg-black/50 flex justify-between p-2 rounded-md">
                      <input type="text" name="review" className="input join-item w-full bg-transparent border-none" placeholder="Enter you Review Here" />
                      {/* button */}
                      <input type="submit" value='Post' className="join-item z-10 relative flex items-center  px-5 uppercase tracking-widest text-white bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 rounded-lg overflow-hidden transition duration-300 ease-in-out hover:brightness-110 hover:scale-105 text-sm font-semibold "></input>
                  </form>
                    )
                  }
                </div>
            

                {/* Bottom border gradient glow */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-glow" />
              </div>
            ))}
          </div>

        )
      }

      
    </div>
  );
};

export default BookedService;

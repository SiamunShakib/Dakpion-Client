import React, {useEffect, useState } from 'react';
import { FaArrowRight, FaMoneyBillWave, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { AuthContext } from '../../AuthContext';
import Swal from 'sweetalert2';

const AllServices = () => {
    const [search, setSearch] = useState('')
    const [services, setServices] = useState([]);
    //  fetch using axios
    useEffect(() => {
      axios.get('https://dakpion-server.vercel.app/services')
      .then( res => {
        setServices(res.data);
      })
      .catch(error => {
        Swal.fire("Error","can not get the service", error);
      });
    },[])


     const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);

        axios.get(`https://dakpion-server.vercel.app/searchServices?q=${value}`)
        .then(res => setServices(res.data))
        .catch(error => console.error('search failed', error))
      }
    return (

<div className="max-w-6xl mx-auto space-y-12 px-6 py-12">
      <Helmet>
        <title>Dakpion | All Services</title>
      </Helmet>
   <div className="mb-16">
      {/* Tag + Icon */}
        <div className="inline-flex items-center gap-2 px-4 mt-10 py-1 text-sm font-semibold text-indigo-600 bg-indigo-100 rounded-full shadow-sm mb-4"> All Collection
        </div>

        {/* Section Heading  */}
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
            <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
              All <span className="text-indigo-600">Services</span>
            </h2>
          </div>
        </div>

        {/* search bar */}
        <div className="w-full max-w-xl mx-auto mb-10 relative">
          <input 
            type="text" 
            placeholder="Search Services..." 
            className="w-full px-5 py-3 pr-10 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-lg transition-all duration-200 outline-none"
            value={search} 
            onChange={handleSearch} 
          />
        </div>
  

  {/* service card */}
  {
    search && services.length === 0 &&(
      <p className='text -xl mx-auto'>No Service found</p>
    )
  }
  {services?.map((service) => (
    <div
      key={service._id}
      className="flex flex-col md:flex-row bg-base-200 rounded-2xl shadow-md transition-shadow duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
    >
      {/* Left image */}
      <div className="md:w-1/2 w-full h-64 md:h-auto overflow-hidden rounded-l-2xl bg-gray-100">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
          loading="lazy"
        />
      </div>

      {/* Right content */}
      <div className="md:w-1/2 w-full p-8 flex flex-col justify-between relative">
        <div>
          <h3 className="text-3xl font-semibold mb-4 cursor-default relative inline-block group-hover:text-indigo-700 transition-colors duration-300 text-primary">
            {service.name}
            <span className="block h-1 bg-indigo-700 rounded-full max-w-0 group-hover:max-w-full transition-all duration-500 absolute bottom-0 left-0" style={{ bottom: "-6px" }}></span>
          </h3>
          
          <p className="text-accent text-base mb-4 leading-relaxed">
            {service.description.length > 100
              ? service.description.slice(0, 100) + "..."
              : service.description}
          </p>
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-4 w-fit">
              <FaMoneyBillWave className="text-base" /> {service.price} BDT
            </span>
        </div>

        {/* Provider info */}
        <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
          <img
            src={service.providerImage || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png'}
            alt={service.providerName}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-600 transition-transform duration-300 group-hover:scale-110"
          />
          <div>
            <p className="text-secondary font-medium">{service.providerName}</p>
            <p className="text-purple-600 font-semibold text-sm">{service.area}</p>
          </div>
        </div>

        {/* Button */}
         <div className="mt-12 w-full">
            <Link to={`/services/${service._id}`} className="relative rounded-xl inline-flex items-center gap-3 px-12 py-4 font-bold text-white bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 shadow-lg shadow-indigo-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 overflow-hidden transition duration-300 ease-in-out hover:brightness-110 hover:scale-105" >
            {/* Skewed background accent */}
            <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span> View Details
            <FaArrowRight  className="relative text-xl text-white drop-shadow-md" />
            </Link>
          </div>
        
      </div>
    </div>
  ))}
</div>









    );
};

export default AllServices;
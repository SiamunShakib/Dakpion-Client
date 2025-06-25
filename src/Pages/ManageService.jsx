import React, { use, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../AuthContext';
import Swal from 'sweetalert2';
import { FaEdit, FaMoneyBillWave } from 'react-icons/fa';
import { GiCrossedBones } from 'react-icons/gi';
import { MdDeleteOutline } from 'react-icons/md';
import { Helmet } from 'react-helmet-async';
import { FaRocket } from 'react-icons/fa6';
import axios from 'axios';

const ManageService = () => {
    const [myServices, setMyServices] = useState([])
    const [selectedService, setSelectedService] = useState(null);
    const {user} = use(AuthContext);
    

          useEffect(() => {
            axios.get('https://dakpion-server.vercel.app/services')
            .then(res => {
              const filteredData = res.data.filter(service => service.providerEmail === user?.email);
              setMyServices(filteredData);
            })
            .catch(error => {
              Swal.fire("Error","can not get the service", error);
            })
          },[user?.email])


    const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "Once deleted, you won't be able to recover this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://dakpion-server.vercel.app/services/${id}`, {
          method: 'DELETE',
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire('Deleted!', 'Your service has been deleted.', 'success');
              setMyServices(myServices.filter((item) => item._id !== id));
            }
          });
      }
    });
  }; 


    const handleEdit = (service) =>{
        setSelectedService(service);
    }

    const handleUpdate = (e) =>{
        e.preventDefault();
        const form = e.target;
        const update = {
            name: form.name.value,
            price:form.price.value,
            image: form.image.value,
            description: form.description.value,
        };

        fetch(`https://dakpion-server.vercel.app/services/${selectedService._id}`, {
            method: 'PUT',
            headers: {'content-type':'application/json'},
            body: JSON.stringify(update)
        })
        .then(res => res.json())
        .then(data => {
            if(data.modifiedCount > 0){
                Swal.fire("Updated!", "Your post has been updated.", "success");
                const updatedList = myServices.map(item => 
                    item._id === selectedService._id ? {...item, ...update} : item
                );
                setMyServices(updatedList);
                setSelectedService(null)
            }
        })
    }


    return (
        <div className="max-w-6xl mx-auto p-6 my-10 md:my-20">
          <Helmet>
            <title>Dakpion | Manage Service</title>
          </Helmet>
           {/* Section Heading */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                Manage Your  <span className="text-indigo-600">Services</span>
              </h2>             
            </div>

      {myServices.length === 0 ? (
        <div className='text-center'>
          <p className="text-3xl font-bold m-6 text-center mt-30">You haven't added any services yet.</p>
          <Link
                                  to="/addService"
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
                                   Add A Services
                                  <FaRocket className="relative text-xl text-white drop-shadow-md" />
                              </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
  {myServices.map((service) => (
    <div
      key={service._id}
      className="flex flex-col bg-base-200 rounded-2xl shadow-md transition-shadow duration-300 transform hover:-translate-y-1 hover:shadow-lg group"
    >
      {/* Image section */}
      <div className="w-full h-56 overflow-hidden rounded-t-2xl bg-gray-100">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
          loading="lazy"
        />
      </div>

      {/* Content section */}
      <div className="w-full p-6 flex flex-col justify-between flex-grow relative">
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-3 cursor-default relative inline-block group-hover:text-indigo-700 transition-colors duration-300">
            {service.name}
            <span
              className="block h-1 bg-indigo-700 rounded-full max-w-0 group-hover:max-w-full transition-all duration-500 absolute bottom-0 left-0"
              style={{ bottom: "-6px" }}
            ></span>
          </h3>
          <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-600 font-semibold text-sm mb-3 w-fit">
            <FaMoneyBillWave className="text-base" /> {service.price} BDT
          </span>
        </div>

        {/* Provider Info */}
        <div className="flex items-center gap-4 border-t border-gray-200 pt-4 mb-4">
          <img
            src={service.providerImage || "https://i.ibb.co/fXbW0Fq/default-user.jpg"}
            alt={service.providerName}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-600 transition-transform duration-300 group-hover:scale-110"
          />
          <div>
            <p className="text-primary font-medium text-sm">
              {service.providerName}
            </p>
            <p className="text-purple-600 font-semibold text-xs">
              {service.area}
            </p>
          </div>
        </div>

        {/* buttons */}
        <div className="flex justify-between items-center mt-auto w-full gap-2.5">
            <Link onClick={() => handleEdit(service)} className="w-1/2 justify-center relative rounded-xl inline-flex items-center gap-3 px-12 py-3 font-bold text-white bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-700 shadow-lg shadow-indigo-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 overflow-hidden transition duration-300 ease-in-out hover:brightness-110 hover:scale-105" >
            {/* button small div */}
            <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span><FaEdit />Edit
            </Link>

            <Link onClick={() => handleDelete(service._id)} className="w-1/2 justify-center relative rounded-xl inline-flex items-center gap-3 px-12 py-3 font-bold text-white bg-gradient-to-br from-pink-500 via-red-500 to-red-700 shadow-lg shadow-indigo-900/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 overflow-hidden transition duration-300 ease-in-out hover:brightness-110 hover:scale-105" >
            {/* button small div */}
            <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span> <MdDeleteOutline />Delete
            </Link>
        </div>

      </div>
    </div>
  ))}
</div>

      )}

      {/* Edit Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="relative w-full max-w-lg bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl rounded-2xl p-8 text-white">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-white text-xl hover:text-pink-300 transition"
              onClick={() => setSelectedService(null)}
            >
              <GiCrossedBones />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-white/90">Edit Service</h2>

            <form onSubmit={handleUpdate} className="space-y-4">
              <label>Service Name</label>
              <input
                type="text"
                name="name"
                defaultValue={selectedService.name}
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-md"
                placeholder="Service Name"
              />
              <label>Service Price</label>
              <input
                type="number"
                name="price"
                defaultValue={selectedService.price}
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-md"
                placeholder="Price"
              />
              <label>Service Image</label>
              <input
                type="text"
                name="image"
                defaultValue={selectedService.image}
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-md"
                placeholder="Enter the image URL"
              />
              <label>Service Description</label>
              <textarea
                name="description"
                rows="4"
                defaultValue={selectedService.description}
                className="mt-2 w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-md resize-none"
                placeholder="Description"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 rounded-lg font-bold text-white shadow-md hover:brightness-110 transition duration-300"
              >
                Update
              </button>
            </form>
          </div>
        </div>

      )}
    </div>
    );
};

export default ManageService;
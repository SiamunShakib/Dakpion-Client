// import React, { use } from "react";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { use } from "react";
import { FiAlignLeft, FiDollarSign, FiImage, FiMapPin, FiPlusCircle, FiSend, FiTag } from "react-icons/fi";

const AddService = () => {
  const { user } = use(AuthContext);

  const handleAddService = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newService = Object.fromEntries(formData.entries());

    newService.providerName = user?.displayName || 'unKnown';
    newService.providerImage = user?.photoURL || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png';
    newService.providerEmail = user?.email || '';
    

    // send service to db
    fetch('https://dakpion-server.vercel.app/services',{
        method: 'POST',
        headers: {'content-type':'application/json', authorization: `Bearer ${user.accessToken}`, email: `${user.email}`},
        body: JSON.stringify(newService)
    })
    .then(res => res.json())
    .then(data =>{
        if (data.insertedId || data.success) {
        Swal.fire({
            title: 'Success!',
            text: 'Service added successfully!',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500,
        });
        form.reset();
      }
    })
  };

  const inputs = [
  { label: "Service Name", name: "name", type: "text", icon: <FiTag /> },
  { label: "Service Area", name: "area", type: "text", icon: <FiMapPin /> },
  { label: "Price (BDT)", name: "price", type: "number", icon: <FiDollarSign /> },
  { label: "Image URL", name: "image", type: "url", icon: <FiImage /> },
];


  return (
<div className="flex items-center justify-center p-4 ">
  <Helmet>
    <title>Dakpion | Add Service</title>
  </Helmet>
  <div className="w-full max-w-2xl bg-base-200 rounded-xl shadow-lg overflow-hidden my-10">
    {/* Gradient Header */}
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
      <h2 className="text-2xl font-semibold text-white tracking-tight">
        Add New Service
      </h2>
      <p className="text-blue-100 text-sm mt-1">Fill in the details below</p>
    </div>

    <form onSubmit={handleAddService} className="p-6 space-y-5">
      {inputs.map(({ label, name, type, icon }) => (
        <div key={name} className="relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors">
            {icon}
          </div>
          
          <input
            type={type}
            name={name}
            placeholder=" "
            required
            className="peer w-full bg-white/10 border-b border-gray-200 py-3 pl-10 pr-3 text-secondary placeholder-transparent
              focus:border-indigo-500 focus:outline-none focus:ring-0 transition-all duration-200
              hover:bg-white/20 rounded-t-md"
          />
          <label
            htmlFor={name}
            className="absolute left-10 text-gray-500 cursor-text select-none text-sm
              peer-placeholder-shown:text-base peer-placeholder-shown:top-3
              peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-xs
              peer-focus:-top-3 peer-focus:text-xs
              transition-all duration-200"
            >
          {label}
          </label>
        </div>
      ))}

      {/* Textarea  */}
      <div className="relative group">
        <div className="absolute left-3 top-4 text-gray-400 group-focus-within:text-indigo-500">
          <FiAlignLeft />
        </div>
        <textarea
          name="description"
          rows={3}
          placeholder=" "
          required
          className="peer w-full bg-white/10 border-b border-gray-200 py-3 pl-10 pr-3 text-secondary placeholder-transparent
            focus:border-indigo-500 focus:outline-none focus:ring-0 transition-all duration-200
            hover:bg-white/20 rounded-t-md resize-none"
        />
        <label
          htmlFor="description"
          className="absolute left-10 top-4 text-gray-500 cursor-text select-none
            peer-placeholder-shown:text-base peer-placeholder-shown:translate-y-0
            peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-600 transition-all duration-200"
        >
          Description
        </label>
      </div>

      {/* Submit Button  */}

      <button
          type="submit"
          className="w-full py-4 px-6 mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600
            text-white font-bold text-lg tracking-wide shadow-lg relative overflow-hidden
            transition-all duration-500 hover:shadow-indigo-500/50 hover:scale-[1.02]
            focus:outline-none focus:ring-4 focus:ring-indigo-500/40 group"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <FiPlusCircle className="text-xl animate-pulse group-hover:animate-none" />
            Add Service
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 
            group-hover:opacity-100 transition-opacity duration-300"></span>
          <span className="absolute top-0 left-0 w-full h-0.5 bg-white/30 group-hover:h-full 
            group-hover:opacity-10 transition-all duration-700"></span>
        </button>
    </form>
  </div>
</div>



  );
};

export default AddService;

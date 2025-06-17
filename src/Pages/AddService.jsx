// import React, { use } from "react";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { use } from "react";

const AddService = () => {
  const { user } = use(AuthContext);

  const handleAddService = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newService = Object.fromEntries(formData.entries());

    console.log(newService)

    newService.providerName = user?.displayName || 'unKnown';
    newService.providerImage = user?.photoURL || '';
    newService.providerEmail = user?.email || '';
    

    // send service to db
    fetch('http://localhost:3000/services',{
        method: 'POST',
        headers: {'content-type':'application/json'},
        body: JSON.stringify(newService)
    })
    .then(res => res.json())
    .then(data =>{
        console.log('after adding user db',data);
        if (data.insertedId || data.success) {
        Swal.fire({
            title: 'Success!',
            text: 'Room added successfully!',
            icon: 'success',
            showConfirmButton: false,
            timer: 1500,
        });
        form.reset();
      }
    })
  };

  return (
    <div className="p-2 md:p-4 pb-6 my-10 md:my-20 rounded-lg shadow-2xl">
      <Helmet>
        <title>Dakpion | Add Service</title>
      </Helmet>
      <div className="py-6 md:py-10 text-center">
        <h1 className="text-3xl md:text-5xl font-semibold">Add a Service</h1>
      </div>

      <div>
        <form
          onSubmit={handleAddService}
          className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl space-y-6"
        >
             {/* Service Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Service Name
            </label>
            <input
              type="text"
              name="name"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring focus:ring-pink-200"
              placeholder="Enter service name"
              required
            />
          </div>

        
          {/* Service Area */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Service Area
            </label>
            <input
              type="text"
              name="area"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring focus:ring-pink-200"
              placeholder="e.g. Dhanmondi, Dhaka"
              required
            />
          </div>

            {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price (BDT)
            </label>
            <input
              type="text"
              name="price"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring focus:ring-pink-200"
              placeholder="e.g. 1500"
              required
            />
          </div>


          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Image URL
            </label>
            <input
              type="url"
              name="image"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring focus:ring-pink-200"
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

         

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring focus:ring-pink-200"
              placeholder="Write a short description about the service"
              required
            />
          </div>

          {/* Submit Button */}
          <div>
            <input
              type="submit"
              value="Add Service"
              className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition font-semibold cursor-pointer"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddService;

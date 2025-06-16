import React from 'react';
import { Link, useLoaderData } from 'react-router';

const AllServices = () => {
    const allServices = useLoaderData();
    console.log(allServices.length)
    return (
        <div className="min-h-screen px-4 py-8 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-8 text-purple-800">All Services</h1>
      <div className="space-y-6 max-w-4xl mx-auto">
        {allServices?.map((service) => (
          <div
            key={service._id}
            className="bg-white rounded-2xl shadow-md p-4 md:p-6 flex flex-col md:flex-row items-start gap-4 hover:shadow-xl transition duration-300"
          >
            {/* Service Image */}
            <img
              src={service.image}
              alt={service.name}
              className="w-full md:w-64 h-48 object-cover rounded-xl"
            />

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-1">{service.name}</h2>
              <p className="text-gray-600 text-sm mb-3">
                {service.description.length > 100
                  ? service.description.slice(0, 100) + "..."
                  : service.description}
              </p>

              {/* Provider Info */}
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={service.providerImage}
                  alt={service.providerName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-gray-700">{service.providerName}</p>
                  <p className="text-xs text-gray-500">{service.area}</p>
                </div>
              </div>

              {/* Price & Button */}
              <div className="flex justify-between items-center mt-3">
                <p className="text-lg font-bold text-purple-700">${service.price}</p>
                <Link to={`/services/${service._id}`}>
                  <button className="btn btn-sm btn-outline btn-primary">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {allServices?.length === 0 && (
          <p className="text-center text-gray-500">No services available.</p>
        )}
      </div>
    </div>
    );
};

export default AllServices;
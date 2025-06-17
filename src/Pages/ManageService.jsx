import React, { use } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../AuthContext';

const ManageService = () => {

    const services = useLoaderData();
    const {user} = use(AuthContext);

    const myServices = services.filter((service) => service.providerEmail === user.email)

    console.log(myServices.length)
    return (
        <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Your Services</h1>

      {myServices.length === 0 ? (
        <p className="text-gray-500">You haven't added any services yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myServices.map((service) => (
            <div
              key={service._id}
              className="bg-white shadow-md rounded-lg p-4 relative"
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-40 object-cover rounded mb-3"
              />
              <h2 className="text-xl font-semibold">{service.name}</h2>
              <p className="text-gray-700 mb-2">Price: BDT {service.price}</p>
              <div className="flex justify-between">
                <button
                  onClick={() => handleEdit(service._id)}
                  className="btn btn-sm btn-warning"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(service._id)}
                  className="btn btn-sm btn-error"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    );
};

export default ManageService;
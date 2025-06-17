import React, { use, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../AuthContext';
import Swal from 'sweetalert2';

const ManageService = () => {

    const services = useLoaderData();
    const {user} = use(AuthContext);

    const [myServices, setMyServices] = useState(services.filter((service) => service.providerEmail === user.email))

    const [selectedService, setSelectedService] = useState(null);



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
        fetch(`http://localhost:3000/services/${id}`, {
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

        fetch(`http://localhost:3000/services/${selectedService._id}`, {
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
                  onClick={() => handleEdit(service)}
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

      {/* Edit Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg max-w-lg w-full relative">
            <button
              className="absolute top-2 right-2 text-xl"
              onClick={() => setSelectedService(null)}
            >
              ✖
            </button>
            <h2 className="text-2xl font-semibold mb-4">Edit Service</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                type="text"
                name="name"
                defaultValue={selectedService.name}
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="price"
                defaultValue={selectedService.price}
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="image"
                defaultValue={selectedService.image}
                className="input input-bordered w-full"
              />
              <textarea
                name="description"
                rows="4"
                defaultValue={selectedService.description}
                className="textarea textarea-bordered w-full"
              ></textarea>
              <button type="submit" className="btn btn-primary w-full">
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
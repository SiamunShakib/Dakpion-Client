// import React, { use } from 'react';

import { Link } from "react-router";

const PopularServices = ({services}) => {
    // const services = use(servicesPromise);
    console.log(services)
    return (
         <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Popular Services</h2>
      <p>Total Services: {services?.length || 0}</p>

      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {services?.map(service => (
          <div key={service._id} className="border p-4 rounded shadow">
            <h3 className="font-semibold text-lg">{service.name}</h3>
            <p>Price: {service.price} BDT</p>
            <p>Area: {service.area}</p>
            <p>{service._id}</p>
            <div className="card-actions justify-end">
            <Link to={`/services/${service._id}`}><button className="btn btn-primary">View Details</button></Link>
        </div>
          </div>
        ))}
        
      </div>
    </div>
    );
};

export default PopularServices;
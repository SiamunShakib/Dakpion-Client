import React from 'react';
import { useLoaderData } from 'react-router';

const AllServices = () => {
    const allServices = useLoaderData();
    console.log(allServices.length)
    return (
        <div>
            <div className='grid grid-cols-2'>
                {
                    allServices?.map(singleService => (
                        <h2>{singleService.name}</h2>
                    ))
                }
            </div>
        </div>
    );
};

export default AllServices;
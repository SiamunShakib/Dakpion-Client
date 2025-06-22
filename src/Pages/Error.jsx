import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div>
            <Helmet>
                <title>Dakpion | Error</title>
            </Helmet>
              <div className='min-h-screen flex flex-col justify-center '>
            <h2 className='mx-auto text-center text-6xl mt-10 font-bold bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 bg-clip-text text-transparent'>Page Not Found</h2>

            <Link
                to="/"
                className=" mt-15 relative inline-flex items-center gap-3 px-12 py-4 font-bold uppercase tracking-widest text-white bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 rounded-lg
                shadow-lg shadow-indigo-900/50 focus:outline-none focus:ring-4 focus:ring-indigo-500 overflow-hidden transition duration-300 ease-in-out hover:brightness-110 hover:scale-105 w-fit mx-auto">
                {/* Skewed background accent */}
                <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
                Go To Home
            </Link>
        </div>
        </div>
    );
};

export default Error;
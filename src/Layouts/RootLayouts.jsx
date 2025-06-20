import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const RootLayouts = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <div>
                <Navbar></Navbar>
            </div>
            <main className='flex-grow w-11/12 xl:w-5/6 mx-auto mt-15 md:mt-20 xl:mt-30'>
                <Outlet></Outlet>
            </main>
            <div>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default RootLayouts;
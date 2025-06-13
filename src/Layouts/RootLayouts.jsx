import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const RootLayouts = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar></Navbar>
            <main className='flex-grow'><Outlet></Outlet></main>
            <Footer></Footer>
        </div>
    );
};

export default RootLayouts;
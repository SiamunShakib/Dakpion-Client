import React from 'react';
import Slider from '../Components/Slider';
import PopularServices from '../Components/PopularServices';
import { useLoaderData } from 'react-router';
import HowItWorks from '../Components/HowItWorks';
import Testimonials from '../Components/Testimonials';
import DemoNav from '../Components/DemoNav';

const Home = () => {

    const services = useLoaderData()
    return (
        <div>
            <Slider></Slider>
            <PopularServices services={services}></PopularServices>
            <HowItWorks></HowItWorks>
            <DemoNav></DemoNav>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;
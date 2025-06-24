import React from 'react';
import Slider from '../Components/Slider';
import PopularServices from '../Components/PopularServices';
import { useLoaderData } from 'react-router';
import HowItWorks from '../Components/HowItWorks';
import Testimonials from '../Components/Testimonials';

const Home = () => {

    const services = useLoaderData()
    return (
        <div>
            <Slider></Slider>
            <PopularServices services={services}></PopularServices>
            <HowItWorks></HowItWorks>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;
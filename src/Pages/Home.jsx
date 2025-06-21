import React from 'react';
import Slider from '../Components/Slider';
import PopularServices from '../Components/PopularServices';
import { useLoaderData } from 'react-router';
import HowItWorks from '../Components/HowItWorks';

const Home = () => {

    const services = useLoaderData()
    return (
        <div>
            <Slider></Slider>
            <PopularServices services={services}></PopularServices>
            <HowItWorks></HowItWorks>
        </div>
    );
};

export default Home;
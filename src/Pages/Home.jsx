import React from 'react';
import Slider from '../Components/Slider';
import PopularServices from '../Components/PopularServices';
import { useLoaderData } from 'react-router';

const Home = () => {

    const services = useLoaderData()
    return (
        <div>
            <Slider></Slider>
            <PopularServices services={services}></PopularServices>
        </div>
    );
};

export default Home;
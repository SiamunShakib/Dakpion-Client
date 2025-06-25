import React from 'react';
import PopularServices from '../Components/PopularServices';
import { useLoaderData } from 'react-router';
import HowItWorks from '../Components/HowItWorks';
import Testimonials from '../Components/Testimonials';
import HeroSection from './HeroSection';

const Home = () => {

    const services = useLoaderData()
    return (
        <div>
            <HeroSection></HeroSection>
            <PopularServices services={services}></PopularServices>
            <HowItWorks></HowItWorks>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;
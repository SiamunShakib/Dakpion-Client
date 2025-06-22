import React from 'react';
import { Helmet } from 'react-helmet-async';

const Loading = () => {
    return (
         <div className='min-h-screen flex items-center'>
            <Helmet>
                <title>Dakpion | Loading</title>
            </Helmet>
            <span className="loading loading-bars loading-xl mx-auto"></span>
        </div>
    );
};

export default Loading;
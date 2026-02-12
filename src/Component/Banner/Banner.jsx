import React from 'react';

const Banner = () => {
    return (
        <div className='w-[90%] mx-auto my-8  flex justify-around gap-4'>
            <div className='bg-red-400 w-full text-center p-8 rounded-lg'>
            <h3 className=''>In-Progress</h3>
            <h1 className='font-semibold text-xl'>0</h1>
            </div>
            <div className='bg-yellow-400 w-full text-center p-8 rounded-lg'>
            <h3 className=''>Resolved</h3>
            <h1 className='font-semibold text-xl'>0</h1>
            </div>
        </div>
    );
};

export default Banner;
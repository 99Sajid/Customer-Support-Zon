import React from 'react';

const Banner = ({progressCount, resolvedCount}) => {
    return (
        <div className=' w-[90%] mx-auto my-8  flex justify-around gap-4'>
            <div className='relative bg-[#422AD5] w-full text-center rounded-lg flex justify-between'>
            <div> <img className='w-40 mx-auto' src="/src/assets/vector1.png" alt="logo" /></div>
           <div className='absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'> <h3 className=''>In-Progress</h3>
            <h1 className='font-semibold text-xl'>{progressCount}</h1></div>
            <div> <img className='w-40 mx-auto scale-x-[-1]' src="/src/assets/vector1.png" alt="logo" /></div>
            </div>
            <div className='relative bg-[#02A53B] w-full text-center rounded-lg flex justify-between'>
            <div> <img className='w-40 mx-auto' src="/src/assets/vector1.png" alt="logo" /></div>
            <div className='absolute text-center top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'> <h3 className=''>Resolved</h3>
            <h1 className='font-semibold text-xl'>{resolvedCount}</h1></div>
            <div> <img className='w-40 mx-auto scale-x-[-1]' src="/src/assets/vector1.png" alt="logo" /></div>
</div>
        </div>
    );
};

export default Banner;
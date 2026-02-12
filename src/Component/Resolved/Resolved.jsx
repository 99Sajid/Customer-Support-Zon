import React from 'react';

const Resolved = ({ticket}) => {
    console.log(ticket);
    return (
        <div className=' p-5 rounded-lg px-2 py-2 shadow-lg bg-green-100 border-l-4 border-green-500'>
            <h2 className='text-sm font-semibold'>{ticket.title}</h2>
        </div>
        
    );
};

export default Resolved;
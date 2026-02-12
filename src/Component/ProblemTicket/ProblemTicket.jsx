import React from 'react';

const ProblemTicket = ({ticket}) => {
    return (
        <div className=' px-2 py-2 rounded-lg shadow-lg'>
            <div className='flex items-center justify-between'>
            <h2 className='text-xl font-bold'>{ticket.title}</h2>
            <button className='btn bg-blue-300 text-white px-1 py-1 rounded-xl text-xs'>{ticket.status}</button>
            </div>
            <p className='text-xs mt-2'>{ticket.description}</p>

            <div className='flex items-center justify-between mt-5'>
            <div className='flex gap-8'>
            <h4 className='text-xs mt-2'>#{ticket.id}</h4>
            <h4 className={`text-xs mt-2 ${ticket.priority === 'HIGH' ? 'text-red-500' : ticket.priority === 'MEDIUM' ? 'text-yellow-500' : 'text-green-500'}`}>{ticket.priority}</h4>
            </div>
            <div className='flex gap-8'>
            <h4 className='text-xs mt-2'>{ticket.customerName}</h4>
            <h4 className='text-xs mt-2'>{ticket.createdAt}</h4>
            </div>


            </div>
        </div>
    );
};

export default ProblemTicket;
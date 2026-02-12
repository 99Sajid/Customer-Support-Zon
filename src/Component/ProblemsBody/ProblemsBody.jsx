import React, { use } from 'react';
import ProblemTicket from '../ProblemTicket/ProblemTicket';

const ProblemsBody = ({responseData}) => {
    const data=use(responseData);
    console.log(data);
    return (
       <div className='w-[90%] mx-auto md:flex gap-5 pb-10'>
       <div className='w-full md:w-[75%]'>
       <h1>Customer Tickets</h1>
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 md:pb-0'>
        
           
           {
           data?.map((ticket)=><ProblemTicket key={ticket.id} ticket={ticket}></ProblemTicket>)
           }
           
        </div>
        </div>
        <div className='w-full md:w-[25%]'>
        <h1>Task Status</h1>
        <div className=' bg-gray-100 p-5 rounded-lg'></div>
        </div>
        
        </div>
    );
};

export default ProblemsBody;
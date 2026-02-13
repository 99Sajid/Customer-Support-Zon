import React from 'react';
import { toast } from 'react-toastify';

const ProblemTicket = ({ticket, task, setTask, setProgressCount}) => {
    const taskaddHandler=(ticket)=>{
        if(task.find(t=>t.id === ticket.id)){
            return;
        }
        toast("Task added to progress");
        const newTask=[...task,ticket];
        setTask(newTask);
        setProgressCount(prev => prev + 1);
        
    }


    return (
        <div className=' px-2 py-2 rounded-lg bg-base-100 shadow-2xl cursor-pointer' onClick={()=>taskaddHandler(ticket)}>
            <div className='flex items-center justify-between'>
            <h2 className='text-sm font-semibold'>{ticket.title}</h2>
            <button className={` ${ticket.status === 'Open' ? 'bg-green-500' : ticket.status === 'In-Progress' ? 'bg-yellow-500' : 'bg-red-500'} px-1 text-white rounded-xl text-xs`}>{ticket.status}</button>
            </div>
            <p className='text-xs mt-2'>{ticket.description}</p>

            <div className='flex items-center justify-between mt-5'>
            <div className='flex gap-4'>
            <h4 className='text-xs mt-2'>#{ticket.id}</h4>
            <h4 className={`text-xs mt-2 ${ticket.priority === 'HIGH' ? 'text-red-500' : ticket.priority === 'MEDIUM' ? 'text-yellow-500' : 'text-green-500'}`}>{ticket.priority}</h4>
            </div>
            <div className='flex gap-5'>
            <h4 className='text-xs mt-2'>{ticket.customerName}</h4>
            <h4 className='text-xs mt-2'><i className="fa-regular fa-calendar"></i> {ticket.createdAt}</h4>
            </div>


            </div>
        </div>
    );
};

export default ProblemTicket;
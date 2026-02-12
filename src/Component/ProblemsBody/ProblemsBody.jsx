import React, { useState } from 'react';
import ProblemTicket from '../ProblemTicket/ProblemTicket';
import ProblemTask from '../ProblemTask/ProblemTask';
import Resolved from '../Resolved/Resolved';
import { useEffect } from 'react';

const ProblemsBody = ({ data, setData, setProgressCount, setResolvedCount}) => {
    
    const [task, settask]=useState([]);
    
    const [resolvedTask, setResolvedTask]=useState([]);
    
   useEffect(() => {
  if (resolvedTask.length === 0) return;

  const resolvedIds = new Set(resolvedTask.map(t => t.id));

  // Remove resolved tasks from task
  settask(prevTask => prevTask.filter(t => !resolvedIds.has(t.id)));

  // Remove resolved tasks from data
  setData(prevData => prevData.filter(d => !resolvedIds.has(d.id)));

}, [resolvedTask, setData, setResolvedCount]);
    
    return (
       <div className='w-[90%] mx-auto md:flex gap-5 pb-10'>
       <div className='w-full md:w-[75%]'>
       <h1>Customer Tickets</h1>
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-5 pb-4 md:pb-0'>
        
           
           {
           data?.map((ticket)=><ProblemTicket 
           key={ticket.id} ticket={ticket} 
           task={task} setTask={settask} setProgressCount={setProgressCount}>
           </ProblemTicket>)
           }
           
        </div>
        </div>
        <div className='w-full md:w-[25%]'>
        <h1>Task Status</h1>
        <div className='flex flex-col gap-2'>
        {
            task?.length > 0 ? task?.map((ticket)=><ProblemTask 
            key={ticket.id} task={ticket} 
            resolvedTask={resolvedTask}
            setResolvedTask={setResolvedTask}
            setResolvedCount={setResolvedCount}
            setProgressCount={setProgressCount}>
            </ProblemTask>):<p className='text-sm text-gray-500'>No task added yet.</p>
        }
        </div>
        <div>
        <h1>Resolved Tasks</h1>
        <div className='flex flex-col gap-2'>
        {
            resolvedTask?.length > 0 ? resolvedTask?.map((ticket)=><Resolved 
            key={ticket.id} 
            ticket={ticket}
            ></Resolved>):<p className='text-sm text-gray-500'>No task resolved yet.</p>
        }
        </div>
        </div> 
        </div>
        </div>
    );
};

export default ProblemsBody;
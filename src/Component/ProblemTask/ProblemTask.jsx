import React from 'react';
import { toast } from 'react-toastify';

const ProblemTask = ({task,resolvedTask, setResolvedTask, setResolvedCount, setProgressCount}) => {
    const handleCompleted = (task) => {
        if(!resolvedTask.includes(task)){
            const updatedResolvedTask = [...resolvedTask, task];
            setResolvedTask(updatedResolvedTask);
        }
        toast("Task marked as completed,successfully!");
        setResolvedCount(prev => prev + 1);
        setProgressCount(prev => prev - 1);
    };
    return (
        <div className=' bg-base-100 p-5 rounded-lg px-2 py-2 shadow-2xl '>
        <h2 className='text-sm font-semibold'>{task.title}</h2>
        <button className='btn w-full bg-[#02A53B]' onClick={()=>handleCompleted(task)}>Completed</button>
        </div>
    );
};

export default ProblemTask;
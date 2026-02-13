import './App.css'
import Navbar from './Component/Navbar/Navbar'
import Footer from './Component/Footer/Footer'
import Banner from './Component/Banner/Banner'
import ProblemsBody from './Component/ProblemsBody/ProblemsBody'  
import { Suspense, } from 'react'
import React, { useState } from 'react';
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';

function App() {
  const [progressCount, setProgressCount] = useState(0);
  const [resolvedCount, setResolvedCount] = useState(0);
  const [data, setData]=useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/Ticket/ticket.json");
      const json = await res.json();
      setData(json);
    };
    fetchData();
  }, []);

  return (
    <>
    <Navbar></Navbar>
    
    <Banner progressCount={progressCount} resolvedCount={resolvedCount}></Banner>
    
    <Suspense fallback={<div>Loading...</div>}>
    {data !== 0? <ProblemsBody
     data={data} setData={setData}
      setProgressCount={setProgressCount}
      setResolvedCount={setResolvedCount}
     ></ProblemsBody> : <p className='text-center text-sm text-gray-500'>No tickets available.</p>}
    </Suspense>
    <Footer></Footer>
    <ToastContainer />

    </>
  )
}

export default App

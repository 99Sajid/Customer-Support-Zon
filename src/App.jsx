import './App.css'
import Navbar from './Component/Navbar/Navbar'
import Footer from './Component/Footer/Footer'
import Banner from './Component/Banner/Banner'
import ProblemsBody from './Component/ProblemsBody/ProblemsBody'  
import { Suspense } from 'react'

function App() {

  const fatchData = async () => {
    const res= await fetch("/public/Ticket/ticket.json")
    return res.json();
  }
   const responseData=fatchData();

  return (
    <>
    <Navbar></Navbar>
    
    <Banner></Banner>
    
    <Suspense fallback={<div>Loading...</div>}>
    <ProblemsBody responseData={responseData}></ProblemsBody>
    </Suspense>
    <Footer></Footer>

    </>
  )
}

export default App

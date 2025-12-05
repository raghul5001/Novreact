import React, { useEffect } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';



function Dashboard() {

  useEffect(() =>{
    toast.success("Auto trigger")
  },[])

    useEffect(() =>{
    toast.error("Auto error")
  },[])


  return (
    <div>
    <ToastContainer/>

    </div>
  )
}

export default Dashboard

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./Signup.scss"
import person1 from "./Images/person1.png"
import person2 from "./Images/person2.png"
import Header from './Common/Header'
import { ToastContainer, toast } from 'react-toastify';

function Signup() {


          const[fname , setFname] = useState('')
           const[lname , setLname] = useState('')
           const[username , setUsername] = useState('')
           const[password , setPassword] = useState('')

           const handleSignup = (e) =>{
             e.preventDefault()

             if(fname === '' || lname === '' || username === '' || password === ''){
              toast.error("pls fill all the details")
             }else{
              localStorage.setItem("user" , username)
              localStorage.setItem("pass" , password)

              setTimeout(()=>{
                window.location.href = "/loginpage"
              }, 3000)
            
            toast.success("Signup success")
             }
           }
  return (
    <div className='wrap'>
      
       <ToastContainer/>
       <form onSubmit={handleSignup} className='wrap-form'>
        <h3>Signup</h3>
          <input type='text'
          placeholder='Enter the firstname'
          value={fname}
          onChange={(e) => setFname(e.target.value)}
          />
         
           <input type='text'
          placeholder='Enter the lastname'
          value={lname}
          onChange={(e) => setLname(e.target.value)}
          />

           <input type='text'
          placeholder='Enter the username'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          />


 <input type='password'
          placeholder='Enter the password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />


          <button type='submit'>Signup</button>
       </form>
         
    </div>
  )
}

export default Signup


// button --------  button   (onclick)
//         -------  submit    ()
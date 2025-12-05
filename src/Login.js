import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const[olduser , setOlduser] = useState(localStorage.getItem("user"))
  
  return (
    <div>
      <h1>This is login page</h1>

      <Link to="/dashboardpage">
 <button>GOTO</button>
</Link>
    </div>
  )
}

export default Login

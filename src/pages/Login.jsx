import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate();

    const handleButton = ()=>{
        navigate("/user/1")
    }
  return (
    <div>
        <button onClick={handleButton}>Login</button>
    </div>
  )
}

export default Login
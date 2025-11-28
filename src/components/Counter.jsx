import React, { useEffect, useState } from 'react'

const Counter = () => {
    const [count,setCount]=useState(0);

    useEffect(()=>{
        console.log(`Your count is ${count}`)
    },[count])

    const handleButton=()=>{
        setCount(count+1)
    }
  return (
    <div>
        <h1>Count :{count}</h1>
        <button onClick={handleButton}>INC</button>
    </div>
  )
}

export default Counter
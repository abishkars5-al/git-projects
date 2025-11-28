import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'


const fetchUsers=()=>{
    return axios.get("https://jsonplaceholder.typicode.com/users")
    .then(res=>res.data)
}


const Tanstack = () => {
    const{ data,isLoading,isError,error}=useQuery({
        queryKey:['users'],
        queryFn:fetchUsers
    });

    if(isLoading)
        return <p>Loading...</p>
    
    if(isError)
        return <p>Error:{error.message}</p>
  return (
    <div>
        <ul>
            {data.map(user=> <li key={user.id}>
                {user.name}
            </li>)}
        </ul>
    </div>
  )
}

export default Tanstack
import axios from 'axios';
import React, { useState } from 'react'

const UserFilter = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useState(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("https://jsonplaceholder.typicode.com/users");
                setUsers(response.data);
                setLoading(false)
            } catch (error) {
                console.log("error in fetching data",error)
            }

        }
        fetchUsers();
    })
    return (
        <div>
            <h1>User List</h1>
            {loading ? (
                <p>Loading data ....</p>
            ):(
                <ul>
                    {users.map((user)=>(
                        <li key={user.id}>
                            <p>{user.name}</p>
                            <p>{user.email}</p>
                            <p>{user.company.name}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default UserFilter
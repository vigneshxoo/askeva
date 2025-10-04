import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { api } from './EndPoint'
export const Home = ({ onLogout }) => {
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [data, setData] = useState([])
    console.log(data)


    useEffect(() => {
        axios.get(`${api}/profile`, { withCredentials: true })
            .then(res => {
                const result = res.data.userAccounts;
                setData(result)
                setLoading(false);
            })
            .catch((error) => {
                setError(error?.response?.data?.message || "");
                setLoading(false);
            });
    }, []);

    const arr=Array.isArray(data)?data:[data]

    if(loading)<p>loaidng data pls wait</p>
    return (
        <div>
            {error && <p>{error}</p>}
            <h1>welcome to home</h1>
            <p>profile</p>
            {
                arr.map((val)=>(
                    <div >
                    <p>name:{val.name}</p>
                    <p>email:{val.email}</p>
                    </div>
                ))
            }
            <button className='bg-red-300' onClick={onLogout}>logout</button>
        </div>
    )
}

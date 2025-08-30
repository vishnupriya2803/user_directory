import { useEffect, useState } from 'react';
import './User.css';
import UserCard from './UserCard';

const User = () => {
    const [name,setName]=useState([]);

    useEffect(()=>{
        fetch('https://randomuser.me/api/?results=20')
        .then((res)=>res.json())
        .then((data)=>setName(data.results));
    },[]);

  return (
    <div className='p-6 bg-gray-300' >
        <h1 className='text-4xl font-400 mb-6 text-center font-serif'>User Directory</h1>
        <div className='grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 '>
            {name.map((name,index)=>(
                <UserCard key={index} user={name}/>
            ))}
        </div>
    </div>
  )
}

export default User
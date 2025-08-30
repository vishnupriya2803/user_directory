import React from 'react'
import './User.css'

const UserCard = ({ user}) => {
  return (
    <div className='border-4 border-black-400 rounded-xl p-8 bg-sky-200'>
        <img src={user.picture.large} alt={`${user.name.first} ${user.name.last}`} className='rounded-full w-24 h-24 mx-auto' />
        <h2 className='text-lg fint semibold text-center mt-4'>{user.name.first} {user.name.last}</h2>
        <p className='text-gray-600 text-center'>{user.email}</p>
        <p className='text-gray-600 text-center'>{user.phone}</p>
    </div>
  )
}

export default UserCard
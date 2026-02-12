import React from 'react'
import Search from '../Leftpart/Search.jsx'
import Users from '../Leftpart/Users.jsx'
import Logout from '../Leftpart/Logout.jsx'

function Left() {
  return (
    <div className='w-[30%] bg-[#0E1325] text-[#F4F6FF]'>
        <Search />
        <Users />
        <Logout />
    </div>
  )
}

export default Left

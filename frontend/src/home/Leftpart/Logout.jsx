import React from 'react'
import { RiLogoutCircleRLine } from "react-icons/ri";

function Logout() {
    return (
        <div className='h-[10vh]'>
            <div className=''>
                <button className=''>
                    <RiLogoutCircleRLine className='text-5xl cursor-pointer ml-4 mt-2 p-2 hover:bg-[#2b304a] rounded-full duration-300' />
                </button>
            </div>
        </div>
    )
}

export default Logout

import React from 'react'
import { IoSend } from "react-icons/io5";

function Typesend() {
  return (
    <div className='flex space-x-2 justify-center h-[8vh] items-center bg-gray-600'>
        <div className='w-[70%]'>
            <input type="text" placeholder="Type here" className="input w-full border border-b-gray-700 outline-none px-4 py-3" />
        </div>
        <button>
            <IoSend className='text-3xl'/>
        </button>
    </div>
  )
}
 
export default Typesend

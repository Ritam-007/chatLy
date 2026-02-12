import React from 'react'
import { IoSearch } from "react-icons/io5";

function Search() {
    return (
        <div className='h-[10vh]'>
            <div className='px-6 py-4'>
                <form action="">
                    <div className='flex space-x-5'>
                        <label className="input rounded-full bg-[#171C33] border border-[#2A2F4A] text-[#E8ECFF] placeholder:text-[#9AA3D1] focus:border-[#6C7CFF]">
                            <input type="search" className="grow pl-3 pb-1 text-sm" placeholder="Search" />
                        </label>
                        <button>
                            <IoSearch className='text-4xl p-1 hover:bg-[#2b304a] rounded-full duration-300' />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Search

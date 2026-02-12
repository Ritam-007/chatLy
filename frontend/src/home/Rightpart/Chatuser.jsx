import React from 'react'

function Chatuser() {
    return (
        <div>
            <div className='flex hover:cursor-pointer h-[8vh] items-center justify-center bg-gray-600 hover:bg-[#2f3552] border-white px-4 py-3space-x-4'>
                <div className="avatar avatar-online">
                    <div className="w-16 rounded-full">
                        <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
                    </div>
                </div>
                <div>
                    <h1 className='text-[#F4F6FF] font-bold text-xl'>Name</h1>
                    <span className='text-[#F4F6FF] text-xs'>Online</span>
                </div>
            </div>
        </div>
    )
}

export default Chatuser

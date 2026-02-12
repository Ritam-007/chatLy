import React from 'react'

function User() {
    return (
        <div>
            <div className='flex my-4 px-4 py-3 hover:cursor-pointer hover:bg-[#1f2542] duration-200 rounded-xl'>
                <div className="avatar avatar-online">
                    <div className="w-12 rounded-full">
                        <img src="https://img.daisyui.com/images/profile/demo/gordon@192.webp" />
                    </div>
                </div>
                <div>
                    <h1 className='text-[#F4F6FF] font-bold'>Name</h1>
                    <span className='text-[#9AA3D1] text-xs'>Mail id</span>
                </div>
            </div>
        </div>
    )
}

export default User

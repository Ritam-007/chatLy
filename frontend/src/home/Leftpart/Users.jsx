import React from 'react'
import User from './User.jsx'

function Users() {
    return (
        <div className='py-4 px-4'>
            <div className='pb-4'>
                <h1 className='px-8 py-2 text-gray-200 font-semibold bg-[#2f3552] rounded-2xl'>
                    Messages
                </h1>
            </div>
            <div className='flex-1 overflow-y-auto no-scrollbar' style={{ maxHeight: "calc(80vh - 10vh)" }}>
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
                <User />
            </div>
        </div>
    )
}

export default Users
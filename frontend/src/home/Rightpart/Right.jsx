import React from 'react'
import Chatuser from '../Rightpart/Chatuser.jsx'
import Messages from '../Rightpart/Messages.jsx'
import Typesend from '../Rightpart/Typesend.jsx'

function Right() {
  return (
    <div className=' w-[70%] bg-[#7d7d7d]'>
        <Chatuser />
        <div className='flex-1 overflow-y-auto no-scrollbar' style={{maxHeight: "calc(92vh - 8vh)"}}>
          <Messages />
        </div>
        <Typesend />
    </div>
  )
}

export default Right


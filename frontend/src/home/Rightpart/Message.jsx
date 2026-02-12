import React from 'react'

function Message() {
    return (
        <div>
            <div className="chat chat-start">
                <div className="chat-bubble chat-bubble-primary rounded-t-2xl rounded-r-2xl">What kind of nonsense is this</div>
            </div>
            <div className="chat chat-end">
                <div className="chat-bubble chat-bubble-error rounded-t-2xl rounded-l-2xl">It's never happened before.</div>
            </div>
        </div>
    )
}

export default Message

import React from 'react'

const Conversation = ({ conversation, onClick }) => {
  const name = conversation.members.find((m) => m.f_name).f_name || 'User'
  return (
    <div className="p-2 border-b cursor-pointer hover:bg-gray-100" onClick={onClick}>
      <p className="font-medium">{name}</p>
    </div>
  )
}

export default Conversation

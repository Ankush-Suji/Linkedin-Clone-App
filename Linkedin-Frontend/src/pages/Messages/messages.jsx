import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Conversation from '../../components/Conversation/conversation'
import MessageBox from '../../components/Message/messageBox'
import socket from '../../socket'

const Messages = () => {
  const [conversations, setConversations] = useState([])
  const [currentConv, setCurrentConv] = useState(null)
  const [messages, setMessages] = useState([])
  const user = JSON.parse(localStorage.getItem('userInfo'))

  const fetchConversations = async () => {
    try {
      const res = await axios.get('/api/conversation/get-conversation', { withCredentials: true })
      setConversations(res.data.conversations)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchMessages = async (convId) => {
    try {
      const res = await axios.get(`/api/message/${convId}`, { withCredentials: true })
      setMessages(res.data.messages)
      socket.emit('joinConversation', convId)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    socket.on('receiveMessage', (msg) => {
      setMessages((prev) => [...prev, msg])
    })
  }, [])

  return (
    <div className="flex h-screen">
      <div className="w-1/3 border-r overflow-auto">
        {conversations.map((conv) => (
          <Conversation
            key={conv._id}
            conversation={conv}
            onClick={() => {
              setCurrentConv(conv)
              fetchMessages(conv._id)
            }}
          />
        ))}
      </div>
      <div className="w-2/3">
        {currentConv ? <MessageBox messages={messages} conversation={currentConv} /> : <p className="p-4">Select a conversation</p>}
      </div>
    </div>
  )
}

export default Messages

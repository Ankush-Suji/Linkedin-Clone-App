import React, { useState } from 'react'
import axios from 'axios'

const MessageModal = ({ selfData, userData, conversationId, onMessageSent }) => {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!message.trim()) return

    try {
      setLoading(true)

      // Send message to backend
      const res = await axios.post(
        '/api/message',
        {
          conversation: conversationId,
          message: message.trim(),
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true, // required for cookies auth
        }
      )

      // Call the parent callback to update messages in UI
      if (onMessageSent) onMessageSent(res.data)

      // Clear the input
      setMessage('')
    } catch (err) {
      console.error('Failed to send message:', err)
      alert('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="my-5">
      <div className="w-full mb-4">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="p-2 mt-1 w-full border rounded-md"
          placeholder="Enter Message"
          cols={10}
          rows={5}
        />
      </div>

      <button
        onClick={handleSendMessage}
        disabled={loading}
        className="bg-blue-950 text-white w-fit py-1 px-3 cursor-pointer rounded-2xl"
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
    </div>
  )
}

export default MessageModal

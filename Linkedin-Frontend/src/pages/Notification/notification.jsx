import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Notification = () => {
  const [notifications, setNotifications] = useState([])

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/notification', { withCredentials: true })
      setNotifications(res.data.notifications)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Notifications</h2>
      {notifications.map((notif) => (
        <div key={notif._id} className={`p-2 mb-2 border rounded ${notif.isRead ? 'bg-gray-100' : 'bg-blue-100'}`}>
          <p>{notif.content}</p>
        </div>
      ))}
    </div>
  )
}

export default Notification

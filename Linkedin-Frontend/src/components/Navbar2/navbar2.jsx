import React from 'react'
import { Link } from 'react-router-dom'

const Navbar2 = () => {
  const handleLogout = () => {
    localStorage.removeItem('isLogin')
    localStorage.removeItem('userInfo')
    window.location.href = '/login'
  }

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/feeds" className="text-2xl font-bold text-blue-800">LinkedIn Clone</Link>
      <div className="flex gap-4 items-center">
        <Link to="/myNetwork" className="px-3 py-1 rounded hover:bg-gray-200">My Network</Link>
        <Link to="/messages" className="px-3 py-1 rounded hover:bg-gray-200">Messages</Link>
        <Link to="/notification" className="px-3 py-1 rounded hover:bg-gray-200">Notifications</Link>
        <Link to="/profile/self" className="px-3 py-1 rounded hover:bg-gray-200">Profile</Link>
        <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-white rounded">Logout</button>
      </div>
    </nav>
  )
}

export default Navbar2

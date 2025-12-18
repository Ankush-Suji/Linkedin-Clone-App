import React from 'react'
import { Link } from 'react-router-dom'

const Navbar1 = () => {
  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-800">LinkedIn Clone</Link>
      <div className="flex gap-4">
        <Link to="/login" className="px-4 py-2 bg-blue-700 text-white rounded">Login</Link>
        <Link to="/signUp" className="px-4 py-2 border border-blue-700 text-blue-700 rounded">Sign Up</Link>
      </div>
    </nav>
  )
}

export default Navbar1

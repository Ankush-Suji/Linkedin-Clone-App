import React from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage = ({ changeLoginValue }) => {
  const navigate = useNavigate()

  const handleLoginRedirect = () => {
    navigate('/login')
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100 gap-6">
      <h1 className="text-5xl font-bold text-blue-800">Welcome to LinkedIn Clone</h1>
      <p className="text-lg text-gray-700">Connect with professionals around the world.</p>
      <button
        onClick={handleLoginRedirect}
        className="px-6 py-3 bg-blue-700 text-white rounded-lg"
      >
        Get Started
      </button>
    </div>
  )
}

export default LandingPage

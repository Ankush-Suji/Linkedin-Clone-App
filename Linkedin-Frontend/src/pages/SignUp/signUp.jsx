import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const SignUp = ({ changeLoginValue }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [f_name, setFname] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSignUp = async () => {
    try {
      const res = await axios.post('/api/auth/register', { email, password, f_name })
      localStorage.setItem('isLogin', true)
      localStorage.setItem('userInfo', JSON.stringify(res.data.data))
      changeLoginValue(true)
      navigate('/feeds')
    } catch (err) {
      setError(err.response?.data?.error || 'Sign Up Failed')
    }
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-4 bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-800">Sign Up</h1>
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="text"
        placeholder="Full Name"
        value={f_name}
        onChange={(e) => setFname(e.target.value)}
        className="p-2 border rounded w-64"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border rounded w-64"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border rounded w-64"
      />
      <button
        onClick={handleSignUp}
        className="px-6 py-2 bg-blue-700 text-white rounded-lg"
      >
        Sign Up
      </button>
    </div>
  )
}

export default SignUp

import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = ({ changeLoginValue }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    try {
      const res = await axios.post('/api/auth/login', { email, password }, { withCredentials: true })
      localStorage.setItem('isLogin', true)
      localStorage.setItem('userInfo', JSON.stringify(res.data.user))
      changeLoginValue(true)
      navigate('/feeds')
    } catch (err) {
      setError(err.response?.data?.error || 'Login Failed')
    }
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-4 bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-800">Login</h1>
      {error && <p className="text-red-500">{error}</p>}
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
        onClick={handleLogin}
        className="px-6 py-2 bg-blue-700 text-white rounded-lg"
      >
        Login
      </button>
    </div>
  )
}

export default Login

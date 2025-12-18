import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage/LandingPage'
import Login from './pages/Login/Login'
import SignUp from './pages/SignUp/SignUp'
import Feeds from './pages/Feeds/Feeds'
import Profile from './pages/Profile/Profile'
import MyNetwork from './pages/MyNetwork/MyNetwork'
import Messages from './pages/Messages/Messages'
import Notification from './pages/Notification/Notification'
import Navbar2 from './components/Navbar2/Navbar2'
import axios from 'axios'

const App = () => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/auth/self', { withCredentials: true })
        setUser(res.data.user)
      } catch (err) {
        console.error(err)
      }
    }
    fetchUser()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      {user && <Navbar2 user={user} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/feeds" element={<Feeds />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/mynetwork" element={<MyNetwork />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/notification" element={<Notification />} />
      </Routes>
    </div>
  )
}

export default App

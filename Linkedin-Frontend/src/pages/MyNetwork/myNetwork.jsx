import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProfileCard from '../../components/ProfileCard/profileCard'

const MyNetwork = () => {
  const [users, setUsers] = useState([])
  const user = JSON.parse(localStorage.getItem('userInfo'))

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/auth/findUser', { withCredentials: true })
      setUsers(res.data.users)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {users.map((u) => (
        <ProfileCard key={u._id} user={u} />
      ))}
    </div>
  )
}

export default MyNetwork

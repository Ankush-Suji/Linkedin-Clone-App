import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AboutModal from '../../components/AboutModal/aboutModal'
import ExpModal from '../../components/ExpModal/expModal'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [edit, setEdit] = useState(false)
  const user = JSON.parse(localStorage.getItem('userInfo'))

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`/api/auth/user/${user._id}`)
      setProfile(res.data.user)
    } catch (err) {
      console.error(err)
    }
  }

  const handleUpdate = async (updatedData) => {
    try {
      await axios.put('/api/auth/update', { user: updatedData }, { withCredentials: true })
      setProfile(updatedData)
      setEdit(false)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  if (!profile) return <p>Loading...</p>

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">{profile.f_name}</h1>
      {edit ? (
        <AboutModal handleEditFunc={handleUpdate} selfData={profile} />
      ) : (
        <>
          <p>{profile.about}</p>
          <button onClick={() => setEdit(true)} className="px-4 py-2 bg-blue-700 text-white rounded mt-2">
            Edit Profile
          </button>
        </>
      )}
      <ExpModal experience={profile.experience} />
    </div>
  )
}

export default Profile

import React from 'react'
import { Link } from 'react-router-dom'

const ProfileCard = ({ user }) => {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col items-center gap-2">
      <img src={user.profilePic} alt="profile" className="w-20 h-20 rounded-full" />
      <p className="font-semibold">{user.f_name}</p>
      <p className="text-sm text-gray-500">{user.headline}</p>
      <p className="text-sm text-gray-500">{user.curr_company} - {user.curr_location}</p>
      <Link to={`/profile/${user._id}`} className="mt-2 px-3 py-1 border rounded text-blue-700">
        View Profile
      </Link>
    </div>
  )
}

export default ProfileCard

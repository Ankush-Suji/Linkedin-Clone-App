import React from 'react'

const SingleActivity = ({ activity }) => {
  return (
    <div className="p-2 border rounded mb-2">
      <h3 className="font-bold">{activity.user.f_name}</h3>
      <p>{activity.desc}</p>
      {activity.imageLink && <img src={activity.imageLink} alt="activity" className="mt-2 max-h-64" />}
    </div>
  )
}

export default SingleActivity

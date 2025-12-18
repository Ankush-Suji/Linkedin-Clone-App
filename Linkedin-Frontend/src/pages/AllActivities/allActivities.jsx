import React, { useEffect, useState } from 'react'
import axios from 'axios'
import SingleActivity from '../SingleActivity/singleActivity'

const AllActivities = () => {
  const [activities, setActivities] = useState([])

  const fetchActivities = async () => {
    try {
      const res = await axios.get('/api/post/getAllPost')
      setActivities(res.data.posts)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchActivities()
  }, [])

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">All Activities</h2>
      {activities.map((act) => (
        <SingleActivity key={act._id} activity={act} />
      ))}
    </div>
  )
}

export default AllActivities

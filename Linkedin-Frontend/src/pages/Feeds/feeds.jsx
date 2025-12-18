import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Post from '../../components/Post/post.jsx'

const Feeds = () => {
  const [posts, setPosts] = useState([])
  const user = JSON.parse(localStorage.getItem('userInfo'))

  const fetchPosts = async () => {
    try {
      const res = await axios.get('/api/post/getAllPost')
      setPosts(res.data.posts)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Feeds</h2>
      {posts.map((post) => (
        <Post key={post._id} postData={post} ownData={user} refreshPosts={fetchPosts} />
      ))}
    </div>
  )
}

export default Feeds

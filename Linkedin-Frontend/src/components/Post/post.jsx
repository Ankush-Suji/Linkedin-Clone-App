import React, { useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const Post = ({ postData, ownData, refreshPosts }) => {
  const [likes, setLikes] = useState(postData.likes.length)
  const [liked, setLiked] = useState(postData.likes.includes(ownData._id))

  const handleLike = async () => {
    try {
      const res = await axios.post('/api/post/likeDislike', { postId: postData._id })
      setLikes(res.data.likes.length)
      setLiked(!liked)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="bg-white shadow rounded p-4 mb-4">
      <div className="flex gap-3 items-center mb-2">
        <img src={postData.user.profilePic} alt="profile" className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold">{postData.user.f_name}</p>
          <p className="text-sm text-gray-500">{postData.user.headline}</p>
        </div>
      </div>
      <p className="mb-2">{postData.desc}</p>
      {postData.imageLink && <img src={postData.imageLink} alt="post" className="w-full rounded mb-2" />}
      <div className="flex gap-3 items-center">
        <button onClick={handleLike} className={`px-3 py-1 rounded ${liked ? 'bg-blue-600 text-white' : 'border'}`}>
          {liked ? 'Unlike' : 'Like'} ({likes})
        </button>
        <button className="px-3 py-1 border rounded" onClick={refreshPosts}>Comment</button>
      </div>
    </div>
  )
}

export default Post

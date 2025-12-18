const PostModel = require('../models/post')
const NotificationModal = require('../models/notification')

exports.addPost = async (req, res) => {
  try {
    const { desc, imageLink } = req.body
    const addPost = new PostModel({ user: req.user._id, desc, imageLink })
    await addPost.save()
    res.status(201).json({ message: 'Post created', post: addPost })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

exports.likeDislikePost = async (req, res) => {
  try {
    const { postId } = req.body
    const post = await PostModel.findById(postId)
    if (!post) return res.status(400).json({ error: 'Post not found' })

    const index = post.likes.indexOf(req.user._id)
    if (index === -1) post.likes.push(req.user._id)
    else post.likes.splice(index, 1)

    await post.save()
    res.status(200).json({ message: index === -1 ? 'Post liked' : 'Post unliked', likes: post.likes })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

exports.getAllPost = async (req, res) => {
  try {
    const posts = await PostModel.find().sort({ createdAt: -1 }).populate('user', '-password')
    res.status(200).json({ posts })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

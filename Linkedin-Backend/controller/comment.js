const CommentModel = require('../models/comment');
const PostModel = require('../models/post');
const NotificationModel = require('../models/notification');

// Add a comment to a post
exports.commentPost = async (req, res) => {
  try {
    const { postId, comment } = req.body;
    const userId = req.user._id;

    // Check if post exists
    const postExist = await PostModel.findById(postId);
    if (!postExist) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Create a new comment
    const newComment = new CommentModel({
      user: userId,
      post: postId,
      comment,
    });

    await newComment.save();

    // Increment comment count in the post
    postExist.comments += 1;
    await postExist.save();

    // Populate the comment with user info
    const populatedComment = await CommentModel.findById(newComment._id).populate(
      'user',
      'f_name headline profilePic'
    );

    // Create notification for post owner if someone else comments
    if (!userId.equals(postExist.user)) {
      const content = `${req.user.f_name} has commented on your post`;
      const notification = new NotificationModel({
        sender: userId,
        reciever: postExist.user,
        content,
        type: 'comment',
        postId: postId.toString(),
      });
      await notification.save();
    }

    return res.status(201).json({
      message: 'Comment added successfully',
      comment: populatedComment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
};

// Get all comments of a post
exports.getCommentByPostId = async (req, res) => {
  try {
    const { postId } = req.params;

    // Check if post exists
    const isPostExist = await PostModel.findById(postId);
    if (!isPostExist) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Fetch all comments and populate user info
    const comments = await CommentModel.find({ post: postId })
      .sort({ createdAt: -1 })
      .populate('user', 'f_name headline profilePic');

    return res.status(200).json({
      message: 'Comments fetched',
      comments,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
};

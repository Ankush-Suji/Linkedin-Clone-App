const ConversationModal = require('../models/conversation');
const MessageModal = require('../models/message');

// Add a conversation or send message in an existing conversation
exports.addConversation = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { recieverId, message } = req.body;

    // Check if conversation between sender and receiver already exists
    let conversation = await ConversationModal.findOne({
      members: { $all: [senderId, recieverId] },
    });

    if (!conversation) {
      // Create new conversation
      conversation = new ConversationModal({
        members: [senderId, recieverId],
      });
      await conversation.save();
    }

    // Add message to conversation
    const newMessage = new MessageModal({
      sender: senderId,
      conversation: conversation._id,
      message,
    });

    await newMessage.save();

    // Populate message with sender info
    const populatedMessage = await MessageModal.findById(newMessage._id).populate(
      'sender',
      'f_name profilePic headline'
    );

    return res.status(201).json({
      message: 'Message Sent',
      conversationId: conversation._id,
      newMessage: populatedMessage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
};

// Get all conversations of logged-in user
exports.getConversation = async (req, res) => {
  try {
    const loggedinId = req.user._id;

    // Find conversations where the logged-in user is a member
    const conversations = await ConversationModal.find({
      members: { $in: [loggedinId] },
    })
      .sort({ updatedAt: -1 })
      .populate('members', 'f_name profilePic headline');

    return res.status(200).json({
      message: 'Fetched Successfully',
      conversations,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
};

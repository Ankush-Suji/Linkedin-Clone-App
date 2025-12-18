const MessageModal = require('../models/message');
const ConversationModal = require('../models/conversation');

// SEND MESSAGE
exports.sendMessage = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { conversation, message, picture } = req.body;

    // validate conversation
    const convExist = await ConversationModal.findById(conversation);
    if (!convExist) {
      return res.status(400).json({ error: 'Conversation not found' });
    }

    // create message
    const newMessage = new MessageModal({
      sender: senderId,
      conversation,
      message,
      picture
    });

    await newMessage.save();

    // populate sender data
    const populatedMessage = await MessageModal.findById(newMessage._id)
      .populate('sender', 'f_name profilePic headline');

    return res.status(201).json(populatedMessage);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Server error',
      message: err.message
    });
  }
};


// GET ALL MESSAGES OF A CONVERSATION
exports.getMessage = async (req, res) => {
  try {
    const { convId } = req.params;

    // check conversation
    const convExist = await ConversationModal.findById(convId);
    if (!convExist) {
      return res.status(400).json({ error: 'Conversation not found' });
    }

    // fetch messages
    const messages = await MessageModal.find({ conversation: convId })
      .sort({ createdAt: 1 })
      .populate('sender', 'f_name profilePic headline');

    return res.status(200).json({
      message: 'Fetched Message Successfully',
      messages
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Server error',
      message: err.message
    });
  }
};

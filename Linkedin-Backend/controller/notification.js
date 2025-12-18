const NotificationModal = require('../models/notification');


// GET ALL NOTIFICATIONS (LATEST FIRST)
exports.getNotification = async (req, res) => {
  try {
    const ownId = req.user._id;

    const notifications = await NotificationModal.find({ reciever: ownId })
      .sort({ createdAt: -1 })
      .populate('sender', 'f_name profilePic headline');

    return res.status(200).json({
      message: 'Notifications fetched successfully',
      notifications
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Server error',
      message: err.message
    });
  }
};


// MARK NOTIFICATION AS READ
exports.updateRead = async (req, res) => {
  try {
    const { notificationId } = req.body;

    const notification = await NotificationModal.findById(notificationId);
    if (!notification) {
      return res.status(400).json({ error: 'Notification not found' });
    }

    notification.isRead = true;
    await notification.save();

    return res.status(200).json({
      message: 'Notification marked as read'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Server error',
      message: err.message
    });
  }
};


// GET ACTIVE (UNREAD) NOTIFICATIONS COUNT
exports.activeNotify = async (req, res) => {
  try {
    const ownId = req.user._id;

    const count = await NotificationModal.countDocuments({
      reciever: ownId,
      isRead: false
    });

    return res.status(200).json({
      message: 'Active notifications fetched',
      count
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Server error',
      message: err.message
    });
  }
};

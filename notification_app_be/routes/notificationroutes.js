const express = require("express");

const router = express.Router();

const notificationController =
require("../controllers/notificationController");

// GET all notifications
router.get(
    "/",
    notificationController.getAllNotifications
);

// GET notification by ID
router.get(
    "/:id",
    notificationController.getNotificationById
);

// CREATE notification
router.post(
    "/",
    notificationController.createNotification
);

// MARK notification as read
router.patch(
    "/:id/read",
    notificationController.markAsRead
);

// DELETE notification
router.delete(
    "/:id",
    notificationController.deleteNotification
);

module.exports = router;
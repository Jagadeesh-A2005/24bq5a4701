const Notification =
require("../models/notificationModel");

// GET all notifications
exports.getAllNotifications =
(req, res) => {

    Notification.getAllNotifications(
        (err, results) => {

            if (err) {

                return res
                    .status(500)
                    .json({
                        success: false,
                        message:
                        "Failed to fetch notifications",
                        error: err.message
                    });
            }

            res.status(200).json(
                results
            );
        }
    );
};

// GET notification by ID
exports.getNotificationById =
(req, res) => {

    const id = req.params.id;

    Notification.getNotificationById(
        id,
        (err, results) => {

            if (err) {

                return res
                    .status(500)
                    .json({
                        success: false,
                        error: err.message
                    });
            }

            if (
                results.length === 0
            ) {

                return res
                    .status(404)
                    .json({
                        success: false,
                        message:
                        "Notification not found"
                    });
            }

            res.status(200).json(
                results[0]
            );
        }
    );
};

// CREATE notification
exports.createNotification =
(req, res) => {

    const notification = {
        title:
            req.body.title,
        message:
            req.body.message,
        type:
            req.body.type
    };

    Notification.createNotification(
        notification,
        (err, result) => {

            if (err) {

                return res
                    .status(500)
                    .json({
                        success: false,
                        error: err.message
                    });
            }

            res.status(201).json({
                success: true,
                message:
                "Notification created successfully",
                id: result.insertId
            });
        }
    );
};

// MARK AS READ
exports.markAsRead =
(req, res) => {

    const id =
    req.params.id;

    Notification.markAsRead(
        id,
        (err) => {

            if (err) {

                return res
                    .status(500)
                    .json({
                        success: false,
                        error: err.message
                    });
            }

            res.status(200).json({
                success: true,
                message:
                "Notification marked as read"
            });
        }
    );
};

// DELETE notification
exports.deleteNotification =
(req, res) => {

    const id =
    req.params.id;

    Notification.deleteNotification(
        id,
        (err) => {

            if (err) {

                return res
                    .status(500)
                    .json({
                        success: false,
                        error: err.message
                    });
            }

            res.status(200).json({
                success: true,
                message:
                "Notification deleted successfully"
            });
        }
    );
};
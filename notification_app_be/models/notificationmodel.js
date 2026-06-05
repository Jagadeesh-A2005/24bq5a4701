const db = require("../config/db");

// Get all notifications
exports.getAllNotifications = (callback) => {

    const query = `
        SELECT *
        FROM notifications
        ORDER BY created_at DESC
    `;

    db.query(query, callback);
};

// Get notification by ID
exports.getNotificationById = (
    id,
    callback
) => {

    const query = `
        SELECT *
        FROM notifications
        WHERE id = ?
    `;

    db.query(
        query,
        [id],
        callback
    );
};

// Create notification
exports.createNotification = (
    notification,
    callback
) => {

    const query = `
        INSERT INTO notifications
        (
            title,
            message,
            type,
            is_read
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        query,
        [
            notification.title,
            notification.message,
            notification.type,
            false
        ],
        callback
    );
};

// Mark notification as read
exports.markAsRead = (
    id,
    callback
) => {

    const query = `
        UPDATE notifications
        SET is_read = true
        WHERE id = ?
    `;

    db.query(
        query,
        [id],
        callback
    );
};

// Delete notification
exports.deleteNotification = (
    id,
    callback
) => {

    const query = `
        DELETE FROM notifications
        WHERE id = ?
    `;

    db.query(
        query,
        [id],
        callback
    );
};
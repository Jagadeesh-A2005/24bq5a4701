import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Get all notifications
export const getNotifications = async () => {
    return await API.get(
        "/notifications"
    );
};

// Get notification by ID
export const getNotificationById = async (
    id
) => {
    return await API.get(
        `/notifications/${id}`
    );
};

// Create notification
export const createNotification =
async (notification) => {

    return await API.post(
        "/notifications",
        notification
    );
};

// Mark notification as read
export const markAsRead =
async (id) => {

    return await API.patch(
        `/notifications/${id}/read`
    );
};

// Delete notification
export const deleteNotification =
async (id) => {

    return await API.delete(
        `/notifications/${id}`
    );
};

export default API;
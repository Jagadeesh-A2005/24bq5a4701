import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import NotificationList from "../components/NotificationList";

import {
    getNotifications,
    markAsRead,
    deleteNotification
} from "../services/api";

function Dashboard() {

    const [notifications,
        setNotifications] =
        useState([]);

    const [loading,
        setLoading] =
        useState(true);

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications =
        async () => {

            try {

                const response =
                    await getNotifications();

                setNotifications(
                    response.data
                );

            } catch (error) {

                console.error(
                    "Error fetching notifications",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

    const handleMarkRead =
        async (id) => {

            try {

                await markAsRead(id);

                fetchNotifications();

            } catch (error) {

                console.error(
                    "Error marking notification as read",
                    error
                );
            }
        };

    const handleDelete =
        async (id) => {

            try {

                await deleteNotification(id);

                fetchNotifications();

            } catch (error) {

                console.error(
                    "Error deleting notification",
                    error
                );
            }
        };

    return (

        <div>

            <Navbar />

            <div
                style={{
                    padding: "20px"
                }}
            >

                <h1>
                    Notifications Dashboard
                </h1>

                {
                    loading ? (

                        <p>
                            Loading...
                        </p>

                    ) : (

                        <NotificationList
                            notifications={
                                notifications
                            }
                            onMarkRead={
                                handleMarkRead
                            }
                            onDelete={
                                handleDelete
                            }
                        />

                    )
                }

            </div>

        </div>
    );
}

export default Dashboard;
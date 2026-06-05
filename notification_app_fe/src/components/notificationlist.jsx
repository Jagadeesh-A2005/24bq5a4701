import NotificationCard from "./NotificationCard";

function NotificationList({
    notifications,
    onMarkRead,
    onDelete
}) {

    if (notifications.length === 0) {

        return (
            <p>
                No notifications found.
            </p>
        );
    }

    return (

        <div>

            {
                notifications.map(
                    (notification) => (

                        <NotificationCard
                            key={notification.id}
                            notification={notification}
                            onMarkRead={onMarkRead}
                            onDelete={onDelete}
                        />

                    )
                )
            }

        </div>

    );
}

export default NotificationList;
function NotificationCard({
    notification,
    onMarkRead,
    onDelete
}) {

    return (

        <div
            style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "10px",
                backgroundColor:
                    notification.is_read
                    ? "#f5f5f5"
                    : "#ffffff"
            }}
        >

            <h3>
                {notification.title}
            </h3>

            <p>
                {notification.message}
            </p>

            <p>
                <strong>Type:</strong>
                {" "}
                {notification.type}
            </p>

            <p>
                <strong>Status:</strong>
                {" "}
                {
                    notification.is_read
                    ? "Read"
                    : "Unread"
                }
            </p>

            <div>

                {
                    !notification.is_read && (

                        <button
                            onClick={() =>
                                onMarkRead(
                                    notification.id
                                )
                            }
                            style={{
                                marginRight: "10px"
                            }}
                        >
                            Mark As Read
                        </button>

                    )
                }

                <button
                    onClick={() =>
                        onDelete(
                            notification.id
                        )
                    }
                >
                    Delete
                </button>

            </div>

        </div>

    );
}

export default NotificationCard;
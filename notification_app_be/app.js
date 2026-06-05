const express = require("express");
const cors = require("cors");

const notificationRoutes =
    require("./routes/notificationRoutes");

const loggerMiddleware =
    require("./middleware/loggerMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use(
    "/api/notifications",
    notificationRoutes
);

// Default Route
app.get("/", (req, res) => {
    res.json({
        message:
            "Campus Hiring Notification API Running"
    });
});

module.exports = app;
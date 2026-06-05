require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("DB_USER =", process.env.DB_USER);
    console.log("DB_PASSWORD =", process.env.DB_PASSWORD ? "SET" : "NOT SET");
    console.log(
        `Server running on port ${PORT}`
    );
});
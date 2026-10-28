const express = require("express");
const path = require("path");
const app = express();

const authRoutes = require("./routes/auth-routes");
const adminRoutes = require("./routes/admin-routes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// Handle unknown routes
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"))
);

// Central error handler
app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

module.exports = app;
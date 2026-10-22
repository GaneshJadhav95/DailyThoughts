const mysql = require("mysql2/promise");
const config = require("./env");

const db = mysql.createPool({
    host: config.database.host,
    user: config.database.user,
    password: config.database.password,
    database: config.database.name
});

const connectDB = async () => {
    try {
        const connection = await db.getConnection();
        console.log("Database connected successfully");
        connection.release();
    } catch (error) {
        console.log("Database connection failed");
        console.log(error.message);
        process.exit(1);
    }
};

connectDB();

exports.db = db;
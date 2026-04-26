const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://patidarnilesh163_db_user:MEPmGew5iWGyB7UX@cluster1.nh4cvgm.mongodb.net/Taskdb')

        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Database connection error:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;
const mg = require("mongoose");

mg.set("bufferCommands", false);

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        console.warn("[AI Studio] MONGO_URI not set — running without MongoDB connection (some features may not work)");
        return;
    }
    try {
        await mg.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("Mongodb Connected");
    } catch (error) {
        console.warn("[AI Studio] MongoDB not connected — some features may not work:", error.message);
    }
};
module.exports = connectDB;

// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("MongoDB Connected");
//     } catch (error) {
//         console.error(error);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;
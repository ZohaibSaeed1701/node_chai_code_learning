import mongoose from "mongoose";

const db_connection = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("DB Connection Failed:", error);
        process.exit(1);
    }
};

export default db_connection;

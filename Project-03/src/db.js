import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectInstance = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB connected successfully: ${connectInstance.connection.host}`);

    } catch (error) {
        console.log("Database connection error:", error);
        process.exit(1);
    }
};

export default connectDB;
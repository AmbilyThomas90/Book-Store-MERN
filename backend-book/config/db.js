    import mongoose from 'mongoose';// imports the Mongoose library and connect Node.js to MongoDB.
    import dotenv from 'dotenv'; //imports the dotenv package, which loads variables from a .env file.

    dotenv.config(); // Load environment variables

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected ✔");
    } catch (error) {
        console.error("MongoDB Error ❌:", error);
        process.exit(1);
    }
};

export default connectDB;
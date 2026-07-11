import mongoose from "mongoose";

const dbConnect = async (): Promise<void> => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("Database connected");
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        } else {
            console.log("Unknown error occurred");
        }
    }
};

export default dbConnect;
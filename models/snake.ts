import mongoose from "mongoose";

const snakeSchema = new mongoose.Schema(
    {
        head: {
            type: Number,
            required: true,
        },
        tail: {
            type: Number,
            required: true,
        },

    }
);

export default snakeSchema;
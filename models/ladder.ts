import mongoose from "mongoose";

const ladderSchema = new mongoose.Schema({
    start : {
        type: Number,
        required: true,
    },
    end : {
        type: Number,
        required: true,
    },
});

export default ladderSchema;
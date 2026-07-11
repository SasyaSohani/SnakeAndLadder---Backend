import mongoose from "mongoose";
import snakeSchema from "./snake.js";
import ladderSchema from "./ladder.js";

const boardSchema = new mongoose.Schema({
    size: {
        type: Number,
        default: 100,
    },
    snakes: [snakeSchema],
    ladders: [ladderSchema],
});

export default boardSchema;

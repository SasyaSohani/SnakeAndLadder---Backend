import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
    playerId : {
        type: String,
        required: true,
    },
    playerName : {
        type: String,
        required: true,
    },
    position: {
        type: Number,
        default: 0,
    },
    playerStatus : {
        type: String,
        enum: ['WAITING', 'PLAYING', 'COMPLETED'],
        default: 'WAITING',
    },

});

export default playerSchema;
    import mongoose from "mongoose";
    import playerSchema from "./player.js";
    import boardSchema from "./board.js";

    const gameSessionSchema = new mongoose.Schema({
        adminId : {
            type: String,
            required: true,
        },
        // sessionId : {
        //     type: String,
        //     required: true
        // },
        status : {
            type: String,
            enum: ['WAITING_FOR_PLAYERS', 'RUNNING', 'COMPLETED'],
            default: 'WAITING_FOR_PLAYERS',
        },
        players: [playerSchema],
        
        board: boardSchema,

        currentTurn: {
            type: Number,
            default: 0,
        },

        moveHistory: [
            {
                playerId: String,
                diceValue: Number,
                from: Number,
                to: Number,
                timestamp: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],

        winner: {
            type: String,
            default: null,
        },

        maxPlayers: {
            type: Number,
            default: 5,
        },
    },

    {
        timestamps: true,
    },
);

import type {
    HydratedDocument,
    Model
} from "mongoose";

import type { IGameSession } from "../types/gameSession.js";

type GameSessionModel = Model<IGameSession>;

const GameSession = mongoose.model<
    IGameSession,
    GameSessionModel
>(
    "GameSession",
    gameSessionSchema
);

export default GameSession;

export type GameSessionDocument =
    HydratedDocument<IGameSession>;
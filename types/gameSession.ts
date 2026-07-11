import type {IBoard} from "./board.js";
import type {IPlayer} from "./player.js";


export interface IMoveHistory {
    playerId: string;
    diceValue: number;
    from: number;
    to: number;
}

export interface IGameSession {
    adminId: string;

    status:
        | "WAITING_FOR_PLAYERS"
        | "RUNNING"
        | "COMPLETED";

    players: IPlayer[];

    board: IBoard;

    currentTurn: number;

    moveHistory: IMoveHistory[];

    winner: string | null;

    maxPlayers: number;
}
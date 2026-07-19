import type {IBoard} from "./board.js";
import type {IPlayer} from "./player.js";


export interface IMoveHistory {
    playerId: string;
    diceValue: number;
    from: number;
    to: number;
    //timestamp: Date;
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

export interface IGameSessionDocument extends IGameSession {
    save(): Promise<IGameSessionDocument>;
}
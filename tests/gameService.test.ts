import gameService from "../services/gameService.js";
import type { IPlayer } from "../types/player.js";
import type { IBoard } from "../types/board.js";
import type { IGameSessionDocument } from "../types/gameSession.js";

describe("GameService", () => {

    test("snake moves player down", () => {

        const player: IPlayer = {
            playerId: "1",
            playerName: "Alice",
            position: 14,
            playerStatus: "PLAYING"
        };

        const board: IBoard = {
            size: 100,
            snakes: [
                {
                    head: 14,
                    tail: 7
                }
            ],
            ladders: []
        };

        gameService.checkSnake(player, board);

        expect(player.position).toBe(7);

    });

    test("ladder moves player up", () => {

        const player: IPlayer = {
            playerId: "1",
            playerName: "Alice",
            position: 4,
            playerStatus: "PLAYING"
        };

        const board: IBoard = {
            size: 100,
            snakes: [],
            ladders: [
                {
                    start: 4,
                    end: 25
                }
            ]
        };

        gameService.checkLadder(player, board);

        expect(player.position).toBe(25);

    });

    test("winner detected", () => {

        const player: IPlayer = {
            playerId: "1",
            playerName: "Alice",
            position: 100,
            playerStatus: "PLAYING"
        };

        const session: IGameSessionDocument = {
            adminId: "admin1",
            status: "RUNNING",
            players: [player],
            board: {
                size: 100,
                snakes: [],
                ladders: []
            },
            currentTurn: 0,
            moveHistory: [],
            winner: null,
            maxPlayers: 5,

            

        };

        expect(
            gameService.checkWinner(player, session)
        ).toBe(true);

        expect(session.status).toBe("COMPLETED");
        expect(session.winner).toBe("1");
        expect(player.playerStatus).toBe("COMPLETED");

    });

});
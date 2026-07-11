import gameService from "../services/gameService.js";

describe("GameService", () => {

    test("snake moves player down", () => {

        const player: any = {
            position: 14
        };

        const board: any = {
            snakes: [
                {
                    head: 14,
                    tail: 7
                }
            ]
        };

        gameService.checkSnake(player, board);

        expect(player.position).toBe(7);

    });

    test("ladder moves player up", () => {

        const player: any = {
            position: 4
        };

        const board: any = {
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

        const player: any = {
            position: 100,
            playerStatus: "PLAYING",
            playerId: "1"
        };

        const session: any = {};

        expect(
            gameService.checkWinner(player, session)
        ).toBe(true);

    });

});
import boardService from "../services/boardService.js";

describe("BoardService", () => {

    test("generateBoard returns a valid board", () => {

        const board = boardService.generateBoard();

        expect(board.size).toBe(100);

    });

    test("validateBoard returns true", () => {

        const board = boardService.generateBoard();

        expect(boardService.validateBoard(board)).toBe(true);

    });

    test("throws when board is null", () => {

        expect(() => boardService.validateBoard(null as never))
            .toThrow("Board not found!");

    });

    test("throws for invalid board", () => {

        expect(() =>
            boardService.validateBoard({
                size: 100,
                snakes: [],
                ladders: []
            })
        ).toThrow("Invalid Board");

    });

});
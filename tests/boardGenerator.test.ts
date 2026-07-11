import { generateBoard } from "../utils/boardGenerator.js";

describe("generateBoard()", () => {

    test("generates board of correct size", () => {
        const board = generateBoard();

        expect(board.size).toBe(100);
    });

    test("generates 7 snakes", () => {
        const board = generateBoard();

        expect(board.snakes.length).toBe(7);
    });

    test("generates 7 ladders", () => {
        const board = generateBoard();

        expect(board.ladders.length).toBe(7);
    });

    test("snake heads are above tails", () => {
        const board = generateBoard();

        board.snakes.forEach(snake => {
            expect(snake.head).toBeGreaterThan(snake.tail);
        });
    });

    test("ladder end is above start", () => {
        const board = generateBoard();

        board.ladders.forEach(ladder => {
            expect(ladder.end).toBeGreaterThan(ladder.start);
        });
    });

});
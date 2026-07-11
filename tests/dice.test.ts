import rollDice from "../utils/dice.js";

describe("rollDice()", () => {
    test("returns a number", () => {
        expect(typeof rollDice()).toBe("number");
    });

    test("returns a value between 1 and 6", () => {
        for(let i = 0; i < 1000; i++){

            const value = rollDice();

            expect(value).toBeGreaterThanOrEqual(1);
            expect(value).toBeLessThanOrEqual(6);

        }
    });
});
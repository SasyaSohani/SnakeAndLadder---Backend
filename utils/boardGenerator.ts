export const generateBoard = (
    boardSize: number = 100,
    snakeCount: number = 7,
    ladderCount: number = 7
) => {
    const snakes: { head: number; tail: number }[] = [];
    const ladders: { start: number; end: number }[] = [];
    const usedPositions = new Set<number>();

    const getRandom = (min: number, max: number): number =>
        Math.floor(Math.random() * (max - min + 1)) + min;

    while (snakes.length < snakeCount) {
        const head = getRandom(2, boardSize - 1);
        const tail = getRandom(1, head - 1);

        if (usedPositions.has(head) || usedPositions.has(tail)) continue;

        snakes.push({ head, tail });
        usedPositions.add(head);
        usedPositions.add(tail);
    }

    while (ladders.length < ladderCount) {
        const start = getRandom(1, boardSize - 1);
        const end = getRandom(start + 1, boardSize);

        if (usedPositions.has(start) || usedPositions.has(end)) continue;

        ladders.push({ start, end });
        usedPositions.add(start);
        usedPositions.add(end);
    }

    return {
        size: boardSize,
        snakes,
        ladders,
    };
};
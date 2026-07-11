export interface ISnake {
    head: number;
    tail: number;
}

export interface ILadder {
    start: number;
    end: number;
}

export interface IBoard {
    size: number;
    snakes: ISnake[];
    ladders: ILadder[];
}
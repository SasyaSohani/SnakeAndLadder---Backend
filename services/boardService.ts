import {generateBoard} from "../utils/boardGenerator.js";
import type { IBoard } from "../types/board.js";

class BoardService {
    generateBoard(): IBoard {
        return generateBoard();
    }

    validateBoard(board: IBoard): boolean{
        if(!board) {
            throw new Error ("Board not found!");
        }
        if(board.snakes.length === 0 || board.ladders.length === 0){
            throw new Error("Invalid Board");
        }

        return true;
    }
}

export default new BoardService();
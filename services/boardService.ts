import {generateBoard} from "../utils/boardGenerator.js";

class BoardService {
    generateBoard(): any{
        return generateBoard();
    }

    validateBoard(board: any): boolean{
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
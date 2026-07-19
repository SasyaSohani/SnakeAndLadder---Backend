import gameSession from "../models/gameSession.js";
import type { IGameSessionDocument } from "../types/gameSession.js";
import rollDice from "../utils/dice.js";
import type {IPlayer} from "../types/player.js";
import type {IBoard} from "../types/board.js";
import type { ISnake, ILadder } from "../types/board.js";;

class GameService {
    async rollDice(sessionId: string){
    try{
        const session = await gameSession.findById(sessionId) as IGameSessionDocument | null;
        if(!session){
            throw new Error("Session not found!");
        }
        
        if(session.status !== "RUNNING"){
            throw new Error("Game has not started");
        }

        const diceValue = rollDice();

        const player =  this.movePlayer(session, diceValue);

        this.checkSnake(player, session.board);

        this.checkLadder(player, session.board);

        const winner = this.checkWinner(player, session);

        if(!winner) {
            this.nextTurn(session);
        }
 
        await session.save();

        return {
            diceValue,
            currentPlayer: player,
            winner: session.winner,
            currentTurn : session.currentTurn
        };
       } catch(error){
            throw error;
       }
    }

    movePlayer(
        session: IGameSessionDocument,
        diceValue: number
    ): IPlayer {


        const player = session.players[session.currentTurn]!;

        const oldPosition = player.position;

        let newPosition = oldPosition + diceValue;

        if(newPosition>100){
            newPosition = oldPosition;
        }

        player.position = newPosition;

        session.moveHistory.push({
            playerId: player.playerId,
            diceValue,
            from: oldPosition,
            to: newPosition
        });
        //console.log(player);
        return player;
    }

    checkSnake(
        player: IPlayer,
        board: IBoard
    ): number {

        const snake = board.snakes.find(
            (snake: ISnake) => snake.head === player.position
        );

        if(snake){
            player.position = snake.tail;
        }

        return player.position;
    }

    checkLadder(
        player: IPlayer,
        board: IBoard
    ): number {

        const ladder = board.ladders.find(
            (ladder: ILadder)  => ladder.start === player.position
        );

        if(ladder){
            player.position = ladder.end;
        }

        return player.position;
    }

    checkWinner(
        player: IPlayer,
        session: IGameSessionDocument
    ): boolean {

        if(player.position === 100){

            player.playerStatus = "COMPLETED";
            session.status = "COMPLETED";
            session.winner = player.playerId;
 
            return true;
        }
        return false;
    }

    nextTurn(session: IGameSessionDocument): void {

        session.currentTurn = (session.currentTurn + 1) % session.players.length
    }

    async getGameState (
        sessionId: string
    ): Promise<IGameSessionDocument> {
        try{
        const session = await gameSession.findById(sessionId) as IGameSessionDocument | null;

        if(!session){
            throw new Error("Session not found!");
        }

        return session;
    }catch (error) {
        throw error;
    }
    }
}

export default new GameService();
import gameSession from "../models/gameSession.js";
import rollDice from "../utils/dice.js";

class GameService {
    async rollDice(sessionId: string){
        const session = await gameSession.findById(sessionId);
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
    }

    movePlayer(session: any, diceValue: number){


        const player = session.players[session.currentTurn];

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

    checkSnake(player: any, board: any): number {

        const snake = board.snakes.find(
            (snake: any) => snake.head === player.position
        );

        if(snake){
            player.position = snake.tail;
        }

        return player.position;
    }

    checkLadder(player: any, board: any): number {

        const ladder = board.ladders.find(
            (ladder: any)  => ladder.start === player.position
        );

        if(ladder){
            player.position = ladder.end;
        }

        return player.position;
    }

    checkWinner(player: any, session: any): boolean {

        if(player.position === 100){

            player.playerStatus = "COMPLETED";
            session.status = "COMPLETED";
            session.winner = player.playerId;
 
            return true;
        }
        return false;
    }

    nextTurn(session: any): void {

        session.currentTurn = (session.currentTurn + 1) % session.players.length
    }

    async getGameState (sessionId: string) {
        const session = await gameSession.findById(sessionId);

        if(!session){
            throw new Error("Session not found!");
        }

        return session;
    }
}

export default new GameService();
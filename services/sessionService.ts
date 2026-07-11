import gameSession from "../models/gameSession.js";
import boardService from "./boardService.js";

class SessionService {
    async createSession (adminId: string, maxPlayers: number = 5){
              return await gameSession.create({
              adminId,
              maxPlayers,
        });
    }
    
    async joinSession (sessionId: string, player: any){
        const session = await gameSession.findById(sessionId);

        if(!session){
            throw new Error("Session not found!");
        }

        if(session.players.length >= session.maxPlayers){
            throw new Error ("Session Full!")
        }

        session.players.push(player);

        await session.save();

        return session;
    }

    async approvePlayer (sessionId: string, playerId: string) {
        const session = await gameSession.findById(sessionId);

        if(!session){
            throw new Error("Session not found");
        }

        const player = session.players.find(
            (player: any) => player.playerId === playerId
        );

        if (!player){
            throw new Error("Player not found!");
        }

        player.playerStatus = "PLAYING";

        await session.save();

        return session;
    }

    async startSession (sessionId: string) {
        const session = await gameSession.findById(sessionId);

        if(!session){
            throw new Error ("Session not found");
        }

        if(session.players.length < 2){
            throw new Error ("Minimum two players required");
        }

        session.board = boardService.generateBoard();
        session.status = "RUNNING";
        session.currentTurn = 0;

        await session.save();

        return session;
    }
}

export default new SessionService();
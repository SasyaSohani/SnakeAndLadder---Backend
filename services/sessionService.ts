import gameSession from "../models/gameSession.js";
import boardService from "./boardService.js";
import type { IGameSessionDocument } from "../types/gameSession.js";
import type { IPlayer } from "../types/player.js";

class SessionService {
    async createSession (adminId: string, maxPlayers: number = 5){
        try{
              return await gameSession.create({
              adminId,
              maxPlayers,
        });
      }catch (error) {
        throw error;
      }
    }
    
    async joinSession (sessionId: string, player: IPlayer){
        try{
        const session = await gameSession.findById(sessionId) as IGameSessionDocument | null;
        
        if(!session){
            throw new Error("Session not found!");
        }

        if(session.players.length >= session.maxPlayers){
            throw new Error ("Session Full!")
        }

        session.players.push(player);

        await session.save();

        return session;
      }catch (error){
        throw error;
      }
    }

    async approvePlayer (sessionId: string, playerId: string) {
        try{
        const session = await gameSession.findById(sessionId) as IGameSessionDocument | null;
        
        if(!session){
            throw new Error("Session not found");
        }

        const player = session.players.find(
            player => player.playerId === playerId
        );

        if (!player){
            throw new Error("Player not found!");
        }

        player.playerStatus = "PLAYING";

        await session.save();

        return session;
      }catch(error){
        throw error;
      }
    }

    async startSession (sessionId: string) {
        try{
        const session = await gameSession.findById(sessionId) as IGameSessionDocument | null;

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
      } catch(error){
        throw error;
      }
    }
}

export default new SessionService();
import type { Request, Response } from "express";
import gameService from "../services/gameService.js";

class GameController {

    async rollDice (req: Request, res: Response): Promise<void> {
        try{
            const {sessionId} = req.params;

            const result = await gameService.rollDice(sessionId as string);

            res.status(200).json(result);
        } catch(error){
            res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
    }

    async getGameState(req: Request, res: Response): Promise<void>{
        try{
            const {sessionId} = req.params;

            const session = await gameService.getGameState(sessionId as string);

            res.status(200).json(session);
        } catch(error){
           res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
    }
}

export default new GameController();
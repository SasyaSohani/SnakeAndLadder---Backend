import type { Request, Response } from "express";
import sessionService from "../services/sessionService.js";

class SessionController {
    async createSession(req: Request, res: Response): Promise<void>{
        try {
            const { adminId, maxPlayers } = req.body;

            const session = await sessionService.createSession(adminId, maxPlayers);

            //console.log(req.body);

            res.status(201).json(session);
        }catch(error){
             res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });        }
     }


     async joinSession(req: Request, res: Response): Promise<void> {
        try{
            const {sessionId} = req.params;

            const session = await sessionService.joinSession(sessionId as string, req.body);

            res.status(200).json(session);
        }catch(error){
            res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
     }
    
     async approvePlayer(req: Request, res: Response): Promise<void> {
        try{
            const {sessionId, playerId} = req.params;

            const session = await sessionService.approvePlayer(sessionId as string, playerId as string);

            res.status(200).json(session);
        }catch(error){
           res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
     }

     async startSession (req: Request, res: Response): Promise<void> {
        try{
            const {sessionId} = req.params;

            const session = await sessionService.startSession(sessionId as string);

            res.status(200).json(session);
        }catch(error){
           res.status(400).json({
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
     }
}

export default new SessionController();
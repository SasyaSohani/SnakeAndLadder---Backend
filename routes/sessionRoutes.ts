import express from "express";
import sessionController from "../controllers/sessionController.js";

const router = express.Router();

router.post("/", sessionController.createSession);

router.post("/:sessionId/join", sessionController.joinSession);

router.post("/:sessionId/approve/:playerId", sessionController.approvePlayer);

router.post("/:sessionId/start", sessionController.startSession);

export default router;
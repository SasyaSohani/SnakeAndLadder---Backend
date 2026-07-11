import express from "express";
import gameController from "../controllers/gameController.js";

const router = express.Router();

router.post("/:sessionId/roll", gameController.rollDice);

router.get("/:sessionId", gameController.getGameState);

// router.get("/test", (req, res) => {
//     res.send("Game routes working");
// });

export default router;

import express from "express";
import cors from "cors";
import sessionRoutes from "./routes/sessionRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/sessions", sessionRoutes);
app.use("/games", gameRoutes);

export default app;


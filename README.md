# Snake and Ladder Game

- Create and manage multiple game sessions
- Join and approve players
- Start a game with a randomly generated board
- Roll dice and update player positions
- Automatic snake and ladder traversal
- Winner detection and turn management
- Move history tracking
- Unit tests using Jest

## Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- TypeScript
- Jest

- ## Project Structure

```
src/
├── config/
├── controllers/
├── models/
├── routes/
├── services/
├── tests/
├── types/
├── utils/
├── app.ts
└── server.ts
```

## API Endpoints

### Session APIs

- `POST /sessions` – Create a session
- `POST /sessions/:sessionId/join` – Join a session
- `POST /sessions/:sessionId/approve/:playerId` – Approve a player
- `POST /sessions/:sessionId/start` – Start the game

### Game APIs

- `POST /games/:sessionId/roll` – Roll the dice
- `GET /games/:sessionId` – Get current game state

export interface IPlayer {
     playerId: string;
    playerName: string;
    position: number;
    playerStatus: "WAITING" | "PLAYING" | "COMPLETED";
}
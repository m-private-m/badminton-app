import { useGameView } from "./hooks";

export default function GameView() {
    const {
        teamAPoint,
        teamBPoint,
        handleTeamAPoint,
        handleTeamBPoint,
        isWin,
        hasWinner
    }=useGameView()
  
  return (
      <main>
        <div>
          <button onClick={handleTeamAPoint} disabled={hasWinner}>Aチーム{teamAPoint}</button>
        </div>
        <div>
          <button onClick={handleTeamBPoint} disabled={hasWinner}>Bチーム{teamBPoint}</button>
        </div>
        {isWin(teamAPoint)&&(
          <div>Aチームの勝利</div>
        )}
        {isWin(teamBPoint)&&(
          <div>Bチームの勝利</div>
        )}
      </main>
  );
}
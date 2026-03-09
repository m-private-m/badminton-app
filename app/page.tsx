"use client"
import { useCallback, useMemo, useState } from "react";

export default function Home() {
  const [teamAPoint,setTeamAPoint]=useState(0)
  const [teamBPoint,setTeamBPoint]=useState(0)
  const matchPoint = 5

  const handleTeamAPoint=useCallback(()=>{
    setTeamAPoint(teamAPoint+1);
  },[teamAPoint])
  const handleTeamBPoint=useCallback(()=>{
    setTeamBPoint(teamBPoint+1);
  },[teamBPoint])
  const isWin = useCallback((myself:number)=>{
    // TODO: デュースありの場合の判定を追加
    if(myself===matchPoint)return true
    return false
  },[])
  const hasWinner = useMemo(()=>{
    return isWin(teamAPoint)||isWin(teamBPoint)
  },[isWin, teamAPoint, teamBPoint])
  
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
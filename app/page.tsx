"use client"
import { useCallback, useState } from "react";

export default function Home() {
  const [teamAPoint,setTeamAPoint]=useState(0)
  const [teamBPoint,setTeamBPoint]=useState(0)
  const handleTeamAPoint=useCallback(()=>{
    setTeamAPoint(teamAPoint+1);
  },[teamAPoint])
  const handleTeamBPoint=useCallback(()=>{
    setTeamBPoint(teamBPoint+1);
  },[teamBPoint])
  return (
      <main>
        <div>
          <button onClick={handleTeamAPoint}>Aチーム{teamAPoint}</button>
        </div>
        <div>
          <button onClick={handleTeamBPoint}>Bチーム{teamBPoint}</button>
        </div>
      </main>
  );
}
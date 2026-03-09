import { useCallback, useMemo, useState } from "react"

export const useHomeView =()=>{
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

    return{
        teamAPoint,
        teamBPoint,
        handleTeamAPoint,
        handleTeamBPoint,
        isWin,
        hasWinner
    }
}
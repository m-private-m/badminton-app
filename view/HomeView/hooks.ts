import { useRouter } from "next/navigation"
import { useCallback } from "react"

export const useHomeView = ()=>{
    const router = useRouter()

    const handleGameStartButton = useCallback(()=>{
        router.push('/game')
    },[router])

    return{
        handleGameStartButton
    }
}
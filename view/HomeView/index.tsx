import { useHomeView } from "./hooks"

export default function HomeView(){
    const {
        handleGameStartButton
    }=useHomeView()

    return(
        <main>
            <div>
                <input></input>
            </div>
            <div>
                <button onClick={handleGameStartButton}>ゲームスタート</button>
            </div>
        </main>
    )
}
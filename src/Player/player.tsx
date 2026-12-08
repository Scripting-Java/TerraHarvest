import { useEffect, useRef } from "react";
import type { position } from "../type";
import "./player.css"
import playerImg from "../assets/player.png"
interface player {
    pos: position,
    move: (pos: position) => void
}
function Player({ pos, move }: player) {
    const player = useRef<position>(pos)
    //keep position updated so you don't lag
    useEffect(() => { player.current = pos }, [pos])

    useEffect(() => {
        const input = new Set<string>()
        //keypress
        function handleInput(event: KeyboardEvent) {
            input.add(event.key.toLowerCase())
        }
        //keyunpress
        function handleStopInput(event: KeyboardEvent) {
            input.delete(event.key.toLowerCase())
        }
        //move
        let frame = requestAnimationFrame(game)
        window.addEventListener("keydown",handleInput)
        window.addEventListener("keyup",handleStopInput)
        
        let prevFrameTime = 0
        function game(time:number) {
            let frameTime = 0
            if(prevFrameTime!=0)
                frameTime=Math.min((time-prevFrameTime)/1000,0.05) 
            prevFrameTime=time
            const moveAmt = 120*frameTime

            if(input.has('shift')){
            if (input.has('w'))
                player.current.y -= moveAmt*1.5
            if (input.has('a'))
                player.current.x -= moveAmt*1.5
            if (input.has('s'))
                player.current.y += moveAmt*1.5
            if (input.has('d'))
                player.current.x += moveAmt*1.5
            move({ ...player.current })
        }
        else{ 
            if (input.has('w'))
                player.current.y -= moveAmt
            if (input.has('a'))
                player.current.x -= moveAmt
            if (input.has('s'))
                player.current.y += moveAmt
            if (input.has('d'))
                player.current.x += moveAmt
            move({ ...player.current })
        }
            frame = requestAnimationFrame(game)
        }

        return()=>{
            cancelAnimationFrame(frame)
            window.removeEventListener("keydown",handleInput)
            window.removeEventListener("keyup",handleStopInput)
        }
    },[move])
    return (
        <img className="player" src={playerImg} style={{left:pos.x,top:pos.y}}></img>
    )
}
export default Player
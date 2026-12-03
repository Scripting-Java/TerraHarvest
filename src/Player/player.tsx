import { useEffect, useRef } from "react";
import type { position } from "../type";
import "./player.css"
interface player {
    pos: position,
    move: (pos: position) => void
}
function Player({ pos, move }: player) {
    const player = useRef<position>({ x: 250, y: 250 })
    //keep position updated so you don't lag
    useEffect(() => { player.current = pos }, [pos])

    useEffect(() => {
        const input = new Set<string>()
        //keypress
        function handleInput(event: KeyboardEvent) {
            input.add(event.key)
        }
        //keyunpress
        function handleStopInput(event: KeyboardEvent) {
            input.delete(event.key)
        }
        //move
        let frame = requestAnimationFrame(game)
        window.addEventListener("keydown",handleInput)
        window.addEventListener("keyup",handleStopInput)
        function game() {
            const moveAmt = 3
            if (input.has('w'))
                player.current.y -= moveAmt
            if (input.has('a'))
                player.current.x -= moveAmt
            if (input.has('s'))
                player.current.y += moveAmt
            if (input.has('d'))
                player.current.x += moveAmt
            move({ ...player.current })
            frame = requestAnimationFrame(game)
        }

        return()=>{
            cancelAnimationFrame(frame)
            window.removeEventListener("keydown",handleInput)
            window.removeEventListener("keyup",handleStopInput)
        }
    },[move])

    return (
        <div className="player" style={{left:pos.x,top:pos.y}}></div>
    )
}
export default Player
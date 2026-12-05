import type { plot } from "../type"
import "./plot.css"

interface plotData {
    plot: plot,
    selected: boolean,
    select: () => void
}

function Plot({ plot, selected, select }: plotData) {
    return (
        <div onClick={select} key={plot.id} className={`plot ${selected ? 'selected' : ''}`} style={{ gridColumn: plot.position.x + 3, gridRow: plot.position.y + 3 }}>
            {plot.position.x === 0 && plot.position.y === 0 ? "Spawn" : "Crop"}
        </div>
    )
}

export default Plot


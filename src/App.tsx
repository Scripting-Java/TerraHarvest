import { useState } from 'react'

import './App.css'
import { start } from './start'
import Player from './Player/player'
import type { plot } from './type'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos, setPlayerPos] = useState({ x: 550, y: 170 })
  const [selectedPlot, setSelectedPlot] = useState<plot | null>(null)

  return (
    <div>
      <h1>TerraHarvest</h1>
      <p>Cash:{game.player.cash}</p>
      <p>Plots:{game.plots.length}</p>
      <p>Position:({game.player.position.x},{game.player.position.y})</p>
      <details>
        <summary>Plot Info</summary>
        {selectedPlot ? (
          <div>
            <p>Id: {selectedPlot.id}</p>
            <p>Position:({selectedPlot.position.x},{selectedPlot.position.y})</p>
            {selectedPlot.crop ? (
              <p>Crop: {selectedPlot.crop.name}</p>
            ) : (<p>No Crop!</p>)}
            {selectedPlot.dirt ? (
              <p>Dirt: {selectedPlot.dirt.health}</p>
            ):(<p>No Dirt</p>)}
          </div>
        ) : (<p>No plot selected</p>)}
      </details>

      <div className='farm'>
        {game.plots.map(plot => (
          <div onClick={() => setSelectedPlot(plot)} key={plot.id} className={`plot ${selectedPlot === plot ? 'selected' : ''}`} style={{ gridColumn: plot.position.x + 3, gridRow: plot.position.y + 3 }}>
            {plot.position.x === 0 && plot.position.y === 0 ? "Spawn" : "Crop"}
          </div>
        ))}
        <Player pos={playerPos} move={setPlayerPos}></Player>
      </div>
    </div>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import { start } from './start'
import Player from './Player/player'
import type { plot } from './type'
import Plot from './Plot/Plot'
import type { job } from './type'
import Job from './Jobs/job'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos, setPlayerPos] = useState({ x: 550, y: 170 })
  const [selectedPlot, setSelectedPlot] = useState<plot | null>(null)
  const [job,setJob] = useState<job>('till')
  
  return (
    <div>
      <h1>TerraHarvest</h1>
      <p>Cash:{game.player.cash}</p>
      <p>Plots:{game.plots.length}</p>
      <p>Position:({game.player.position.x},{game.player.position.y})</p>
      <p>Job: {job}</p>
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
          <Plot plot={plot} selected={selectedPlot===plot} select={()=>setSelectedPlot(plot)}></Plot>
        ))}
        <Player pos={playerPos} move={setPlayerPos}></Player>
      </div>
    <Job job={job} setJob={setJob}></Job>
    </div>
  )
}

export default App

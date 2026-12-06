import { useState } from 'react'
import './App.css'
import { start } from './start'
import Player from './Player/player'
import type { plot } from './type'
import Plot from './Plot/Plot'
import type { job } from './type'
import Job from './Jobs/job'
import PlotInfo from './Plot/plotInfo'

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


      <div className='farm'>
        {game.plots.map(plot => (
          <Plot plot={plot} selected={selectedPlot===plot} select={()=>selectedPlot === plot ? setSelectedPlot(null) : setSelectedPlot(plot)}></Plot>
        ))}
        <Player pos={playerPos} move={setPlayerPos}></Player>
      </div>
    <Job job={job} setJob={setJob}></Job>
    <PlotInfo plot={selectedPlot}></PlotInfo>
    </div>
  )
}

export default App

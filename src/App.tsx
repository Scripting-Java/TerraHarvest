import { useState } from 'react'

import './App.css'
import { start } from './start'
import Player from './Player/player'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos,setPlayerPos] = useState({x:580,y:500})
  
  return (
    <div>
      <h1>TerraHarvest</h1>
      <p>Cash:{game.player.cash}</p>
      <p>Plots:{game.plots.length}</p>
      <p>Position:({game.player.position.x},{game.player.position.y})</p>
      <Player pos={playerPos} move={setPlayerPos}></Player>
      <div>
        <h2>Plot stuff</h2>
        <p>ID: {game.plots[0].id}</p>
        <p>Position: ({game.plots[0].position.x},{game.plots[0].position.x})</p>
        <details>
          <summary>Crop Info</summary>
          <p>Crop:{game.plots[0].crop?.name}</p>
          <p>Growth:{game.plots[0].crop?.growth}</p>
          <p>Growth Time:{game.plots[0].crop?.growthTime}</p>
          <p>Final Value:{game.plots[0].crop?.value}</p>
          <p>Water:{game.plots[0].crop?.water}</p>
          <details>
            <summary>Seed Details</summary>
            <p>Seed Cost:{game.plots[0].crop?.seed.cost}</p>
            <p>Seed Life:{game.plots[0].crop?.seed.life}</p>
            <p>Seed Name:{game.plots[0].crop?.seed.name}</p>
            <p>Seed Time:{game.plots[0].crop?.seed.time}</p>
          </details>
        </details>
      </div>
    <div className='farm'>
      {game.plots.map(plot=>(
        <div key={plot.id} className='plot' style={{gridColumn:plot.position.x+3,gridRow:plot.position.y+3}}>
          {plot.position.x===0&&plot.position.y===0 ? "Spawn": "Crop"}
        </div>
      ))}
    </div>
    </div>
  )
}

export default App

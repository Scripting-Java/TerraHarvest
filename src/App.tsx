import { useState } from 'react'
import './App.css'
import { start } from './start'
import Player from './Player/player'
import { type invItem, type plot } from './type'
import Plot from './Plot/Plot'
import type { job } from './type'
import Job, { canDoJob } from './Jobs/job'
import PlotInfo from './Plot/plotInfo'
import InvBar from './Inventory/invBar'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos, setPlayerPos] = useState({ x: 550, y: 170 })
  const [selectedPlot, setSelectedPlot] = useState<plot | null>(null)
  const [job, setJob] = useState<job>('till')
  const [pickedItem,setPickedItem] = useState<invItem>(null)

  //this needs work  btw
  function handleJob(jobToDo: job) {
    if (jobToDo === job) {
      if (!selectedPlot)
        return
      if (!canDoJob(selectedPlot, jobToDo))
        return
      return (
        console.log("Doing ", jobToDo)
      )
    }
    setJob(jobToDo)
  }

  function handleInvItems(item:invItem){
    //basically if you click the same thing twice it deselects
    if(item===null)
      setPickedItem(null)
    else if(item?.type===pickedItem?.type&&item?.index===pickedItem?.index)
      setPickedItem(null)
    else 
      setPickedItem(item)
  }

  //literally what the name says
  function getPickedItem(){
    if(!pickedItem)
      return null
    if(pickedItem.type==="seed")
      return game.player.inv.seeds[pickedItem.index]
    if(pickedItem.type==="dirt")
      return game.player.inv.dirt[pickedItem.index]
    if(pickedItem.type==="crop")
      return game.player.inv.crops[pickedItem.index]
  }

  //changes teh specific plot w/ same id
  function handlePlot(plot:plot){
    setGame(prev=>({...prev,plots:prev.plots.map(p=>p.id===plot.id ? plot:p)}))
  }

  return (
    <div>
      <h1>TerraHarvest</h1>
      <p>Cash:{game.player.cash}</p>
      <p>Plots:{game.plots.length}</p>
      <p>Position:({game.player.position.x},{game.player.position.y})</p>
      <p>Job: {job}</p>


      <div className='farm'>
        {game.plots.map(plot => (
          <Plot plot={plot} selected={selectedPlot === plot} select={() => selectedPlot === plot ? setSelectedPlot(null) : setSelectedPlot(plot)}></Plot>
        ))}
        <Player pos={playerPos} move={setPlayerPos}></Player>
      </div>
      <Job job={job} setJob={handleJob}></Job>
      <PlotInfo plot={selectedPlot}></PlotInfo>
      <InvBar inv={game.player.inv} picked={pickedItem} setPicked={handleInvItems}></InvBar>
    </div>
  )
}

export default App

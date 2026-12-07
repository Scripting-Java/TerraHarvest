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
import { createCrop, createDirt } from './create'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos, setPlayerPos] = useState({ x: 550, y: 170 })
  const [selectedPlot, setSelectedPlot] = useState<plot | null>(null)
  const [job, setJob] = useState<job>('till')
  const [pickedItem, setPickedItem] = useState<invItem>(null)

  function handleJob(jobToDo: job) {
    if (jobToDo !== job) {
      setJob(jobToDo)
      return
    }

    if (!selectedPlot)
      return

    if(jobToDo==="till"){
      if(!selectedPlot.dirt||selectedPlot.dirt.state==="tilled")
        return
      const newPlot = {...selectedPlot,dirt:{...selectedPlot.dirt,state:"tilled" as const}}
      setGame(prev=>({...prev,plots:prev.plots.map(p=>p.id===newPlot.id?newPlot:p)}))
      setJob("wait")
      setSelectedPlot(newPlot)
    }
    
    if (jobToDo === "place") {
      if(!pickedItem)
        return
      if (pickedItem.type !== "dirt" || selectedPlot.dirt)
        return
      const newPlot = { ...selectedPlot, dirt: createDirt(game.player.inv.dirt[pickedItem?.index]) }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      handleItemRemoval()
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "plant") {
      if(!pickedItem)
        return
      if (pickedItem.type !== "seed" || selectedPlot.crop || !selectedPlot.dirt || selectedPlot.dirt.state !== "tilled")
        return
      const newPlot = { ...selectedPlot, crop: createCrop(game.player.inv.seeds[pickedItem.index]) }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      handleItemRemoval()
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if(jobToDo==="clear"){
      if(!selectedPlot.crop||selectedPlot.crop.growth!=="withered")
        return
      const newPlot={...selectedPlot,crop:null}
      setGame(prev=>({...prev,plots:prev.plots.map(p=>p.id===newPlot.id ? newPlot:p)}))
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if(jobToDo==="harvest"){
      if(!selectedPlot.crop||selectedPlot.crop.growth!=="adult")
        return
      const crop = selectedPlot.crop
      const newPlot = {...selectedPlot,crop:null}
      setGame(prev=>({...prev, 
        plots:prev.plots.map(p=>p.id===newPlot.id?newPlot:p),
        player:{...prev.player,inv:{...prev.player.inv,crops:[...prev.player.inv.crops,crop]}}
      }))
      setJob("wait")
      setSelectedPlot(newPlot)
    }
  }

  function handleInvItems(item: invItem) {
    //basically if you click the same thing twice it deselects
    if (item === null)
      setPickedItem(null)
    else if (item?.type === pickedItem?.type && item?.index === pickedItem?.index)
      setPickedItem(null)
    else
      setPickedItem(item)
  }

  //literally what the name says
  function getPickedItem() {
    if (!pickedItem)
      return null
    if (pickedItem.type === "seed")
      return game.player.inv.seeds[pickedItem.index]
    if (pickedItem.type === "dirt")
      return game.player.inv.dirt[pickedItem.index]
    if (pickedItem.type === "crop")
      return game.player.inv.crops[pickedItem.index]
  }

  //changes teh specific plot w/ same id
  function handlePlot(plot: plot) {
    if (pickedItem?.type === "dirt" && !plot.dirt) {
      plot = { ...plot, dirt: createDirt(game.player.inv.dirt[pickedItem.index]) }
      handleItemRemoval()
    }
    setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === plot.id ? plot : p) }))
  }

  //basically this removes the picked item
  //so if u use an item in your inventory
  //u cant use it anymore
  function handleItemRemoval() {
    if (!pickedItem)
      return
    setGame(prev => {
      const inv = { ...prev.player.inv }
      if (pickedItem.type === "seed")
        inv.seeds = inv.seeds.filter((seed, i) => i !== pickedItem.index)
      if (pickedItem.type === "dirt")
        inv.dirt = inv.dirt.filter((dirt, i) => i !== pickedItem.index)
      if (pickedItem.type === "crop")
        inv.crops = inv.crops.filter((crop, i) => i !== pickedItem.index)
      return { ...prev, player: { ...prev.player, inv: { ...inv } } }
    })
    setPickedItem(null)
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

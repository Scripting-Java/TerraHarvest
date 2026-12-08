import { useEffect, useState } from 'react'
import './App.css'
import { start } from './start'
import Player from './Player/player'
import { type invItem, type plot } from './type'
import Plot from './Plot/Plot'
import type { growth, job, seedName, soilWetness, watered } from './type'
import PlotInfo from './Plot/plotInfo'
import InvBar from './Inventory/invBar'
import { createCrop, createDirt, createSeed } from './create'
import Job from './Jobs/job'
import { createPlot } from './helpers'

function App() {
  const [game, setGame] = useState(start)
  const [playerPos, setPlayerPos] = useState({ x: 550, y: 170 })
  const [selectedPlot, setSelectedPlot] = useState<plot | null>(null)
  const [job, setJob] = useState<job>('till')
  const [pickedItem, setPickedItem] = useState<invItem>(null)
  const [time, setTime] = useState(0)

  function handleJob(jobToDo: job) {
    if (jobToDo !== job) {
      setJob(jobToDo)
      return
    }

    if (!selectedPlot)
      return

    if (jobToDo === "place") {
      if (!pickedItem)
        return
      if (pickedItem.type !== "dirt" || selectedPlot.dirt)
        return
      const newPlot = { ...selectedPlot, dirt: createDirt(game.player.inv.dirt[pickedItem?.index]) }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      handleItemRemoval()
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "till") {
      if (!selectedPlot.dirt || selectedPlot.dirt.state === "tilled")
        return
      const newPlot = { ...selectedPlot, dirt: { ...selectedPlot.dirt, state: "tilled" as const } }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "plant") {
      if (!pickedItem)
        return
      if (pickedItem.type !== "seed" || selectedPlot.crop || !selectedPlot.dirt || selectedPlot.dirt.state !== "tilled")
        return
      const seed = game.player.inv.seeds.find(seed => seed.id === pickedItem.id)
      if (!seed)
        return
      const newPlot = { ...selectedPlot, crop: { ...createCrop(seed), wateredAt: time } }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      handleItemRemoval()
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "water") {
      if (!selectedPlot.dirt)
        return
      if (selectedPlot.crop && (selectedPlot.crop.growth === "adult" || selectedPlot.crop.growth === "withered"))
        return
      let newWetness: soilWetness
      if (selectedPlot.dirt.wetness === "dry")
        newWetness = "normal"
      else
        newWetness = "wet"
      const newPlot = { ...selectedPlot, dirt: { ...selectedPlot.dirt, wetness: newWetness, moistenedAt: time }, crop: selectedPlot.crop ? { ...selectedPlot.crop, water: selectedPlot.crop.water === "normal" ? "overhydrated" as const : "normal" as const, wateredAt: time } : null }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "clear") {
      if (!selectedPlot.crop || selectedPlot.crop.growth !== "withered")
        return
      const newPlot = { ...selectedPlot, crop: null }
      setGame(prev => ({ ...prev, plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p) }))
      setJob("wait")
      setSelectedPlot(newPlot)
    }

    if (jobToDo === "harvest") {
      if (!selectedPlot.crop || selectedPlot.crop.growth !== "adult")
        return
      const crop = selectedPlot.crop
      let newDirt = selectedPlot.dirt
      if (newDirt) {
        const uses = newDirt.uses + 1
        if (uses >= newDirt.totLifespan)
          newDirt = null
        else
          newDirt = { ...newDirt, uses: uses }
      }
      const newPlot = { ...selectedPlot, crop: null, dirt: newDirt }
      setGame(prev => ({
        ...prev,
        plots: prev.plots.map(p => p.id === newPlot.id ? newPlot : p),
        player: { ...prev.player, inv: { ...prev.player.inv, crops: [...prev.player.inv.crops, crop] } }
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

  //basically this removes the picked item
  //so if u use an item in your inventory
  //u cant use it anymore
  function handleItemRemoval() {
    if (!pickedItem)
      return
    setGame(prev => {
      const inv = { ...prev.player.inv }
      if (pickedItem.type === "seed")
        inv.seeds = inv.seeds.filter(seed => seed.id !== pickedItem.id)
      if (pickedItem.type === "dirt")
        inv.dirt = inv.dirt.filter((dirt, i) => i !== pickedItem.index)
      if (pickedItem.type === "crop")
        inv.crops = inv.crops.filter((crop, i) => i !== pickedItem.index)
      return { ...prev, player: { ...prev.player, inv: { ...inv } } }
    })
    setPickedItem(null)
  }

  function handleSell() {
    setGame(prev => {
      let profit = 0
      for (const crop of prev.player.inv.crops) {
        profit += crop.value
      }
      return { ...prev, player: { ...prev.player, cash: Math.round(((prev.player.cash + profit) * 100) / 100), inv: { ...prev.player.inv, crops: [] } } }
    })
  }

  //buy a new plot and it automatically places
  //dirt and all not included*
  function handleBuyPlot() {
    const cost = 50
    setGame(prev => {
      if (prev.player.cash < cost)
        return prev
      let x1 = 0
      let y1 = 0
      let found = false
      //find closest position to center
      for (let r = 0; !found; r++) {
        for (let y = -r; y <= r && !found; y++) {
          for (let x = -r; x <= r; x++) {
            if (Math.abs(x) + Math.abs(y) !== r)
              continue
            let notEmpty = false
            for (const plot of prev.plots) {
              if (plot.position.x === x && plot.position.y === y) {
                notEmpty = true
                break
              }
            }
            if (!notEmpty) {
              x1 = x
              y1 = y
              found = true
              break
            }
          }
        }
      }
      const id = Math.max(-1, ...prev.plots.map(plot => plot.id)) + 1
      return { ...prev, plots: [...prev.plots, createPlot(id, x1, y1)], player: { ...prev.player, cash: prev.player.cash - cost } }
    })
  }

  //buy the dirt for your plot
  function buyDirt() {
    const cost = 15
    setGame(prev => {
      if (prev.player.cash < cost)
        return prev
      return { ...prev, player: { ...prev.player, cash: prev.player.cash - cost, inv: { ...prev.player.inv, dirt: [...prev.player.inv.dirt, "normal"] } } }
    })
  }

  function buySeed(){
    const cost = 20
    setGame(prev=>{
      if(prev.player.cash<cost)
        return prev
      const id = Math.max(0,...prev.player.inv.seeds.map(seed=>seed.id))+1
      const seeds:seedName[] = ["spud","radishSeed","brocolliSeed","carrotSeed","lettuceSeed","riceSeed"]
      const random = seeds[Math.floor(Math.random()*seeds.length)]
      const seed = createSeed(random,cost,id)
      seed.time = 120
      return{...prev,player:{...prev.player,cash:prev.player.cash-cost,inv:{...prev.player.inv,seeds:[...prev.player.inv.seeds,seed]}}}
    })
  }


  //basically a game tick timer that increases every second
  useEffect(() => {
    const timer = setInterval(() => { setTime(prev => prev + 1) }, 1000)
    return () => clearInterval(timer)
  }, [])

  //seed decay 
  useEffect(() => {
    const timer = setInterval(() => {
      //basically what all this slop does is it decreases
      //every seed's expiry time by 1 such that they get 1
      //second closer to decaying
      //now i could have been nice and split it up into multiple
      //lines, but this doesn't throw an error and there's an
      //70% chance it'll work the first time, and if it does
      //i won't touch it again
      //otherwise ill rewrite it from scratch in the same
      //horrible format
      setGame(prev => ({ ...prev, player: { ...prev.player, inv: { ...prev.player.inv, seeds: prev.player.inv.seeds.map(seed => ({ ...seed, time: Math.max(0, seed.time - 1) })).filter(seed => seed.time > 0) } } }))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  //crop growth
  useEffect(() => {
    //basically all this does is it decrements the amount of
    //time a plant needs to grow depending on the hydration state
    //since dehydrated plants don't grow, you only see 1 second 
    //worth of growth every 10 second, 1 second for normal,
    //and 0.7 seconds for overhydrated plants because
    //you don't want to drown them obviously.
    setGame(prev => ({
      ...prev, plots: prev.plots.map(plot => {
        if (!plot.crop || plot.crop.growth === "withered" || plot.crop.growth === "adult")
          return plot
        let growthMult = 1
        if (plot.crop.water === "overhydrated")
          growthMult = 0.7
        if (plot.crop.name === "rice" && plot.dirt?.wetness === "wet")
          growthMult *= 1.5
        if (plot.crop.water === "dehydrated")
          growthMult = 0.1
        const growthTime = Math.max(0, plot.crop.growthTime - growthMult)
        let lastWatered = plot.crop.wateredAt
        if (lastWatered === undefined)
          lastWatered = 0
        let water: watered
        let growth: growth = plot.crop.growth
        if (growthTime === 0)
          growth = "adult"
        else if (growthTime <= 30)
          growth = "sprout"
        if (time - lastWatered >= 15) {
          water = "dehydrated"
          if (time - lastWatered >= 30)
            growth = "withered"
        }
        else
          water = plot.crop.water
        return { ...plot, crop: { ...plot.crop, growthTime, growth, water } }
      })
    }))
  }, [time])

  //soil drying
  useEffect(() => {
    setGame(prev => ({
      ...prev, plots: prev.plots.map(plot => {
        if (!plot.dirt || plot.dirt.moistenedAt === undefined)
          return plot
        const timeDiff = time - plot.dirt.moistenedAt
        if (timeDiff >= 30 && plot.dirt.wetness === "wet")
          return { ...plot, dirt: { ...plot.dirt, wetness: "normal", moistenedAt: time } }
        if (timeDiff >= 30 && plot.dirt.wetness === "normal")
          return { ...plot, dirt: { ...plot.dirt, wetness: "dry", moistenedAt: undefined } }
        return plot
      })
    }))
  }, [time])
  //since these effects change plot data and the info menu
  //doesn't update, you could be thinking that you have 15
  //seconds left when really the crop expired 5 seconds ago
  //so this next effect fixes that by updating your selected plot
  useEffect(() => {
    if (selectedPlot) {
      const newPlot = game.plots.find(p => p.id === selectedPlot.id)
      if (newPlot)
        setSelectedPlot(newPlot)
      else
        setSelectedPlot(null)
    }
  }, [game.plots])

  return (
    <div>
      <h1>TerraHarvest</h1>
      <p>Cash:{game.player.cash}</p>
      {game.player.inv.crops.length > 0 && (
        <button onClick={handleSell}>Sell Crops ({game.player.inv.crops.length})</button>
      )}
      <button onClick={handleBuyPlot}>Buy Plot ($50)</button>
      <button onClick={buyDirt}>Buy Dirt($15)</button>
      <button onClick={buySeed}>Buy Seed($20)</button>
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

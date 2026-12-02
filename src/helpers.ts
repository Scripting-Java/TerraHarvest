import type { dirt, plot, position } from "./type";

//creates a plot for farming
export function createPlot(id:number, x:number,y:number,dirt?:dirt):plot{
    if(dirt)
        return{id,position:{x,y},crop:null,dirt:dirt}
    else
       return{id,position:{x,y},crop:null,dirt:null}
}

//will be an automated check to clear some plots
export function autoClearPlots(farm:plot[]){
    const newFarm: plot[] = []
    for(const plot of farm){
        if(plot.dirt===null||plot.dirt.uses>=plot.dirt.totLifespan)
            newFarm.push({...plot,crop:null,dirt:null})
        else
            newFarm.push(plot)
    }
    return newFarm
}

//clears a specific plot
export function clearPlotforHarvest(farm:plot[],id:number):plot[]{
    const newFarm: plot[] = []
    for(const tile of farm){
        if(id===tile.id)
            newFarm.push({...tile, crop:null})
        else
            newFarm.push(tile)
    }
    return newFarm
}

//get a specific plot if it exists
export function getPlot(farm:plot[],x:number,y:number):plot|undefined{
    return farm.find(temp=>temp.position.x===x&&temp.position.y===y)
}

//boolean check for if you can plant/whatever there
export function canFarm(farm:plot[],x:number,y:number):boolean{
    const tempPlot = getPlot(farm,x,y)
    if(!tempPlot)
        return false
    if(tempPlot.dirt!=null&&tempPlot.crop===null)
        return true
    return false
}

//boolean check for if you can put dirt there
export function canPlaceDirt(farm:plot[],x:number,y:number):boolean{
    const tempPlot = getPlot(farm,x,y)
    if(!tempPlot)
        return false
    if(tempPlot.dirt===null)
        return true
    return false
}

export function canHarvest(farm:plot[],x:number,y:number):boolean{
    const tempPlot = getPlot(farm,x,y)
    return(tempPlot?.crop?.growth==="adult")
}

export function convertIdToPos(farm:plot[],id:number):position|null{
    const tempPlot = farm.find(plot=>plot.id===id)
    if(tempPlot)
        return tempPlot.position
    return null
}
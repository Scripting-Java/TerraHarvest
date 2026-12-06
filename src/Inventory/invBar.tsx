import type { cropName, dirtType, inventory, seedName } from "../type";
import "./invbar.css"
interface invbar{
    inv:inventory
}

function getSeedNames(name:seedName){
    if(name==="spud")
        return "Spud"
    if(name==="radishSeed")
        return "Radish"
}
function getDirtNames(name:dirtType){
    if(name==="normal")
        return "Normal"
    if(name==="fertile")
        return "Fertile"
    if(name==="overused")
        return "Overused"
}
function getCropNames(name:cropName){
    if(name==="potato")
        return "Potato"
    if(name==="radish")
        return "Radish"
}
function nameAssigner(name:string){
    const seedNames:seedName[] = ["radishSeed","spud"]
    const dirtNames:dirtType[] = ["fertile","normal","overused"]
    const cropNames:cropName[] = ["potato","radish"]
    let type: "seed"|"dirt"|"crop"|"unsorted"="unsorted"
    for(const seed of seedNames){
        if(name===seed)
            type= "seed"
    }
    for(const dirt of dirtNames){
        if(name===dirt)
            type = "dirt"
    }
    for(const crop of cropNames){
        if(name===crop)
            type="crop"
    }
    if(type==="seed")
        return getSeedNames(name as seedName)
    if(type==="crop")
        return getCropNames(name as cropName)
    if(type==="dirt")
        return getDirtNames(name as dirtType)

}

function InvBar({inv}:invbar){
    const seeds = [...inv.seeds.map(seed=>({type:"seed",name:seed.name}))]
    const dirt = [...inv.dirt.map((dirt,i)=>({type:"dirt",name:dirt,id:i}))]
    const crops = [...inv.crops.map(crop=>({type:"crop",name:crop.name}))]
    const items = [...seeds,...dirt,...crops]

    return(
        <div className="invBar">
            <h3>Inventory</h3>
            <div className="slots">
                {items.map((item,i)=>(
                    <div className="slot">
                        <p className="number">{i+1}</p>
                        <p className="name">{nameAssigner(item.name)}</p>
                        <p className="type">{item.type}</p>
                        <p></p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default InvBar
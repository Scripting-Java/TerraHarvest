import type { cropName, dirtType, growth, inventory, invItem, seedLifeState, seedName } from "../type";
import "./invbar.css"
interface invbar {
    inv: inventory,
    picked: invItem,
    setPicked:(item:invItem)=>void
}

function getSeedNames(name: seedName) {
    if (name === "spud")
        return "Spud"
    if (name === "radishSeed")
        return "Radish"
    if(name==="brocolliSeed")
        return "Brocolli"
    if(name==="carrotSeed")
        return "Carrot"
    if(name==="lettuceSeed")
        return "Lettuce"
    if(name==="riceSeed")
        return "Rice"
}
function getDirtNames(name: dirtType) {
    if (name === "normal")
        return "Normal"
    if (name === "fertile")
        return "Fertile"
    if (name === "overused")
        return "Overused"
}
function getCropNames(name: cropName) {
    if (name === "potato")
        return "Potato"
    if (name === "radish")
        return "Radish"
    if(name==="brocolli")
        return "Brocolli"
    if(name==="carrot")
        return "Carrot"
    if(name==="lettuce")
        return "Lettuce"
    if(name==="rice")
        return "Rice"
}
function nameAssigner(name: string) {
    const seedNames: seedName[] = ["radishSeed", "spud","brocolliSeed","carrotSeed","lettuceSeed","riceSeed"]
    const dirtNames: dirtType[] = ["fertile", "normal", "overused"]
    const cropNames: cropName[] = ["potato", "radish","brocolli","carrot","lettuce","rice"]
    let type: "seed" | "dirt" | "crop" | "unsorted" = "unsorted"
    for (const seed of seedNames) {
        if (name === seed)
            type = "seed"
    }
    for (const dirt of dirtNames) {
        if (name === dirt)
            type = "dirt"
    }
    for (const crop of cropNames) {
        if (name === crop)
            type = "crop"
    }
    if (type === "seed")
        return getSeedNames(name as seedName)
    if (type === "crop")
        return getCropNames(name as cropName)
    if (type === "dirt")
        return getDirtNames(name as dirtType)
}
function getHealth(health:seedLifeState){
    if(health==="decent")
        return "Decent"
    if(health==="fresh")
        return "Fresh"
    if(health==="old")
        return "Old"
    if(health==="withered")
        return "Withered"
}
function getPlantOrHarvest(stage:growth){
    if(stage==="adult")
        return "Harvested"
    if(stage==="withered")
        return "Wasted"
}

function InvBar({ inv,picked,setPicked }: invbar) {
    const seeds = [...inv.seeds.map((seed,i) => ({ type: "seed" as const, item: seed,index:i,id:seed.id}))]
    const dirt = [...inv.dirt.map((dirt, i) => ({ type: "dirt" as const, item: dirt,index:i }))]
    const crops = [...inv.crops.map((crop,i) => ({ type: "crop" as const, item: crop,index:i }))]
    const items = [...seeds, ...dirt, ...crops]

    return (
        <div className="invBar">
            <details>
            <summary className="invTitle">Inventory</summary>
            <div className="slots">
                {items.map((item, i) => (
                    <div className={`slot ${picked?.type===item.type && picked.index===item.index ? "picked":""}`} onClick={()=>setPicked(item.type==="seed" ? {type:"seed",index:item.index,id:item.id}:{type:item.type,index:item.index})}>
                        <p className="number">{i + 1}</p>

                        {item.type === "seed" && (
                            <div>
                                <p className="name">{nameAssigner(item.item.name)}</p>
                                <p className="type">{getHealth(item.item.life)} Seed</p>
                                <details>
                                <summary className="extra">Decays In:</summary>
                                <p className="extra">{item.item.time}s</p>
                                </details>
                            </div>
                        )}

                        {item.type === "crop" && (
                            <div>
                                <p className="name">{nameAssigner(item.item.name)}</p>
                                <p className="type">Crop</p>
                                <p className="extra">{getPlantOrHarvest(item.item.growth)}</p>
                            </div>
                        )}

                        {item.type === "dirt" && (
                            <div>
                                <p className="name">{nameAssigner(item.item)}</p>
                                <p className="type">Dirt</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            </details>
        </div>
    )
}

export default InvBar
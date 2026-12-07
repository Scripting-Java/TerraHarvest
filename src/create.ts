import type { crop, cropName, dirt, dirtType, seed, seedName } from "./type";

export function createDirt(type:dirtType):dirt{
    const dirt:dirt = {
        health: type,
        state: "natural",
        wetness: "normal",
        cost: 0,
        uses: 0,
        totLifespan: 0
    }
    if(type==="fertile")
        dirt.totLifespan=(Math.random()+0.4)*50+10
    if(type==="normal")
        dirt.totLifespan=(Math.random()+0.3)*40+8
    if(type==="overused")
        dirt.totLifespan=(Math.random()+0.1)*15+4
    dirt.totLifespan=Math.floor(dirt.totLifespan)
    return dirt
}

export function createCrop(seed:seed): crop{
    let cropName:cropName = "potato"
    let growthTime:number = 0
    let value:number = 0
    if(seed.name==="spud"){
        cropName="potato"
        growthTime=Math.floor(40+8*Math.random())
        value = 20*(Math.random()+0.6)
    }
    if(seed.name==="radishSeed"){
        cropName="radish"
        growthTime=Math.floor(70+Math.random()*15)
        value = 30*(Math.random()+0.7)
    }
    if(seed.name==="brocolliSeed"){
        cropName="brocolli"
        growthTime=Math.floor(85+Math.random()*17)
        value = 50*(Math.random()+0.5)
    }
    if(seed.name==="carrotSeed"){
        cropName="carrot"
        growthTime=Math.floor(50+Math.random()*10)
        value = 25*(Math.random()+0.7)
    }
    if(seed.name==="lettuceSeed"){
        cropName="lettuce"
        growthTime=Math.floor(20+Math.random()*5)
        value = 20*(Math.random()+0.2)
    }
    if(seed.name==="riceSeed"){
        cropName="rice"
        growthTime=Math.floor(80+Math.random()*20)
        value = 80*(Math.random()+0.55)
    }
    let growthMult = 1
    let valueMult = 1
    if(seed.life==="fresh"){
        growthMult=0.85
        valueMult=1.2
    }
    if(seed.life==="old"){
        growthMult=1.2
        valueMult=0.8
    }
    const crop:crop = {
        name: cropName,
        seed: seed,
        growth: "seed",
        growthTime: Math.floor(growthMult*growthTime),
        water: "normal",
        value: value*valueMult
    }
    return crop
}

export function createSeed(name:seedName,cost:number,id:number): seed{
    const seed:seed = {
        name: name,
        cost: cost,
        life: "decent",
        time: 0,
        id:id
    }
    const temp = Math.random()
    if(temp>0.65)
        seed.life="fresh"
    else if (temp<0.1)
        seed.life="old"
    return seed
}
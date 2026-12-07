export type job = 'till'|'plant'|'water'|'harvest'|'place'|'clear'|'wait'
//as a farmer you need to all these things
export type tool = 'hoe'|'shovel'|'wateringCan'|'harvester'
//tools to do said jobs

export type cropName = 'potato'|'radish'|'carrot'|'brocolli'|'lettuce'|'rice'
export type seedName = 'spud'|'radishSeed'|'carrotSeed'|'brocolliSeed'|'lettuceSeed'|'riceSeed'
export type growth = 'seed'|'sprout'|'adult'|'withered'
//crop and seed names to add to later. might make this an array


export type soilState = 'natural'|'tilled'
export type soilWetness = 'dry'|'wet'|'normal'
//soil state
//tilled soil supports crops natural doesn't
//so you better get working
//soilWetness
//you can freshen the soil before you plant as
//certain crops will require certain states
//but keeping it to wet results in it spoiling

export type dirtType = 'normal'|'overused'|'fertile'
//how good the dirt is

export type watered = 'dehydrated'|'normal'|'overhydrated'
//how watered your crop is
export type seedLifeState = 'withered'|'old'|'decent'|'fresh'
//how healthy your seed is

export interface position{
    x:number,
    y:number
}
//basically just where is it

export interface seed{
    name:seedName,
    cost:number,
    life: seedLifeState,
    time:number,
    id:number
}
//wow a seed!

export interface crop{
    name:cropName,
    seed:seed
    growth:growth
    growthTime:number,
    water: watered,
    value:number,
    wateredAt?:number
}
//a crop structure. Seed might not be needed here, but
//added just in case.

export interface dirt{
    health:dirtType,
    state:soilState,
    wetness:soilWetness
    cost:number,
    uses:number,
    totLifespan:number,
    moistenedAt?:number
}
//dirt!
//dirt has its own costs and stuff
//the better the dirt the better the crop
//but you lose money if the dirt gets worse(overuse)
//and it has limited uses before it dissapears

export interface plot{
    id:number,
    position:position,
    crop:crop|null,
    dirt:dirt|null
}
//a plot to grow said seed on

export interface inventory{
    seeds:seed[],
    crops:crop[]
    dirt:dirtType[]
}

//inventory to hold your items
//dirt is an array of dirttype because the dirt gets 
//initialized on plant or we're just wasting memory

export interface player{
    position:position,
    target:position|null,
    cash:number
    inv:inventory
}
//this is you by the way
//target is the tile you clock on

export interface game{
    plots: plot[],
    player:player,
}
//so i cn access everything all at once

//Some other rules:
//upon buying a crop, you only have a certain amount of time
//to plant, till, harvest, and do all jobs.
//If you fail, you lose the crop

export type invItem = {type:"seed", index:number,id?:number}|{type:"dirt", index:number}|{type:"crop", index:number}|null
// this is for an inventory object. so basically you can select
//an object in your inventory hotbar. If a seed is selected
//then you get seed and the index number it was at.
//if nothing is selected, then it's null
//NEW EDIT: making an id so we know when the crop expires
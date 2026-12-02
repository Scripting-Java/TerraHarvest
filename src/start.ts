import type { game, plot } from "./type";

export function generateStartingFarm(): plot[] {
    const plots: plot[] = []
    let id = 0

    for (let y = -2; y <= 2; y++) {
        for (let x = -2; x <= 2; x++) {
            if (Math.abs(x) + Math.abs(y) > 2)
                continue
            plots.push({ id, position: { x, y }, crop: null, dirt: null })
            id++
        }
    }
    return plots
}

const tempPlot: plot = {
    id: 0,
    position: {
        x: 1,
        y: 0
    },
    crop: {
        name: "potato",
        seed: {
            name: "spud",
            cost: 10,
            life: "withered",
            time: 10
        },
        growth: "seed",
        growthTime: 0,
        water: "normal",
        value: 0
    },
    dirt: {
        health: "normal",
        state: "natural",
        wetness: "normal",
        cost: 10,
        uses: 0,
        totLifespan: 10
    }
}

const tempPlot2: plot = {
    id: 1,
    position: {
        x: 1,
        y: 1
    },
    crop: {
        name: "radish",
        seed: {
            name: "radishSeed",
            cost: 15,
            life: "withered",
            time: 8
        },
        growth: "seed",
        growthTime: 10,
        water: "normal",
        value: 10
    },
    dirt: {
        health: "overused",
        state: "tilled",
        wetness: "wet",
        cost: 15,
        uses: 3,
        totLifespan: 10
    }
}

export function start(): game {
    return {
        plots: [tempPlot,tempPlot2,...generateStartingFarm()],
        player: {
            position: { x: 0, y: 0 },
            target: null,
            cash: 100,
            inv: {
                seeds: [],
                crops: [],
                dirt: []
            }
        }
    }
}
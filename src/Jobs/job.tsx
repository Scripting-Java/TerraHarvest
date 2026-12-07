import type { job, plot } from "../type";
import "./job.css"

interface jobData {
    job: job,
    setJob: (job: job) => void
}

export function getNextJobText(plot: plot) {
    let action = ""
    if (!plot.dirt)
        action = "Apply Soil"
    else if (plot.dirt.state === "natural")
        action = "Till Soil"
    else if (!plot.crop)
        action = "Plant A Crop"
    else if (plot.crop.growth === "adult")
        action = "Harvest"
    else if (plot.crop.water === "dehydrated")
        action = "Water"
    else if (plot.crop.growth === "withered")
        action = "Clear"
    else if (plot.dirt.uses > plot.dirt.totLifespan)
        action = "Apply New Soil"
    else
        action = "Wait"
    return action
}

export function getNextJob(plot: plot): job {
    if (!plot.dirt)
        return "place"
    else if (plot.dirt.state === "natural")
        return "till"
    else if (!plot.crop)
        return "plant"
    else if (plot.crop.growth === "adult")
        return "harvest"
    else if (plot.crop.growth === "withered")
        return "clear"
    else if (plot.crop.water === "dehydrated")
        return "water"
    else
        return "wait"
}

export function canDoJob(plot: plot, job: job) {
    return getNextJob(plot) === job
}


function Job({ job, setJob }: jobData) {
    return (
        <div className="jobBar">
            <button onClick={() => setJob('till')} className={job === 'till' ? "doing" : ""}>Till</button>
            <button onClick={() => setJob('plant')} className={job === 'plant' ? "doing" : ""}>Plant</button>
            <button onClick={() => setJob('water')} className={job === 'water' ? "doing" : ""}>Water</button>
            <button onClick={() => setJob('harvest')} className={job === 'harvest' ? "doing" : ""}>Harvest</button>
            <button onClick={() => setJob('place')} className={job === 'place' ? "doing" : ""}>Place</button>
            <button onClick={() => setJob('clear')} className={job === 'clear' ? "doing" : ""}>Clear</button>
        </div>
    )
}

export default Job
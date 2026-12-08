import type { plot } from "../type";
import "./plotInfo.css"
interface plotInfo {
    plot: plot | null
}
function PlotInfo({ plot }: plotInfo) {
    if (!plot) {
        return (null)
    }
    let action = ""
    if (!plot.dirt)
        action = "Apply Soil"
    else if (plot.dirt.state === "natural")
        action = "Till Soil"
    else if (!plot.crop)
        action = "Plant A Crop"
    else if (plot.crop.growth === "adult")
        action = "Harvest"
    else if (plot.crop.growth === "withered")
        action = "Clear"
    else if (plot.crop.water === "dehydrated")
        action = "Water"
    else if (plot.dirt.uses > plot.dirt.totLifespan)
        action = "Apply New Soil"
    else
        action = "Wait"


    return (
        <div className="plotInfo" style={{ left: `${plot.position.x * 100 + 250}px`, top: `${plot.position.y * 74 + 300}px` }}>
            <summary>Plot Info</summary>
            <div>
                <p>Id: {plot.id}</p>
                <p>Position:({plot.position.x},{plot.position.y})</p>
                <p>Objective: {action}</p>
                <div className="dirtInfo">
                    {plot.dirt ? (
                        <div>
                            <h3>Soil Info</h3>
                            <p>Health: {plot.dirt.health}</p>
                            <p>State: {plot.dirt.state}</p>
                            <p>Moisture: {plot.dirt.wetness}</p>
                            <p>Uses Left: {plot.dirt.totLifespan-plot.dirt.uses}/{plot.dirt.totLifespan}</p>
                        </div>
                    ) :
                        (<h3>No Soil!</h3>)}</div>

                <div className="cropInfo">
                    {plot.crop ? (
                        <div>
                            <p>Crop: {plot.crop.name}</p>
                            <p>Growth Stage: {plot.crop.growth}</p>
                            <p>Matures In: {plot.crop.growthTime.toFixed(2)}</p>
                            <p>Water: {plot.crop.water}</p>
                            <p>Value: ${plot.crop.value.toFixed(2)}</p>
                        </div>
                    ) :
                        (<h3>No Crop Planted!</h3>)}
                </div>
            </div>
        </div>
    )
}
export default PlotInfo
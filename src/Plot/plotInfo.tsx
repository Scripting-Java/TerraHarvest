import type { plot } from "../type";
import "./plotInfo.css"
interface plotInfo {
    plot: plot|null
}
function PlotInfo({ plot }: plotInfo) {
    if (!plot) {
        return (
            <div className="plotInfo">
                <h2>Plot Info:</h2>
                <p>Select a plot first!</p>
            </div>
        )
    }
    return (
        <div className="plotInfo">
            <summary>Plot Info</summary>
            <div>
                <p>Id: {plot.id}</p>
                <p>Position:({plot.position.x},{plot.position.y})</p>
                <div className="dirtInfo">
                    {plot.dirt ? (
                        <div>
                            <h3>Soil Info</h3>
                            <p>Health: {plot.dirt.health}</p>
                            <p>State: {plot.dirt.state}</p>
                            <p>Moisture: {plot.dirt.wetness}</p>
                            <p>Uses Left: {plot.dirt.uses}/{plot.dirt.totLifespan}</p>
                        </div>
                    ) :
                        (<h3>No Soil!</h3>)}</div>

                <div className="cropInfo">
                    {plot.crop ? (
                        <div>
                            <p>Crop: {plot.crop.name}</p>
                            <p>Growth: {plot.crop.growth}</p>
                            <p>Matures In: {plot.crop.growthTime}</p>
                            <p>Water: {plot.crop.water}</p>
                            <p>Value: ${plot.crop.value}</p>
                        </div>
                    ) :
                        (<h3>No Crop Planted!</h3>)}
                </div>
            </div>
        </div>
    )
}
export default PlotInfo
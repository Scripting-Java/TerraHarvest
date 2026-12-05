import type { job } from "../type";
import "./job.css"

interface jobData{
    job:job,
    setJob:(job:job)=>void
}

function Job({job, setJob}:jobData){
    return(
    <div className="jobBar">
        <button onClick={()=>setJob('till')} className={job==='till'?"doing":""}>Till</button>
        <button onClick={()=>setJob('plant')} className={job==='plant'?"doing":""}>Plant</button>
        <button onClick={()=>setJob('water')} className={job==='water'?"doing":""}>Water</button>
        <button onClick={()=>setJob('harvest')} className={job==='harvest'?"doing":""}>Harvest</button>
    </div>
    )
}

export default Job
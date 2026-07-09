import "./RecruiterVerdict.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";

function RecruiterVerdict({ profile }) {

    let verdict = "";

    if(profile.repos>20){

        verdict="Strong builder with consistent project development.";

    }

    else{

        verdict="Needs more public project experience.";

    }

    return(
        <AnimatedCard>
        <div className="verdict">

            <h2>Recruiter Snapshot</h2>

            <p>{verdict}</p>

        </div>
        </AnimatedCard>
    )

}

export default RecruiterVerdict;
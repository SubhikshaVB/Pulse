import "./RecruiterSummary.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";

function RecruiterSummary({ profile }) {

    const summary = [];

    if (profile.repos > 20)
        summary.push("Strong project portfolio.");

    if (Object.keys(profile.languages).length >= 5)
        summary.push("Comfortable learning multiple technologies.");

    if (profile.languages.Python)
        summary.push("Shows interest in AI / backend development.");

    if (profile.followers > 20)
        summary.push("Growing public developer presence.");

    if (summary.length === 0)
        summary.push("Developer is steadily building experience.");

    return (
        <AnimatedCard>
        <div className="recruiter-card">

            <h3>Recruiter Snapshot</h3>

            {summary.map((item, index) => (

                <p key={index}>• {item}</p>

            ))}

        </div>
        </AnimatedCard>
    );

}

export default RecruiterSummary;
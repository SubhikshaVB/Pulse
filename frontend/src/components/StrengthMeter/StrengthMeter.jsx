import "./StrengthMeter.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";
function StrengthMeter({ profile }) {

    const strengths = [];

    if (profile.repos >= 20)
        strengths.push("Excellent project consistency");

    if ((profile.languages?.JavaScript || 0) > 5)
        strengths.push("Strong JavaScript ecosystem");

    if ((profile.languages?.Python || 0) > 1)
        strengths.push("AI / Python capability");

    strengths.push("Actively learning");

    return (
        <AnimatedCard>
        <div className="strength-box">

            <h3>Strengths</h3>

            {

                strengths.map((s,i)=>

                    <p key={i}>✔ {s}</p>

                )

            }

        </div>
        </AnimatedCard>
    );

}

export default StrengthMeter;
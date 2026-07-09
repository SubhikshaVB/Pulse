import "./AIInsight.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";

function AIInsight({ profile }) {

    const insights = [];

    if (profile.repos > 20)
        insights.push("Strong project-building consistency.");

    if (profile.followers > 50)
        insights.push("Growing visibility within the developer community.");

    if (profile.languages.Python)
        insights.push("Python appears to be one of your strongest skills.");

    if (profile.languages.JavaScript)
        insights.push("Comfortable working across modern web technologies.");

    if (profile.totalStars > 20)
        insights.push("Your repositories have started attracting community attention.");

    if (insights.length === 0)
        insights.push("You're still building your developer journey. Keep shipping projects.");

    return (
        <AnimatedCard>
        <div className="insight-card">

            <h2>AI Developer Insights</h2>

            {insights.map((item, index) => (

                <div className="insight" key={index}>
                    • {item}
                </div>

            ))}

        </div>
        </AnimatedCard>
    );

}

export default AIInsight;
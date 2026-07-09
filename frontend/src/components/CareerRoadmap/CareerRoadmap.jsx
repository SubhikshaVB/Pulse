import "./CareerRoadmap.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";
function CareerRoadmap({ profile }) {

    const suggestions = [];

    if (profile.followers < 20)
        suggestions.push("Increase GitHub visibility through open source.");

    if (profile.repos < 20)
        suggestions.push("Build more real-world projects.");

    if ((profile.languages?.Python || 0) >= 2)
        suggestions.push("Learn Machine Learning and MLOps.");

    if ((profile.languages?.JavaScript || 0) >= 5)
        suggestions.push("Build a production-grade React + Node application.");

    suggestions.push("Deploy every major project publicly.");

    return (
        <AnimatedCard>
        <div className="roadmap">

            <h3>Next Career Steps</h3>

            {

                suggestions.map((step,index)=>

                    <div
                        key={index}
                        className="road-step"
                    >

                        {index+1}. {step}

                    </div>

                )

            }

        </div>
        </AnimatedCard>
    );

}

export default CareerRoadmap;
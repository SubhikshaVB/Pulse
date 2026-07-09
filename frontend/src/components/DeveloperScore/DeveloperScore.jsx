import "./DeveloperScore.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";

function DeveloperScore({ profile }) {

    const score =
        profile.repos * 2 +
        profile.followers * 3 +
        profile.totalStars * 5;

    return (

        <AnimatedCard>

            <div className="score-card">

                <h2>Pulse Score</h2>

                <h1>{score}</h1>

                <p>
                    A live score based on your public GitHub activity.
                </p>

            </div>

        </AnimatedCard>

    );

}

export default DeveloperScore;
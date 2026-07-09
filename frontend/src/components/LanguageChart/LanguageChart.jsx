import "./LanguageChart.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";
function LanguageChart({ profile }) {

    const languages = Object.entries(profile.languages);

    const total = languages.reduce((sum, [, count]) => sum + count, 0);

    return (
        <AnimatedCard>
        <div className="language-card">

            <h2>Technology Stack</h2>

            {languages.map(([name, count]) => {

                const percent = (count / total) * 100;

                return (

                    <div key={name} className="language-row">

                        <div className="language-head">

                            <span>{name}</span>

                            <span>{percent.toFixed(0)}%</span>

                        </div>

                        <div className="bar">

                            <div
                                className="fill"
                                style={{ width: `${percent}%` }}
                            ></div>

                        </div>

                    </div>

                );

            })}

        </div>

        </AnimatedCard>

    );

}

export default LanguageChart;
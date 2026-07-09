import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    ResponsiveContainer
} from "recharts";

import "./PulseSignature.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";
function PulseSignature({ profile }) {

    const data = [
        {
            skill: "Builder",
            value: Math.min(100, profile.repos * 3)
        },
        {
            skill: "Creator",
            value: Math.min(100, profile.languages.HTML * 8 || 20)
        },
        {
            skill: "Explorer",
            value: Object.keys(profile.languages).length * 12
        },
        {
            skill: "Architect",
            value: Math.min(100, profile.followers * 8 + 40)
        },
        {
            skill: "Researcher",
            value: profile.languages.Python
                ? profile.languages.Python * 15
                : 20
        },
        {
            skill: "Collaborator",
            value: profile.following * 8 + 30
        }
    ];

    return (
        <AnimatedCard>
        <div className="signature-card">

            <h3>Pulse Signature</h3>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <RadarChart data={data}>

                    <PolarGrid />

                    <PolarAngleAxis dataKey="skill" />

                    <Radar
                        dataKey="value"
                        stroke="#5ea3ff"
                        fill="#5ea3ff"
                        fillOpacity={0.45}
                    />

                </RadarChart>

            </ResponsiveContainer>

        </div>
        </AnimatedCard>
    );

}

export default PulseSignature;
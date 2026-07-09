import "./CareerUniverse.css";
import { motion } from "framer-motion";
import { useState } from "react";

import Starfield from "../../components/Starfield/Starfield";
import Spaceship from "../../components/Spaceship/Spaceship";
import Comet from "../../components/Comet/Comet";
import PlanetPopup from "../../components/PlanetPopup/PlanetPopup";

function CareerUniverse({ profile }) {

    const [selectedPlanet, setSelectedPlanet] = useState(null);

    const planets = [

        {
            title: "Frontend",
            subtitle: "React • JavaScript",
            description:
                "Your strongest engineering zone. Pulse detected consistent frontend development, reusable component architecture and modern UI implementation.",
            color: "#00d2ff",
            x: -700,
            y: -260
        },

        {
            title: "AI",
            subtitle: "Python",
            description:
                "Growing interest in Artificial Intelligence, Machine Learning and Python-based development.",
            color: "#8b5cf6",
            x: 150,
            y: -430
        },

        {
            title: "Recruiter",
            subtitle: "Overall Verdict",
            description:
                "A recruiter sees a developer who consistently builds projects and actively learns modern technologies.",
            color: "#ff5b78",
            x: 760,
            y: -30
        },

        {
            title: "Career DNA",
            subtitle: "Identity",
            description:
                "Pulse predicts a creative frontend engineer with increasing full-stack potential and strong UI instincts.",
            color: "#12e0b0",
            x: -640,
            y: 320
        },

        {
            title: "Builder",
            subtitle: "Projects",
            description:
                "Shows excellent project consistency. You build ideas instead of only completing tutorials.",
            color: "#ffa63d",
            x: 150,
            y: 360
        }

    ];

    return (

        <div className="universe">

            <Starfield />
            <Spaceship />
            <Comet />

            <div className="nebula" />
            <div className="nebula2" />
            <div className="centerGlow" />

            <motion.div
                className="sun"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1 }}
            >

                <img
                    src={profile.avatar}
                    alt={profile.name}
                />

                <h2>{profile.name}</h2>

                <p>Your Engineering Universe</p>

            </motion.div>

            {planets.map((planet, index) => (

                <motion.div

                    key={index}

                    className="planet"

                    style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate(${planet.x}px,${planet.y}px)`
                    }}

                    initial={{
                        scale: 0,
                        opacity: 0
                    }}

                    animate={{
                        scale: 1,
                        opacity: 1
                    }}

                    transition={{
                        delay: index * 0.3
                    }}

                    whileHover={{
                        scale: 1.18,
                        rotate: 12
                    }}

                    onClick={() => setSelectedPlanet(planet)}

                >

                    <motion.div

                        className="planetCircle"

                        style={{
                            background: planet.color,
                            boxShadow: `0 0 45px ${planet.color}`
                        }}

                        animate={{
                            y: [0, -10, 0]
                        }}

                        transition={{
                            repeat: Infinity,
                            duration: 3,
                            ease: "easeInOut"
                        }}

                    />

                    <h3>{planet.title}</h3>

                    <p>{planet.subtitle}</p>

                </motion.div>

            ))}

            <PlanetPopup

                planet={selectedPlanet}

                onClose={() => setSelectedPlanet(null)}

            />

        </div>

    );

}

export default CareerUniverse;
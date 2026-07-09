import "./Boot.css";
import { useEffect, useState } from "react";

function Boot({ profile }) {

    const lines = [

    "Initializing Pulse Engine",

    "Connecting to GitHub",

    `${profile.repos} repositories discovered`,

    `${profile.totalStars} total stars calculated`,

    `${Object.keys(profile.languages).length} primary technologies identified`,

    "Building Developer DNA",

    "Generating Recruiter Intelligence",

    `Mission Control Ready`,

    `Target Developer : ${profile.username}`

];

    const [visible, setVisible] = useState([]);

    useEffect(() => {

        let index = 0;

        const interval = setInterval(() => {

            setVisible((prev) => [...prev, lines[index]]);

            index++;

            if (index === lines.length)

                clearInterval(interval);

        }, 650);

        return () => clearInterval(interval);

    }, []);

    return (

        <div className="boot">

            <div className="terminal">

                <h1>PULSE OS</h1>

                {

                    visible.map((line, index) => (

                        <p key={index}>

                            &gt; {line}

                        </p>

                    ))

                }

                <div className="cursor" />

            </div>

        </div>

    );

}

export default Boot;
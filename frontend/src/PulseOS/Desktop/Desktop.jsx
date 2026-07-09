import "./Desktop.css";
import { useState, useEffect } from "react";

import DeveloperDNA from "../Apps/DeveloperDNA/DeveloperDNA";
import AIReport from "../Apps/AIReport/AIReport";
import Analytics from "../Apps/Analytics/Analytics";
import Recruiter from "../Apps/Recruiter/Recruiter";
import Projects from "../Apps/Projects/Projects";
import Terminal from "../Apps/Terminal/Terminal";

function Desktop({ profile }) {

    const [activeWindow, setActiveWindow] = useState(null);
    const [time, setTime] = useState("");

    useEffect(() => {

        const updateClock = () => {

            const now = new Date();

            setTime(

                now.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })

            );

        };

        updateClock();

        const interval = setInterval(updateClock, 1000);

        return () => clearInterval(interval);

    }, []);

    const icons = [

        {
            title: "Developer DNA",
            icon: "/icons/dna.png"
        },

        {
            title: "AI Report",
            icon: "/icons/ai.png"
        },

        {
            title: "Analytics",
            icon: "/icons/analytics.png"
        },

        {
            title: "Recruiter",
            icon: "/icons/recruiter.png"
        },

        {
            title: "Projects",
            icon: "/icons/folder.png"
        },

        {
            title: "Terminal",
            icon: "/icons/terminal.png"
        }

    ];

    return (

        <div className="desktop">

            <div className="topbar">

                <div>

                    <h2>PULSE OS</h2>

                    <span>

                        Developer : {profile.username}

                    </span>

                </div>

            </div>

            <div className="desktopIcons">

                {

                    icons.map((icon) => (

                        <div

                            key={icon.title}

                            className="desktopIcon"

                            onDoubleClick={() => setActiveWindow(icon.title)}

                        >

                            <img

                                src={icon.icon}

                                alt={icon.title}

                            />

                            <p>

                                {icon.title}

                            </p>

                        </div>

                    ))

                }

            </div>

            {

                activeWindow === "Developer DNA" &&

                <DeveloperDNA

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            {

                activeWindow === "AI Report" &&

                <AIReport

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            {

                activeWindow === "Analytics" &&

                <Analytics

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            {

                activeWindow === "Recruiter" &&

                <Recruiter

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            {

                activeWindow === "Projects" &&

                <Projects

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            {

                activeWindow === "Terminal" &&

                <Terminal

                    profile={profile}

                    onClose={() => setActiveWindow(null)}

                />

            }

            <div className="taskbar">

                <div>

                    🟦 Pulse OS

                </div>

                <div>

                    Mission Control

                </div>

                <div>

                    {time}

                </div>

            </div>

        </div>

    );

}

export default Desktop;
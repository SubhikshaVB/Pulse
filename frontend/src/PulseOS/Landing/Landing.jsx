import "./Landing.css";
import { useState } from "react";

function Landing({ onAnalyze }) {

    const [username, setUsername] = useState("");

    const handleSubmit = () => {

        if (username.trim() === "") return;

        onAnalyze(username);

    };

    return (

        <div className="landing">

            <div className="glass">

                <h1>PULSE</h1>

                <h2>Developer Intelligence OS</h2>

                <p>

                    Every developer leaves a digital fingerprint.

                </p>

                <input

                    placeholder="Enter GitHub Username"

                    value={username}

                    onChange={(e)=>setUsername(e.target.value)}

                    onKeyDown={(e)=>{

                        if(e.key==="Enter"){

                            handleSubmit();

                        }

                    }}

                />

                <button onClick={handleSubmit}>

                    ANALYZE

                </button>

            </div>

        </div>

    );

}

export default Landing;
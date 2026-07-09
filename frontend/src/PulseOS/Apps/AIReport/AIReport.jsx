// import Window from "../../Window/Window";

// function AIReport({ profile, onClose }) {

//     let verdict = "Emerging Developer";

//     if(profile.repos>20) verdict="Consistent Builder";

//     if(profile.totalStars>30) verdict="Open Source Contributor";

//     if(profile.followers>50) verdict="Community Recognized";

//     return(

//         <Window
//             title="🤖 AI Report"
//             onClose={onClose}
//         >

//             <h2>{verdict}</h2>

//             <br/>

//             <p>

//                 Pulse AI analysed this GitHub profile.

//             </p>

//             <br/>

//             <ul>

//                 <li>{profile.repos} repositories discovered.</li>

//                 <li>{profile.totalStars} total GitHub stars.</li>

//                 <li>{Object.keys(profile.languages).length} technologies used.</li>

//                 <li>{profile.followers} followers.</li>

//             </ul>

//         </Window>

//     );

// }

// export default AIReport;

import Window from "../../Window/Window";

function AIReport({ profile, onClose }) {

    return (

        <Window

            title="AI Developer Intelligence"

            onClose={onClose}

        >

            <h1>Developer Intelligence</h1>

            <br/>

            <h2>{profile.name}</h2>

            <br/>

            <p>

                Pulse predicts that this developer enjoys building
                modern software systems and continuously explores
                new technologies.

            </p>

            <br/>

            <ul>

                <li>Strong project consistency</li>

                <li>Comfortable with multiple languages</li>

                <li>Open-source contributor</li>

                <li>Good learning trajectory</li>

            </ul>

        </Window>

    );

}

export default AIReport;
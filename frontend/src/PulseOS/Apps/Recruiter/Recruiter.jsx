import Window from "../../Window/Window";

function Recruiter({ profile,onClose }){

    const score=

    profile.repos*2+

    profile.followers*3+

    profile.totalStars*4;

    return(

        <Window
            title="💼 Recruiter View"
            onClose={onClose}
        >

            <h1>

                Recruiter Score

            </h1>

            <br/>

            <h2>

                {score}

            </h2>

            <br/>

            <p>

                This score is calculated from repositories,

                GitHub stars and followers.

            </p>

        </Window>

    );

}

export default Recruiter;
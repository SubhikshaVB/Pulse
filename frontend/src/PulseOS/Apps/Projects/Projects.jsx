import Window from "../../Window/Window";

function Projects({profile,onClose}){

    return(

        <Window
            title="📁 Projects"
            onClose={onClose}
        >

            {

                profile.repositories.map(repo=>(

                    <div
                        key={repo.name}
                        style={{
                            marginBottom:"25px",
                            paddingBottom:"18px",
                            borderBottom:"1px solid #1d2f4a"
                        }}
                    >

                        <h3>

                            {repo.name}

                        </h3>

                        <p>

                            {repo.description || "No description"}

                        </p>

                    </div>

                ))

            }

        </Window>

    );

}

export default Projects;
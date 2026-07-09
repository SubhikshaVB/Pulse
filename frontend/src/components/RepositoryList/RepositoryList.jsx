import "./RepositoryList.css";

function RepositoryList({ profile }) {

    return (

        <div className="repo-card">

            <h2>Repositories</h2>

            {

                profile.repositories.slice(0,10).map(repo=>(

                    <div className="repo" key={repo.name}>

                        <div>

                            <h3>{repo.name}</h3>

                            <p>{repo.description || "No description available."}</p>

                        </div>

                        <div className="repo-right">

                            ⭐ {repo.stars}

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default RepositoryList;
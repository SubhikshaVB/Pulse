import Window from "../../Window/Window";

function Analytics({ profile,onClose }){

    return(

        <Window
            title="📊 Analytics"
            onClose={onClose}
        >

            <h2>GitHub Statistics</h2>

            <br/>

            <table
                style={{
                    width:"100%",
                    borderSpacing:"15px"
                }}
            >

                <tbody>

                    <tr>

                        <td>Repositories</td>

                        <td>{profile.repos}</td>

                    </tr>

                    <tr>

                        <td>Followers</td>

                        <td>{profile.followers}</td>

                    </tr>

                    <tr>

                        <td>Following</td>

                        <td>{profile.following}</td>

                    </tr>

                    <tr>

                        <td>Total Stars</td>

                        <td>{profile.totalStars}</td>

                    </tr>

                    <tr>

                        <td>Languages</td>

                        <td>{Object.keys(profile.languages).length}</td>

                    </tr>

                </tbody>

            </table>

        </Window>

    );

}

export default Analytics;
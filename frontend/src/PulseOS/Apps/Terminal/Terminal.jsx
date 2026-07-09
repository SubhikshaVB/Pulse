import Window from "../../Window/Window";

function Terminal({profile,onClose}){

    return(

        <Window
            title="⌨ Terminal"
            onClose={onClose}
        >

<pre>

{`> Loading GitHub profile...

> Username : ${profile.username}

> Repositories : ${profile.repos}

> Followers : ${profile.followers}

> Stars : ${profile.totalStars}

> Languages : ${Object.keys(profile.languages).length}

> Pulse Scan Complete.`}

</pre>

        </Window>

    );

}

export default Terminal;
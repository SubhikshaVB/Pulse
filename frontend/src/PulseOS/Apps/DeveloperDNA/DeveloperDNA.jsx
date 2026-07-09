import Window from "../../Window/Window";

function DeveloperDNA({ profile, onClose }) {

    const languages = Object.keys(profile.languages);

    return (

        <Window
            title="🧬 Developer DNA"
            onClose={onClose}
        >

            <h2>Developer Profile</h2>

            <br/>

            <h3>Primary Technologies</h3>

            {

                languages.length===0 ?

                <p>No languages detected.</p>

                :

                languages.map(lang=>(

                    <div
                        key={lang}
                        style={{marginBottom:"18px"}}
                    >

                        <strong>{lang}</strong>

                        <div
                            style={{
                                height:"12px",
                                background:"#1f2c46",
                                borderRadius:"10px",
                                marginTop:"6px"
                            }}
                        >

                            <div
                                style={{
                                    width:`${profile.languages[lang]*18}%`,
                                    height:"100%",
                                    background:"#59c3ff",
                                    borderRadius:"10px"
                                }}
                            />

                        </div>

                    </div>

                ))

            }

        </Window>

    );

}

export default DeveloperDNA;
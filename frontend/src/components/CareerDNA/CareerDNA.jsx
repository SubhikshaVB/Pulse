import "./CareerDNA.css";
import AnimatedCard from "../AnimatedCard/AnimatedCard";

function CareerDNA({ profile }) {

    const langs = profile.languages || {};

    const js = langs.JavaScript || 0;
    const py = langs.Python || 0;
    const html = langs.HTML || 0;

    let dna = "Balanced Developer";

    if (py > js)
        dna = "AI Engineer";

    else if (js > py)
        dna = "Full Stack Builder";

    if (html > 5)
        dna = "Creative Frontend";

    return (
        <AnimatedCard>
        <div className="career-dna">

            <h3>Career DNA</h3>

            <h1>{dna}</h1>

            <p>

                Pulse predicts your strongest engineering identity
                based on repository behaviour.

            </p>

        </div>
        </AnimatedCard>
    );

}

export default CareerDNA;
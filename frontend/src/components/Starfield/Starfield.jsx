import "./Starfield.css";

function Starfield() {

const stars=Array.from({length:220});

return(

<div className="stars">

{

stars.map((_,i)=>

<div

key={i}

className="star"

style={{

left:Math.random()*100+"%",

top:Math.random()*100+"%",

animationDelay:Math.random()*4+"s",

animationDuration:2+Math.random()*5+"s"

}}

>

</div>

)

}

</div>

);

}

export default Starfield;
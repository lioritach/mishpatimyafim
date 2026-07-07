"use client";


interface Props {

value:number;

change:(value:number)=>void;

}



export default function ImageOverlayControl({

value,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-3
">

כהות תמונה

</h3>


<input

type="range"

min="0"

max="70"

value={value}

onChange={(e)=>
change(
Number(e.target.value)
)
}

className="
w-full
"

/>


</div>

)

}
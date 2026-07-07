"use client";


interface Props {

value:number;

change:(value:number)=>void;

}



export default function FontSizeControl({

value,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-3
">

גודל טקסט

</h3>



<input

type="range"

min="18"

max="60"

value={value}

onChange={
(e)=>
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
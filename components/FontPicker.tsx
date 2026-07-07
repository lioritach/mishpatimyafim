"use client";


import {fonts} from "@/app/data/fonts";


interface Props{

selected:string;

change:(font:string)=>void;

}


export default function FontPicker({

selected,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-4
">

סגנון טקסט

</h3>


<div className="
grid
grid-cols-2
gap-3
">


{
fonts.map(font=>(


<button

key={font.id}

onClick={()=>
change(font.value)
}

className={`
p-3
rounded-xl
border
transition
${
selected===font.value
?
"border-black bg-neutral-100"
:
"border-neutral-200"
}
`}

style={{
fontFamily:font.value
}}

>

{font.name}

</button>


))
}


</div>


</div>

)

}
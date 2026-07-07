"use client";


import {colors} from "@/app/data/colors";


interface Props {

selected:string;

change:(value:string)=>void;

}



export default function ColorPicker({

selected,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-4
">

צבע רקע

</h3>


<div

className="
flex
gap-3
flex-wrap
"

>


{

colors.map(color=>(


<button

key={color.id}

onClick={()=>
change(color.value)
}

className={`
w-12
h-12
rounded-full
border-2
transition
${
selected===color.value
?
"border-black scale-110"
:
"border-transparent"
}
`}

style={{
backgroundColor:color.value
}}


/>


))

}


</div>


</div>

)

}
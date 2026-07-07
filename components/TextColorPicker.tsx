"use client";


const colors = [
  {
    name:"שחור",
    value:"#27272A"
  },
  {
    name:"לבן",
    value:"#FFFFFF"
  },
  {
    name:"זהב",
    value:"#D4AF37"
  },
  {
    name:"ורוד",
    value:"#EC4899"
  },
  {
    name:"כחול",
    value:"#2563EB"
  }
];


interface Props {

selected:string;

change:(color:string)=>void;

}



export default function TextColorPicker({

selected,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-4
">

צבע טקסט

</h3>


<div className="
flex
gap-3
flex-wrap
">


{
colors.map(color=>(


<button

key={color.value}

onClick={()=>
change(color.value)
}

className={`
w-10
h-10
rounded-full
border-2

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
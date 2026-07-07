"use client";


interface Props {

selected:string;

change:(position:string)=>void;

}


const positions = [
{
id:"top",
name:"למעלה"
},
{
id:"center",
name:"מרכז"
},
{
id:"bottom",
name:"למטה"
}
];


export default function TextPositionPicker({

selected,
change

}:Props){


return (

<div>


<h3 className="
font-bold
mb-4
">

מיקום טקסט

</h3>


<div className="
flex
gap-3
">

{
positions.map(item=>(


<button

key={item.id}

onClick={()=>
change(item.id)
}

className={`
px-4
py-2
rounded-xl
border
transition

${
selected===item.id
?
"bg-neutral-900 text-white"
:
"bg-white"
}

`}

>

{item.name}

</button>


))
}


</div>


</div>

)

}
"use client";


const templates=[
{
name:"Soft",
style:"from-pink-100 to-purple-100"
},
{
name:"Sky",
style:"from-blue-100 to-cyan-100"
},
{
name:"Dark",
style:"from-neutral-900 to-neutral-700"
}
];


export default function TemplateSelector(){

return (

<div

className="
flex
gap-3
overflow-x-auto
"

>

{
templates.map((item)=>(


<button

key={item.name}

className={`
w-20
h-20
rounded-2xl
bg-gradient-to-br
${item.style}
`}

/>


))
}

</div>

)

}
"use client";


interface Props {

text:string;

}


export default function QuoteCard({
text
}:Props){


return (

<div

className="
w-full
max-w-md
aspect-4/5
rounded-3xl
bg-white
shadow-xl
p-10
flex
items-center
justify-center
text-center
relative
"

>


<p

className="
text-3xl
font-medium
leading-relaxed
"

>

{text}

</p>


<div

className="
absolute
bottom-5
text-xs
text-neutral-400
"

>

📷 mishpatimyafim

</div>


</div>

)

}
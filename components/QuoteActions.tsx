"use client";


interface Props {

next:()=>void;

design:()=>void;

}


export default function QuoteActions({
next,
design
}:Props){


return (

<div

className="
flex
flex-col
gap-4
mt-8
"

>


<button

onClick={next}

className="
rounded-full
bg-white
shadow-md
px-8
py-4
text-lg
"

>

🔄 משפט הבא

</button>



<button

onClick={design}

className="
rounded-full
bg-neutral-900
text-white
px-8
py-4
text-lg
"

>

🎨 עצב את המשפט

</button>


</div>

)

}
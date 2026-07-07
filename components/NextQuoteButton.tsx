"use client";

import { RefreshCcw } from "lucide-react";


interface Props {
onClick:()=>void
}


export default function NextQuoteButton({
onClick
}:Props){


return (

<button

onClick={onClick}

className="
mt-8
flex
items-center
gap-3
rounded-full
bg-neutral-900
text-white
px-8
py-4
text-lg
shadow-lg
hover:scale-105
transition
"

>

<RefreshCcw size={20}/>

משפט הבא

</button>

)

}
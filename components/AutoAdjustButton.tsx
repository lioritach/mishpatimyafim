"use client";


interface Props{

onClick:()=>void;

}



export default function AutoAdjustButton({

onClick

}:Props){


return (

<button

onClick={onClick}

className="
w-full
rounded-full
bg-gradient-to-r
from-purple-500
to-pink-500
text-white
px-6
py-4
font-semibold
"

>

✨ התאם אוטומטית

</button>

)

}
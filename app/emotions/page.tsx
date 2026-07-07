"use client";


import EmotionCard from "@/components/EmotionCard";
import {emotions} from "@/app/data/emotions";
import {useRouter} from "next/navigation";


export default function EmotionsPage(){


const router = useRouter();


return (

<main

className="
min-h-screen
bg-gradient-to-b
from-[#FAF8F6]
to-[#F5EAF0]
px-6
py-12
"

>


<h1 className="
text-4xl
font-bold
text-center
">

מה אתה מרגיש?

</h1>


<p className="
mt-4
text-center
text-neutral-500
">

בחר רגש ונמצא עבורך משפט

</p>



<div className="
mt-10
grid
grid-cols-2
md:grid-cols-3
gap-5
max-w-4xl
mx-auto
">


{
emotions.map(item=>(

<EmotionCard

key={item.id}

{...item}

onClick={()=>
router.push(`/quotes/${item.id}`)
}

/>

))

}


</div>


</main>

)

}
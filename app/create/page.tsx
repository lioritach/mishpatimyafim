"use client";


import { useRouter } from "next/navigation";
import CreateOptionCard from "@/components/CreateOptionCard";


export default function CreatePage(){


const router = useRouter();


return (

<main

className="
min-h-screen
bg-linear-to-b
from-[#FAF8F6]
to-[#F5EAF0]
px-6
py-12
"

>


<section

className="
max-w-xl
mx-auto
"

>


<h1 className="
text-4xl
font-bold
text-center
">

מה תרצה ליצור היום?

</h1>


<p className="
mt-4
text-center
text-neutral-500
text-lg
">

בחר את הדרך שמתאימה לך

</p>



<div className="
mt-10
space-y-5
">


<CreateOptionCard

icon="💙"

title="מצא לי משפט"

description="בחר רגש וקבל משפט שמתאים לרגע שלך"

onClick={()=>router.push("/emotions")}

/>



<CreateOptionCard

icon="✍️"

title="כתוב משפט משלך"

description="הפוך את המילים שלך לכרטיס מעוצב"

/>



<CreateOptionCard

icon="🎨"

title="עיצוב בלבד"

description="יש לך משפט? עצב אותו"

/>


</div>


</section>


</main>

)

}
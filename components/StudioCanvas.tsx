"use client";
import {getTextColor} from "@/app/utils/getTextColor";
import {getOverlay}
from "@/app/utils/getOverlay";
import QuoteLogo 
from "@/components/QuoteLogo";


interface Props {

text:string;

background:string;

fontSize:number;

fontFamily:string;

image?:string;
textPosition:string;
textColor:string;

overlay:number;

}



export default function StudioCanvas({

text,
background,
fontSize,
fontFamily,
image,
textPosition,
textColor,
overlay

}:Props){






const positionClass = {

top:
"items-start",

center:
"items-center",

bottom:
"items-end"

}[textPosition];

return (

<div
id="quote-canvas"
className={`
relative
w-full
max-w-md
aspect-4/5
rounded-3xl
overflow-hidden
shadow-2xl
flex
flex-col
justify-center
p-10
${positionClass}
`}

style={{

backgroundImage:
image
?
`url(${image})`
:
undefined,

backgroundColor:
background,

backgroundSize:"cover",

backgroundPosition:"center"

}}

>


<div

className="
absolute
inset-0
bg-black
"

style={{
opacity:image
?
overlay / 100
:
0
}}

/>

<QuoteLogo

color={textColor}

/>

<p

className="
relative
text-center
font-medium
leading-relaxed
"

style={{

fontSize:`${fontSize}px`,
fontFamily:fontFamily,
color:textColor

}}

>

{text}

</p>



<div

className="
absolute
bottom-6
text-xs
text-neutral-500
"
style={{color: textColor}}
>

📷 mishpatimyafim

</div>


</div>

)

}
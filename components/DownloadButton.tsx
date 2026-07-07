"use client";

import { toPng } from "html-to-image";


export default function DownloadButton(){


async function downloadImage(){

const element =
document.getElementById(
"quote-canvas"
);


if(!element)
return;


try {


const dataUrl =
await toPng(element,{
  
  cacheBust:true,

  pixelRatio:3

});


const link =
document.createElement("a");


link.download =
"mishpatimyafim.png";


link.href =
dataUrl;


link.click();



}
catch(error){

console.error(
"Export failed",
error
);

}


}



return (

<button

onClick={downloadImage}

className="
w-full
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

📥 הורד כרטיס

</button>

)

}
"use client";


interface Props {

onChange:(image:string)=>void;

}



export default function ImageUploader({

onChange

}:Props){


function handleUpload(
event:React.ChangeEvent<HTMLInputElement>
){

const file =
event.target.files?.[0];


if(!file)
return;


const reader =
new FileReader();


reader.onload=()=>{

onChange(
reader.result as string
);

};


reader.readAsDataURL(file);

}



return (

<label

className="
block
w-full
rounded-2xl
bg-white
shadow-md
p-5
text-center
cursor-pointer
hover:bg-neutral-50
transition
"

>


<div className="
text-3xl
mb-2
">

📷

</div>


<p className="
font-semibold
">

העלה תמונה מהגלריה

</p>



<input

type="file"

accept="image/*"

onChange={handleUpload}

className="hidden"

/>


</label>

)

}
export function getImageBrightness(
  imageSrc:string
):Promise<number>{


return new Promise((resolve)=>{


const img = new Image();


img.src=imageSrc;


img.onload=()=>{


const canvas =
document.createElement("canvas");


const ctx =
canvas.getContext("2d");


canvas.width =
img.width;

canvas.height =
img.height;


ctx?.drawImage(
img,
0,
0
);


const data =
ctx?.getImageData(
0,
0,
canvas.width,
canvas.height
)
.data;



if(!data){

resolve(128);
return;

}



let total=0;


for(
let i=0;
i<data.length;
i+=4
){

const r=data[i];

const g=data[i+1];

const b=data[i+2];


const brightness =
(r*299+
g*587+
b*114)
/1000;


total+=brightness;

}



const average =
total /
(data.length/4);



resolve(average);



};



});


}

"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import StudioCanvas from "@/components/StudioCanvas";
import ColorPicker from "@/components/ColorPicker";
import StudioToolbar from "@/components/StudioToolbar";
import FontPicker from "@/components/FontPicker";
import ImageUploader from "@/components/ImageUploader";
import TextPositionPicker from "@/components/TextPositionPicker";
import DownloadButton from "@/components/DownloadButton";
import TextColorPicker
from "@/components/TextColorPicker";
import {
getImageBrightness
}
from "@/app/utils/getImageBrightness";


import AutoAdjustButton
from "@/components/AutoAdjustButton";

import ImageOverlayControl
from "@/components/ImageOverlayControl";

export default function StudioPage() {

    const [textColor,setTextColor]
=
useState("#27272A");


const [overlay,setOverlay]
=
useState(30);


  const params = useSearchParams();


  const text =
    params.get("text") ??
    "כתוב את המשפט שלך כאן";


  const [background, setBackground] =
    useState("#FAF8F6");


  const [fontSize, setFontSize] =
    useState(34);


  const [font, setFont] =
    useState("Assistant");


  const [image, setImage] =
    useState<string>();


  const [textPosition, setTextPosition] =
    useState("center");

async function autoAdjust(){


if(!image)
return;



const brightness =
await getImageBrightness(image);



if(brightness > 150){

// תמונה בהירה

setTextColor("#FFFFFF");

setOverlay(45);

}

else{

// תמונה כהה

setTextColor("#FFFFFF");

setOverlay(20);

}



}

  return (

    <main

      className="
      min-h-screen
      bg-[#FAF8F6]
      px-6
      py-12
      "

    >


      <h1

        className="
        text-4xl
        font-bold
        text-center
        mb-10
        "

      >

        עיצוב הכרטיס

      </h1>




      <div

        className="
        max-w-6xl
        mx-auto
        grid
        md:grid-cols-2
        gap-10
        items-center
        "

      >


        {/* Preview */}

        <StudioCanvas

        text={text}

        background={background}

        fontSize={fontSize}

        fontFamily={font}

        image={image}

        textPosition={textPosition}

        textColor={textColor}

        overlay={overlay}

        />




        {/* Controls */}

        <div

          className="
          bg-white
          rounded-3xl
          shadow-lg
          p-6
          space-y-8
          "

        >



          <ImageUploader

            onChange={setImage}

          />

          {
image &&

<AutoAdjustButton

onClick={autoAdjust}

/>

}

          <ImageOverlayControl

value={overlay}

change={setOverlay}

/>


<TextColorPicker

selected={textColor}

change={setTextColor}

/>



          <ColorPicker

            selected={background}

            change={setBackground}

          />



          <StudioToolbar

            value={fontSize}

            change={setFontSize}

          />



          <FontPicker

            selected={font}

            change={setFont}

          />



<TextPositionPicker

selected={textPosition}

change={setTextPosition}

/>

<DownloadButton />



        </div>


      </div>


    </main>

  );

}
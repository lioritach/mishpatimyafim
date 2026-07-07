import type { Metadata } from "next";
import {
  Assistant,
  Playfair_Display,
  Caveat,
} from "next/font/google";

import "./globals.css";


const assistant = Assistant({
  subsets: ["hebrew"],
  weight:[
    "300",
    "400",
    "500",
    "600",
    "700"
  ],
});


const playfair = Playfair_Display({
  subsets:["latin"],
  variable:"--font-playfair",
});


const caveat = Caveat({
  subsets:["latin"],
  variable:"--font-caveat",
});



export const metadata: Metadata = {
  title:"mishpatimyafim",
  description:"משפטים מעוצבים לרגעים מיוחדים"
};



export default function RootLayout({
children,
}:{
children:React.ReactNode
}){


return (

<html lang="he" dir="rtl">

<body

className={`
${assistant.className}
${playfair.variable}
${caveat.variable}
`}

>

{children}

</body>

</html>

)

}
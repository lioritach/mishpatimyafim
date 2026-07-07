"use client";


import {
 useParams,
 useRouter
} from "next/navigation";


import {
 useState
} from "react";


import {
 quotes
} from "@/app/data/quotes";


import QuoteCard
from "@/components/QuoteCard";


import QuoteActions
from "@/components/QuoteActions";



export default function QuotesPage(){


const params = useParams();

const router = useRouter();


const emotion =
params.emotion as string;



const filteredQuotes =
quotes.filter(
item =>
item.emotion === emotion
);



const [index,setIndex] =
useState(0);



function nextQuote(){


setIndex(
current =>
(current + 1)
%
filteredQuotes.length
);


}



return (

<main

className="
min-h-screen
bg-linear-to-b
from-[#FAF8F6]
to-[#F5EAF0]
flex
flex-col
items-center
px-6
py-12
"

>


<h1

className="
text-4xl
font-bold
mb-10
"

>

מצאנו עבורך משפט

</h1>



{
filteredQuotes.length > 0 &&

<>


<QuoteCard

text={
filteredQuotes[index].text
}

/>



<QuoteActions

next={nextQuote}

design={()=>
router.push(
`/studio?text=${encodeURIComponent(
filteredQuotes[index].text
)}`
)
}

/>


</>

}


</main>

)

}
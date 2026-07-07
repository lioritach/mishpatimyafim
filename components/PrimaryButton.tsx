"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";


export default function PrimaryButton() {

  const router = useRouter();


  return (
    <button
      onClick={() => router.push("/create")}
      className="
      mt-10
      flex
      items-center
      gap-3
      rounded-full
      bg-neutral-900
      px-8
      py-4
      text-white
      text-lg
      shadow-lg
      transition
      hover:scale-105
      "
    >

      התחלת יצירה

      <ArrowLeft size={20}/>

    </button>
  );
}
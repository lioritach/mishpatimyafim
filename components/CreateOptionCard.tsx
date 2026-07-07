"use client";

import { motion } from "framer-motion";


interface Props {
  icon: string;
  title: string;
  description: string;
  onClick?: () => void;
}


export default function CreateOptionCard({
  icon,
  title,
  description,
  onClick,
}: Props) {


  return (

    <motion.button

      onClick={onClick}

      whileHover={{
        y: -5
      }}

      whileTap={{
        scale: 0.97
      }}

      className="
      w-full
      rounded-3xl
      bg-white
      shadow-lg
      p-6
      text-right
      border
      border-white
      "

    >

      <div className="text-4xl mb-4">
        {icon}
      </div>


      <h3 className="
      text-2xl
      font-bold
      ">
        {title}
      </h3>


      <p className="
      mt-2
      text-neutral-500
      text-lg
      ">
        {description}
      </p>


    </motion.button>

  );
}
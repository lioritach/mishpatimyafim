"use client";

import { motion } from "framer-motion";


interface Props {
    icon: string;
    title: string;
    description: string;
    color: string;
    onClick?: () => void;
}


export default function EmotionCard({
    icon,
    title,
    description,
    color,
    onClick,
}: Props) {


    return (

        <motion.button

            onClick={onClick}

            whileHover={{
                y: -6
            }}

            whileTap={{
                scale: 0.96
            }}

            className="
      rounded-3xl
      p-5
      text-right
      shadow-md
      bg-white
      border
      border-white
      transition
      "

            style={{
                backgroundColor: color
            }}

        >

            <div className="
      text-4xl
      mb-3
      ">
                {icon}
            </div>


            <h3 className="
      text-xl
      font-bold
      ">
                {title}
            </h3>


            <p className="
      mt-2
      text-sm
      text-neutral-600
      ">
                {description}
            </p>


        </motion.button>

    );
}
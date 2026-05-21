"use client"

import { motion } from "motion/react";
import Text from "../../text";
import { OuterCardProps } from "./OuterCard.types";

const OuterCard = ({ color, properties }: { color: string, properties: OuterCardProps }) => {

    const { heading, title, description, alignRight, imgUrl, imgPosition, textWidth = "w-[351px]" } = properties;

    return (
        <motion.div
            animate={{ y: [0, -2, 0], x: [0, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className={`${color} relative w-148 h-85.25 rounded-4xl py-14.5 px-8.75 `}
        >
            {/* Text */}
            <div className={`flex flex-col gap-8 cursor-default ${alignRight ? "items-end text-right" : ""}`}>
                <div className="flex flex-col gap-2.5">
                    <Text variant="heading">{heading}</Text>
                    <Text variant="title">{title}</Text>
                </div>
                <div className={`${textWidth}`}>
                    <Text>{description}</Text>
                </div>
            </div>

            {/* Image */}
            <div className={`absolute top-0 ${imgPosition}`}>
                <motion.img 
                animate={{y:[0,5,0]}}
                transition={{duration:2.5, repeat:Infinity}}
                src={imgUrl}/>
            </div>
        </motion.div>
    )
}

export default OuterCard;
"use client";
import Text from "@/components/text";
import { motion } from "motion/react";
import { OuterCardProps } from "./OuterCard.types";

const OuterCard = ({ title, description, number, hovered, position, setActive, setHovered }: OuterCardProps ) => {
  const x = hovered !== null ? (position < hovered ? 5 : position > hovered ? -5 : 0) : 0;
  const y = hovered !== null ? 5 : 0;

  return (
    <div className="relative w-full h-full py-10.25 px-[35.5px] flex flex-col gap-6 items-center cursor-default overflow-hidden">

      <div className="h-54.5 flex flex-col gap-3 [writing-mode:vertical-rl] rotate-180">
        <Text variant="title" customStyle="text-[32px]! font-bold! text-red!">{title}</Text>
        <Text customStyle="text-red!">{description}</Text>
      </div>

      <div className="flex relative">
        <Text variant="heading" customStyle="text-[150px]! text-red!">{number}</Text>
        <motion.div
          animate={{ x, y }}
          transition={{ duration: 0.5 }}
          className="absolute right-0 top-0 translate-x-2/3 -translate-y-1/3"
        >
          <Text variant="heading" customStyle="text-[64px]! text-red!">+</Text>
        </motion.div>
      </div>

      <div className="bg-blue-400">
       

      </div>

    </div>
  );
};

export default OuterCard;
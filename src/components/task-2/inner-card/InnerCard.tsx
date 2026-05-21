"use client";
import Text from "@/components/text";
import { motion } from "motion/react";
import { InnerCardProps } from "./InnerCard.types";

const InnerCard = ({ description, number, title }: InnerCardProps ) => {
  return (
    <div className="w-full h-full py-10 flex flex-col items-center gap-16.25 cursor-default overflow-hidden">
      
      <div className="relative w-full">
        <div className="flex gap-2 items-center absolute right-9.5">
          <Text customStyle="font-semibold text-secondarywhite!">View all courses</Text>
          <motion.img
            animate={{ x: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            src="/icons/arrow-right-white.png"
            className="w-3.5 h-[11.6px] object-contain"
          />
        </div>
      </div>

      <div className="flex justify-center items-center gap-10.5">
        <img src="/react.png" />
        <img src="/social-media.png" />
        <img src="/vue.png" />
        <img src="/paint.png" />
      </div>

      <div className="flex gap-6">
        <div className="relative">
          <Text variant="heading" customStyle="text-[150px]! text-secondarywhite!">{number}</Text>
          <div className="absolute right-0 top-0 translate-x-2/3 -translate-y-1/4">
            <Text variant="heading" customStyle="text-[64px]! text-white!">+</Text>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-54.5 py-5">
          <Text variant="title" customStyle="text-[32px]! font-bold! text-secondarywhite!">{title}</Text>
          <Text customStyle="text-secondarywhite!">{description}</Text>
        </div>
      </div>

    </div>
  );
};

export default InnerCard;
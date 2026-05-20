"use client";
import AnimatedCard from "@/components/animated-card";
import Text from "@/components/text";
import { cards } from "@/constants/card-data";

export default function Home() {
  return (
    <div className="w-max flex justify-center p-10">
      <main className="flex flex-col gap-6 px-20">

        <Text variant="title" customStyle="text-lightblack!">Your SkillShikshya Journey</Text>

        <Text variant="heading" customStyle="text-green!">
          Step<span className="text-baseblack!"> In. </span>
          Skill<span className="text-baseblack!"> In. </span>
          Stand<span className="text-baseblack!"> Out. </span>
        </Text>

        <div className="text-lightblack grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-8">
          {cards.map((card, idx) => {
            return (
              <AnimatedCard key={idx} color={card.color} outerCardProperties={card.outerCardProperties} innerCardProperties={card.innerProperties} />
            )
          })}
        </div>
      </main>
    </div>
  );
}

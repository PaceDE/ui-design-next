"use client";

import AnimatedCard from '@/components/task-1/animated-card'
import Button from '@/components/button';
import Text from '@/components/text'
import { cards } from '@/constants/task1-card'

const Task1 = () => {
    return (
        <div className="flex flex-col gap-6">

            <div className='flex gap-8'>
                <Button to="/" theme="green"> Back </Button>
                <Button  to="/task2"> Task 2 </Button>
            </div>


            <Text variant="title" customStyle="text-lightblack!">
                Your SkillShikshya Journey
            </Text>

            <Text variant="heading" customStyle="text-green!">
                Step<span className="text-baseblack!"> In. </span>
                Skill<span className="text-baseblack!"> In. </span>
                Stand<span className="text-baseblack!"> Out. </span>
            </Text>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {cards.map((card, idx) => (
                    <div key={idx} className="w-148">
                        <AnimatedCard
                            color={card.color}
                            outerCardProperties={card.outerCardProperties}
                            innerCardProperties={card.innerProperties}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Task1
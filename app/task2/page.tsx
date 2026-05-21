"use client"

import Button from '@/components/button'
import AnimatedCard from '@/components/task-2/animated-card'
import Text from '@/components/text'
import { cards } from '@/constants/task2-card'
import { useState } from 'react'

const Task2 = () => {

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<null | number>(null);


  return (
    <div className="flex flex-col gap-6 pb-10">

      <div className='flex gap-8'>
        <Button to="/"> Back </Button>
        <Button to="/task1" theme="green"> Task 1 </Button>
      </div>

      <Text variant="title" customStyle="text-lightblack!">
        Explore our classes and master trending skills!
      </Text>
      <Text variant="heading" customStyle="text-green!">
        <span className="text-baseblack!"> Dive Into </span>
        What's Hot Right Now!
      </Text>

      <div className='flex gap-8 mt-6'>
        {cards.map((card, idx) => (
          <AnimatedCard key={idx}
            title={card.title}
            description={card.description}
            number={card.number}
            position={idx}
            hovered={hovered}
            active={active}
            setHovered={setHovered}
            setActive={setActive}
          />
        ))}
      </div>

    </div>
  )
}

export default Task2;
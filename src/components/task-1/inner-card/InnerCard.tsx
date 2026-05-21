"use client"

import { InnerCardProps } from "./InnerCard.types";
import Text from "../../text";
import { useState } from "react";

const InnerCard = ({ color, properties }: { color: string, properties: InnerCardProps[] }) => {

    const [current, setCurrent] = useState(0);
    
    const handleClick = (action: 'next' | 'prev') => {
        if(action === 'prev')
            setCurrent(prev => Math.max(0,prev-1))  
        else 
            setCurrent(prev => Math.min(prev+1, properties.length-1))
        
            
    }

    const { text, textWidth, textStyle, ImageComponent } = properties[current];
    console.log(`Color: ${color}, properties: ${text} ${textWidth} ${textStyle}`)


    return (
        <div className={`bg-transparent overflow-hidden relative w-148 h-85.25 rounded-4xl `}>
            
            {/* Card Cutout*/}
            <div className={`${color} absolute top-0 w-148 h-28.5 rounded-4xl`} />
            <div className={`${color} absolute bottom-0 w-148 h-28.5 rounded-4xl `} />

            <div
                className={`${color} w-148 h-28.5 top-1/2 -translate-y-1/2  relative left-1/2 -translate-x-1/2 rounded-4xl
                before:content-[''] before:absolute before:bg-background before:w-148 before:h-28.5 before:top-1/2 before:-translate-y-1/2 before:rounded-full before:-left-128
                after:content-[''] after:absolute after:bg-background after:w-148 after:h-28.5 after:top-1/2 after:-translate-y-1/2 after:rounded-full after:-right-128`}
            />

           {/* Left Arrow */}
            <div onClick={()=>handleClick('prev')} className="w-15.5 h-15.5 rounded-full bg-basewhite shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] z-50 flex items-center justify-center absolute top-1/2 -translate-y-1/2 left-0">
                <img src="/icons/arrow-left.png" />
            </div>

            {/* Right Arrow */}
            <div onClick={()=>handleClick('next')} className="w-15.5 h-15.5 rounded-full bg-basewhite shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] z-50 flex items-center justify-center absolute top-1/2 -translate-y-1/2 right-0">
                <img src="/icons/arrow-right.png" />
            </div>

            {/* Text */}
            <div className={`${textWidth} ${textStyle}`}>
                <Text variant="title">{text}</Text>
            </div>
            
            {/* Images  */}
            <ImageComponent />
        </div>
    )
}

export default InnerCard
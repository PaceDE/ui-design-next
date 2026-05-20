import React from 'react'
import { TextProps } from './Text.types';

const styleMap = {
    heading: "font-nohemi text-[2rem] leading-[120%]",
    title: "font-outfit text-white text-[1.5rem] font-outfit font-medium leading-[100%]",
    description: "font-outfit text-[1.125rem] font-outfit font-normal leading-[100%]"
}

const Text = ({ variant = "description", children, customStyle = "" }: TextProps) => {

    const defaultStyle = styleMap[variant];
    const style = `${defaultStyle} ${customStyle}`;

    const Component: React.ElementType = variant === "heading" ? "h2" : variant === "title" ? "h3" : "p";

    return (
        <Component className={`text-basewhite ${style}`}>
            {children}
        </Component>
    )
}

export default Text
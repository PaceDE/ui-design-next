import { Dispatch, SetStateAction } from "react";

export interface AnimatedCardProps {
    title: string, description: string, number: string,
    active: number, hovered: number | null, position: number,
    setActive: Dispatch<SetStateAction<number>>,
    setHovered: Dispatch<SetStateAction<number | null>>
}
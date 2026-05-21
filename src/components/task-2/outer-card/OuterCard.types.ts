import { Dispatch, SetStateAction } from "react";

export interface OuterCardProps {
  title: string, description: string, number: string,
  hovered: number | null, position: number,
  setActive: Dispatch<SetStateAction<number>>,
  setHovered: Dispatch<SetStateAction<number | null>>
}
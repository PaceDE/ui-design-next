import { InnerCardProps } from "../inner-card"
import { OuterCardProps } from "../outer-card"

export interface AnimatedCardProps  {
    color:string,
    outerCardProperties: OuterCardProps
    innerCardProperties?:InnerCardProps[]
}

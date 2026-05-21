"use client";

import { easeOut, motion, spring } from "motion/react";
import InnerCard from "../inner-card";
import OuterCard from "../outer-card";
import { AnimatedCardProps } from "./AnimatedCard.types";

const innerCardVariants = {
    rest: {
        opacity: 0,
        transition: { duration: 1, easeOut }
    },
    hover: {
        opacity: 1, 
        transition: {duration: 0.5,easeOut}
    }
}

const outerCardVariants = {
    rest: {
        x: 0, opacity: 1,
        transition: {duration: 1,easeOut}
    },
    hover: {
        x: -100, opacity: 0,
        transition: {spring,stiffness: 400,damping: 35}
    }
}

const AnimatedCard = ({ color, outerCardProperties, innerCardProperties }: AnimatedCardProps) => {

    return (
        <motion.div
            className="relative w-148"
            initial="rest"
            animate="rest"
            whileHover={!!innerCardProperties ? "hover" : undefined}
        >
            {/* Inner Card */}
            {innerCardProperties && (
                <motion.div className="absolute" variants={innerCardVariants}>
                    <InnerCard color={color} properties={innerCardProperties} />
                </motion.div>
            )}

            {/* Outer Card */}
            <motion.div variants={outerCardVariants}>
                <OuterCard color={color} properties={outerCardProperties} />
            </motion.div>
        </motion.div>
    )
}

export default AnimatedCard

"use client";
import { motion, AnimatePresence } from "motion/react";
import InnerCardContent from "@/components/task-2/inner-card";
import OuterCardContent from "@/components/task-2/outer-card";
import Text from "@/components/text";
import { AnimatedCardProps } from "./AnimatedCard.types";

const AnimatedCard = ({ title, description, number, active, hovered, position, setActive, setHovered }: AnimatedCardProps ) => {
    const isActive = active === position;

    return (
        <motion.div
            onClick={() => !isActive && setActive(position)}
            animate={{
                width: isActive ? 592 : 280,
                backgroundColor: isActive ? '#c33241' : '#f9ebec',
            }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
            className="relative h-115.25 rounded-4xl"
        >
            <AnimatePresence mode="wait">
                {isActive ? (
                    <motion.div
                        key="inner"
                        initial={{ opacity: 0, rotate: -45 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: -45 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                        <InnerCardContent title={title} description={description} number={number} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="outer"
                        initial={{ opacity: 0, rotate: 45 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        onMouseEnter={() => setHovered(position)}
                        onMouseLeave={() => setHovered(null)}
                    >
                        <OuterCardContent
                            title={title} description={description} number={number}
                            hovered={hovered} position={position}
                            setHovered={setHovered} setActive={setActive}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {hovered === position && !isActive && (
                    <motion.div
                        key="clickme"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute -top-8.25 left-36.25 pointer-events-none"
                    >
                        <Text customStyle="text-[1rem]! text-baseblack!">Click Me!</Text>
                        <img src="/icons/arrow.png" />
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    );
};

export default AnimatedCard;
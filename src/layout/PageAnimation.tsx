"use client"

import { AnimatePresence, motion } from "motion/react"
import { usePathname } from "next/navigation"
import React from "react"

type PageAnimationProps = {
  children: React.ReactNode
  direction?: "left" | "right" | 'center'
}

const PageAnimation = ({
  children,
  direction = "center",
}: PageAnimationProps) => {
  const pathname = usePathname()

  const variants = {
    initial: {
      x: direction === "left" ? -500 : direction === "right" ? 500 : 0,
      opacity: 0,
    },
    animate: {
      x: 0,opacity: 1,
    },
    exit: {
      x: direction === "left" ? 500 : direction === "right" ? -500 : 0,
      opacity: 0,
    },
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{
          duration: 0.5,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default PageAnimation
"use client"

import Link from 'next/link'
import Text from '../text'
import { motion } from "motion/react"
import { ButtonProps } from './Button.types'

const Button = ({children, to, theme = "red", customStyle = "", variant="title" }: ButtonProps) => {
    const bg = theme === "red" ? "bg-rosepink" : "bg-green";
  
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95, y: -2 }}
            transition={{ type: "spring" }}
        >
            <Link href={to} className={`w-35 rounded-2xl ${bg} p-4 flex flex-col justify-center items-center shadow-2xl ${customStyle}`}>
                <Text variant={variant}>
                    {children}
                </Text>        
            </Link>
        </motion.div>
    )
}

export default Button

'use client'

import { motion, Variants } from 'framer-motion'

interface Props {
  children: React.ReactNode
  className?: string
  variants?: Variants
  initial?: string
  animate?: string
  whileInView?: string
}

export function AnimatedSection({ 
    children, 
    className, 
    variants, 
    initial = "hidden", 
    animate, 
    whileInView = "show" }: Props) {
  return (
    <motion.div
      variants={variants}
      initial={initial}
      animate={animate}
      whileInView={whileInView}
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedTitle({ children, className, variants }: Props) {
  return (
    <motion.h1
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.h1>
  )
}
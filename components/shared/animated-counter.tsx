"use client"

import { useEffect, useRef, useState } from "react"

interface AnimatedCounterProps {
    value: number
    formatter?: (v: number) => string
    duration?: number
}

export function AnimatedCounter({ value, formatter, duration = 800 }: AnimatedCounterProps) {
    const [display, setDisplay] = useState(0)
    const startRef = useRef<number | null>(null)
    const fromRef = useRef(0)
    const rafRef = useRef<number | null>(null)

    useEffect(() => {
        const from = fromRef.current
        const to = value
        startRef.current = null

        if (rafRef.current) cancelAnimationFrame(rafRef.current)

        const step = (timestamp: number) => {
            if (!startRef.current) startRef.current = timestamp
            const elapsed = timestamp - startRef.current
            const progress = Math.min(elapsed / duration, 1)
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = from + (to - from) * eased
            setDisplay(current)
            if (progress < 1) {
                rafRef.current = requestAnimationFrame(step)
            } else {
                fromRef.current = to
            }
        }

        rafRef.current = requestAnimationFrame(step)
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
    }, [value, duration])

    return <span>{formatter ? formatter(display) : Math.round(display)}</span>
}
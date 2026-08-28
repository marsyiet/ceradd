"use client"

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type CounterProps = {
    to: number
    suffix?: string
    className?: string
    duration?: number
}

const Counter = ({ to, suffix = "", className, duration = 1.6 }: CounterProps) => {
    const ref = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const counter = { value: 0 }

        const ctx = gsap.context(() => {
            gsap.to(counter, {
                value: to,
                duration,
                ease: "power4.out", // démarre vite, ralentit fort en fin — effet "décompte"
                snap: { value: 1 }, // arrondit automatiquement à chaque frame, plus besoin de Math.round
                onUpdate: () => {
                    el.textContent = counter.value.toString() + suffix
                },
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                    toggleActions: "play none none none", // joue une fois, ne rejoue pas au re-scroll
                },
            })
        })

        return () => ctx.revert()
    }, [to, suffix, duration])

    return (
        <span ref={ref} className={className}>
            0{suffix}
        </span>
    )
}

export default Counter
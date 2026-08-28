"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type Props = {
    children: string
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "p"
    className?: string
    trigger?: "load" | "scroll"
}

const AnimatedText = ({ children, as = "h2", className, trigger = "scroll" }: Props) => {
    const ref = useRef<HTMLHeadingElement>(null)
    const Tag = as

    useEffect(() => {
        const words = ref.current?.querySelectorAll(".word-inner")
        if (!words?.length) return

        const anim = { y: "0%", opacity: 1, duration: 0.9, ease: "power4.out", stagger: 0.06 }

        const tween = trigger === "load"
            ? gsap.to(words, anim)
            : gsap.to(words, {
                ...anim,
                scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none reverse" },
            })

        return () => { tween.scrollTrigger?.kill(); tween.kill() }
    }, [trigger])

    return (
        <Tag ref={ref} className={className}>
            {children.split(" ").map((word, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
                    <span className="word-inner inline-block translate-y-full opacity-0">{word}</span>
                </span>
            ))}
        </Tag>
    )
}

export default AnimatedText
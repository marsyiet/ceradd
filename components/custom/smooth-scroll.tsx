"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const SmoothScroll = () => {
    useEffect(() => {
        const lenis = new Lenis({ duration: 1.2 })

        // synchronise Lenis avec ScrollTrigger pour que tes animations restent précises
        lenis.on("scroll", ScrollTrigger.update)

        const update = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(update)
        gsap.ticker.lagSmoothing(0)

        return () => {
            gsap.ticker.remove(update)
            lenis.destroy()
        }
    }, [])

    return null
}

export default SmoothScroll
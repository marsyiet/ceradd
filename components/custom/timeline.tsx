"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import MaxWidthWrapper from "./max-width-wrapper"
import Counter from "./counter"
import AnimatedText from "./animated-text"

gsap.registerPlugin(ScrollTrigger)

const timelineItems = [
    { date: "Juin 2024", title: "Création du CERADD", description: "Une poignée de chercheurs et d'acteurs sociaux décide de structurer son engagement autour de la recherche appliquée.", image: "/images/hero.jpg" },
    { date: "Février 2025", title: "Reconnaissance légale", description: "L'association est officiellement reconnue conformément à la loi camerounaise sur la liberté d'association.", image: "/images/hero.jpg" },
    { date: "2026", title: "Lancement du Plan d'Action", description: "Six formations, six activités de vie associative et quatre projets phares voient le jour sur l'année.", image: "/images/hero.jpg" },
    { date: "Aujourd'hui", title: "Une communauté qui grandit", description: "Volontaires, étudiants, consultants académiques et acteurs de la société civile rejoignent le mouvement, où qu'ils soient dans le monde.", image: "/images/hero.jpg" },
]

const stats = [
    { to: 2, label: "Communes accompagnées" },
    { to: 3, label: "Publications scientifiques" },
    { to: 6, label: "Projets phares" },
]

const Timeline = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const fillRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef<Array<HTMLDivElement | null>>([])
    const dotRefs = useRef<Array<HTMLDivElement | null>>([])
    const imgRefs = useRef<Array<HTMLDivElement | null>>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                bgRef.current,
                { y: "-12%" },
                {
                    y: "12%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            )

            gsap.fromTo(fillRef.current, { scaleY: 0 }, {
                scaleY: 1, ease: "none",
                scrollTrigger: { trigger: trackRef.current, start: "top 60%", end: "bottom 65%", scrub: 0.8 },
            })

            itemRefs.current.forEach((item, i) => {
                if (!item) return
                const trigger = { trigger: item, start: "top 82%", toggleActions: "play none none reverse" }
                gsap.fromTo(item, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: trigger })
                gsap.fromTo(dotRefs.current[i], { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.1, ease: "back.out(2)", scrollTrigger: trigger })
                gsap.fromTo(imgRefs.current[i], { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 1, ease: "power3.out", scrollTrigger: trigger })
            })
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative overflow-hidden bg-cream">
            <div
                ref={bgRef}
                className="pointer-events-none absolute -inset-y-[15%] inset-x-0"
                style={{ backgroundImage: "url('/images/topography.svg')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.01 }}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />

            <MaxWidthWrapper className="relative px-8!">
                <h5 className="mb-3 font-medium font-accent italic text-center uppercase text-goldd">Communauté & Histoire</h5>
                <div className="mb-24 text-center text-primary">
                    <AnimatedText as="h2" className="inline-block">D'où l'on vient,</AnimatedText>
                    <br />
                    <AnimatedText as="h2" className="inline-block">où l'on va.</AnimatedText>
                </div>

                <div ref={trackRef} className="relative mx-auto max-w-5xl">
                    <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-primary/10 md:block" />
                    <div ref={fillRef} className="absolute left-1/2 top-0 bottom-0 hidden w-[2px] origin-top -translate-x-1/2 bg-primary md:block" />

                    <div className="flex flex-col gap-16 md:gap-28">
                        {timelineItems.map((item, i) => {
                            const isLeft = i % 2 === 0

                            const content = (
                                <>
                                    <div ref={(el) => { imgRefs.current[i] = el }} className="h-60 w-full max-w-sm overflow-hidden rounded">
                                        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                                    </div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-goldd">{item.date}</p>
                                    <h4 className="text-primary">{item.title}</h4>
                                    <p className={`max-w-md ${isLeft ? "md:ml-auto" : ""}`}>{item.description}</p>
                                </>
                            )

                            return (
                                <div
                                    key={item.title}
                                    ref={(el) => { itemRefs.current[i] = el }}
                                    className="relative flex flex-col gap-4 md:grid md:grid-cols-[1fr_5rem_1fr] md:gap-0"
                                >
                                    <div className={`hidden md:flex md:flex-col md:gap-4 ${isLeft ? "items-end pr-12 text-right" : ""}`}>
                                        {isLeft && content}
                                    </div>

                                    <div className="relative hidden md:flex md:justify-center">
                                        <div ref={(el) => { dotRefs.current[i] = el }} className="relative z-10 mt-2 size-3 shrink-0 rounded-full bg-primary ring-4 ring-white" />
                                        <div className={`absolute top-3 h-px w-12 bg-primary/20 ${isLeft ? "right-0" : "left-0"}`} />
                                    </div>

                                    <div className={`flex flex-col gap-4 md:col-start-3 ${!isLeft ? "md:pl-12" : "md:hidden"}`}>
                                        {content}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </MaxWidthWrapper>

            <div className="relative mt-28 w-full overflow-hidden bg-primary py-8">
                <img
                    src="/images/arc.svg"
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute -bottom-24 -right-24 w-64 md:w-80 select-none -rotate-90"
                />

                <MaxWidthWrapper className="relative">
                    <div className="flex flex-col items-center justify-center gap-12 text-center sm:flex-row sm:gap-20">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-col items-center">
                                <Counter to={stat.to} className="text-7xl font-bold text-white" />
                                <p className="mt-2 max-w-xs text-sm text-cream">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </MaxWidthWrapper>
            </div>
        </div>
    )
}

export default Timeline
"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"

gsap.registerPlugin(ScrollTrigger)

const timelineItems = [
    { date: "Juin 2024", title: "Création du CERADD", description: "Une poignée de chercheurs et d'acteurs sociaux décide de structurer son engagement autour de la recherche appliquée.", image: "/logos/ceradd.jpg" },
    { date: "Février 2025", title: "Reconnaissance légale", description: "L'association est officiellement reconnue conformément à la loi camerounaise sur la liberté d'association.", image: "/images/droit.jpg" },
    { date: "2026", title: "Lancement du Plan d'Action", description: "Six formations, six activités de vie associative et quatre projets phares voient le jour sur l'année.", image: "/images/hero.jpg" },
    { date: "Aujourd'hui", title: "Une communauté qui grandit", description: "Volontaires, étudiants, consultants académiques et acteurs de la société civile rejoignent le mouvement, où qu'ils soient dans le monde.", image: "/images/hero.jpg" },
]

const Timeline = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const scrollRef = useRef<HTMLDivElement>(null)
    const fillRef = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)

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

            gsap.set(fillRef.current, { scaleY: 0, transformOrigin: "top" })

            ScrollTrigger.create({
                trigger: scrollRef.current,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    const n = timelineItems.length
                    setActive(Math.min(n - 1, Math.floor(self.progress * n)))
                    gsap.to(fillRef.current, { scaleY: self.progress, duration: 0.3, ease: "none", overwrite: true })
                },
            })
        }, containerRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative bg-cream">
            <div
                ref={bgRef}
                className="pointer-events-none absolute -inset-y-[15%] inset-x-0"
                style={{ backgroundImage: "url('/images/topography.svg')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.01 }}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />

            <MaxWidthWrapper className="relative px-8!">
                <h5 className="mb-3 font-brown-rosemary text-center font-semibold text-goldd">Communauté & Histoire</h5>
                <div className="text-center text-primary">
                    <AnimatedText as="h2" className="inline-block">D'où l'on vient,</AnimatedText>
                    <br />
                    <AnimatedText as="h2" className="inline-block">où l'on va.</AnimatedText>
                </div>

                <div
                    ref={scrollRef}
                    className="relative"
                    style={{ height: `${timelineItems.length * 70}vh` }}
                >
                    <div className="sticky top-0 flex h-screen items-center">
                        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-16">
                            <div className="relative order-last pl-6 md:order-first md:pl-8">
                                <div className="absolute bottom-0 left-0 top-0 w-px bg-primary/10" />
                                <div ref={fillRef} className="absolute bottom-0 left-0 top-0 w-[2px] -translate-x-[0.5px] bg-primary" />

                                <div className="flex flex-col">
                                    {timelineItems.map((item, i) => {
                                        const isActive = active === i

                                        return (
                                            <div key={item.title} className="py-4 md:py-6">
                                                <h3
                                                    className={`text-xl font-semibold leading-tight text-primary transition-opacity duration-500 md:text-3xl ${
                                                        isActive ? "opacity-100" : "opacity-30"
                                                    }`}
                                                >
                                                    {item.title}
                                                </h3>

                                                <div
                                                    className={`grid transition-all duration-500 ease-out ${
                                                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                                    }`}
                                                >
                                                    <div className="overflow-hidden">
                                                        <p className="pt-3 font-brown-rosemary text-lg text-goldd md:text-xl">{item.date}</p>
                                                        <p className="max-w-md pt-2 pb-2 text-base md:text-lg">{item.description}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="relative h-56 overflow-hidden rounded md:h-[60vh] md:max-h-[520px]">
                                {timelineItems.map((item, i) => (
                                    <img
                                        key={item.title}
                                        src={item.image}
                                        alt={item.title}
                                        className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                                            active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Timeline
"use client"

import { useEffect, useRef, useState } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import gsap from "gsap"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"

gsap.registerPlugin(ScrollTrigger)

const timelineItems = [
    { date: "Juin 2024", title: "Création du CERADD", description: "Une poignée de chercheurs et d'acteurs sociaux décide de structurer son engagement autour de la recherche appliquée.", image: "/logos/ceradd.jpg" },
    { date: "Février 2025", title: "Reconnaissance légale", description: "L'association est officiellement reconnue conformément à la loi camerounaise sur la liberté d'association.", image: "/images/droit.jpg" },
    { date: "2026", title: "Lancement du Plan d'Action", description: "Six formations, six activités de vie associative et quatre projets phares voient le jour sur l'année.", image: "/images/plan-action.jpg" },
    { date: "Aujourd'hui", title: "Une communauté qui grandit", description: "Volontaires, étudiants, consultants académiques et acteurs de la société civile rejoignent le mouvement, où qu'ils soient dans le monde.", image: "/images/communaute.jpg" },
]

const Timeline = () => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)

    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: scrollRef.current,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    const n = timelineItems.length
                    setActive(Math.min(n - 1, Math.floor(self.progress * n)))
                },
            })
        }, scrollRef)
        return () => ctx.revert()
    }, [])

    return (
        <div className="relative bg-background">
            <MaxWidthWrapper className="relative">
                <div className="pt-24 text-center">
                    <h5 className="mb-3 font-brown-rosemary font-semibold text-goldd text-center">Communauté & Histoire</h5>
                    <div className="text-neutral-700 font-semibold flex items-center justify-center flex-col">
                        <AnimatedText as="h2" className="inline-block">D'où l'on vient,</AnimatedText>
                        <br />
                        <AnimatedText as="h2" className="inline-block">où l'on va.</AnimatedText>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="relative"
                    style={{ height: `${timelineItems.length * 70}vh` }}
                >
                    <div className="md:sticky top-0 flex h-screen items-center">
                        <div className="mx-auto grid w-full items-center gap-8 md:grid-cols-2 md:gap-16">
                            {/* étapes */}
                            <div className="order-last flex flex-col gap-6 md:order-first md:gap-8">
                                {timelineItems.map((item, i) => {
                                    const isActive = active === i

                                    return (
                                        <div
                                            key={item.title}
                                            className={`transition-opacity duration-500 ${
                                                isActive ? "opacity-100" : "opacity-25"
                                            }`}
                                        >
                                            <p
                                                className={`mb-1 font-brown-rosemary text-base transition-colors duration-500 md:text-lg ${
                                                    isActive ? "text-goldd" : "text-primary"
                                                }`}
                                            >
                                                {item.date}
                                            </p>

                                            <h4 className="text-2xl font-semibold leading-tight text-neutral-700">
                                                {item.title}
                                            </h4>

                                            <div
                                                className={`grid transition-all duration-500 ease-out ${
                                                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                                }`}
                                            >
                                                <div className="overflow-hidden">
                                                    <p className="max-w-md pt-3 text-base text-muted-foreground md:text-lg">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* image */}
                            <div className="relative aspect-square w-full overflow-hidden rounded-xl">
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
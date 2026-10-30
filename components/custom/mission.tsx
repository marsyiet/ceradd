"use client"

import React, { useEffect, useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight, Target } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"
import Counter from "./counter"

gsap.registerPlugin(ScrollTrigger)

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

const GREEN = "#323d25"

const stats = [
    { to: 1, label: "Communes accompagnées" },
    { to: 0, label: "Publications scientifiques" },
    { to: 4, label: "Projets phares" },
]

// rayon du cercle de texte et circonférence correspondante
const RADIUS = 30
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// deux répétitions, avec une espace insécable finale pour un raccord régulier
const BADGE_TEXT = "ACTING FIRST • ACTING FIRST •\u00A0"

const numberClass = "text-5xl font-medium leading-none text-neutral-700 sm:text-7xl"

const Mission = () => {
    const rootRef = useRef<HTMLDivElement>(null)
    const [ready, setReady] = useState(false)

    useIsoLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // entrée de la section
            gsap
                .timeline({
                    defaults: { ease: "power3.out" },
                    scrollTrigger: { trigger: ".m-grid", start: "top 75%", once: true },
                })
                .from(".m-text", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.15 })
                .fromTo(
                    ".m-image",
                    { clipPath: "inset(100% 0% 0% 0% round 12px)" },
                    { clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1.2, ease: "power4.inOut" },
                    0.1
                )
                .from(".m-card", { y: 50, autoAlpha: 0, duration: 0.8 }, 0.9)
                .from(".m-badge", { scale: 0, rotation: -120, duration: 1, ease: "back.out(1.6)" }, 1.1)

            // parallax de l'image dans son cadre
            gsap.set(".m-img", { scale: 1.2 })
            gsap.fromTo(
                ".m-img",
                { yPercent: -8 },
                {
                    yPercent: 8,
                    ease: "none",
                    scrollTrigger: { trigger: ".m-image", start: "top bottom", end: "bottom top", scrub: true },
                }
            )

            // parallax de l'arbre en fond
            gsap.to(".m-tree", {
                yPercent: -15,
                ease: "none",
                scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true },
            })

            // le texte du badge tourne en continu et s'accélère quand on scrolle vite
            const spin = gsap.to(".m-spin", {
                rotation: 360,
                duration: 18,
                ease: "none",
                repeat: -1,
                transformOrigin: "50% 50%",
            })

            ScrollTrigger.create({
                trigger: rootRef.current,
                start: "top bottom",
                end: "bottom top",
                onUpdate: (self) => {
                    gsap.to(spin, {
                        timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6),
                        duration: 0.2,
                        overwrite: true,
                    })
                    gsap.to(spin, { timeScale: 1, duration: 1, delay: 0.2 })
                },
            })

            // bandeau de chiffres : la barre glisse, puis les compteurs démarrent
            gsap
                .timeline({ scrollTrigger: { trigger: ".m-strip", start: "top 85%", once: true } })
                .fromTo(".m-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power4.inOut" })
                .call(() => setReady(true))
                .from(".m-cell", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" }, "<")
        }, rootRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={rootRef} className="relative overflow-hidden bg-primary">
            {/* élément décoratif */}
            <img
                src="/images/tree-cream.svg"
                alt=""
                aria-hidden
                className="m-tree pointer-events-none absolute bottom-24 -left-24 w-1/2 max-w-xl select-none opacity-20"
            />

            {/* missions */}
            <div className="relative">
                <MaxWidthWrapper className="py-24">
                    <div className="m-grid grid grid-cols-1 items-start gap-16 md:grid-cols-2 md:gap-24">
                        {/* texte */}
                        <div>
                            <AnimatedText as="h2" className="mb-8 max-w-md text-cream">
                                Nos missions
                            </AnimatedText>

                            <p className="m-text max-w-xl text-xl leading-relaxed text-cream/80">
                                Le CERADD (Centre d'Étude et de Recherche en Action Sociale et Développement Durable) promeut la recherche appliquée et l'action sociale au service de la transformation durable des territoires et des communautés, dans le monde.
                            </p>
                        </div>

                        {/* image, badge hors de l'image, card blanche dans l'image */}
                        <div className="relative">
                            <div className="m-image relative aspect-[4/5] w-full overflow-hidden rounded-xl md:aspect-[5/6]">
                                <img
                                    src="/images/4.jpg"
                                    alt=""
                                    className="m-img absolute inset-0 h-full w-full object-cover object-center"
                                />

                                <div className="m-card absolute inset-x-4 bottom-4 rounded-lg bg-white p-6 shadow-xl md:inset-x-auto md:bottom-6 md:right-6 md:max-w-sm md:p-7">
                                    <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Target className="size-6" />
                                    </div>
                                    <p className="text-lg leading-relaxed text-neutral-800">
                                        Une association se juge à ses résultats concrets : un article publié, un rapport rédigé, un projet financé, une commune mieux outillée.
                                    </p>
                                </div>
                            </div>

                            {/* badge qui déborde du coin haut gauche */}
                            <div
                                className="m-badge absolute -left-3 -top-12 size-32 rounded-full md:-left-14 md:-top-14 md:size-40"
                                style={{ backgroundColor: GREEN }}
                            >
                                <svg
                                    viewBox="0 0 100 100"
                                    role="img"
                                    aria-label="Acting first"
                                    className="m-spin absolute inset-0 size-full font-brown-rosemary"
                                >
                                    <defs>
                                        <path
                                            id="mission-acting-first"
                                            d={`M 50,50 m -${RADIUS},0 a ${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a ${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`}
                                        />
                                    </defs>
                                    <text className="fill-goldd font-semibold" style={{ fontSize: 16 }}>
                                        <textPath
                                            href="#mission-acting-first"
                                            textLength={CIRCUMFERENCE}
                                            lengthAdjust="spacing"
                                        >
                                            {BADGE_TEXT}
                                        </textPath>
                                    </text>
                                </svg>

                                {/* centre fixe */}
                                <div
                                    className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-goldd md:size-16"
                                    style={{ color: GREEN }}
                                >
                                    <ArrowUpRight className="size-5 md:size-7" />
                                </div>
                            </div>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </div>

            {/* bandeau de chiffres */}
            <div className="m-strip relative w-full overflow-hidden py-10">
                <div className="m-bar absolute inset-0 origin-left bg-muted" />

                <MaxWidthWrapper className="relative">
                    <div className="grid grid-cols-3 divide-x divide-primary/15 text-center">
                        {stats.map((stat) => (
                            <div key={stat.label} className="m-cell flex flex-col items-center gap-3 px-2 sm:px-6">
                                {ready ? (
                                    <div className="flex items-baseline">
                                        <span className={numberClass}>0</span>
                                        <Counter to={stat.to} className={numberClass} />
                                    </div>
                                ) : (
                                    <span className={`${numberClass} text-transparent`} aria-hidden>00</span>
                                )}
                                <p className="max-w-xs text-xs text-neutral-600 sm:text-base">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </MaxWidthWrapper>
            </div>
        </div>
    )
}

export default Mission
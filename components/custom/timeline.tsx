"use client"

import { useEffect, useRef, useState } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import gsap from "gsap"
import { ArrowUpRight, Rocket, Scale, Sprout, Users } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"

gsap.registerPlugin(ScrollTrigger)

const timelineItems = [
    { icon: Sprout, date: "Juin 2024", title: "Création du CERADD", description: "Une poignée de chercheurs et d'acteurs sociaux décide de structurer son engagement autour de la recherche appliquée.", image: "/logos/ceradd.jpg" },
    { icon: Scale, date: "Février 2025", title: "Reconnaissance légale", description: "L'association est officiellement reconnue conformément à la loi camerounaise sur la liberté d'association.", image: "/images/droit.jpg" },
    { icon: Rocket, date: "2026", title: "Lancement du Plan d'Action", description: "Six formations, six activités de vie associative et quatre projets phares voient le jour sur l'année.", image: "/images/plan-action.jpg" },
    { icon: Users, date: "Aujourd'hui", title: "Une communauté qui grandit", description: "Volontaires, étudiants, consultants académiques et acteurs de la société civile rejoignent le mouvement, où qu'ils soient dans le monde.", image: "/images/communaute.jpg" },
]

const N = timelineItems.length

const Timeline = () => {
    const pinRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<ScrollTrigger | null>(null)
    const activeRef = useRef(0)
    const firstRun = useRef(true)
    const lockRef = useRef<number | null>(null)
    const lockTimer = useRef<number | undefined>(undefined)
    const [active, setActive] = useState(0)

    // épinglage desktop uniquement
    useEffect(() => {
        const mm = gsap.matchMedia()

        mm.add("(min-width: 768px)", () => {
            const trigger = ScrollTrigger.create({
                trigger: pinRef.current,
                start: "top top",
                end: `+=${N * 70}%`,
                pin: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                    const idx = Math.min(N - 1, Math.floor(self.progress * N))

                    // pendant un saut par clic, on ignore les étapes traversées
                    if (lockRef.current !== null) {
                        if (idx !== lockRef.current) return
                        lockRef.current = null
                    }
                    setActive(idx)
                },
            })

            triggerRef.current = trigger

            return () => {
                trigger.kill()
                triggerRef.current = null
            }
        })

        return () => {
            mm.revert()
            window.clearTimeout(lockTimer.current)
        }
    }, [])

    // changement d'étape : image, card, icône, liste
    useEffect(() => {
        const root = pinRef.current
        if (!root) return

        const first = firstRun.current
        const d = first ? 0 : 0.9
        activeRef.current = active

        root.querySelectorAll<HTMLElement>(".t-img").forEach((el, i) => {
            gsap.to(el, {
                autoAlpha: i === active ? 1 : 0,
                scale: i === active ? 1 : 1.12,
                duration: d,
                ease: "power3.out",
                overwrite: "auto",
            })
        })

        root.querySelectorAll<HTMLElement>(".t-card").forEach((el, i) => {
            gsap.to(el, {
                autoAlpha: i === active ? 1 : 0,
                y: i === active ? 0 : 16,
                duration: d * 0.6,
                delay: i === active ? d * 0.25 : 0,
                ease: "power3.out",
                overwrite: "auto",
            })
        })

        if (!first) {
            const icon = root.querySelectorAll<HTMLElement>(".t-icon")[active]
            if (icon) {
                gsap.fromTo(
                    icon,
                    { scale: 0.5, rotate: -35 },
                    { scale: 1, rotate: 0, duration: 0.6, delay: 0.25, ease: "back.out(2)", overwrite: "auto" }
                )
            }
        }

        root.querySelectorAll<HTMLElement>(".t-text").forEach((el, i) => {
            gsap.to(el, { opacity: i === active ? 1 : 0.3, duration: 0.4, overwrite: "auto" })
        })

        firstRun.current = false
    }, [active])

    // clic : on affiche l'étape et on place le scroll au bon endroit pour rester synchronisé
    const goTo = (i: number) => {
        const st = triggerRef.current
        if (!st) return

        lockRef.current = i
        window.clearTimeout(lockTimer.current)
        lockTimer.current = window.setTimeout(() => {
            lockRef.current = null
        }, 1500)

        setActive(i)
        window.scrollTo({
            top: st.start + ((i + 0.5) / N) * (st.end - st.start),
            behavior: "smooth",
        })
    }

    const onEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
        const el = e.currentTarget
        gsap.to(el.querySelector(".t-bg"), { opacity: 1, duration: 0.3, ease: "power2.out", overwrite: "auto" })
        gsap.to(el.querySelector(".t-text"), { opacity: 1, x: 6, duration: 0.4, ease: "power3.out", overwrite: "auto" })
        gsap.fromTo(
            el.querySelector(".t-arrow"),
            { scale: 0, rotate: -90, autoAlpha: 1 },
            { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2)", overwrite: "auto" }
        )
    }

    const onLeave = (e: React.MouseEvent<HTMLButtonElement>, i: number) => {
        const el = e.currentTarget
        gsap.to(el.querySelector(".t-bg"), { opacity: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" })
        gsap.to(el.querySelector(".t-text"), {
            opacity: activeRef.current === i ? 1 : 0.3,
            x: 0,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
        })
        gsap.to(el.querySelector(".t-arrow"), { scale: 0, rotate: 90, duration: 0.3, ease: "power2.in", overwrite: "auto" })
    }

    return (
        <div className="relative bg-background">
            <MaxWidthWrapper className="relative">
                <div className="pt-24 text-center">
                    <h5 className="mb-3 text-center font-brown-rosemary font-semibold text-goldd">Communauté & Histoire</h5>
                    <div className="flex flex-col items-center justify-center font-semibold text-neutral-700">
                        <AnimatedText as="h2" className="inline-block">D'où l'on vient,</AnimatedText>
                        <AnimatedText as="h2" className="inline-block">où l'on va.</AnimatedText>
                    </div>
                </div>

                {/* mobile : une carte image par étape, sans effet */}
                <div className="flex flex-col gap-6 pb-20 pt-12 md:hidden">
                    {timelineItems.map(({ icon: Icon, ...item }) => (
                        <div key={item.title} className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 h-full w-full object-cover object-center"
                            />

                            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-5 shadow-xl">
                                <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Icon className="size-5" />
                                </div>
                                <p className="mb-1.5 font-brown-rosemary text-base text-goldd">{item.date}</p>
                                <h4 className="mb-2 text-xl font-semibold leading-snug text-neutral-800">
                                    {item.title}
                                </h4>
                                <p className="text-base leading-relaxed text-neutral-600">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* desktop : section épinglée par GSAP */}
                <div ref={pinRef} className="hidden h-screen items-center md:flex">
                    <div className="mx-auto grid w-full items-center gap-16 md:grid-cols-2">
                        {/* étapes cliquables */}
                        <div className="-ml-6 flex flex-col gap-2">
                            {timelineItems.map((item, i) => (
                                <button
                                    key={item.title}
                                    type="button"
                                    onClick={() => goTo(i)}
                                    onMouseEnter={onEnter}
                                    onMouseLeave={(e) => onLeave(e, i)}
                                    aria-current={active === i}
                                    className="relative flex w-full cursor-pointer items-center justify-between gap-6 rounded-xl px-6 py-5 text-left"
                                >
                                    <div className="t-bg absolute inset-0 rounded-xl bg-accent opacity-0" />

                                    <div className="t-text relative opacity-100">
                                        <p className={`mb-1 font-brown-rosemary text-lg ${active === i ? "text-goldd" : "text-primary"}`}>
                                            {item.date}
                                        </p>
                                        <h4 className="text-3xl font-semibold leading-tight text-neutral-700">
                                            {item.title}
                                        </h4>
                                    </div>

                                    <span className="t-arrow relative flex size-12 shrink-0 scale-0 items-center justify-center rounded-full bg-primary text-white">
                                        <ArrowUpRight className="size-5" />
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* image + card blanche */}
                        <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                            {timelineItems.map((item, i) => (
                                <img
                                    key={item.title}
                                    src={item.image}
                                    alt={item.title}
                                    className={`t-img absolute inset-0 h-full w-full object-cover object-center ${i === 0 ? "" : "invisible opacity-0"}`}
                                />
                            ))}

                            {/* les cards sont empilées dans la même cellule, seule l'active est visible */}
                            <div className="absolute bottom-6 left-6 grid w-72 rounded-xl bg-white shadow-xl">
                                {timelineItems.map(({ icon: Icon, ...item }, i) => (
                                    <div
                                        key={item.title}
                                        aria-hidden={active !== i}
                                        className={`t-card col-start-1 row-start-1 p-5 ${i === 0 ? "" : "invisible opacity-0"}`}
                                    >
                                        <div className="t-icon mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="size-5" />
                                        </div>
                                        <p className="text-base leading-relaxed text-neutral-700">
                                            {item.description}
                                        </p>
                                    </div>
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
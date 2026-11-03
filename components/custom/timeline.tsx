"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { Rocket, Scale, Sprout, Users } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"
import { useTranslations } from "next-intl"

const N = 4
const DELAY = 5000

const Timeline = () => {
    const t = useTranslations('Timeline')
    const rootRef = useRef<HTMLDivElement>(null)
    const activeRef = useRef(0)
    const firstRun = useRef(true)
    const [active, setActive] = useState(0)

    const timelineItems = [
        { icon: Sprout, key: "creation", image: "/logos/ceradd.jpg" },
        { icon: Scale, key: "legal", image: "/images/droit.jpg" },
        { icon: Rocket, key: "plan", image: "/images/plan-action.jpg" },
        { icon: Users, key: "community", image: "/images/communaute.webp" },
    ]

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setActive((a) => (a + 1) % N)
        }, DELAY)
        return () => window.clearTimeout(timer)
    }, [active])

    useEffect(() => {
        const root = rootRef.current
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

        root.querySelectorAll<HTMLElement>(".t-bar").forEach((el, i) => {
            gsap.to(el, { opacity: i === active ? 1 : 0, duration: 0.4, overwrite: "auto" })
        })

        firstRun.current = false
    }, [active])

    const onEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
        const el = e.currentTarget
        gsap.to(el.querySelector(".t-bar"), { opacity: el.getAttribute("aria-current") === "true" ? 1 : 0.35, duration: 0.3, overwrite: "auto" })
    }

    const onLeave = (e: React.MouseEvent<HTMLButtonElement>, i: number) => {
        const el = e.currentTarget
        gsap.to(el.querySelector(".t-bar"), { opacity: activeRef.current === i ? 1 : 0, duration: 0.3, overwrite: "auto" })
    }

    return (
        <div className="relative bg-background">
            <MaxWidthWrapper className="relative">
                <div className="pt-24 text-left">
                    <h5 className="mb-3 font-brown-rosemary font-semibold text-goldd">{t('tag')}</h5>
                    <div className="flex flex-col items-start justify-center font-semibold text-neutral-700">
                        <AnimatedText as="h2" className="inline-block">{t('titleLine1')}</AnimatedText>
                        <AnimatedText as="h2" className="inline-block">{t('titleLine2')}</AnimatedText>
                    </div>
                </div>

                {/* mobile */}
                <div className="flex flex-col gap-6 pb-20 pt-12 md:hidden">
                    {timelineItems.map(({ icon: Icon, key, image }) => {
                        const title = t(`items.${key}.title`)
                        return (
                            <div key={key} className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                                <img
                                    src={image}
                                    alt={title}
                                    className="absolute inset-0 h-full w-full object-cover object-center"
                                />

                                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-5 shadow-xl">
                                    <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="size-5" />
                                    </div>
                                    <p className="mb-1.5 font-brown-rosemary text-base text-goldd">{t(`items.${key}.date`)}</p>
                                    <h4 className="mb-2 text-xl font-semibold leading-snug text-neutral-800">
                                        {title}
                                    </h4>
                                    <p className="text-base leading-relaxed text-neutral-600">{t(`items.${key}.description`)}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* desktop */}
                <div ref={rootRef} className="mx-auto hidden w-full items-center gap-16 pb-24 pt-12 md:grid md:grid-cols-2">
                    <div className="-ml-6 flex flex-col gap-2">
                        {timelineItems.map((item, i) => {
                            const key = item.key
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setActive(i)}
                                    onMouseEnter={onEnter}
                                    onMouseLeave={(e) => onLeave(e, i)}
                                    aria-current={active === i}
                                    className="relative flex w-full cursor-pointer items-center justify-between gap-6 rounded-xl px-6 py-5 text-left"
                                >
                                    <span className={`t-bar absolute bottom-4 left-0 top-4 w-[3px] rounded-full bg-primary ${i === 0 ? "" : "opacity-0"}`} />

                                    <div className="t-text relative opacity-100">
                                        <p className={`mb-1 font-brown-rosemary text-lg ${active === i ? "text-goldd" : "text-primary"}`}>
                                            {t(`items.${key}.date`)}
                                        </p>
                                        <h4 className="font-semibold leading-tight text-neutral-700">
                                            {t(`items.${key}.title`)}
                                        </h4>
                                    </div>
                                </button>
                            )
                        })}
                    </div>

                    <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                        {timelineItems.map((item, i) => (
                            <img
                                key={item.key}
                                src={item.image}
                                alt={t(`items.${item.key}.title`)}
                                className={`t-img absolute inset-0 h-full w-full object-cover object-center ${i === 0 ? "" : "invisible opacity-0"}`}
                            />
                        ))}

                        <div className="absolute bottom-6 left-6 grid w-72 rounded-xl bg-white shadow-xl">
                            {timelineItems.map(({ icon: Icon, key }, i) => (
                                <div
                                    key={key}
                                    aria-hidden={active !== i}
                                    className={`t-card col-start-1 row-start-1 p-5 ${i === 0 ? "" : "invisible opacity-0"}`}
                                >
                                    <div className="t-icon mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="size-5" />
                                    </div>
                                    <p className="text-base leading-relaxed text-neutral-700">
                                        {t(`items.${key}.description`)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Timeline
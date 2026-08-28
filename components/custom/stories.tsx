"use client"

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import MaxWidthWrapper from './max-width-wrapper'
import { Button } from '../ui/button'
import StoryCard from './story-card'
import AnimatedText from './animated-text'

gsap.registerPlugin(ScrollTrigger)

const stories = [
    {
        title: "À Ngaoundéré, une coopérative agricole change de visage",
        excerpt: "Comment un projet de recherche-action a permis à 40 exploitants de structurer leur accès au marché.",
        category: "Terrain",
        date: "Juin 2026",
        image: "/images/hero.jpg",
    },
    {
        title: "Le parcours d'une jeune chercheuse formée par le CERADD",
        excerpt: "De l'atelier de méthodologie à la publication de son premier rapport, le témoignage d'Aïcha.",
        category: "Portrait",
        date: "Mai 2026",
        image: "/images/hero.jpg",
    },
    {
        title: "Collectivités et données : une collaboration inédite",
        excerpt: "Trois communes pilotes ont ouvert leurs données pour mieux comprendre leurs territoires.",
        category: "Étude de cas",
        date: "Avril 2026",
        image: "/images/hero.jpg",
    },
    {
        title: "Financer une idée : le parcours d'un lauréat du Prix CERADD",
        excerpt: "De l'idée initiale au projet financé, retour sur une aventure entrepreneuriale.",
        category: "Portrait",
        date: "Mars 2026",
        image: "/images/hero.jpg",
    },
    {
        title: "Former les élus locaux à la donnée territoriale",
        excerpt: "Un cycle de formations pour outiller les collectivités face aux enjeux de la donnée.",
        category: "Formation",
        date: "Février 2026",
        image: "/images/hero.jpg",
    },
]

const Stories = () => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const navWrapRefs = useRef<Array<HTMLButtonElement | null>>([])
    const quickSetters = useRef<Array<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                scrollRef.current?.children ?? [],
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    stagger: 0.25,
                    ease: "power3.out",
                    scrollTrigger: { trigger: scrollRef.current, start: "top 85%", toggleActions: "play none none reverse" },
                }
            )
        })
        return () => ctx.revert()
    }, [])

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return
        const amount = scrollRef.current.clientWidth * 0.9
        scrollRef.current.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" })
    }

    const getSetters = (i: number) => {
        if (!quickSetters.current[i] && navWrapRefs.current[i]) {
            quickSetters.current[i] = {
                x: gsap.quickTo(navWrapRefs.current[i], "x", { duration: 0.4, ease: "power3.out" }),
                y: gsap.quickTo(navWrapRefs.current[i], "y", { duration: 0.4, ease: "power3.out" }),
            }
        }
        return quickSetters.current[i]
    }

    const handleMove = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
        const el = navWrapRefs.current[i]
        if (!el) return
        const bounds = el.getBoundingClientRect()
        const relX = e.clientX - bounds.left - bounds.width / 2
        const relY = e.clientY - bounds.top - bounds.height / 2
        const setters = getSetters(i)
        setters?.x(relX * 0.3)
        setters?.y(relY * 0.3)
    }

    const handleEnter = (i: number) => {
        gsap.to(navWrapRefs.current[i], { scale: 1.1, backgroundColor: "var(--primary)", borderColor: "var(--primary)", duration: 0.3, ease: "power2.out" })
        gsap.to(navWrapRefs.current[i]?.querySelector("svg") ?? null, { color: "#ffffff", duration: 0.3, ease: "power2.out" })
    }

    const handleLeave = (i: number) => {
        gsap.to(navWrapRefs.current[i], { x: 0, y: 0, scale: 1, backgroundColor: "transparent", borderColor: "rgba(75, 91, 44, 0.15)", duration: 0.5, ease: "elastic.out(1, 0.5)" })
        gsap.to(navWrapRefs.current[i]?.querySelector("svg") ?? null, { color: "var(--primary)", duration: 0.3, ease: "power2.out" })
    }

    return (
        <div className='bg-cream py-12 px-4'>
            <MaxWidthWrapper>
                <h5 className="mb-3 font-medium text-center uppercase italic text-goldd font-accent">Stories</h5>
                <AnimatedText as="h2" className='mb-12 max-w-sm mx-auto text-center text-primary'>
                    Des histoires, pas des statistiques
                </AnimatedText>

                <div
                    ref={scrollRef}
                    className='flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                >
                    {stories.map((story) => (
                        <StoryCard key={story.title} {...story} />
                    ))}
                </div>

                <div className='flex flex-col md:flex-row items-center justify-between gap-6 mt-10'>
                    <Button variant="link" className='text-primary gap-1.5 order-2 md:order-1'>
                        Voir toutes les stories
                        <ArrowRight size={16} />
                    </Button>

                    <div className='flex items-center gap-4 order-1 md:order-2'>
                        <button
                            ref={(el) => { navWrapRefs.current[0] = el }}
                            onMouseMove={(e) => handleMove(0, e)}
                            onMouseEnter={() => handleEnter(0)}
                            onMouseLeave={() => handleLeave(0)}
                            className='size-14 flex items-center justify-center rounded-full border border-primary/15 bg-transparent'
                            aria-label='Précédent'
                            onClick={() => scroll("left")}
                        >
                            <ArrowLeft size={20} className='text-primary' />
                        </button>
                        <button
                            ref={(el) => { navWrapRefs.current[1] = el }}
                            onMouseMove={(e) => handleMove(1, e)}
                            onMouseEnter={() => handleEnter(1)}
                            onMouseLeave={() => handleLeave(1)}
                            className='size-14 flex items-center justify-center rounded-full border border-primary/15 bg-transparent'
                            aria-label='Suivant'
                            onClick={() => scroll("right")}
                        >
                            <ArrowRight size={20} className='text-primary' />
                        </button>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Stories
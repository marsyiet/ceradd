"use client"

import React, { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import MaxWidthWrapper from './max-width-wrapper'
import { Button } from '../ui/button'
import AnimatedText from './animated-text'

const articles = [
    {
        category: "2 étudiants, un territoire",
        date: "Mai 2027",
        title: "Genre et sécurisation foncière dans le Noun : dynamiques d'exclusion et stratégies d'accès des femmes rurales",
        excerpt: "Un binôme d'étudiants restitue cinq mois de recherche de terrain, évaluée par un comité de docteurs avant publication.",
    },
    {
        category: "Recherche appliquée",
        date: "2026",
        title: "Mutations agraires et dynamiques de genre en milieu rural",
        excerpt: "Une synthèse des enjeux de développement observés lors des activités de terrain du CERADD.",
    },
    {
        category: "Rapport semestriel",
        date: "Janv. 2027",
        title: "Rapport d'activité du CERADD — juin à décembre 2026",
        excerpt: "Bilan de la première moitié de l'année : programmes, activités et résultats obtenus.",
    },
]

const Articles = () => {
    const btnWrapRefs = useRef<Array<HTMLDivElement | null>>([])
    const btnInnerRefs = useRef<Array<HTMLDivElement | null>>([])
    const quickSetters = useRef<Array<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>>([])

    const getSetters = (i: number) => {
        if (!quickSetters.current[i] && btnWrapRefs.current[i]) {
            quickSetters.current[i] = {
                x: gsap.quickTo(btnWrapRefs.current[i], "x", { duration: 0.5, ease: "power3.out" }),
                y: gsap.quickTo(btnWrapRefs.current[i], "y", { duration: 0.5, ease: "power3.out" }),
            }
        }
        return quickSetters.current[i]
    }

    const handleMove = (i: number, e: React.MouseEvent) => {
        const el = btnWrapRefs.current[i]
        if (!el) return
        const bounds = el.getBoundingClientRect()
        const relX = e.clientX - bounds.left - bounds.width / 2
        const relY = e.clientY - bounds.top - bounds.height / 2
        const setters = getSetters(i)
        setters?.x(relX * 0.4)
        setters?.y(relY * 0.4)
    }

    const handleEnter = (i: number) => {
        gsap.to(btnInnerRefs.current[i], { scale: 1.15, backgroundColor: "var(--primary)", borderColor: "var(--primary)", duration: 0.35, ease: "power2.out" })
        gsap.to(btnInnerRefs.current[i]?.querySelector("svg") ?? null, { color: "#ffffff", rotate: 45, duration: 0.35, ease: "power2.out" })
    }

    const handleLeave = (i: number) => {
        gsap.to(btnWrapRefs.current[i], { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" })
        gsap.to(btnInnerRefs.current[i], { scale: 1, backgroundColor: "transparent", borderColor: "rgba(75, 91, 44, 0.15)", duration: 0.4, ease: "power2.out" })
        gsap.to(btnInnerRefs.current[i]?.querySelector("svg") ?? null, { color: "var(--primary)", rotate: 0, duration: 0.4, ease: "power2.out" })
    }

    return (
        <div className='bg-white py-20 px-4'>
            <MaxWidthWrapper>
                <h5 className="mb-3 font-medium text-center uppercase italic text-goldd font-accent italic">Articles</h5>
                <AnimatedText as="h2" className='text-primary text-center mb-14 max-w-sm mx-auto'>
                    Nos publications de recherche
                </AnimatedText>

                <div className='rounded border border-border overflow-hidden'>
                    {articles.map((article, i) => (
                        <Link
                            href="#"
                            key={article.title}
                            className={`group relative flex flex-col md:flex-row gap-4 md:gap-10 px-6 md:px-10 py-10 md:py-12 overflow-hidden ${i !== 0 ? 'border-t border-border' : ''
                                }`}
                        >
                            <div className='absolute inset-0 bg-cream -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out' />

                            <img
                                src="/images/arc.svg"
                                alt=""
                                aria-hidden
                                className='absolute -top-10 -right-10 w-56 md:w-96 scale-x-[-1] rotate-0 opacity-0 group-hover:opacity-[0.06] group-hover:rotate-45 transition-all duration-500 pointer-events-none select-none'
                            />

                            <span className='relative font-accent italic z-10 shrink-0 text-6xl md:text-7xl font-bold text-primary/10 leading-none group-hover:text-goldd transition-colors duration-500'>
                                0{i + 1}
                            </span>

                            <div className='relative z-10 flex-1 flex flex-col gap-3'>
                                <div className='flex items-center gap-3'>
                                    <span className='text-xs italic uppercase tracking-wide bg-accent text-rust font-medium px-3 py-1 rounded-full'>
                                        {article.category}
                                    </span>
                                    <span className='text-xs text-primary/40'>
                                        {article.date}
                                    </span>
                                </div>

                                <h4 className='max-w-2xl transition-transform duration-300'>
                                    {article.title}
                                </h4>

                                <p className='max-w-xl'>
                                    {article.excerpt}
                                </p>
                            </div>

                            <div
                                ref={(el) => { btnWrapRefs.current[i] = el }}
                                onMouseMove={(e) => handleMove(i, e)}
                                onMouseEnter={() => handleEnter(i)}
                                onMouseLeave={() => handleLeave(i)}
                                className='relative z-10 shrink-0 flex md:items-end justify-center'
                            >
                                <div className='size-24 -m-5 flex items-center justify-center'>
                                    <div
                                        ref={(el) => { btnInnerRefs.current[i] = el }}
                                        className='size-14 rounded-full border border-primary/15 flex items-center justify-center bg-transparent'
                                    >
                                        <ArrowUpRight size={20} className='text-primary' />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className='flex justify-center mt-10'>
                    <Button variant="link" className='text-primary gap-1.5'>
                        Voir tous les articles
                        <ArrowRight size={16} />
                    </Button>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Articles
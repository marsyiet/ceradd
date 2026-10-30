"use client"

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MaxWidthWrapper from './max-width-wrapper'
import TeamCard from './team-card'
import AnimatedText from './animated-text'
import { team } from '@/data/team'

const GAP = 24 // gap-6

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: Math.min(i, 4) * 0.12,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    }),
}

const Team = () => {
    const trackRef = useRef<HTMLDivElement>(null)
    const [canPrev, setCanPrev] = useState(false)
    const [canNext, setCanNext] = useState(true)

    const updateButtons = useCallback(() => {
        const el = trackRef.current
        if (!el) return
        setCanPrev(el.scrollLeft > 4)
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }, [])

    useEffect(() => {
        updateButtons()
        window.addEventListener('resize', updateButtons)
        return () => window.removeEventListener('resize', updateButtons)
    }, [updateButtons])

    const scrollByCard = (direction: 1 | -1) => {
        const el = trackRef.current
        const card = el?.querySelector('.team-card-item') as HTMLElement | undefined
        if (!el || !card) return
        el.scrollBy({ left: direction * (card.offsetWidth + GAP), behavior: 'smooth' })
    }

    const buttonClass =
        'flex size-16 cursor-pointer items-center justify-center rounded-full border border-primary/30 text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-primary'

    return (
        <div id='equipe' className='bg-linear-to-b from-muted'>
            <MaxWidthWrapper>
                <div className='text-center'>
                    <h5 className='mb-3 text-goldd font-brown-rosemary font-semibold'>L'équipe</h5>
                    <AnimatedText as="h2" className='text-neutral-700 max-w-sm font-semibold mx-auto'>
                        Les personnes derrière le CERADD
                    </AnimatedText>
                </div>
            </MaxWidthWrapper>

            {/* Carrousel avec alignement initial sur le MaxWidthWrapper */}
            <div className='relative w-full'>
                <motion.div
                    ref={trackRef}
                    onScroll={updateButtons}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className='flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 scroll-pl-[max(1rem,calc((100vw-80rem)/2+1rem))] pl-[max(1rem,calc((100vw-80rem)/2+1rem))] pr-6 md:scroll-pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:scroll-pl-[max(4rem,calc((100vw-80rem)/2+4rem))] lg:pl-[max(4rem,calc((100vw-80rem)/2+4rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                >
                    {team.map((member, i) => (
                        <motion.div
                            key={member.slug}
                            custom={i}
                            variants={cardVariants}
                            className='team-card-item shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]'
                        >
                            <TeamCard {...member} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className='flex justify-center gap-4 px-4 pt-10'
            >
                <button
                    type='button'
                    onClick={() => scrollByCard(-1)}
                    disabled={!canPrev}
                    aria-label='Membre précédent'
                    className={buttonClass}
                >
                    <ChevronLeft className='size-7' />
                </button>
                <button
                    type='button'
                    onClick={() => scrollByCard(1)}
                    disabled={!canNext}
                    aria-label='Membre suivant'
                    className={buttonClass}
                >
                    <ChevronRight className='size-7' />
                </button>
            </motion.div>
        </div>
    )
}

export default Team
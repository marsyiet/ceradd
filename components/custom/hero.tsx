"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import MaxWidthWrapper from './max-width-wrapper'
import { Button } from '../ui/button'
import AnimatedText from './animated-text'
import { ArrowUpRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

const Hero = () => {
    const t = useTranslations('Hero')
    const containerRef = useRef<HTMLDivElement>(null)
    const locale = useLocale()
    const GREEN = "#00000000"

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    })

    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"])
    const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

    const fadeMask = "linear-gradient(to top, black 0%, black 25%, transparent 100%)"

    const RADIUS = 30
    const CIRCUMFERENCE = 5 * Math.PI * RADIUS
    const BADGE_TEXT = t('badgeText')

    return (
        <div ref={containerRef} className='relative h-dvh w-full overflow-hidden'>
            <motion.div
                className='absolute inset-0 bg-cover bg-center'
                style={{ backgroundImage: "url('/images/2.webp')", y: bgY }}
            />

            <div className='absolute inset-0 bg-primary/10' />

            <div
                className='absolute inset-x-0 bottom-0 h-3/4 backdrop-blur-md pointer-events-none'
                style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
            />

            <div className='absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/60 via-black/30 to-transparent pointer-events-none' />

            <MaxWidthWrapper>
                <motion.div
                    style={{ y: textY, opacity: textOpacity }}
                    className='relative flex flex-col gap-8 justify-center h-dvh'
                >
                    <AnimatedText as="h1" trigger="load" className='max-w-4xl text-cream'>
                        {t('title')}
                    </AnimatedText>

                    <div className='flex flex-col md:flex-row items-start gap-4'>
                        <a href={`/${locale}/projets`}>
                            <Button className={"w-full md:w-fit"}>
                                {t('discoverProjects')}
                            </Button>
                        </a>

                        <a href="#">
                            <Button variant="outline" className={"w-full md:w-fit bg-transparent text-white"}>
                                {t('readArticles')}
                            </Button>
                        </a>

                        {/* Badge rotatif */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="relative ml-auto size-24 shrink-0 rounded-full md:size-32"
                            style={{ backgroundColor: GREEN }}
                        >
                            <svg
                                viewBox="0 0 100 100"
                                role="img"
                                aria-label="Acting first"
                                className="absolute inset-0 size-full font-brown-rosemary"
                            >
                                <defs>
                                    <path
                                        id="mission-acting-first"
                                        d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                                    />
                                </defs>

                                <text className="fill-white font-semibold" style={{ fontSize: 16 }}>
                                    <textPath
                                        href="#mission-acting-first"
                                        textLength={CIRCUMFERENCE}
                                        lengthAdjust="spacing"
                                    >
                                        {BADGE_TEXT}
                                    </textPath>
                                </text>
                            </svg>

                            <div
                                className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-white md:size-16"
                                style={{ color: GREEN }}
                            >
                                <ArrowUpRight className="size-5 md:size-7 text-primary" />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </MaxWidthWrapper>

            <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-primary pointer-events-none' />
        </div>
    )
}

export default Hero
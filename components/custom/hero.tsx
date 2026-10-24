"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import MaxWidthWrapper from './max-width-wrapper'
import { Button } from '../ui/button'
import AnimatedText from './animated-text'

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    })

    // le fond descend lentement (parallax classique)
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
    // le texte monte plus vite, donc défile de manière désynchronisée par rapport au fond
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"])
    const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

    return (
        <div ref={containerRef} className='relative min-h-dvh w-full overflow-hidden'>
            <motion.div
                className='absolute inset-0 bg-cover bg-center'
                style={{ backgroundImage: "url('/images/hero.jpg')", y: bgY }}
            />
            <div className='absolute inset-0 bg-primary/50' />

            <MaxWidthWrapper>
                <motion.div
                    style={{ y: textY, opacity: textOpacity }}
                    className='relative flex flex-col gap-8 p-4 justify-center min-h-screen'
                >
                    <h4 className='text-cream font-accent uppercase italic tracking-widest '>Acting first</h4>
                    <AnimatedText as="h1" trigger="load" className='max-w-4xl text-cream'>
                        Recherche appliquée et action sociale, partout dans le monde
                    </AnimatedText>
                    <div className='flex flex-col md:flex-row items-start gap-4'>
                        <a href="/projets">
                            <Button variant="fill" className={"w-full md:w-fit"}>
                                Découvrir nos projets
                            </Button>
                        </a>
                        <a href="/articles">
                            <Button variant="outline" className={"w-full md:w-fit bg-transparent text-white"}>
                                Lire nos articles
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </MaxWidthWrapper>

            {/* gradient de transition vers la section suivante (couleur primary) */}
            <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-primary pointer-events-none' />
        </div>
    )
}

export default Hero
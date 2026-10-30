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

    const fadeMask = "linear-gradient(to top, black 0%, black 25%, transparent 100%)"

    return (
        <div ref={containerRef} className='relative h-dvh w-full overflow-hidden'>
            <motion.div
                className='absolute inset-0 bg-cover bg-center'
                style={{ backgroundImage: "url('/images/2.jpg')", y: bgY }}
            />
            <div className='absolute inset-0 bg-primary/10' />

            {/* flou progressif + assombrissement en bas pour la lisibilité du texte */}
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
                    {/* texte circulaire rotatif */}
                    <motion.svg
                        viewBox='0 0 100 100'
                        role='img'
                        aria-label='Acting first'
                        className='size-28 font-brown-rosemary'
                        animate={{ rotate: 360 }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    >
                        <defs>
                            <path
                                id='acting-first-circle'
                                d='M 50,50 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0'
                            />
                        </defs>
                        <text className='fill-cream uppercase' style={{ fontSize: 20 }}>
                            <textPath
                                href='#acting-first-circle'
                                textLength='248'
                                lengthAdjust='spacing'
                            >
                                Acting first • Acting first •{' '}
                            </textPath>
                        </text>
                    </motion.svg>

                    <AnimatedText as="h1" trigger="load" className='max-w-4xl text-cream'>
                        Recherche appliquée et action sociale, partout dans le monde
                    </AnimatedText>
                    <div className='flex flex-col md:flex-row items-start gap-4'>
                        <a href="#">
                            <Button className={"w-full md:w-fit"}>
                                Découvrir nos projets
                            </Button>
                        </a>
                        <a href="#">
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
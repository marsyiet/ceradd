"use client"

import React from 'react'
import { motion } from 'framer-motion'
import MaxWidthWrapper from './max-width-wrapper'
import TeamCard from './team-card'
import AnimatedText from './animated-text'
import { team } from '@/data/team'

// Décalage vertical par colonne (grand écran, 4 colonnes)
const offsets = ["lg:mt-0", "lg:mt-16", "lg:mt-6", "lg:mt-24"]

const Team = () => {
    return (
        <div id='equipe' className='bg-white px-4'>
            <MaxWidthWrapper>
                <div className='text-center pt-20 mb-8'>
                    <h5 className='mb-3 text-goldd font-brown-rosemary font-semibold'>L'équipe</h5>
                    <AnimatedText as="h2" className='text-primary max-w-sm mx-auto'>
                        Les personnes derrière le CERADD
                    </AnimatedText>
                </div>

                <div className='grid grid-cols-1 items-start gap-6 pb-32 sm:grid-cols-2 lg:grid-cols-4'>
                    {team.map((member, i) => (
                        <motion.div
                            key={member.slug}
                            className={offsets[i % 4]}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <TeamCard {...member} />
                        </motion.div>
                    ))}
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Team
"use client"

import React, { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import MaxWidthWrapper from './max-width-wrapper'
import TeamCard from './team-card'
import AnimatedText from './animated-text'

const team = [
    {
        name: "Edjo'o Leslie Harmel épouse Ihong",
        role: "Coordonnatrice générale",
        bio: "Titulaire d’une Licence en Sciences et Techniques de l’Animation, obtenue à l’INJS, et d’un Master 2 en Genre et Développement de l’Université de Yaoundé I, Edjo’o Leslie Harmel épouse Ihong est experte en genre et inclusion. Elle milite contre les violences basées sur le genre (VBG) au Cameroun, a participé à plusieurs conférences sur le thème en tant qu’intervenante et assure un accompagnement moral et social aux victimes.\n\nElle est Coordonnatrice générale du Centre d’Étude et de Recherche en Action Sociale et Développement Durable (CERADD), où elle contribue à la conception, à la coordination et à la mise en œuvre de programmes et projets en faveur du développement durable et de l’inclusion.\n\nElle est Inspecteur assermenté de contrôle des produits pétroliers et du gaz. Elle exerce également les fonctions de Conseillère n°1 et Chargée des programmes et projets en éducation inclusive et en alphabétisation fonctionnelle à Action For Development and Solidarity (ADESO).\n\nEnfin, elle exerce parallèlement en tant que fonctionnaire pour l’État du Cameroun.",
        image: "/persons/2.jpg",
    },
    {
        name: "Valentin Yoahn Ngandongo Ayissi",
        role: "Coordonnateur adjoint",
        bio: "Il assiste la Coordonnatrice générale dans la planification, la mise en œuvre et la supervision des activités scientifiques, techniques et administratives. Chercheur en sociologie urbaine, il travaille notamment sur les villes intelligentes, la gouvernance urbaine, la mobilité et l’aménagement des territoires. Il dispose également d’une formation en développement et management des projets.",
        image: "/persons/1.jpg",
    },
    {
        name: "Carine Laure Alima Oloua",
        role: "Secrétaire exécutive",
        bio: "Titulaire d’une Licence en Sciences et Techniques de Gestion et d’un Master en Genre et Développement, option Action humanitaire, Carine Laure Alima Oloua est la Secrétaire exécutive du Centre d’Étude et de Recherche en Action Sociale et Développement Durable (CERADD). Elle est engagée sur les questions de genre, d’inclusion et de protection sociale.\n\nProfessionnelle en gestion administrative, financière et en coordination de projets, elle assure la coordination administrative et opérationnelle du Centre. Elle participe à la mise en œuvre et au suivi des différents programmes axés sur la formation et le volontariat.",
        image: "/persons/4.jpg",
    },
    {
        name: "Eliette Mbem",
        role: "Project Manager",
        bio: "Professionnelle du développement social, avec une expérience dans la gestion de projets, l’action sociale et le milieu associatif. Titulaire d’une Licence en Sociologie, elle finalise actuellement un Master en Genre et Développement. Elle a participé à plusieurs initiatives dans les domaines du handicap, de l’inclusion, du genre et de l’action sociale.\n\nActuellement Project Manager au sein du Centre d’Études et de Recherche en Action Sociale et Développement Durable (CERADD), elle participe à la conception, à la coordination et au suivi des projets.\n\nElle s’intéresse particulièrement aux questions de handicap, d’inclusion, de genre, de jeunesse et de développement durable.",
        image: "/persons/5.jpg",
    },
];

const Team = () => {
    const scrollRef = useRef<HTMLDivElement>(null)

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return
        const amount = scrollRef.current.clientWidth * 0.9
        scrollRef.current.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" })
    }

    return (
        <div className='bg-white px-4'>
            <MaxWidthWrapper>
                <div className='grid grid-cols-1 md:grid-cols-3 items-end gap-6 mb-12 pt-20'>
                    <div className='hidden md:block' />

                    <div className='text-center'>
                        <h5 className='mb-3 font-medium uppercase italic text-goldd font-accent'>L'équipe</h5>
                        <AnimatedText as="h2" className='text-primary mx-auto'>
                            Les personnes derrière le CERADD
                        </AnimatedText>
                    </div>

                    <div className='flex items-center justify-center md:justify-end gap-4'>
                        <button
                            onClick={() => scroll("left")}
                            className='size-12 flex items-center justify-center rounded-full border border-primary/15 text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors'
                            aria-label='Précédent'
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className='size-12 flex items-center justify-center rounded-full border border-primary/15 text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors'
                            aria-label='Suivant'
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </MaxWidthWrapper>

            <div
                ref={scrollRef}
                className='flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-20 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-8 md:px-8'
            >
                {team.map((member) => (
                    <TeamCard key={member.name} {...member} />
                ))}
            </div>
        </div>
    )
}

export default Team
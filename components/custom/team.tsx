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
        bio: "Titulaire d'une Licence en Sciences et Techniques de l'Animation (INJS) et d'un Master 2 en Genre et Développement (Université de Yaoundé I), experte en genre et inclusion. Contribue à la conception, la coordination et la mise en œuvre de programmes en faveur du développement durable et de l'inclusion. Également Conseillère n°1 chargée des programmes en éducation inclusive et alphabétisation fonctionnelle à ADESO.",
        image: "/persons/2.jpg",
    },
    {
        name: "Valentin Yoahn Ngandongo Ayissi",
        role: "Coordonnateur adjoint",
        bio: "Assiste la Coordonnatrice Générale dans la planification, la mise en œuvre et la supervision des activités scientifiques, techniques et administratives. Chercheur en sociologie urbaine (villes intelligentes, gouvernance urbaine, mobilité, aménagement des territoires), avec une seconde formation en Développement et Management des projets.",
        image: "/persons/1.jpg",
    },
    {
        name: "Yannick Steve Abega Mbida",
        role: "Directeur de la Recherche et des Partenariats Scientifiques",
        bio: "Pilote l'orientation scientifique du centre, ses partenariats avec le monde universitaire et son offre de formation. Expert en sociologie de l'environnement, aménagement urbain et territorial, justice environnementale, mobilités actives et gestion des risques majeurs. A mené des recherches à l'Université de Yaoundé I sur les éco-gestes dans la gestion des déchets plastiques, puis en France sur l'adaptation urbanistique au risque d'inondation (métropole de Rouen) et sur les impacts du changement climatique sur les mobilités en territoire rural et périurbain au sein du Cerema.",
        image: "/persons/3.jpg",
    },
    {
        name: "Yannick Steve Abega Mbida",
        role: "Directeur de la Recherche et des Partenariats Scientifiques",
        bio: "Pilote l'orientation scientifique du centre, ses partenariats avec le monde universitaire et son offre de formation. Expert en sociologie de l'environnement, aménagement urbain et territorial, justice environnementale, mobilités actives et gestion des risques majeurs. A mené des recherches à l'Université de Yaoundé I sur les éco-gestes dans la gestion des déchets plastiques, puis en France sur l'adaptation urbanistique au risque d'inondation (métropole de Rouen) et sur les impacts du changement climatique sur les mobilités en territoire rural et périurbain au sein du Cerema.",
        image: "/persons/3.jpg",
    },
    {
        name: "Yannick Steve Abega Mbida",
        role: "Directeur de la Recherche et des Partenariats Scientifiques",
        bio: "Pilote l'orientation scientifique du centre, ses partenariats avec le monde universitaire et son offre de formation. Expert en sociologie de l'environnement, aménagement urbain et territorial, justice environnementale, mobilités actives et gestion des risques majeurs. A mené des recherches à l'Université de Yaoundé I sur les éco-gestes dans la gestion des déchets plastiques, puis en France sur l'adaptation urbanistique au risque d'inondation (métropole de Rouen) et sur les impacts du changement climatique sur les mobilités en territoire rural et périurbain au sein du Cerema.",
        image: "/persons/3.jpg",
    },
]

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
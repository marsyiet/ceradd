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
    {
        name: "Annistere Mbarga",
        role: "Directeur technique",
        bio: "Annistere Mbarga est consultant international junior en développement. Titulaire d’un Master en sociologie, il finalise actuellement un Master en gestion des territoires et développement local à l’Université Clermont Auvergne (France).\n\nIl a contribué à plusieurs projets de développement au Cameroun, notamment avec Civipol, dans le cadre de projets financés par l’Agence française de développement (AFD) et la Banque mondiale. Il effectue actuellement une alternance en tant que Grant Manager Assistant au sein du Global Development Network (GDN), à Clermont-Ferrand (France).\n\nParallèlement, il est chargé des programmes et projets au sein du Département de développement durable et d’action sociale du Centre d’études et de recherche en action sociale et développement durable, où il participe à la conception, à la coordination et au suivi des initiatives de développement.",
        image: "/persons/6.jpg",
    },
    {
        name: "Kumo Walters",
        role: "Public Relations Officer",
        bio: "Kumo Walters holds a Master’s degree in Sociology, specializing in Population and Development, from the University of Yaoundé I, Cameroon. He is a researcher and community engagement practitioner with experience in communication, community mobilization, and organizational development across several community-based organizations in Cameroon. His research interests span internal displacement, refugee studies, entrepreneurship, digital health, and child protection. Drawing on his experience in community management and stakeholder engagement, Kumo is committed to advancing inclusive development and strengthening community-driven initiatives. He currently serves as the Public Relations Officer of CERADD, where he contributes to communication, visibility, and stakeholder engagement.",
        image: "/persons/7.jpg",
    },
    {
        name: "Yannick Steve ABEGA MBIDA",
        role :"Directeur de la Recherche et des Partenariats Scientifiques",
        bio: "Yannick Steve ABEGA MBIDA est Directeur de la Recherche et des Partenariats Scientifiques au sein du CERADD, où il pilote l'orientation scientifique du centre, ses partenariats avec le monde universitaire et son offre de formation à destination des jeunes chargés d'étude.\n\nSon expertise s'articule autour de la sociologie de l'environnement, de l'aménagement urbain et territorial, de la justice environnementale, des mobilités actives et des stratégies politiques de gestion des risques majeurs. Ses recherches menées à l'Université de Yaoundé I sur l'appropriation des éco-gestes dans la gestion durable des déchets plastiques ont donné lieu à des apports conceptuels originaux. En France, il a travaillé sur les stratégies politiques d'adaptation urbanistique face au risque d'inondation dans la métropole de Rouen. Abordant ainsi les enjeux d’action publique locale tout en intégrant la question de l’encadrement normatif étatique des politiques de prévention des risques, ainsi que le niveau supranational de coopération au sein d’un réseau de villes européennes. Puis, a approfondi son expertise en se penchant sur les impacts du changement climatique sur les mobilités actives en territoire rural et périurbain au sein du Centre d’Études et d’Expertise sur les Risques, l’Environnement, la Mobilité et l’Aménagement (Cerema), qui est l’opérateur public de référence national de l’adaptation des collectivités territoriales au changement climatique. Cette pluralité de terrains (africain et français, urbain et périurbain) nourrit aujourd'hui l'exigence scientifique et la pertinence opérationnelle des études conduites par CERADD.",
        image: "/persons/8.jpg",
    }];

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
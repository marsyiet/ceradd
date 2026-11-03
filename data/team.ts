export type LocalizedContent = {
    name: string
    role: string
    bio: string
}

export type TeamMember = {
    slug: string
    image: string
    fr: LocalizedContent
    en: LocalizedContent
}

export const team: TeamMember[] = [
    {
        slug: "edjoo-leslie-harmel",
        image: "/persons/2.jpg",
        fr: {
            name: "Edjo'o Leslie Harmel épouse Ihong",
            role: "Coordonnatrice générale",
            bio: "Titulaire d’une Licence en Sciences et Techniques de l’Animation, obtenue à l’INJS, et d’un Master 2 en Genre et Développement de l’Université de Yaoundé I, Edjo’o Leslie Harmel épouse Ihong est experte en genre et inclusion. Elle milite contre les violences basées sur le genre (VBG) au Cameroun, a participé à plusieurs conférences sur le thème en tant qu’intervenante et assure un accompagnement moral et social aux victimes.\n\nElle est Coordonnatrice générale du Centre d’Étude et de Recherche en Action Sociale et Développement Durable (CERADD), où elle contribue à la conception, à la coordination et à la mise en œuvre de programmes et projets en faveur du développement durable et de l’inclusion.\n\nElle est Inspecteur assermenté de contrôle des produits pétroliers et du gaz. Elle exerce également les fonctions de Conseillère n°1 et Chargée des programmes et projets en éducation inclusive et en alphabétisation fonctionnelle à Action For Development and Solidarity (ADESO).\n\nEnfin, elle exerce parallèlement en tant que fonctionnaire pour l’État du Cameroun.",
        },
        en: {
            name: "Edjo'o Leslie Harmel Ihong",
            role: "General Coordinator",
            bio: "Holding a Bachelor's degree in Youth Leadership and Community Action from INJS and a Master's degree in Gender and Development from the University of Yaoundé I, Edjo'o Leslie Harmel is an expert in gender and inclusion. She actively advocates against gender-based violence (GBV) in Cameroon, speaks at international conferences, and offers moral and social support to victims.\n\nAs General Coordinator of CERADD, she oversees the design, coordination, and execution of programs promoting sustainable development and social inclusion.\n\nShe is a sworn inspector for petroleum and gas control, serves as Senior Advisor for inclusive education at ADESO, and works as a public administrator for the State of Cameroon.",
        },
    },
    {
        slug: "valentin-yoahn-ngandongo-ayissi",
        image: "/persons/1.jpg",
        fr: {
            name: "Valentin Yoahn Ngandongo Ayissi",
            role: "Coordonnateur adjoint",
            bio: "Valentin Yoahn NGANDONGO AYISSI est le Coordonnateur adjoint du CERADD, où il assiste la Coordonnatrice générale dans la planification, la mise en œuvre et la supervision des activités scientifiques, techniques et administratives.\n\nSes travaux de recherche s'inscrivent principalement dans le domaine de la sociologie urbaine, avec un intérêt particulier pour les villes intelligentes, la gouvernance urbaine, la mobilité, l'aménagement et le développement des territoires. À cette expertise sociologique s'ajoutent une formation et des travaux de recherche en développement et management de projets.\n\nCe double profil, à la fois scientifique et opérationnel, lui permet de mettre la recherche et l'expertise au service de l'action. Il accorde une importance particulière à la valorisation des données territoriales, à l'innovation, à la participation des acteurs locaux et à la production de solutions adaptées aux réalités des territoires africains, dans une perspective de développement durable."
        },
        en: {
            name: "Valentin Yoahn Ngandongo Ayissi",
            role: "Deputy Coordinator",
            bio: "Valentin Yoahn NGANDONGO AYISSI is the Deputy Coordinator of CERADD, where he assists the General Coordinator in planning, implementing, and overseeing scientific, technical, and administrative activities.\n\nHis research primarily focuses on urban sociology, with particular interest in smart cities, urban governance, mobility, spatial planning, and territorial development. His sociological expertise is complemented by academic training and research in project development and management.\n\nHis combined scientific and operational background enables him to effectively translate research and expertise into action. He places particular emphasis on the use of real territorial data, innovation, local stakeholder participation, and the development of solutions tailored to the realities of African territories, with a focus on sustainable development."
        }
    },
    {
        slug: "carine-laure-alima-oloua",
        image: "/persons/4.jpg",
        fr: {
            name: "Carine Laure Alima Oloua",
            role: "Secrétaire exécutive",
            bio: "Titulaire d’une Licence en Sciences et Techniques de Gestion et d’un Master en Genre et Développement, option Action humanitaire, Carine Laure Alima Oloua est la Secrétaire exécutive du Centre d’Étude et de Recherche en Action Sociale et Développement Durable (CERADD). Elle est engagée sur les questions de genre, d’inclusion et de protection sociale.\n\nProfessionnelle en gestion administrative, financière et en coordination de projets, elle assure la coordination administrative et opérationnelle du Centre. Elle participe à la mise en œuvre et au suivi des différents programmes axés sur la formation et le volontariat.",
        },
        en: {
            name: "Carine Laure Alima Oloua",
            role: "Executive Secretary",
            bio: "Holding a Bachelor's degree in Management Sciences and a Master's degree in Gender and Development (Humanitarian Action option), Carine Laure Alima Oloua is the Executive Secretary of CERADD. She is strongly committed to gender equality, social inclusion, and social protection.\n\nAs an administrative and financial management professional, she ensures the operational coordination of the Center and actively oversees training and volunteering programs.",
        },
    },
    {
        slug: "eliette-mbem",
        image: "/persons/5.jpg",
        fr: {
            name: "Eliette Mbem",
            role: "Project Manager",
            bio: "Professionnelle du développement social, avec une expérience dans la gestion de projets, l’action sociale et le milieu associatif. Titulaire d’une Licence en Sociologie, elle finalise actuellement un Master en Genre et Développement. Elle a participé à plusieurs initiatives dans les domaines du handicap, de l’inclusion, du genre et de l’action sociale.\n\nActuellement Project Manager au sein du Centre d’Études et de Recherche en Action Sociale et Développement Durable (CERADD), elle participe à la conception, à la coordination et au suivi des projets.\n\nElle s’intéresse particulièrement aux questions de handicap, d’inclusion, de genre, de jeunesse et de développement durable.",
        },
        en: {
            name: "Eliette Mbem",
            role: "Project Manager",
            bio: "A social development professional experienced in project management and community action, Eliette holds a Bachelor's degree in Sociology and is completing a Master's degree in Gender and Development. She has driven key initiatives in disability rights, inclusion, and youth empowerment.\n\nAs Project Manager at CERADD, she contributes to project design, coordination, and impact assessment, focusing on disability, inclusion, youth, and sustainability.",
        },
    },
    {
        slug: "annistere-mbarga",
        image: "/persons/6.jpg",
        fr: {
            name: "Annistere Mbarga",
            role: "Directeur technique",
            bio: "Annistere Mbarga est consultant international junior en développement. Titulaire d’un Master en sociologie, il finalise actuellement un Master en gestion des territoires et développement local à l’Université Clermont Auvergne (France).\n\nIl a contribué à plusieurs projets de développement au Cameroun, notamment avec Civipol, dans le cadre de projets financés par l’Agence française de développement (AFD) et la Banque mondiale. Il effectue actuellement une alternance en tant que Grant Manager Assistant au sein du Global Development Network (GDN), à Clermont-Ferrand (France).\n\nParallèlement, il est chargé des programmes et projets au sein du Département de développement durable et d’action sociale du Centre d’études et de recherche en action sociale et développement durable, où il participe à la conception, à la coordination et au suivi des initiatives de développement.",
        },
        en: {
            name: "Annistere Mbarga",
            role: "Technical Director",
            bio: "Annistere Mbarga is an international junior development consultant. Holding a Master's in Sociology, he is completing a Master's in Territorial Management and Local Development at Université Clermont Auvergne (France).\n\nHe has contributed to major Cameroonian development initiatives with Civipol, funded by the French Development Agency (AFD) and the World Bank. He is currently a Grant Manager Assistant at the Global Development Network (GDN) in France while leading sustainable development programs at CERADD.",
        },
    },
    {
        slug: "kumo-walters",
        image: "/persons/7.jpg",
        fr: {
            name: "Kumo Walters",
            role: "Public Relations Officer",
            bio: "Titulaire d'un Master en sociologie spécialisé en Population et Développement de l'Université de Yaoundé I, Kumo Walters est chercheur et praticien de l'engagement communautaire. Il possède une solide expérience en communication et en mobilisation auprès de plusieurs organisations de la société civile au Cameroun. Ses travaux couvrent les déplacements internes, les réfugiés, l'entrepreneuriat, la santé numérique et la protection de l'enfance. En tant que Public Relations Officer du CERADD, il contribue activement à la communication, à la visibilité et aux relations avec les parties prenantes.",
        },
        en: {
            name: "Kumo Walters",
            role: "Public Relations Officer",
            bio: "Kumo Walters holds a Master’s degree in Sociology, specializing in Population and Development, from the University of Yaoundé I, Cameroon. He is a researcher and community engagement practitioner with experience in communication, community mobilization, and organizational development across several community-based organizations in Cameroon. His research interests span internal displacement, refugee studies, entrepreneurship, digital health, and child protection. Drawing on his experience in community management and stakeholder engagement, Kumo is committed to advancing inclusive development and strengthening community-driven initiatives. He currently serves as the Public Relations Officer of CERADD, where he contributes to communication, visibility, and stakeholder engagement.",
        },
    },
    {
        slug: "yannick-steve-abega-mbida",
        image: "/persons/8.jpg",
        fr: {
            name: "Yannick Steve ABEGA MBIDA",
            role: "Directeur de la Recherche et des Partenariats Scientifiques",
            bio: "Yannick Steve ABEGA MBIDA est Directeur de la Recherche et des Partenariats Scientifiques au sein du CERADD, où il pilote l'orientation scientifique du centre, ses partenariats avec le monde universitaire et son offre de formation à destination des jeunes chargés d'étude.\n\nSon expertise s'articule autour de la sociologie de l'environnement, de l'aménagement urbain et territorial, de la justice environnementale, des mobilités actives et des stratégies politiques de gestion des risques majeurs. Ses recherches menées à l'Université de Yaoundé I sur l'appropriation des éco-gestes dans la gestion durable des déchets plastiques ont donné lieu à des apports conceptuels originaux. En France, il a travaillé sur les stratégies politiques d'adaptation urbanistique face au risque d'inondation dans la métropole de Rouen. Abordant ainsi les enjeux d’action publique locale tout en intégrant la question de l’encadrement normatif étatique des politiques de prévention des risques, ainsi que le niveau supranational de coopération au sein d’un réseau de villes européennes. Puis, a approfondi son expertise en se penchant sur les impacts du changement climatique sur les mobilités actives en territoire rural et périurbain au sein du Cerema. Cette pluralité de terrains nourrit aujourd'hui l'exigence scientifique et la pertinence opérationnelle des études conduites par CERADD.",
        },
        en: {
            name: "Yannick Steve ABEGA MBIDA",
            role: "Director of Research and Scientific Partnerships",
            bio: "Yannick Steve ABEGA MBIDA is Director of Research and Scientific Partnerships at CERADD, leading the center's scientific strategy, academic partnerships, and training modules for junior researchers.\n\nHis expertise encompasses environmental sociology, urban planning, environmental justice, active mobility, and major risk management policies. His research covers eco-friendly practices in plastic waste management in Cameroon, urban flood adaptation strategies in Rouen (France), and climate change impacts on rural mobility with Cerema. This dual African-European perspective underpins the scientific rigor of CERADD's research.",
        },
    },
]

export const getTeam = (locale: string = 'fr') => {
    const lang = locale === 'en' ? 'en' : 'fr'
    return team.map((member) => ({
        slug: member.slug,
        image: member.image,
        ...member[lang],
    }))
}

export const getMemberBySlug = (slug: string, locale: string = 'fr') => {
    const lang = locale === 'en' ? 'en' : 'fr'
    const member = team.find((m) => m.slug === slug)
    if (!member) return undefined
    return {
        slug: member.slug,
        image: member.image,
        ...member[lang],
    }
}
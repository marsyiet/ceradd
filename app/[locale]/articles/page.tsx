import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import Link from 'next/link'

type Article = {
    slug: string
    date: string
    title: string
    image: string
    content: string[]
}

const articles: Article[] = [
    {
        slug: "lancement-plan-action-2026",
        date: "12 mars 2026",
        title: "Lancement du Plan d'Action 2026",
        image: "/images/hero.jpg",
        content: [
            "Le CERADD a officiellement lancé son Plan d'Action 2026, qui structure l'engagement de l'association autour de la formation, de la vie associative et de projets phares à fort impact social.",
            "Six formations, six activités de vie associative et quatre projets phares sont programmés sur l'année, avec l'ambition de renforcer la recherche appliquée et l'accompagnement des communes partenaires.",
            "Volontaires, étudiants et acteurs de la société civile sont invités à rejoindre les différentes initiatives, où qu'ils soient dans le monde.",
        ],
    },
    {
        slug: "reconnaissance-legale",
        date: "20 février 2025",
        title: "Une reconnaissance légale pour le CERADD",
        image: "/images/droit.jpg",
        content: [
            "L'association est officiellement reconnue conformément à la loi camerounaise sur la liberté d'association, une étape clé dans sa structuration.",
            "Cette reconnaissance ouvre la voie à de nouveaux partenariats institutionnels et à une présence renforcée auprès des collectivités et des organisations de la société civile.",
        ],
    },
    {
        slug: "creation-du-ceradd",
        date: "3 juin 2024",
        title: "Création du CERADD : les débuts d'un engagement",
        image: "/logos/ceradd.jpg",
        content: [
            "Une poignée de chercheurs et d'acteurs sociaux décide de structurer son engagement autour de la recherche appliquée et de l'action sociale.",
            "Dès ses premiers mois, le centre pose les bases de son fonctionnement et de ses axes de travail : genre et inclusion, développement durable, gouvernance locale.",
        ],
    },
]

const page = async ({ searchParams }: { searchParams: Promise<{ a?: string }> }) => {
    const { a } = await searchParams
    const current = articles.find((article) => article.slug === a) ?? articles[0]
    const others = articles.filter((article) => article.slug !== current.slug)

    return (  
        <div className="bg-white pb-24 pt-32">
            <MaxWidthWrapper className="px-6">
                <p className="mb-3 text-center font-brown-rosemary text-lg font-semibold text-goldd">Actualités</p>

                <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
                    <article>
                        <p className="font-brown-rosemary text-xl text-goldd">{current.date}</p>
                        <h1 className="mt-2 text-3xl font-semibold leading-tight text-primary md:text-5xl">{current.title}</h1>

                        <div className="mt-8 aspect-video w-full overflow-hidden rounded">
                            <img src={current.image} alt={current.title} className="h-full w-full object-cover object-center" />
                        </div>

                        <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed md:text-lg">
                            {current.content.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </article>

                    <aside className="lg:sticky lg:top-28 lg:self-start">
                        <h2 className="mb-6 border-b border-primary/10 pb-3 text-xl font-semibold text-primary">
                            À voir aussi
                        </h2>

                        <div className="flex flex-col gap-6">
                            {others.map((article) => (
                                <Link
                                    key={article.slug}
                                    href={`/actualites?a=${article.slug}`}
                                    className="group flex flex-col gap-3"
                                >
                                    <div className="aspect-[16/10] w-full overflow-hidden rounded">
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-brown-rosemary text-lg text-goldd">{article.date}</p>
                                        <h3 className="text-lg font-semibold leading-snug text-primary transition-colors group-hover:text-goldd">
                                            {article.title}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </aside>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default page
import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getArticles } from '@/lib/strapi'

const fadeMask = 'linear-gradient(to top, black 40%, transparent 100%)'

const page = async () => {
    const articles = await getArticles()

    return (
        <div className="bg-white">
            {/* hero */}
            <div className="relative flex h-[42vh] min-h-[22rem] max-h-[30rem] items-end overflow-hidden">
                <img
                    src="/images/hero1.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/30" />

                {/* flou progressif en bas pour lire le titre */}
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 backdrop-blur-lg"
                    style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                <MaxWidthWrapper className="relative px-6 pb-10 pt-32 md:pb-14">
                    <h1 className="text-5xl font-semibold text-white md:text-7xl">Actualités</h1>
                </MaxWidthWrapper>
            </div>

            {/* liste */}
            <div className="">
                <MaxWidthWrapper className="px-6">
                    {articles.length === 0 ? (
                        <p className="rounded-xl bg-primary/5 p-10 text-center text-primary/60">
                            Aucune actualité pour le moment.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article) => (
                                <Link
                                    key={article.slug}
                                    href={`/articles/${article.slug}`}
                                    className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-primary/10"
                                >
                                    {article.image && (
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                    )}

                                    {/* flou progressif en bas, qui monte au survol pour la description */}
                                    <div
                                        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 backdrop-blur-lg transition-[height] duration-500 ease-out group-hover:h-4/5"
                                        style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
                                    />

                                    {/* assombrissement pour la lisibilité */}
                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-[height] duration-500 ease-out group-hover:h-4/5" />

                                    {/* date, titre, description au survol, flèche */}
                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                                        <div className="min-w-0">
                                            <p className="mb-2 font-brown-rosemary text-base text-goldd">
                                                {article.date}
                                            </p>

                                            <h2 className="line-clamp-3 text-xl font-semibold leading-snug text-white">
                                                {article.title}
                                            </h2>

                                            {article.content[0] && (
                                                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                                                    <div className="overflow-hidden">
                                                        <p className="line-clamp-3 pt-3 text-base leading-relaxed text-white/85">
                                                            {article.content[0]}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <span className="flex size-12 shrink-0 translate-y-2 items-center justify-center rounded-full border border-white/70 text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:bg-white group-hover:text-primary group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                                            <ArrowUpRight className="size-5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </MaxWidthWrapper>
            </div>
        </div>
    )
}

export default page
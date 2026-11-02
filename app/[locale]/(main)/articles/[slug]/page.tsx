import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getArticleBySlug, getArticles, strapiMedia } from '@/lib/strapi'
import { getTranslations } from 'next-intl/server'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const heroMask = 'linear-gradient(to top, black 30%, transparent 100%)'
const cardMask = 'linear-gradient(to top, black 40%, transparent 100%)'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { slug, locale } = await params
    const article = await getArticleBySlug(slug, locale)
    if (!article) return {}
    return {
        title: `${article.title} | CERADD`,
        description: article.content[0]?.slice(0, 160),
    }
}

export default async function ArticleDetailPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { slug, locale } = await params
    const t = await getTranslations({ locale, namespace: 'ArticleDetail' })

    const [current, all] = await Promise.all([
        getArticleBySlug(slug, locale),
        getArticles(locale),
    ])

    if (!current) notFound()

    const recent = all.filter((article) => article.slug !== current.slug).slice(0, 3)

    return (
        <div className="bg-white">
            <div className="relative flex min-h-[30rem] items-end overflow-hidden md:min-h-[32rem]">
                <img
                    src={current.image || '/images/hero1.jpg'}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent" />
                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 backdrop-blur-md"
                    style={{ maskImage: heroMask, WebkitMaskImage: heroMask }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                <MaxWidthWrapper className="relative px-6 pb-8 pt-36 md:pb-12">
                    <p className="mb-2 font-brown-rosemary text-base text-cream md:text-lg">{current.date}</p>
                    <h1 className="max-w-3xl text-2xl font-semibold leading-snug text-white md:text-4xl mb-4">
                        {current.title}
                    </h1>

                    {/* Section Auteurs (Avatar Shadcn + Nom) */}
                    {current.authors && current.authors.length > 0 && (
                        <div className="flex flex-wrap items-center gap-4 mt-4">
                            {current.authors.map((author: any, idx: number) => {
                                const authorName = author.name ?? author.attributes?.name ?? "CERADD"
                                const authorAvatar = strapiMedia(author.avatar?.url ?? author.attributes?.avatar?.data?.attributes?.url)
                                const initials = authorName
                                    .split(' ')
                                    .map((n: string) => n[0])
                                    .join('')
                                    .toUpperCase()
                                    .slice(0, 2)

                                return (
                                    <div key={idx} className="flex items-center gap-3 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                                        <Avatar className="size-8 border border-white/20">
                                            <AvatarImage src={authorAvatar} alt={authorName} />
                                            <AvatarFallback className="bg-primary text-white text-xs">{initials}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm font-medium text-white">{authorName}</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </MaxWidthWrapper>
            </div>

            <div className="pb-24 pt-10 md:pt-12">
                <MaxWidthWrapper className="px-6">
                    <Link
                        href={`/${locale}/articles`}
                        className="inline-flex items-center gap-2 text-primary transition-colors hover:text-goldd"
                    >
                        <ArrowLeft size={18} />
                        {t('backToArticles')}
                    </Link>

                    <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
                        <article className="flex max-w-3xl flex-col gap-6 text-lg leading-relaxed text-neutral-700 text-justify md:leading-relaxed">
                            {current.content.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </article>

                        {recent.length > 0 && (
                            <aside className="lg:sticky lg:top-28 lg:self-start">
                                <h2 className="mb-6 font-brown-rosemary text-lg font-semibold text-goldd">
                                    {t('recentTitle')}
                                </h2>

                                <div className="flex flex-col gap-5">
                                    {recent.map((article) => (
                                        <Link
                                            key={article.slug}
                                            href={`/${locale}/articles/${article.slug}`}
                                            className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-primary/10"
                                        >
                                            {article.image && (
                                                <img
                                                    src={article.image}
                                                    alt={article.title}
                                                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                                                />
                                            )}
                                            <div
                                                className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 backdrop-blur-lg"
                                                style={{ maskImage: cardMask, WebkitMaskImage: cardMask }}
                                            />
                                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                                                <div className="min-w-0">
                                                    <p className="mb-1.5 font-brown-rosemary text-sm text-white">
                                                        {article.date}
                                                    </p>
                                                    <h3 className="line-clamp-3 text-lg font-semibold leading-snug text-white">
                                                        {article.title}
                                                    </h3>
                                                </div>
                                                <span className="flex size-11 shrink-0 translate-y-2 items-center justify-center rounded-full border border-white/70 text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:bg-white group-hover:text-primary group-hover:opacity-100">
                                                    <ArrowUpRight className="size-5" />
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </aside>
                        )}
                    </div>
                </MaxWidthWrapper>
            </div>
        </div>
    )
}
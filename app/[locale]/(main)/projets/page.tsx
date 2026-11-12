
import { Suspense } from 'react'
import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import { redirect } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getProjectsPage } from '@/lib/strapi'
import { getTranslations } from 'next-intl/server'

const PAGE_SIZE = 9
const fadeMask = 'linear-gradient(to top, black 40%, transparent 100%)'

const getPageList = (current: number, total: number): (number | 'dots')[] => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

    const sorted = Array.from(new Set([1, total, current - 1, current, current + 1]))
        .filter((p) => p >= 1 && p <= total)
        .sort((a, b) => a - b)

    const result: (number | 'dots')[] = []

    sorted.forEach((p, i) => {
        if (i > 0 && p - sorted[i - 1] > 1) result.push('dots')
        result.push(p)
    })

    return result
}

const ProjectsGridSkeleton = () => (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
            <div
                key={i}
                className="relative aspect-[4/5] animate-pulse overflow-hidden rounded-xl bg-primary/10"
            >
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6">
                    <div className="h-4 w-1/3 rounded bg-primary/15" />
                    <div className="h-5 w-full rounded bg-primary/15" />
                    <div className="h-5 w-2/3 rounded bg-primary/15" />
                </div>
            </div>
        ))}
    </div>
)

async function ProjectsGrid({
    locale,
    page,
}: {
    locale: string
    page: number
}) {
    const t = await getTranslations({ locale, namespace: 'ProjectsList' })
    const { projects, pagination } = await getProjectsPage(locale, page, PAGE_SIZE)

    if (pagination.pageCount > 0 && page > pagination.pageCount) {
        redirect(`/${locale}/projects?page=${pagination.pageCount}`)
    }

    if (projects.length === 0) {
        return (
            <p className="rounded-xl bg-primary/5 p-10 text-center text-primary/60">
                {t('noProjects')}
            </p>
        )
    }

    const pages = getPageList(pagination.page, pagination.pageCount)
    const hrefFor = (n: number) => `/${locale}/projects?page=${n}`
    const hasPrev = pagination.page > 1
    const hasNext = pagination.page < pagination.pageCount

    const arrowClass =
        'flex size-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors'

    return (
        <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <article
                        key={project.slug}
                        className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-primary/10"
                    >
                        {project.image && (
                            <img
                                src={project.image}
                                alt={project.title}
                                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        )}

                        <div
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 backdrop-blur-lg transition-[height] duration-500 ease-out group-hover:h-4/5"
                            style={{
                                maskImage: fadeMask,
                                WebkitMaskImage: fadeMask,
                            }}
                        />

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-[height] duration-500 ease-out group-hover:h-4/5" />

                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                            <div className="min-w-0">
                                <p className="mb-2 font-brown-rosemary text-base text-goldd">
                                    {project.date}
                                </p>

                                <h2 className="line-clamp-3 text-xl font-semibold leading-snug text-white">
                                    {project.title}
                                </h2>

                                {project.description && (
                                    <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                                        <div className="overflow-hidden">
                                            <p className="line-clamp-3 pt-3 text-base leading-relaxed text-white/85">
                                                {project.description}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <span className="flex size-12 shrink-0 translate-y-2 items-center justify-center rounded-full border border-white/70 text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:bg-white group-hover:text-primary group-hover:opacity-100">
                                <ArrowUpRight className="size-5" />
                            </span>
                        </div>
                    </article>
                ))}
            </div>

            {pagination.pageCount > 1 && (
                <nav
                    className="mt-12 flex items-center justify-center gap-2"
                    aria-label="Pagination"
                >
                    {hasPrev ? (
                        <a
                            href={hrefFor(pagination.page - 1)}
                            aria-label={t('previous')}
                            className={`${arrowClass} hover:bg-primary/10`}
                        >
                            <ArrowLeft className="size-4" />
                        </a>
                    ) : (
                        <span aria-disabled className={`${arrowClass} opacity-40`}>
                            <ArrowLeft className="size-4" />
                        </span>
                    )}

                    {pages.map((p, i) =>
                        p === 'dots' ? (
                            <span key={`dots-${i}`} className="px-1 text-primary/50">
                                …
                            </span>
                        ) : (
                            <a
                                key={p}
                                href={hrefFor(p)}
                                aria-current={p === pagination.page ? 'page' : undefined}
                                className={`flex size-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                                    p === pagination.page
                                        ? 'bg-primary text-white'
                                        : 'border border-primary/20 text-primary hover:bg-primary/10'
                                }`}
                            >
                                {p}
                            </a>
                        )
                    )}

                    {hasNext ? (
                        <a
                            href={hrefFor(pagination.page + 1)}
                            aria-label={t('next')}
                            className={`${arrowClass} hover:bg-primary/10`}
                        >
                            <ArrowRight className="size-4" />
                        </a>
                    ) : (
                        <span aria-disabled className={`${arrowClass} opacity-40`}>
                            <ArrowRight className="size-4" />
                        </span>
                    )}
                </nav>
            )}
        </>
    )
}

export default async function ProjectsListPage({
    params,
    searchParams,
}: {
    params: Promise<{ locale: string }>
    searchParams: Promise<{ page?: string }>
}) {
    const { locale } = await params
    const { page } = await searchParams

    const currentPage = Math.max(1, parseInt(page ?? '1', 10) || 1)

    const t = await getTranslations({
        locale,
        namespace: 'ProjectsList',
    })

    return (
        <div className="bg-white">
            <div className="relative flex h-[30vh] items-end overflow-hidden">
                <img
                    src="/images/tree-cream.svg"
                    alt=""
                    aria-hidden
                    className="m-tree pointer-events-none absolute z-10 -bottom-60 right-10 w-1/2 max-w-xl select-none opacity-10"
                />

                <div className="absolute inset-0 bg-rust" />

                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 backdrop-blur-lg"
                    style={{
                        maskImage: fadeMask,
                        WebkitMaskImage: fadeMask,
                    }}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                <MaxWidthWrapper className="relative px-6 pb-10 pt-32 md:pb-14">
                    <h3 className="text-white">{t('title')}</h3>
                </MaxWidthWrapper>
            </div>

            <MaxWidthWrapper className="px-6 py-16">
                <Suspense
                    key={currentPage}
                    fallback={<ProjectsGridSkeleton />}
                >
                    <ProjectsGrid locale={locale} page={currentPage} />
                </Suspense>
            </MaxWidthWrapper>
        </div>
    )
}

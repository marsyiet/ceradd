import MaxWidthWrapper from '@/components/custom/max-width-wrapper'
import ProjectCarousel from '@/components/custom/project-carousel'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getProjectBySlug } from '@/lib/strapi'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { slug, locale } = await params
    const project = await getProjectBySlug(slug, locale)
    if (!project) return {}
    return {
        title: `${project.title} | CERADD`,
        description: project.description.slice(0, 160),
    }
}

const TextSection = ({ title, text }: { title: string; text: string }) => {
    if (!text) return null

    return (
        <section className="flex max-w-3xl flex-col gap-4">
            <h2 className="text-2xl font-semibold text-primary">{title}</h2>
            <p className="whitespace-pre-line text-justify text-lg leading-relaxed text-neutral-700">
                {text}
            </p>
        </section>
    )
}

export default async function ProjectDetailPage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}) {
    const { slug, locale } = await params
    const t = await getTranslations({ locale, namespace: 'ProjectDetail' })

    const project = await getProjectBySlug(slug, locale)

    if (!project) notFound()

    return (
        <div className="bg-white">
            <MaxWidthWrapper className="px-6 pb-16 pt-24">
                <Link
                    href={`/${locale}/projets`}
                    className="inline-flex items-center gap-2 text-primary transition-colors hover:text-goldd"
                >
                    <ArrowLeft size={18} />
                    {t('back')}
                </Link>

                <p className="mt-8 font-brown-rosemary text-base text-goldd md:text-lg">
                    {project.date}
                </p>

                <h1 className="mt-2 max-w-3xl text-2xl font-semibold leading-snug text-primary md:text-4xl">
                    {project.title}
                </h1>

                {project.description && (
                    <p className="mt-6 max-w-3xl text-justify text-lg leading-relaxed text-neutral-700">
                        {project.description}
                    </p>
                )}

                {project.images.length > 0 && (
                    <div className="mt-10">
                        <ProjectCarousel
                            images={project.images}
                            alt={project.title}
                            previousLabel={t('previous')}
                            nextLabel={t('next')}
                        />
                    </div>
                )}

                <div className="mt-14 flex flex-col gap-12">
                    <TextSection title={t('context')} text={project.context} />
                    <TextSection title={t('objectives')} text={project.objectives} />
                    <TextSection title={t('approach')} text={project.approach} />

                    {project.timeline.length > 0 && (
                        <section className="max-w-3xl">
                            <h2 className="mb-6 text-2xl font-semibold text-primary">
                                {t('timeline')}
                            </h2>

                            <ol className="relative ml-3 border-l border-primary/20">
                                {project.timeline.map((item, i) => (
                                    <li key={i} className="mb-8 ml-6 last:mb-0">
                                        <span className="absolute -left-[7px] mt-1.5 size-3 rounded-full bg-rust" />

                                        {item.date && (
                                            <p className="mb-1 text-sm font-medium text-neutral-500">
                                                {item.date}
                                            </p>
                                        )}

                                        <p className="text-lg text-neutral-700">
                                            {item.event}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    )}

                    <TextSection title={t('results')} text={project.results} />
                </div>
            </MaxWidthWrapper>
        </div>
    )
}
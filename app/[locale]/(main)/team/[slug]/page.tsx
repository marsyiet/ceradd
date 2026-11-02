import React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { team, getMemberBySlug } from "@/data/team"
import MaxWidthWrapper from "@/components/custom/max-width-wrapper"
import { getTranslations } from "next-intl/server" // <-- Import serveur

export function generateStaticParams() {
    return team.map((member) => ({ slug: member.slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string; locale: string }>
}) {
    const { slug, locale } = await params
    const member = getMemberBySlug(slug, locale)
    if (!member) return {}
    return {
        title: `${member.name} | CERADD`,
        description: member.bio.slice(0, 160),
    }
}

export default async function TeamMemberPage({
    params,
}: {
    params: Promise<{ slug: string; locale: string }>
}) {
    const { slug, locale } = await params
    const member = getMemberBySlug(slug, locale)
    const t = await getTranslations('TeamMemberPage') // <-- Attente des traductions serveur

    if (!member) notFound()

    const paragraphs = member.bio.split("\n\n")

    return (
        <main className="bg-white px-4 md:px-8">
            <MaxWidthWrapper>
                <div className="pt-16 ">
                    <Link
                        href={`/${locale}#equipe`}
                        className="mb-12 inline-flex items-center gap-2 text-lg text-primary transition-colors hover:text-goldd"
                    >
                        <ArrowLeft size={16} />
                        {t('backToTeam')}
                    </Link>

                    <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
                        <div className="md:sticky md:top-28 md:self-start">
                            <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-border">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-8">
                            <div className="flex flex-col gap-3">
                                <h5 className="font-brown-rosemary font-semibold uppercase text-goldd">
                                    {member.role}
                                </h5>
                                <h1 className="text-primary">{member.name}</h1>
                            </div>

                            <div className="flex flex-col gap-5 leading-relaxed text-justify text-primary/80">
                                {paragraphs.map((paragraph, i) => (
                                    <p key={i} className="text-lg">{paragraph}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>
        </main>
    )
}
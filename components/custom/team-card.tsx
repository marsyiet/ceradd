"use client"

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

type TeamCardProps = {
    slug: string
    name: string
    role: string
    bio: string
    image: string
}

const fadeMask = 'linear-gradient(to top, black 35%, transparent 100%)'

const TeamCard = ({ slug, name, role, bio, image }: TeamCardProps) => {
    const locale = useLocale()
    const t = useTranslations('TeamCard')
    const rootRef = useRef<HTMLAnchorElement>(null)
    const blurRef = useRef<HTMLDivElement>(null)
    const shadeRef = useRef<HTMLDivElement>(null)
    const extraRef = useRef<HTMLDivElement>(null)
    const badgeRef = useRef<HTMLDivElement>(null)
    const tlRef = useRef<gsap.core.Timeline | null>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const items = gsap.utils.toArray<HTMLElement>('.reveal-item')

            tlRef.current = gsap
                .timeline({ paused: true, defaults: { ease: 'power3.out' } })
                // le dégradé de flou monte et s'intensifie
                .to(blurRef.current, { height: '85%', duration: 0.7 }, 0)
                .to(shadeRef.current, { opacity: 1, duration: 0.7 }, 0)
                // la bio se déplie
                .fromTo(extraRef.current, { height: 0 }, { height: 'auto', duration: 0.6 }, 0)
                .from(items, { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.5 }, 0.2)
                // le bouton apparaît uniquement au survol
                .fromTo(
                    badgeRef.current,
                    { autoAlpha: 0, scale: 0.5, rotate: -45 },
                    { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' },
                    0.1
                )
        }, rootRef)

        return () => ctx.revert()
    }, [])

    return (
        <Link
            ref={rootRef}
            href={`/${locale}/team/${slug}`}
            onMouseEnter={() => tlRef.current?.timeScale(1).play()}
            onMouseLeave={() => tlRef.current?.timeScale(1.4).reverse()}
            className='group relative block aspect-[3/5] shrink-0 snap-start overflow-hidden rounded-xl'
        >
            <img
                src={image}
                alt={name}
                className='absolute inset-0 size-full object-cover'
            />

            {/* flou progressif en bas */}
            <div
                ref={blurRef}
                className='pointer-events-none absolute inset-x-0 bottom-0 h-[45%] backdrop-blur-xl'
                style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
            />

            {/* assombrissement progressif pour la lisibilité */}
            <div
                ref={shadeRef}
                className='pointer-events-none absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70'
            />

            {/* flèche, visible uniquement au survol */}
            <div
                ref={badgeRef}
                className='invisible absolute right-5 top-5 z-20 flex size-12 items-center justify-center rounded-full bg-white/90 text-primary backdrop-blur-md'
            >
                <ArrowUpRight className='size-5' />
            </div>

            {/* texte posé directement sur le flou */}
            <div className='absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-6'>
                <h5 className='font-brown-rosemary font-semibold text-goldd'>
                    {role}
                </h5>
                <h4 className='text-xl leading-snug text-white'>{name}</h4>

                <div ref={extraRef} className='h-0 overflow-hidden'>
                    <p className='reveal-item line-clamp-5 pt-2 text-sm leading-relaxed text-white/85'>
                        {bio}
                    </p>
                    <div className='reveal-item flex items-center gap-1.5 pt-3 text-sm font-medium text-white'>
                        {t('readMore')}
                        <ArrowUpRight className='size-4' />
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default TeamCard
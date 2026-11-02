"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '../ui/button'
import MaxWidthWrapper from './max-width-wrapper'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronDown } from 'lucide-react'
import LanguageSwitcher from './Language-swither'
import { useTranslations } from 'next-intl'

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337'

type Actualite = {
    id: string
    slug: string
    title: string
    date: string
    image: string
}

// les médias Strapi sont relatifs en local, absolus avec Cloudinary ou S3
const mediaUrl = (url?: string) => {
    if (!url) return ""
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`
}

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

type NavbarProps = {
    className: string
    // true : navbar transparente, texte et logo blancs, fond blanc au scroll
    // false (défaut) : navbar blanche, texte et logo sombres dès le départ
    effect?: boolean
}

const Navbar = ({ className, effect = false }: NavbarProps) => {
    const t = useTranslations('Navbar')
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    // null : chargement en cours, tableau vide : rien à afficher ou erreur
    const [actualites, setActualites] = useState<Actualite[] | null>(null)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
            setMenuOpen(false)
            setMobileOpen(false)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // les 3 dernières actualités depuis Strapi
    useEffect(() => {
        const controller = new AbortController()

        const load = async () => {
            try {
                const res = await fetch(
                    `${STRAPI_URL}/api/articles?populate[cover]=true&sort=publishedAt:desc&pagination[limit]=3`,
                    { signal: controller.signal }
                )
                if (!res.ok) throw new Error(String(res.status))
                const json = await res.json()
                setActualites(
                    (json.data ?? []).map((item: any) => ({
                        id: item.documentId ?? String(item.id),
                        slug: item.slug,
                        title: item.title,
                        date: formatDate(item.publishedAt),
                        image: mediaUrl(item.cover?.url),
                    }))
                )
            } catch {
                if (!controller.signal.aborted) setActualites([])
            }
        }

        load()
        return () => controller.abort()
    }, [])

    const showWhite = !effect || scrolled || menuOpen || mobileOpen

    return (
        <nav className={cn('w-full z-100', className)}>
            <div
                onMouseLeave={() => setMenuOpen(false)}
                className='relative w-full'
            >
                <div
                    className={cn(
                        'absolute inset-0 bg-white w-full border transition-opacity -z-10',
                        showWhite ? 'opacity-100' : 'opacity-0'
                    )}
                />

                <MaxWidthWrapper className='flex items-center justify-between md:grid md:grid-cols-3 gap-4 py-2!'>
                    {/* lien desktop uniquement */}
                    <div
                        className={cn(
                            'hidden md:flex items-center gap-8 transition-colors duration-300',
                            showWhite ? 'text-primary' : 'text-cream'
                        )}
                    >
                        <ul className='flex items-center gap-8'>
                            <li
                                onMouseEnter={() => setMenuOpen(true)}
                                className='flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity'
                            >
                                <Link href="/articles">{t('news')}</Link>
                                <ChevronDown
                                    size={14}
                                    className={cn('transition-transform duration-200', menuOpen && 'rotate-180')}
                                />
                            </li>
                        </ul>
                    </div>

                    {/* logo + texte, toujours visible, couleur adaptée au fond */}
                    <a href="/">
                        <div className='flex items-center gap-2 md:justify-center md:w-full'>
                            <img
                                src={showWhite ? '/logos/ceradd.svg' : '/logos/ceradd-blanc.svg'}
                                alt='Logo CERADD'
                                className='h-8 w-auto'
                            />
                            <p
                                className={cn(
                                    'font-bold text-lg whitespace-nowrap transition-colors duration-300',
                                    showWhite ? 'text-primary' : 'text-white'
                                )}
                            >
                                CERADD
                            </p>
                        </div>
                    </a>

                    {/* langue + bouton desktop + hamburger mobile */}
                    <div className='flex items-center gap-4 md:justify-end'>
                        <LanguageSwitcher
                            className={cn('transition-colors duration-300', showWhite ? 'text-primary' : 'text-cream')}
                        />

                        <a href="/volontaire">
                            <Button
                                size={"sm"}
                                variant={showWhite ? "default" : "outline"}
                                className={cn(
                                    'hidden sm:inline-flex transition-colors duration-300',
                                    showWhite ? "bg-primary text-primary-foreground" : "bg-transparent text-cream"
                                )}
                            >
                                {t('becomeVolunteer')}
                            </Button>
                        </a>

                        <button
                            onClick={() => setMobileOpen((v) => !v)}
                            className={cn('md:hidden transition-colors duration-300', showWhite ? 'text-primary' : 'text-cream')}
                            aria-label={t('menuAria')}
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </MaxWidthWrapper>

                {/* mega menu desktop */}
                <div
                    className={cn(
                        'relative hidden md:grid transition-all duration-300 ease-out',
                        menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                >
                    <div className='overflow-hidden'>
                        <div className='border-t border-primary/10'>
                            <MaxWidthWrapper className='py-6'>
                                <div className='flex flex-col gap-6'>
                                    {actualites === null && (
                                        <div className='grid grid-cols-3 gap-4'>
                                            {[0, 1, 2].map((i) => (
                                                <div key={i} className='flex items-center gap-4 p-2'>
                                                    <div className='size-28 shrink-0 animate-pulse rounded-lg bg-primary/10' />
                                                    <div className='flex-1 space-y-2'>
                                                        <div className='h-3 w-1/3 animate-pulse rounded-lg bg-primary/10' />
                                                        <div className='h-4 w-full animate-pulse rounded-lg bg-primary/10' />
                                                        <div className='h-4 w-2/3 animate-pulse rounded-lg bg-primary/10' />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {actualites && actualites.length > 0 && (
                                        <div className='grid grid-cols-3 gap-4'>
                                            {actualites.map((actu) => (
                                                <Link
                                                    key={actu.id}
                                                    href={`/articles/${actu.slug}`}
                                                    className='group flex items-center gap-4 rounded-xl overflow-hidden p-4 hover:bg-cream transition-colors'
                                                >
                                                    {actu.image && (
                                                        <div className='size-28 shrink-0 overflow-hidden rounded-lg'>
                                                            <img
                                                                src={actu.image}
                                                                alt={actu.title}
                                                                className='h-full w-full object-cover'
                                                            />
                                                        </div>
                                                    )}
                                                    <div className='min-w-0'>
                                                        <p className='text-sm text-goldd mb-1'>{actu.date}</p>
                                                        <p className='leading-snug line-clamp-3 text-sm text-primary'>
                                                            {actu.title}
                                                        </p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {actualites && actualites.length === 0 && (
                                        <p className='text-sm text-primary/60'>
                                            {t('noNews')}
                                        </p>
                                    )}

                                    <Link href="/articles" className='w-fit'>
                                        <Button size={"sm"} variant={"default"} className='bg-primary text-primary-foreground'>
                                            {t('viewMore')}
                                        </Button>
                                    </Link>
                                </div>
                            </MaxWidthWrapper>
                        </div>
                    </div>
                </div>

                {/* menu mobile */}
                <div
                    className={cn(
                        'relative grid md:hidden transition-all duration-300 ease-out',
                        mobileOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                >
                    <div className='overflow-hidden'>
                        <div className='border-t border-primary/10 text-primary'>
                            <MaxWidthWrapper className='py-6 flex flex-col gap-6'>
                                <Link href="/articles" className='font-medium'>{t('news')}</Link>
                                <a href="/volontaire">
                                    <Button size={"sm"} variant={"default"} className='bg-primary text-primary-foreground w-full'>
                                        {t('becomeVolunteer')}
                                    </Button>
                                </a>
                            </MaxWidthWrapper>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
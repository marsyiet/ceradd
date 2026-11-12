"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '../ui/button'
import MaxWidthWrapper from './max-width-wrapper'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import LanguageSwitcher from './Language-swither'
import { useLocale, useTranslations } from 'next-intl'

type NavbarProps = {
    className: string
    // true : navbar transparente, texte et logo blancs, fond blanc au scroll
    // false (défaut) : navbar blanche, texte et logo sombres dès le départ
    effect?: boolean
}

const Navbar = ({ className, effect = false }: NavbarProps) => {
    const t = useTranslations('Navbar')
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [publicationsOpen, setPublicationsOpen] = useState(false)
    const locale = useLocale()
    const pathname = usePathname()

    // Vérifie si on est sur une page de détail d'article (ex: /fr/articles/mon-slug)
    const isArticleDetailPage = pathname.includes('/articles/') && pathname.split('/').length > 3

    const closeMobile = () => {
        setMobileOpen(false)
        setPublicationsOpen(false)
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
            setMobileOpen(false)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Ferme le menu mobile à chaque changement de page
    useEffect(() => {
        closeMobile()
    }, [pathname])

    const showWhite = !effect || scrolled || mobileOpen

    return (
        <nav className={cn('w-full z-100', className)}>
            <div className='relative w-full'>
                <div
                    className={cn(
                        'absolute inset-0 bg-white w-full border transition-opacity -z-10',
                        showWhite ? 'opacity-100' : 'opacity-0'
                    )}
                />

                {/* fond assombri derrière le menu mobile, un clic le ferme */}
                <div
                    onClick={closeMobile}
                    className={cn(
                        'fixed inset-0 bg-black/30 backdrop-blur-sm md:hidden transition-opacity duration-300 -z-20',
                        mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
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
                            <li>
                                <Link href={`/${locale}/articles`}>{t('news')}</Link>
                            </li>

                            {/* menu Publications avec sous menus */}
                            <li className='relative group'>
                                <button type='button' className='flex items-center gap-1 cursor-pointer'>
                                    {t('publications')}
                                    <ChevronDown
                                        size={16}
                                        className='transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180'
                                    />
                                </button>
                                <div className='absolute left-0 top-full pt-3 hidden group-hover:block group-focus-within:block'>
                                    <ul className='min-w-48 rounded-md border bg-white py-2 shadow-md text-primary'>
                                        <li>
                                            <Link href='#' className='block px-4 py-2 hover:bg-primary/5'>{t('reports')}</Link>
                                        </li>
                                        <li>
                                            <Link href='#' className='block px-4 py-2 hover:bg-primary/5'>{t('notes')}</Link>
                                        </li>
                                        <li>
                                            <Link href='#' className='block px-4 py-2 hover:bg-primary/5'>{t('multimedia')}</Link>
                                        </li>
                                    </ul>
                                </div>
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
                        {/* Masqué sur la page de détail d'article */}
                        {!isArticleDetailPage && (
                            <LanguageSwitcher
                                className={cn('transition-colors duration-300', showWhite ? 'text-primary' : 'text-cream')}
                            />
                        )}

                        <a href={`/${locale}/volontaire`}>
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
                            aria-expanded={mobileOpen}
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </MaxWidthWrapper>

                {/* menu mobile */}
                <div
                    className={cn(
                        'relative grid md:hidden transition-all duration-300 ease-out',
                        mobileOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                >
                    <div className='overflow-hidden'>
                        <div className='rounded-b-3xl bg-white border-t border-primary/10 text-primary shadow-xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto'>
                            <MaxWidthWrapper className='pt-2 pb-6 flex flex-col'>
                                <Link
                                    href={`/${locale}/articles`}
                                    onClick={closeMobile}
                                    className='flex items-center justify-between py-4 text-xl font-semibold border-b border-primary/10'
                                >
                                    {t('news')}
                                    <ChevronRight size={20} className='text-primary/40' />
                                </Link>

                                {/* Publications avec sous menus */}
                                <div className='border-b border-primary/10'>
                                    <button
                                        type='button'
                                        onClick={() => setPublicationsOpen((v) => !v)}
                                        className='flex items-center justify-between w-full py-4 text-xl font-semibold'
                                        aria-expanded={publicationsOpen}
                                    >
                                        {t('publications')}
                                        <ChevronDown
                                            size={20}
                                            className={cn(
                                                'text-primary/40 transition-transform duration-300',
                                                publicationsOpen && 'rotate-180'
                                            )}
                                        />
                                    </button>
                                    <div
                                        className={cn(
                                            'grid transition-all duration-300 ease-out',
                                            publicationsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                        )}
                                    >
                                        <div className='overflow-hidden'>
                                            <div className='flex flex-col gap-1 pb-3 pl-4 ml-1 border-l-2 border-primary/15'>
                                                <Link href="#" onClick={closeMobile} className='py-2.5 text-base text-primary/70 active:text-primary'>{t('reports')}</Link>
                                                <Link href="#" onClick={closeMobile} className='py-2.5 text-base text-primary/70 active:text-primary'>{t('notes')}</Link>
                                                <Link href="#" onClick={closeMobile} className='py-2.5 text-base text-primary/70 active:text-primary'>{t('multimedia')}</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <a href={`/${locale}/volontaire`} onClick={closeMobile} className='mt-6'>
                                    <Button size={"lg"} variant={"default"} className='bg-primary text-primary-foreground w-full rounded-full'>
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
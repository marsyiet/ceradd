"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '../ui/button'
import MaxWidthWrapper from './max-width-wrapper'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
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
    const locale = useLocale()
    const pathname = usePathname()

    // Vérifie si on est sur une page de détail d'article (ex: /fr/articles/mon-slug)
    const isArticleDetailPage = pathname.includes('/articles/') && pathname.split('/').length > 3

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
            setMobileOpen(false)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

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
                        <div className='border-t border-primary/10 text-primary'>
                            <MaxWidthWrapper className='py-6 flex flex-col gap-6'>
                                <Link href="/articles" className='font-medium'>{t('news')}</Link>
                                <a href={`/${locale}/volontaire`}>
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
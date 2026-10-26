"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '../ui/button'
import MaxWidthWrapper from './max-width-wrapper'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronDown } from 'lucide-react'
import { useRouter } from 'next/navigation'

type MegaMenuKey = "articles" | "stories"

const storiesPreview = [
    { title: "À Ngaoundéré, une coopérative agricole change de visage", category: "Terrain", image: "/images/hero.jpg" },
    { title: "Le parcours d'une jeune chercheuse formée par le CERADD", category: "Portrait", image: "/images/hero.jpg" },
    { title: "Collectivités et données : une collaboration inédite", category: "Étude de cas", image: "/images/hero.jpg" },
]

const articlesPreview = [
    { title: "Genre et sécurisation foncière dans le Noun : dynamiques d'exclusion et stratégies d'accès des femmes rurales", category: "2 étudiants, un territoire" },
    { title: "Mutations agraires et dynamiques de genre en milieu rural", category: "Recherche appliquée" },
    { title: "Rapport d'activité du CERADD — juin à décembre 2026", category: "Rapport semestriel" },
]

const megaMenuLabels: Record<MegaMenuKey, string> = {
    articles: "Articles",
    stories: "Stories",
}

type NavbarProps = {
    className: string
    // true : navbar transparente, texte et logo blancs, fond blanc au scroll
    // false (défaut) : navbar blanche, texte et logo sombres dès le départ
    effect?: boolean
}

const Navbar = ({ className, effect = false }: NavbarProps) => {
    const [scrolled, setScrolled] = useState(false)
    const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>(null)
    const [mobileOpen, setMobileOpen] = useState(false)

    const router = useRouter()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
            setActiveMenu(null)
            setMobileOpen(false)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const showWhite = !effect || scrolled || activeMenu !== null || mobileOpen

    return (
        <nav className={cn('w-full z-100', className)}>
            <div
                onMouseLeave={() => setActiveMenu(null)}
                className='relative w-full'
            >
                <div
                    className={cn(
                        'absolute inset-0 bg-white w-full border transition-opacity duration-300 -z-10',
                        showWhite ? 'opacity-100' : 'opacity-0'
                    )}
                />

                <MaxWidthWrapper className='flex items-center justify-between md:grid md:grid-cols-3 gap-4 py-2!'>
                    {/* liens desktop uniquement */}
                    <div
                        className={cn(
                            'hidden md:flex items-center gap-8 transition-colors duration-300',
                            showWhite ? 'text-primary' : 'text-cream'
                        )}
                    >
                        <ul className='flex items-center gap-8'>
                            <li
                                onMouseEnter={() => setActiveMenu(null)}
                                className='cursor-pointer hover:opacity-70 transition-opacity'
                                onClick={()=> router.push("/articles")}
                            >
                                Actualités
                            </li>
                            {(Object.keys(megaMenuLabels) as MegaMenuKey[]).map((key) => (
                                <li
                                    key={key}
                                    onMouseEnter={() => setActiveMenu(key)}
                                    className='flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity'
                                >
                                    {megaMenuLabels[key]}
                                    <ChevronDown
                                        size={14}
                                        className={cn('transition-transform duration-200', activeMenu === key && 'rotate-180')}
                                    />
                                </li>
                            ))}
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

                    {/* bouton desktop + hamburger mobile */}
                    <div className='flex items-center gap-4 md:justify-end'>
                        <a href="/volontaire">
                            <Button
                                size={"sm"}
                                variant={showWhite ? "default" : "outline"}
                                className={cn(
                                    'hidden sm:inline-flex transition-colors duration-300 rounded-sm',
                                    showWhite ? "bg-primary text-primary-foreground" : "bg-transparent text-cream"
                                )}
                            >
                                Devenir volontaire
                            </Button>
                        </a>

                        <button
                            onClick={() => setMobileOpen((v) => !v)}
                            className={cn('md:hidden transition-colors duration-300', showWhite ? 'text-primary' : 'text-cream')}
                            aria-label='Menu'
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </MaxWidthWrapper>

                {/* mega menu desktop */}
                <div
                    className={cn(
                        'relative hidden md:grid transition-all duration-300 ease-out',
                        activeMenu ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                >
                    <div className='overflow-hidden'>
                        <div className={cn('border-t', showWhite ? 'border-primary/10' : 'border-cream/10')}>
                            <MaxWidthWrapper className='py-6'>
                                {activeMenu === "stories" && (
                                    <div className='grid grid-cols-3 gap-4'>
                                        {storiesPreview.map((story) => (
                                            <Link
                                                key={story.title}
                                                href="#stories"
                                                className='group flex items-center gap-4 rounded overflow-hidden p-2 hover:bg-accent transition-colors'
                                            >
                                                <div className='w-40 h-40 shrink-0 overflow-hidden rounded'>
                                                    <img
                                                        src={story.image}
                                                        alt={story.title}
                                                        className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-500'
                                                    />
                                                </div>
                                                <div className='min-w-0'>
                                                    <p className='text-sm text-goldd uppercase tracking-wide mb-1'>{story.category}</p>
                                                    <p className={cn('leading-snug line-clamp-3 text-muted-foreground text-sm', showWhite ? 'text-primary' : 'text-cream')}>
                                                        {story.title}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}

                                {activeMenu === "articles" && (
                                    <div className='grid grid-cols-3 gap-4'>
                                        {articlesPreview.map((article) => (
                                            <Link
                                                key={article.title}
                                                href="#articles"
                                                className='rounded p-3 hover:bg-accent transition-colors'
                                            >
                                                <p className='text-sm text-rust uppercase tracking-wide mb-1.5'>{article.category}</p>
                                                <p className={cn('leading-snug line-clamp-2', showWhite ? 'text-primary' : 'text-cream')}>
                                                    {article.title}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                )}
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
                        <div className={cn('border-t', showWhite ? 'border-primary/10 text-primary' : 'border-cream/10 text-cream')}>
                            <MaxWidthWrapper className='py-6 flex flex-col gap-6'>
                                <Link href="#communaute" className='font-medium'>Communauté</Link>
                                <Link href="#stories" className='font-medium'>Stories</Link>
                                <Link href="#articles" className='font-medium'>Articles</Link>
                                <a href="/volontaire">
                                    <Button size={"sm"} variant={"default"} className='bg-primary text-primary-foreground w-full'>
                                        Devenir volontaire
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
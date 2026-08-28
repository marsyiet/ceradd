"use client"

import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const ScrollToTop = () => {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 500)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

    return (
        <button
            onClick={scrollToTop}
            aria-label="Remonter en haut de la page"
            className={`fixed bottom-6 right-6 z-40 size-12 flex items-center justify-center rounded-full bg-goldd text-white shadow-lg transition-all duration-300 ${visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
        >
            <ArrowUp size={20} />
        </button>
    )
}

export default ScrollToTop
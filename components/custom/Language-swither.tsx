"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Check, ChevronDown, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

const LOCALES = [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
] as const

type Locale = (typeof LOCALES)[number]["code"]

const isLocale = (value: string): value is Locale => LOCALES.some((l) => l.code === value)

type LanguageSwitcherProps = {
    className?: string
}

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    const segments = pathname.split("/")
    const hasLocale = isLocale(segments[1] ?? "")
    const current: Locale = hasLocale ? (segments[1] as Locale) : "fr"

    // même page, autre langue
    const rest = (hasLocale ? segments.slice(2) : segments.slice(1)).filter(Boolean)
    const hrefFor = (code: Locale) => `/${code}${rest.length ? `/${rest.join("/")}` : ""}`

    useEffect(() => {
        setOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!open) return

        const onMouseDown = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false)
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }

        document.addEventListener("mousedown", onMouseDown)
        document.addEventListener("keydown", onKeyDown)
        return () => {
            document.removeEventListener("mousedown", onMouseDown)
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [open])

    return (
        <div ref={ref} className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label="Langue"
                className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70",
                    className
                )}
            >
                <Globe size={16} />
                {current.toUpperCase()}
                <ChevronDown
                    size={14}
                    className={cn("transition-transform duration-200", open && "rotate-180")}
                />
            </button>

            <div
                className={cn(
                    "absolute right-0 top-full z-50 mt-3 min-w-40 origin-top-right rounded-xl border border-primary/10 bg-white p-1 shadow-lg transition duration-150",
                    open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
                )}
            >
                {LOCALES.map(({ code, label }) => (
                    <Link
                        key={code}
                        href={hrefFor(code)}
                        hrefLang={code}
                        onClick={() => setOpen(false)}
                        aria-current={current === code}
                        className={cn(
                            "flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm text-primary transition-colors hover:bg-cream",
                            current === code && "font-semibold"
                        )}
                    >
                        {label}
                        {current === code && <Check size={14} />}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default LanguageSwitcher
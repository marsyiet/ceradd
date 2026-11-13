'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ProjectCarousel({
    images,
    alt,
    previousLabel,
    nextLabel,
}: {
    images: string[]
    alt: string
    previousLabel: string
    nextLabel: string
}) {
    const [index, setIndex] = useState(0)

    if (images.length === 0) return null

    const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)
    const next = () => setIndex((i) => (i + 1) % images.length)

    const buttonClass =
        'absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary'

    return (
        <div className="relative w-full max-w-xl overflow-hidden rounded-xl bg-primary/10">
            <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
            >
                {images.map((src, i) => (
                    <img
                        key={src + i}
                        src={src}
                        alt={`${alt} ${i + 1}`}
                        className="aspect-[3/2] w-full shrink-0 object-cover object-center"
                    />
                ))}
            </div>

            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prev}
                        aria-label={previousLabel}
                        className={`${buttonClass} left-3`}
                    >
                        <ChevronLeft className="size-4" />
                    </button>

                    <button
                        type="button"
                        onClick={next}
                        aria-label={nextLabel}
                        className={`${buttonClass} right-3`}
                    >
                        <ChevronRight className="size-4" />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={`${i + 1} / ${images.length}`}
                                aria-current={i === index}
                                className={`h-1.5 rounded-full transition-all ${
                                    i === index
                                        ? 'w-5 bg-white'
                                        : 'w-1.5 bg-white/50 hover:bg-white/80'
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
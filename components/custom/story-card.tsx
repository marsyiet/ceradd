import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type StoryCardProps = {
    title: string
    excerpt: string
    category: string
    date: string
    image: string
}

const StoryCard = ({ title, excerpt, category, date, image }: StoryCardProps) => {
    return (
        <Link
            href="#"
            className='group relative block rounded overflow-hidden aspect-[3/3] shrink-0 w-full sm:w-[70%] md:w-[calc((100%-4rem)/3)] snap-start'
        >
            <img
                src={image}
                alt={title}
                className='absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
            />

            <span className='absolute top-4 left-4 z-10 bg-goldd text-white text-xs uppercase tracking-wide px-3 py-1.5 rounded-full font-medium'>
                {category}
            </span>

            <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/70 transition-colors duration-500' />

            <div className='absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 ease-out'>
                <p className='text-xs text-white/70'>{date}</p>
                <h4 className='text-white leading-snug'>{title}</h4>
                <p className='text-white/80 text-sm'>{excerpt}</p>
                <div className='flex items-center gap-1.5 text-sm font-medium mt-2'>
                    Lire l'histoire
                    <ArrowUpRight size={15} />
                </div>
            </div>

            <div className='absolute inset-x-0 bottom-0 bg-white p-6 flex flex-col gap-2 transition-transform duration-500 ease-out group-hover:translate-y-full'>
                <p className='text-xs text-primary/50'>{date}</p>
                <h4 className='text-primary leading-snug'>{title}</h4>
                <p className='text-primary/70 text-sm'>{excerpt}</p>
            </div>
        </Link>
    )
}

export default StoryCard
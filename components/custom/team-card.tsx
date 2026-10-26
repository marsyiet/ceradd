import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type TeamCardProps = {
    slug: string
    name: string
    role: string
    bio: string
    image: string
}

const TeamCard = ({ slug, name, role, bio, image }: TeamCardProps) => {
    return (
        <Link
            href={`/team/${slug}`}
            className='group relative shrink-0 block rounded-lg overflow-hidden aspect-[3/5] snap-start border border-border'
        >
            <img
                src={image}
                alt={name}
                className='absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out'
            />

            <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/85 transition-colors duration-500' />

            <div className='absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 ease-out'>
                <p className='text-sm text-goldd uppercase tracking-wide font-medium'>{role}</p>
                <h4 className='text-white text-xl leading-snug'>{name}</h4>
                <p className='text-white/80 text-sm line-clamp-4'>{bio}</p>
                <div className='flex items-center gap-1.5 text-sm font-medium mt-1'>
                    En savoir plus
                    <ArrowUpRight size={15} />
                </div>
            </div>

            <div className='absolute inset-x-0 bottom-0 bg-cream p-6 min-h-36 flex flex-col justify-center gap-2 transition-transform duration-500 ease-out group-hover:translate-y-full'>
                <p className='uppercase font-mediumc text-goldd font-brown-rosemary'>{role}</p>
                <h4 className='text-primary text-xl leading-snug'>{name}</h4>
            </div>
        </Link>
    )
}

export default TeamCard
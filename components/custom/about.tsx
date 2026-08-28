import React from 'react'
import MaxWidthWrapper from './max-width-wrapper'
import { Button } from '../ui/button'
import Counter from './counter'
import AnimatedText from './animated-text'

const About = () => {
    return (
        <div className="relative bg-primary py-20 px-4 overflow-hidden">
            {/* décoration en fond, bas droite */}
            <img
                src="/images/arc.svg"
                alt=""
                aria-hidden
                className="absolute -bottom-32 -left-24 w-1/2 max-w-xl pointer-events-none select-none"
            />

            <MaxWidthWrapper className="relative">
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-start'>
                    {/* colonne gauche — texte + bouton */}
                    <div className='flex flex-col gap-8'>
                        <AnimatedText as="h4" className='text-white font-normal max-w-xl'>
                            Le CERADD accompagne les communautés, les collectivités territoriales et les jeunes chercheurs à travers des projets concrets — de la recherche de terrain à la publication, de la formation au financement d'idées.
                        </AnimatedText>
                        <Button variant="outline" className="w-fit border-cream text-cream bg-transparent hover:bg-cream hover:text-primary">
                            À propos
                        </Button>
                    </div>

                    {/* colonne droite — cartes */}
                    <div className='flex flex-col gap-6'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div className='bg-[#414b2d] text-cream rounded p-4 flex flex-col justify-between'>
                                <Counter to={4} className='text-6xl font-bold' />
                                <p className='text-lg mt-2'>Programmes actifs</p>
                            </div>

                            <div className='bg-[#414b2d] text-cream rounded p-4 flex flex-col justify-between'>
                                <Counter to={6} className='text-7xl font-bold' />
                                <p className='text-lg mt-2'>Formations par an</p>
                            </div>
                        </div>

                        <div
                            className='relative text-cream rounded p-4 flex flex-col justify-between h-96 bg-cover bg-center'
                            style={{ backgroundImage: "url('/images/volunteer.jpg')" }}
                        >
                            <div className='absolute inset-0 bg-primary/20 rounded-2xl' />
                            <Counter to={15} suffix="+" className='relative text-6xl font-bold' />
                            <p className='relative text-lg mt-4'>Volontaires engagés</p>
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default About
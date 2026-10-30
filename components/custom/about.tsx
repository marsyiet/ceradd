import React from 'react'
import { Users, Layers, GraduationCap } from 'lucide-react'
import MaxWidthWrapper from './max-width-wrapper'
import Counter from './counter'
import AnimatedText from './animated-text'

const smallNumber = "text-5xl md:text-6xl font-medium leading-none text-neutral-700"
const bigNumber = "text-8xl md:text-9xl font-bold leading-none text-cream"

const About = () => {
    return (
        <div className="relative bg-muted overflow-hidden">

            <MaxWidthWrapper className="relative flex flex-col gap-16 py-24">
                {/* intro */}
                <div className="flex flex-col gap-6">
                    <span className="inline-flex w-fit items-center gap-2.5">
                        <span className="size-2 shrink-0 animate-pulse rounded-full bg-primary" />
                        <h5 className="mb-0 font-brown-rosemary font-semibold leading-none text-goldd">
                            A propos de nous
                        </h5>
                    </span>
                    <h3 className="max-w-xl text-xl font-normal leading-relaxed text-muted-foreground">
                        Le CERADD accompagne les communautés, les collectivités territoriales et les jeunes chercheurs à travers des projets <span className="text-goldd">concrets</span> : de la recherche de terrain à la publication, de la formation au financement d'idées.
                    </h3>
                </div>

                {/* bento */}
                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4">
                    {/* carte image */}
                    <div className="group relative md:col-span-2 md:row-span-2 min-h-[26rem] overflow-hidden rounded-xl text-cream">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                            style={{ backgroundImage: "url('/images/volunteer.jpg')" }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                        <div className="relative flex h-full flex-col justify-between p-8">
                            <div className="flex size-14 items-center justify-center rounded-lg bg-white/15 text-cream backdrop-blur-sm">
                                <Users className="size-7" />
                            </div>
                            <div>
                                <div className="flex items-baseline">
                                    <Counter to={5} suffix="+" className={bigNumber} />
                                </div>
                                <p className="mt-3 text-lg text-cream/90">Volontaires engagés</p>
                            </div>
                        </div>
                    </div>

                    {/* stats */}
                    <div className="flex flex-col justify-between gap-10 rounded-xl bg-white p-8">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Layers className="size-6" />
                        </div>
                        <div>
                            <div className="flex items-baseline">
                                <span className={smallNumber}>0</span>
                                <Counter to={4} className={smallNumber} />
                            </div>
                            <p className="mt-2 text-base text-neutral-600">Programmes actifs</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-10 rounded-xl bg-white p-8">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <GraduationCap className="size-6" />
                        </div>
                        <div>
                            <div className="flex items-baseline">
                                <span className={smallNumber}>0</span>
                                <Counter to={6} className={smallNumber} />
                            </div>
                            <p className="mt-2 text-base text-neutral-600">Formations par an</p>
                        </div>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default About
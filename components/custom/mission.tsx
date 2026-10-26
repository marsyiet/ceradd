import React from "react"
import MaxWidthWrapper from "./max-width-wrapper"
import AnimatedText from "./animated-text"

const Mission = () => {
    return (
        <div className="bg-white px-4 py-12">
            <MaxWidthWrapper>
                <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
                    <img src="/images/tree-cream.svg" alt="" aria-hidden className="order-2 md:order-1 mx-auto w-full p-12 max-w-md select-none md:max-w-none" />

                    <div className="order-1 md:order-2">
                        <h5 className="mb-3 font-medium uppercase text-goldd font-brown-rosemary font-semibold">A propos de nous</h5>
                        <AnimatedText as="h2" className='text-primary mb-12 max-w-sm'>
                            Nos missions
                        </AnimatedText>
                        <p className="mb-4 text-lg max-w-md">
                            Le CERADD (Centre d'Étude et de Recherche en Action Sociale et Développement Durable) promeut la recherche appliquée et l'action sociale au service de la transformation durable des territoires et des communautés, dans le monde.
                        </p>
                        <p className="text-lg max-w-sm">
                            Fidèles à notre devise <span className="font-medium text-primary">Acting First</span>, nous croyons qu'une association se juge à ses résultats concrets : un article publié, un rapport rédigé, un projet financé, une commune mieux outillée.
                        </p>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Mission
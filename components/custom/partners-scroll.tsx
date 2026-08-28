import React from 'react'

const partners = [
    { name: "Logoipsum 1", logo: "/logos/logoipsum1.svg" },
    { name: "Logoipsum 2", logo: "/logos/logoipsum2.svg" },
    { name: "Logoipsum 3", logo: "/logos/logoipsum3.svg" },
    { name: "Logoipsum 4", logo: "/logos/logoipsum4.svg" },
    { name: "Logoipsum 5", logo: "/logos/logoipsum5.svg" },
]

const PartnersScroll = () => {
    // dupliqué pour un défilement infini sans coupure visible
    const items = [...partners, ...partners]

    return (
        <div className='w-full bg-primary pb-16 overflow-hidden'>

            <div className='relative flex overflow-hidden'>
                {/* gradients de masquage gauche/droite */}
                <div className='absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none' />
                <div className='absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none' />

                <div className='flex items-center gap-16 animate-marquee shrink-0'>
                    {items.map((partner, i) => (
                        <div
                            key={`${partner.name}-${i}`}
                            className='flex items-center justify-center shrink-0 h-12 w-32 opacity-70 hover:opacity-100 transition-opacity'
                        >
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className='max-h-full max-w-full object-contain brightness-0 invert'
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default PartnersScroll
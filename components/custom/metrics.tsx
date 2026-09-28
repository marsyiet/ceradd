import React from 'react'
import MaxWidthWrapper from './max-width-wrapper'
import Counter from './counter'

const Metrics = () => {
    const stats = [
        { to: 2, label: "Communes accompagnées" },
        { to: 3, label: "Publications scientifiques" },
        { to: 6, label: "Projets phares" },
    ]

    return (
        <div className="relative mb-8 w-full overflow-hidden bg-primary py-8">
            <img
                src="/images/arc.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute -bottom-24 -right-24 w-64 md:w-80 select-none -rotate-90"
            />

            <MaxWidthWrapper className="relative">
                <div className="flex flex-col items-center justify-center gap-12 text-center sm:flex-row sm:gap-20">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            <Counter to={stat.to} className="text-7xl font-bold text-white" />
                            <p className="mt-2 max-w-xs text-sm text-cream">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default Metrics
"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import MaxWidthWrapper from './max-width-wrapper'
import Counter from './counter'

const Metrics = () => {
    const [ready, setReady] = useState(false)

    const stats = [
        { to: 1, label: "Communes accompagnées" },
        { to: 0, label: "Publications scientifiques" },
        { to: 4, label: "Projets phares" },
    ]

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative mb-8 w-full overflow-hidden py-8"
        >
            <motion.div
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                onAnimationComplete={() => setReady(true)}
                className="absolute inset-0 origin-left bg-primary"
            />

            <img
                src="/images/arc.svg"
                alt=""
                aria-hidden
                className={`pointer-events-none absolute -bottom-24 -right-24 w-64 select-none -rotate-90 transition-opacity duration-500 md:w-80 ${
                    ready ? "opacity-100" : "opacity-0"
                }`}
            />

            <MaxWidthWrapper className="relative">
                <div className="flex flex-col items-center justify-center gap-12 text-center sm:flex-row sm:gap-20">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center">
                            {ready ? (
                                <Counter to={stat.to} className="text-7xl font-bold text-white" />
                            ) : (
                                <span className="text-7xl font-bold text-transparent" aria-hidden>0</span>
                            )}
                            <p
                                className={`mt-2 max-w-xs text-lg text-cream transition-opacity duration-500 ${
                                    ready ? "opacity-100" : "opacity-0"
                                }`}
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </MaxWidthWrapper>
        </motion.div>
    )
}

export default Metrics
import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import { Button } from "../ui/button"

const CtaVolunteer = () => {
    return (
        <div className="bg-transparent px-4">
            <MaxWidthWrapper className="bg-transparent">
                <div className="relative overflow-hidden rounded bg-primary px-8 py-16 text-center md:px-16 md:pt-24">
                    <img
                        src="/images/tree-cream.svg"
                        alt=""
                        aria-hidden
                        className="pointer-events-none absolute -bottom-10 -right-4 opacity-20 w-72 select-none  md:w-96"
                    />
                    {/* 
                    <img
                        src="/images/tree-cream.svg"
                        alt=""
                        aria-hidden
                        className="pointer-events-none absolute -top-16 -left-16 w-72 scale-x-[-1] select-none rotate-180 md:w-96"
                    />
                    */}

                    <div className="relative mx-auto max-w-2xl">
                        <h5 className="mb-3 font-semibold text-goldd font-brown-rosemary">Rejoignez-nous</h5>
                        <h2 className="mb-6 text-white">Un projet nommé vous attend</h2>
                        <p className="mb-10 text-cream">
                            Chaque volontaire contribue à un résultat précis, pas à un simple cours.
                        </p>

                        <Button variant="outline" size="lg" className="bg-transparent text-white">
                            <Link href="/volontaire">
                                Devenir volontaire
                            </Link>
                        </Button>
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default CtaVolunteer
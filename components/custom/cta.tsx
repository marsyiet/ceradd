import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import { Button } from "../ui/button"
import { useTranslations } from "next-intl"

const CtaVolunteer = () => {
    const t = useTranslations('CtaVolunteer')

    return (
        <div className="bg-transparent py-12">
            <MaxWidthWrapper className="">
                <div className="relative grid overflow-hidden rounded-xl bg-muted md:grid-cols-5">
                    {/* texte */}
                    <div className="relative order-2 flex flex-col items-start justify-center md:col-span-3 px-8 py-12 text-left md:order-1 md:px-14 md:py-20">
                        <h5 className="mb-3 font-brown-rosemary font-bold text-goldd">{t('tag')}</h5>
                        <h1 className="mb-6 font-medium max-w-lg text-neutral-700">{t('title')}</h1>
                        <p className="mb-10 max-w-md text-xl text-muted-foreground">
                            {t('description')}
                        </p>

                        <Button className="">
                            <Link href="/volontaire" className="flex items-center gap-2">
                                {t('button')}
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    </div>

                    {/* image nette */}
                    <div className="relative order-1 min-h-64 md:order-2 md:col-span-2">
                        <img
                            src="/images/3.jpg"
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover object-center"
                        />
                    </div>
                </div>
            </MaxWidthWrapper>
        </div>
    )
}

export default CtaVolunteer
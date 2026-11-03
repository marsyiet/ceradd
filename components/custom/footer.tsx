import React from "react"
import Link from "next/link"
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa"
import { ArrowUpRight, Mail, Phone } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import { useTranslations } from "next-intl"

const GREEN = "#323d25"

const Footer = () => {
    const t = useTranslations('Footer')

    const navLinks = [
        { label: t('links.news'), href: "/articles" },
        { label: t('links.team'), href: "/#equipe" },
        { label: t('links.volunteer'), href: "/volontaire" },
    ]

    const socialLinks = [
        { label: "Instagram", href: "https://www.instagram.com/centre_detude_et_de_recherche?mdxt=MTM2aW8zYThuYWI2aA==", icon: FaInstagram },
        { label: "Facebook", href: "https://www.facebook.com/share/1E1cfMN1UN/?mibextid=wwXIfr", icon: FaFacebookF },
        { label: "WhatsApp", href: "https://whatsapp.com/channel/0029VbALeBxFMqrb2qIJvT1P", icon: FaWhatsapp },
    ]

    const contactLinks = [
        { label: "ceraddcmr@gmail.com", href: "mailto:ceraddcmr@gmail.com", icon: Mail },
        { label: "+237 6 96 38 64 08", href: "tel:+237696386408", icon: Phone },
        { label: "+237 695 26 90 76", href: "tel:+237695269076", icon: Phone },
    ]

    return (
        <footer className="bg-white">
            <div
                className="relative mx-auto w-full max-w-[96rem] overflow-hidden bg-cream "
            >
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            "radial-gradient(60% 50% at 85% 0%, rgba(200,169,106,0.18), transparent 70%), radial-gradient(50% 45% at 0% 100%, rgba(50,61,37,0.04), transparent 70%)",
                    }}
                />
                <img
                    src="/images/tree-cream.svg"
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -bottom-16 w-80 select-none brightness-120 md:w-[28rem]"
                />

                <MaxWidthWrapper className="relative">
                    {/* haut : logo et description */}
                    <div className="grid grid-cols-1 gap-12 pb-14 pt-14 md:grid-cols-2 md:items-end md:gap-20 md:pt-16">
                        <div>
                            <Link href="/" className="inline-flex items-center gap-2.5">
                                <img
                                    src="/logos/ceradd.svg" 
                                    alt="Logo CERADD"
                                    className="h-10 w-auto select-none"
                                />
                                <span className="text-2xl font-bold" style={{ color: GREEN }}>CERADD</span>
                            </Link>
                            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#323d25]/80">
                                {t('description')}
                            </p>
                        </div>
                    </div>

                    {/* milieu : navigation, contact, réseaux */}
                    <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-3">
                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">{t('navigation')}</h5>
                            <ul className="flex flex-col gap-3">
                                {navLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="group inline-flex items-center gap-1.5 text-lg font-medium text-[#323d25] transition-colors duration-300 hover:text-goldd"
                                        >
                                            {link.label}
                                            <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">{t('contact')}</h5>
                            <div className="flex flex-col gap-3">
                                {contactLinks.map(({ label, href, icon: Icon }) => (
                                    <Link
                                        key={label}
                                        href={href}
                                        className="flex w-fit items-center gap-3 text-[#323d25] transition-colors hover:text-goldd"
                                    >
                                        <Icon className="size-4 shrink-0 text-goldd" />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">{t('followUs')}</h5>
                            <div className="flex gap-4">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon
                                    return (
                                        <Link
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                        >
                                            <Icon className="size-6 flex items-center justify-center text-[#323d25] transition-all duration-300 hover:text-goldd"/>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* bas */}
                    <div className="flex flex-col gap-4 border-t border-[#323d25]/10 py-6 text-sm text-[#323d25]/70 md:flex-row md:items-center md:justify-between">
                        <p>© {new Date().getFullYear()} CERADD. {t('rights')}</p>

                        <div className="flex gap-6">
                            <Link href="#" className="transition-colors hover:text-[#323d25]">
                                {t('legal')}
                            </Link>
                            <Link href="#" className="transition-colors hover:text-[#323d25]">
                                {t('privacy')}
                            </Link>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </div>
        </footer>
    )
}

export default Footer
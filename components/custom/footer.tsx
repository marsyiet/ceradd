import React from "react"
import Link from "next/link"
import { FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa"
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react"
import MaxWidthWrapper from "./max-width-wrapper"
import { Input } from "../ui/input"

const GREEN = "#323d25"

const navLinks = [
    { label: "Actualités", href: "/articles" },
    { label: "L'équipe", href: "/#equipe" },
    { label: "Devenir volontaire", href: "/volontaire" },
]

const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/CERADD/", icon: FaInstagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ceradd/", icon: FaLinkedinIn },
    { label: "Facebook", href: "https://www.facebook.com/CERADD/", icon: FaFacebookF },
]

const contactLinks = [
    { label: "contact@ceradd.org", href: "mailto:contact@ceradd.org", icon: Mail },
    { label: "+237 6 96 38 64 08", href: "tel:+237696386408", icon: Phone },
    { label: "+237 695 26 90 76", href: "tel:+237695269076", icon: Phone },
]

const Footer = () => {
    return (
        <footer className="bg-white">
            <div
                className="relative mx-auto w-full max-w-[96rem] overflow-hidden"
                style={{ backgroundColor: GREEN }}
            >
                {/* fond : halo doré, arbre en filigrane, mot géant coupé en bas */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            "radial-gradient(60% 50% at 85% 0%, rgba(200,169,106,0.16), transparent 70%), radial-gradient(50% 45% at 0% 100%, rgba(255,255,255,0.06), transparent 70%)",
                    }}
                />
                <img
                    src="/images/tree-cream.svg"
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -bottom-16 w-80 select-none opacity-[0.07] md:w-[28rem]"
                />

                <MaxWidthWrapper className="relative">
                    {/* haut : devise et newsletter */}
                    <div className="grid grid-cols-1 gap-12 pb-14 pt-14 md:grid-cols-2 md:items-end md:gap-20 md:pt-16">
                        <div>
                            <Link href="/" className="inline-flex items-center gap-2.5">
                                <img
                                    src="/logos/ceradd-blanc.svg"
                                    alt="Logo CERADD"
                                    className="h-10 w-auto select-none"
                                />
                                <span className="text-2xl font-bold text-white">CERADD</span>
                            </Link>
                            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/70">
                                Recherche appliquée et action sociale, au service des territoires et des communautés.
                            </p>
                        </div>

{/* 
                        <div>
                            <p className="mb-2 font-brown-rosemary font-semibold text-goldd">
                                Recevez nos stories
                            </p>
                            <p className="mb-5 max-w-md text-cream/70">
                                Nos actualités, publications et projets directement dans votre boîte mail.
                            </p>

                            <form className="flex max-w-md items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-sm transition-colors focus-within:border-goldd">
                                <Input
                                    type="email"
                                    placeholder="Votre adresse email"
                                    aria-label="Adresse email"
                                    className="h-11 flex-1 border-0 bg-transparent text-cream shadow-none placeholder:text-cream/50 focus-visible:ring-0"
                                />
                                <button
                                    type="submit"
                                    aria-label="S'abonner"
                                    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-goldd transition-colors hover:bg-cream"
                                    style={{ color: GREEN }}
                                >
                                    <ArrowRight className="size-5" />
                                </button>
                            </form>
                        </div>
                        */}
                    </div>

                    {/* milieu : navigation, contact, réseaux */}
                    <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-3">
                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">Navigation</h5>
                            <ul className="flex flex-col gap-3">
                                {navLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="group inline-flex items-center gap-1.5 text-lg text-cream transition-colors duration-300 hover:text-goldd"
                                        >
                                            {link.label}
                                            <ArrowUpRight className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">Contact</h5>
                            <div className="flex flex-col gap-3">
                                {contactLinks.map(({ label, href, icon: Icon }) => (
                                    <Link
                                        key={label}
                                        href={href}
                                        className="flex w-fit items-center gap-3 text-cream transition-colors hover:text-goldd"
                                    >
                                        <Icon className="size-4 shrink-0 text-goldd" />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h5 className="mb-5 font-brown-rosemary font-semibold text-goldd">Suivez-nous</h5>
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
                                            <Icon className="size-6 flex items-center justify-center text-cream transition-all duration-300 hover:text-goldd"/>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* bas */}
                    <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
                        <p>© {new Date().getFullYear()} CERADD. Tous droits réservés.</p>

                        <div className="flex gap-6">
                            <Link href="#" className="transition-colors hover:text-cream">
                                Mentions légales
                            </Link>
                            <Link href="#" className="transition-colors hover:text-cream">
                                Confidentialité
                            </Link>
                        </div>
                    </div>
                </MaxWidthWrapper>
            </div>
        </footer>
    )
}

export default Footer
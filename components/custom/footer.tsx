import React from "react"
import Link from "next/link"
import MaxWidthWrapper from "./max-width-wrapper"
import { Button } from "../ui/button"
import { Input } from "../ui/input"

const navLinks = [
    { label: "Stories", href: "#stories" },
    { label: "Articles", href: "#articles" },
    { label: "Actualités", href: "#communaute" },
]

const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/CERADD/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ceradd/" },
    { label: "Facebook", href: "https://www.facebook.com/CERADD/" },
]

const Footer = () => {
    return (
        <footer className="bg-white px-4 md:px-8">
            <MaxWidthWrapper>

                {/* Main footer */}
                <div className="grid grid-cols-1 gap-16 pb-20 md:grid-cols-[1.4fr_0.7fr_0.9fr] md:gap-12">

                    {/* Brand */}
                    <div className="flex flex-col justify-between">
                        <div>
                            <img
                                src="/logos/ceradd.jpg"
                                alt="Logo CERADD"
                                className="mb-8 w-64 select-none"
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h5 className="mb-6 font-semibold font-brown-rosemary text-goldd">
                            Navigation
                        </h5>

                        <ul className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="
                                            inline-block
                                            text-primary
                                            transition-all
                                            duration-300
                                            hover:underline
                                        "
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact + newsletter */}
                    <div>
                        <h5 className="mb-6 font-semibold font-brown-rosemary text-goldd">
                            Contact
                        </h5>

                        <div className="flex flex-col gap-3">
                            <Link
                                href="mailto:contact@ceradd.org"
                                className="w-fit text-primary transition-colors hover:text-goldd"
                            >
                                contact@ceradd.org
                            </Link>

                            <Link
                                href="tel:+237"
                                className="w-fit text-primary transition-colors hover:text-goldd"
                            >
                                +237 6 96 38 64 08
                            </Link>
                            <Link
                                href="tel:+237"
                                className="w-fit text-primary transition-colors hover:text-goldd"
                            >
                                +237 695 26 90 76
                            </Link>
                            
                        </div>

                        <div className="mt-10">
                            <p className="mb-3 text-sm font-medium text-primary">
                                Recevez nos stories
                            </p>

                            <p className="mb-4 max-w-xs text-sm leading-relaxed text-primary/50">
                                Nos actualités, publications et projets
                                directement dans votre boîte mail.
                            </p>

                            <form className="flex max-w-sm gap-2">
                                <Input
                                    type="email"
                                    placeholder="Votre adresse email"
                                    className="
                                        h-11
                                        border-border
                                        bg-white
                                        text-sm
                                        shadow-none
                                        focus-visible:ring-1
                                        focus-visible:ring-primary
                                        rounded
                                    "
                                />

                                <Button
                                    type="submit"
                                    variant="fill"
                                    className="h-11 px-5"
                                >
                                    OK
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="
                    flex flex-col gap-6
                    border-t border-border
                    py-7
                    text-sm
                    text-primary/45
                    md:flex-row
                    md:items-center
                    md:justify-between
                ">
                    <p>
                        © {new Date().getFullYear()} CERADD.
                        Tous droits réservés.
                    </p>

                    <div className="flex items-center gap-6">
                        {socialLinks.map((social) => (
                            <Link
                                key={social.label}
                                href={social.href}
                                className="
                                    transition-colors
                                    hover:text-primary
                                "
                            >
                                {social.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex gap-6">
                        <Link
                            href="#"
                            className="transition-colors hover:text-primary"
                        >
                            Mentions légales
                        </Link>

                        <Link
                            href="#"
                            className="transition-colors hover:text-primary"
                        >
                            Confidentialité
                        </Link>
                    </div>
                </div>

            </MaxWidthWrapper>
        </footer>
    )
}

export default Footer